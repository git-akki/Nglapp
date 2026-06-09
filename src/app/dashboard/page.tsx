"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import CopyLink from "@/components/CopyLink";
import MessageCard from "@/components/MessageCard";

interface Message {
  id: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/messages")
        .then((r) => r.json())
        .then((data) => setMessages(data.messages ?? []))
        .finally(() => setLoading(false));
    }
  }, [status]);

  const markRead = async (id: string) => {
    await fetch("/api/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messageId: id }),
    });
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isRead: true } : m))
    );
  };

  if (status === "loading" || status === "unauthenticated") {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const unread = messages.filter((m) => !m.isRead).length;
  const username = session?.user?.username ?? "";
  const shareLink = `${typeof window !== "undefined" ? window.location.origin : ""}/u/${username}`;

  return (
    <main className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <span className="text-xl font-bold text-white">
            Anon<span className="text-purple-400">Msg</span>
          </span>
          <div className="flex items-center gap-4">
            <span className="text-slate-400 text-sm">@{username}</span>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-slate-500 hover:text-white text-sm transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">
        {/* Share link card */}
        <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/20 border border-purple-700/40 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-1">Your anonymous message link</h2>
          <p className="text-slate-400 text-sm mb-4">
            Share this link anywhere. Anyone who visits can send you an anonymous message.
          </p>
          <CopyLink link={shareLink} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-white">{messages.length}</div>
            <div className="text-slate-400 text-sm mt-1">Total messages</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-purple-400">{unread}</div>
            <div className="text-slate-400 text-sm mt-1">Unread</div>
          </div>
        </div>

        {/* Messages */}
        <section>
          <h2 className="text-white font-semibold text-lg mb-4">
            Inbox
            {unread > 0 && (
              <span className="ml-2 bg-purple-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {unread} new
              </span>
            )}
          </h2>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              <div className="text-4xl mb-3">✉️</div>
              <p className="text-lg font-medium text-slate-400">No messages yet</p>
              <p className="text-sm mt-1">Share your link to start receiving anonymous messages.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((msg) => (
                <MessageCard
                  key={msg.id}
                  message={msg}
                  onMarkRead={() => markRead(msg.id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
