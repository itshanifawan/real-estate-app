"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { KeyRound, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

function LoginPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/dashboard";

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading || redirecting) return; // guard against double-submit
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();

      if (res.ok) {
        // Keep the form locked and show "Redirecting..." until the browser
        // actually navigates away — router.push() only starts the
        // navigation, it doesn't wait for the destination page to be
        // ready, so resetting loading here would let the user click again
        // while /dashboard is still fetching data in the background.
        setLoading(false);
        setRedirecting(true);
        router.push(redirectTo);
        router.refresh();
      } else {
        setError(data?.error || "Incorrect password.");
        setLoading(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0A0D1C] px-6">
      {/* Faint gold grid texture, matching site hero */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#C9A227 1px, transparent 1px), linear-gradient(90deg, #C9A227 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 animate-floatSlow rounded-full bg-gold/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 animate-floatSlower rounded-full bg-signal-blue/20 blur-[110px]" />

      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-key bg-gold/15 text-gold-light">
            <KeyRound size={22} strokeWidth={2.25} />
          </div>
          <p className="mt-4 font-display text-[20px] font-semibold text-white">Hanif Estates</p>
          <p className="mt-1 text-[12.5px] uppercase tracking-wider text-white/40">Admin Console</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-key border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl"
        >
          <label className="block">
            <span className="mb-1.5 block text-[12.5px] font-medium text-white/70">Password</span>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoFocus
                placeholder="Enter admin password"
                className="w-full rounded-key border border-white/15 bg-white/[0.04] py-2.5 pl-9 pr-10 text-[13.5px] text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold focus:ring-1 focus:ring-gold/30"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </label>

          {error && (
            <p className="mt-3 rounded-key border border-signal-red/30 bg-signal-red/10 px-3 py-2 text-[12px] text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || redirecting}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-key bg-gradient-to-r from-gold-dark via-gold to-gold-light px-4 py-2.5 text-[13.5px] font-semibold text-ink-900 shadow-gold transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
          >
            {redirecting ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink-900/30 border-t-ink-900" />
                Opening dashboard...
              </>
            ) : loading ? (
              "Signing in..."
            ) : (
              <>
                Sign In
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </form>

        {redirecting && (
          <p className="mt-4 text-center text-[12px] text-white/40">
            This can take a few seconds the first time — please don&apos;t click again.
          </p>
        )}

        <p className="mt-6 text-center text-[12px] text-white/30">
          <a href="/" className="hover:text-white/60">
            ← Back to Hanif Estates
          </a>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginPageInner />
    </Suspense>
  );
}
