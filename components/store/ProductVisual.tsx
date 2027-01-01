"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ProductItem } from "../../data/storeData";
import { resolveStorageImageUrl } from "../../lib/storageImages";
import { ProductPackagingArtwork } from "./Icons";

interface ProductVisualProps {
  packagingType: ProductItem["packagingType"];
  accentColor: string;
  brand: string;
  alt: string;
  imageUrl?: string;
  imagePath?: string;
  priority?: boolean;
  className?: string;
}

const ProductVisual = ({
  packagingType,
  accentColor,
  brand,
  alt,
  imageUrl,
  imagePath,
  priority = false,
  className = "w-32 h-32",
}: ProductVisualProps) => {
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(
    imageUrl || null
  );
  const [imgFailed, setImgFailed] = useState(false);

  const accessibleAlt = alt.trim() || `${brand} wellness product`;

  useEffect(() => {
    let active = true;
    setImgFailed(false);

    if (imageUrl) {
      setResolvedUrl(imageUrl);
      return;
    }

    if (!imagePath) {
      setResolvedUrl(null);
      return;
    }

    resolveStorageImageUrl(imageUrl, imagePath).then((url) => {
      if (active) setResolvedUrl(url);
    });

    return () => {
      active = false;
    };
  }, [imageUrl, imagePath]);

  if (resolvedUrl && !imgFailed) {
    return (
      <span className={`relative block shrink-0 ${className}`}>
        <Image
          src={resolvedUrl}
          alt={accessibleAlt}
          fill
          sizes="(max-width: 640px) 160px, 240px"
          priority={priority}
          onError={() => setImgFailed(true)}
          className="object-contain rounded-xl"
        />
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={accessibleAlt}
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
    >
      <ProductPackagingArtwork
        packagingType={packagingType}
        accentColor={accentColor}
        brand={brand}
        className="w-full h-full"
      />
    </span>
  );
};

export default ProductVisual;
