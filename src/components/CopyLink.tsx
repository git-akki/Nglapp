"use client";

import { useState } from "react";

export default function CopyLink({ link }: { link: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex gap-2">
      <input
        readOnly
        value={link}
        className="flex-1 bg-slate-900/70 border border-slate-600 rounded-xl px-4 py-2.5 text-slate-300 text-sm outline-none truncate"
      />
      <button
        onClick={handleCopy}
        className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
          copied
            ? "bg-green-600 text-white"
            : "bg-purple-600 hover:bg-purple-500 text-white"
        }`}
      >
        {copied ? "Copied!" : "Copy link"}
      </button>
    </div>
  );
}
