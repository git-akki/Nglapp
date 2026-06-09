"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Step = "details" | "otp";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("details");
  const [form, setForm] = useState({ username: "", phone: "", displayName: "" });
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to send OTP");
      setStep("otp");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await signIn("credentials", {
        phone: form.phone,
        code: otp,
        redirect: false,
      });
      if (result?.error) throw new Error("Invalid OTP. Please try again.");
      router.push("/dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold text-white">
            Anon<span className="text-purple-400">Msg</span>
          </Link>
          <p className="text-slate-400 mt-2 text-sm">
            {step === "details"
              ? "Create your anonymous message link"
              : "Enter the code we sent to your phone"}
          </p>
        </div>

        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm">
          {/* Progress */}
          <div className="flex gap-2 mb-8">
            {(["details", "otp"] as Step[]).map((s, i) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  step === s || (i === 0 && step === "otp")
                    ? "bg-purple-500"
                    : "bg-slate-700"
                }`}
              />
            ))}
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-700/50 text-red-300 rounded-lg px-4 py-3 text-sm mb-6">
              {error}
            </div>
          )}

          {step === "details" && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1.5">
                  Username
                </label>
                <div className="flex items-center bg-slate-900/70 border border-slate-600 rounded-xl px-4 py-3 gap-2 focus-within:border-purple-500 transition-colors">
                  <span className="text-slate-500 text-sm">@</span>
                  <input
                    type="text"
                    required
                    placeholder="yourname"
                    value={form.username}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""),
                      }))
                    }
                    className="flex-1 bg-transparent text-white placeholder-slate-500 outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-1.5">
                  Display Name (optional)
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.displayName}
                  onChange={(e) => setForm((f) => ({ ...f, displayName: e.target.value }))}
                  className="w-full bg-slate-900/70 border border-slate-600 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none text-sm transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+1 555 000 0000"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className="w-full bg-slate-900/70 border border-slate-600 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none text-sm transition-colors"
                />
                <p className="text-xs text-slate-500 mt-1.5">
                  Include country code (e.g. +1 for US)
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-colors mt-2"
              >
                {loading ? "Sending code..." : "Get Verification Code"}
              </button>
            </form>
          )}

          {step === "otp" && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <p className="text-slate-300 text-sm text-center mb-4">
                We sent a 6-digit code to{" "}
                <span className="text-white font-medium">{form.phone}</span>
              </p>

              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                className="w-full bg-slate-900/70 border border-slate-600 focus:border-purple-500 rounded-xl px-4 py-4 text-white placeholder-slate-500 outline-none text-2xl text-center tracking-[0.5em] transition-colors"
              />

              <button
                type="submit"
                disabled={loading || otp.length < 6}
                className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-colors"
              >
                {loading ? "Verifying..." : "Verify & Continue"}
              </button>

              <button
                type="button"
                onClick={() => setStep("details")}
                className="w-full text-slate-400 hover:text-white text-sm transition-colors"
              >
                ← Change phone number
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-purple-400 hover:text-purple-300">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
