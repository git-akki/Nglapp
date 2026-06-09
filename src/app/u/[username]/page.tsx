import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import SendMessageForm from "./SendMessageForm";

interface PageProps {
  params: { username: string };
}

export async function generateMetadata({ params }: PageProps) {
  const user = await prisma.user.findUnique({
    where: { username: params.username },
  });
  if (!user) return { title: "User not found" };
  return {
    title: `Send ${user.displayName ?? user.username} an anonymous message`,
    description: "Send an anonymous message. They'll never know it was you.",
  };
}

export default async function UserPage({ params }: PageProps) {
  const user = await prisma.user.findUnique({
    where: { username: params.username },
  });

  if (!user) notFound();

  const displayName = user.displayName ?? user.username;
  const initial = displayName[0].toUpperCase();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Profile */}
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
            {initial}
          </div>
          <h1 className="text-2xl font-bold text-white">{displayName}</h1>
          <p className="text-slate-400 text-sm mt-1">@{user.username}</p>
          {user.bio && (
            <p className="text-slate-300 text-sm mt-3 max-w-xs mx-auto">{user.bio}</p>
          )}
        </div>

        {/* Message form */}
        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
          <p className="text-white font-semibold text-center mb-5">
            Send me an anonymous message 👀
          </p>
          <SendMessageForm username={user.username} />
        </div>

        {/* Anonymity notice */}
        <p className="text-center text-slate-600 text-xs">
          🔒 Your identity is 100% anonymous. We never reveal who sent a message.
        </p>
      </div>
    </main>
  );
}
