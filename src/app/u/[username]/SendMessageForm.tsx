"use client";

import { useState } from "react";

const MAX_CHARS = 500;

export default function SendMessageForm({ username }: { username: string }) {
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/messages/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, content: content.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to send");
      setStatus("success");
      setContent("");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-4 space-y-3">
        <div className="text-4xl">✅</div>
        <p className="text-white font-semibold">Message sent!</p>
        <p className="text-slate-400 text-sm">They&apos;ll receive it anonymously via SMS.</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-purple-400 hover:text-purple-300 text-sm transition-colors"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status === "error" && (
        <div className="bg-red-900/30 border border-red-700/50 text-red-300 rounded-lg px-4 py-3 text-sm">
          {errorMsg}
        </div>
      )}

      <div className="relative">
        <textarea
          rows={5}
          maxLength={MAX_CHARS}
          required
          placeholder="Type your anonymous message here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full bg-slate-900/70 border border-slate-600 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none text-sm resize-none transition-colors"
        />
        <span className="absolute bottom-3 right-3 text-slate-600 text-xs">
          {content.length}/{MAX_CHARS}
        </span>
      </div>

      <button
        type="submit"
        disabled={status === "loading" || !content.trim()}
        className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-colors"
      >
        {status === "loading" ? "Sending..." : "Send Anonymously 🔒"}
      </button>
    </form>
  );
}
