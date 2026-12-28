"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import { BrandLeafIcon } from "../../components/store/Icons";

const RegisterPage = () => {
  const router = useRouter();
  const { signUpWithEmail, signInWithGoogle, firebaseReady } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    try {
      await signUpWithEmail(name.trim(), email.trim(), password);
      router.push("/account");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create account."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError("");
    setSubmitting(true);
    try {
      await signInWithGoogle();
      router.push("/account");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Google Sign-In could not be completed."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-14 sm:py-20 bg-store-cream/60 px-4">
      <div className="max-w-md mx-auto bg-white rounded-3xl border border-store-border shadow-sm p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-store-forest text-white flex items-center justify-center mx-auto">
            <BrandLeafIcon className="w-6 h-6 text-[#FFD2B8]" />
          </div>
          <h1 className="text-2xl font-extrabold text-store-ink">
            Create your account
          </h1>
          <p className="text-sm text-store-muted">
            Join SOS Company for faster checkout and verified reviews
          </p>
        </div>

        {!firebaseReady && (
          <div className="rounded-2xl bg-store-maple-soft border border-store-maple/20 p-4 text-xs text-store-ink leading-relaxed">
            Firebase is not configured yet. Copy{" "}
            <code className="font-mono font-semibold">.env.example</code> to{" "}
            <code className="font-mono font-semibold">.env.local</code> and add
            your <code className="font-mono">NEXT_PUBLIC_FIREBASE_*</code> keys
            to enable sign-up.
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label
              htmlFor="reg-name"
              className="block text-xs font-semibold text-store-ink mb-1.5"
            >
              Full name
            </label>
            <input
              id="reg-name"
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Claire Martin"
              className="w-full rounded-xl border border-store-border px-4 py-2.5 text-sm text-store-ink focus:outline-none focus:border-store-forest"
            />
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="block text-xs font-semibold text-store-ink mb-1.5"
            >
              Email address
            </label>
            <input
              id="reg-email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-store-border px-4 py-2.5 text-sm text-store-ink focus:outline-none focus:border-store-forest"
            />
          </div>

          <div>
            <label
              htmlFor="reg-password"
              className="block text-xs font-semibold text-store-ink mb-1.5"
            >
              Password
            </label>
            <input
              id="reg-password"
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full rounded-xl border border-store-border px-4 py-2.5 text-sm text-store-ink focus:outline-none focus:border-store-forest"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-store-maple">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-full bg-store-forest hover:bg-store-forest-dark disabled:opacity-60 text-white text-sm font-bold transition-colors"
          >
            {submitting ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-store-border" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-3 text-store-muted">or</span>
          </div>
        </div>

        <button
          type="button"
          disabled={submitting}
          onClick={handleGoogleSignUp}
          className="w-full py-3 rounded-full border border-store-border hover:bg-store-cream text-store-ink text-sm font-semibold transition-colors"
        >
          Continue with Google
        </button>

        <p className="text-center text-xs text-store-muted">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-store-forest hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
};

export default RegisterPage;
