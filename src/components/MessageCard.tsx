"use client";

interface Message {
  id: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export default function MessageCard({
  message,
  onMarkRead,
}: {
  message: Message;
  onMarkRead: () => void;
}) {
  const date = new Date(message.createdAt);
  const formatted = date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={`bg-slate-800/50 border rounded-xl p-4 transition-colors ${
        message.isRead
          ? "border-slate-700/50"
          : "border-purple-700/60 bg-purple-900/10"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {!message.isRead && (
            <span className="w-2 h-2 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
          )}
          <p className="text-slate-200 text-sm leading-relaxed break-words">
            {message.content}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <span className="text-slate-600 text-xs whitespace-nowrap">{formatted}</span>
          {!message.isRead && (
            <button
              onClick={onMarkRead}
              className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
            >
              Mark read
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
