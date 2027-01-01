import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS, STORE_CONFIG } from "../../../data/storeData";
import { getAdminAuth, getAdminDb } from "../../../lib/firebaseAdmin";

interface IncomingCartItem {
  productId: string;
  variant?: string;
  quantity: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const incomingItems: IncomingCartItem[] = Array.isArray(body?.items)
      ? body.items
      : [];
    const customerName =
      typeof body?.customerName === "string" ? body.customerName.trim() : "";
    const customerEmail =
      typeof body?.customerEmail === "string"
        ? body.customerEmail.trim().toLowerCase()
        : "";
    const shippingAddress =
      typeof body?.shippingAddress === "string"
        ? body.shippingAddress.trim()
        : "";

    if (incomingItems.length === 0) {
      return NextResponse.json(
        { error: "Your cart is empty." },
        { status: 400 }
      );
    }

    if (!customerName || customerName.length > 100) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(customerEmail) || customerEmail.length > 254) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const adminDb = await getAdminDb();

    // Verify optional Firebase ID Token so userId cannot be spoofed
    let verifiedUserId: string | null = null;
    const authHeader = request.headers.get("authorization") || "";
    if (authHeader.startsWith("Bearer ")) {
      const adminAuth = await getAdminAuth();
      const token = authHeader.slice(7).trim();
      if (token && adminAuth) {
        try {
          const decoded = await adminAuth.verifyIdToken(token);
          verifiedUserId = decoded.uid;
        } catch {
          return NextResponse.json(
            { error: "Invalid authentication session. Please sign in again." },
            { status: 401 }
          );
        }
      }
    }

    // Build authoritative price lookup (Firestore first, local catalog fallback)
    const fallbackMap = new Map(PRODUCTS.map((p) => [p.id, p]));
    const validatedItems: Array<{
      productId: string;
      name: string;
      brand: string;
      variant: string;
      unitPrice: number;
      quantity: number;
      lineTotal: number;
    }> = [];

    for (const raw of incomingItems) {
      const qty = Math.floor(Number(raw?.quantity));
      if (!raw?.productId || !Number.isFinite(qty) || qty < 1 || qty > 99) {
        return NextResponse.json(
          { error: "Invalid cart item or quantity." },
          { status: 400 }
        );
      }

      let productName: string | undefined;
      let productBrand: string | undefined;
      let unitPrice: number | undefined;
      let defaultVariant = "Standard";

      if (adminDb) {
        const snap = await adminDb
          .collection("products")
          .doc(String(raw.productId))
          .get();
        if (snap.exists) {
          const data = snap.data();
          if (data && typeof data.price === "number") {
            productName = String(data.name || raw.productId);
            productBrand = String(data.brand || STORE_CONFIG.brandName);
            unitPrice = data.price;
            if (Array.isArray(data.variants) && data.variants[0]) {
              defaultVariant = String(data.variants[0]);
            }
          }
        }
      }

      if (unitPrice === undefined) {
        const local = fallbackMap.get(String(raw.productId));
        if (!local) {
          return NextResponse.json(
            { error: `Unknown product: ${raw.productId}` },
            { status: 400 }
          );
        }
        productName = local.name;
        productBrand = local.brand;
        unitPrice = local.price;
        defaultVariant = local.variants[0] || "Standard";
      }

      const lineTotal = Number((unitPrice * qty).toFixed(2));
      validatedItems.push({
        productId: String(raw.productId),
        name: productName || String(raw.productId),
        brand: productBrand || STORE_CONFIG.brandName,
        variant:
          typeof raw.variant === "string" && raw.variant.trim()
            ? raw.variant.trim().slice(0, 100)
            : defaultVariant,
        unitPrice,
        quantity: qty,
        lineTotal,
      });
    }

    const subtotal = Number(
      validatedItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2)
    );
    const shippingCost =
      subtotal >= STORE_CONFIG.freeShippingThreshold
        ? 0
        : STORE_CONFIG.standardShippingFee;
    const total = Number((subtotal + shippingCost).toFixed(2));

    if (!adminDb) {
      const demoOrderId = `DEMO-${Date.now().toString(36).toUpperCase()}`;
      return NextResponse.json({
        ok: true,
        persisted: false,
        orderId: demoOrderId,
        subtotal,
        shippingCost,
        total,
        items: validatedItems,
      });
    }

    const { FieldValue } = await import("firebase-admin/firestore");
    const orderRef = adminDb.collection("orders").doc();
    await orderRef.set({
      orderId: orderRef.id,
      userId: verifiedUserId,
      customerName,
      customerEmail,
      shippingAddress: shippingAddress.slice(0, 300),
      items: validatedItems,
      subtotal,
      shippingCost,
      total,
      currency: "USD",
      status: "confirmed",
      createdAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({
      ok: true,
      persisted: true,
      orderId: orderRef.id,
      subtotal,
      shippingCost,
      total,
      items: validatedItems,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to place order right now." },
      { status: 500 }
    );
  }
}
