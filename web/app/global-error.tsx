"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#FFC933] text-[#16213E] font-sans min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-[#FFFDF7] border-2 border-[#16213E] p-8 shadow-[6px_6px_0_#16213E] space-y-4 text-center">
          <div className="inline-block bg-[#FF4B3E] text-[#16213E] border-2 border-[#16213E] px-3 py-1 font-mono font-bold text-sm uppercase">
            APPLICATION ERROR
          </div>
          <h1 className="text-3xl font-bold">Could not load NexusPlan</h1>
          <p className="text-lg">
            {error.message || "An unexpected client error occurred."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="px-5 py-2.5 bg-[#FFC933] text-[#16213E] border-2 border-[#16213E] font-bold shadow-[4px_4px_0_#16213E]"
          >
            Reload application
          </button>
        </div>
      </body>
    </html>
  );
}
