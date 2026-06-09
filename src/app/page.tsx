"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleFind = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      router.push(`/u/${username.trim().toLowerCase()}`);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <span className="text-2xl font-bold text-white">
          Anon<span className="text-purple-400">Msg</span>
        </span>
        <div className="flex gap-4">
          <Link
            href="/login"
            className="text-slate-300 hover:text-white transition-colors text-sm"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-20 pb-32">
        <div className="inline-flex items-center gap-2 bg-purple-900/40 border border-purple-700/50 rounded-full px-4 py-1.5 text-sm text-purple-300 mb-8">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          100% Anonymous · Delivered via SMS
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight max-w-4xl mb-6">
          Send anonymous messages.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            Let the truth come out.
          </span>
        </h1>

        <p className="text-slate-400 text-xl max-w-2xl mb-12">
          Share your unique link. Anyone can send you an anonymous message and
          you&apos;ll receive it as an SMS — no app required.
        </p>

        {/* Username finder */}
        <form
          onSubmit={handleFind}
          className="flex flex-col sm:flex-row gap-3 w-full max-w-md mb-6"
        >
          <div className="flex-1 flex items-center bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-3 gap-2">
            <span className="text-slate-500 text-sm">anonmsg.app/u/</span>
            <input
              type="text"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="flex-1 bg-transparent text-white placeholder-slate-500 outline-none text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap"
          >
            Send Message
          </button>
        </form>

        <Link
          href="/register"
          className="text-purple-400 hover:text-purple-300 text-sm transition-colors"
        >
          Get your own link →
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: "🕵️",
            title: "100% Anonymous",
            desc: "Senders are never identified. No accounts, no tracking, no IP logging.",
          },
          {
            icon: "📱",
            title: "Instant SMS Delivery",
            desc: "Messages arrive as text messages. No app needed — works on every phone.",
          },
          {
            icon: "🔗",
            title: "Share Anywhere",
            desc: "One link to share on Instagram, Twitter, or anywhere. Works everywhere.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 text-left"
          >
            <div className="text-3xl mb-4">{f.icon}</div>
            <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
