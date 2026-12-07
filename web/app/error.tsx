"use client";

import React from "react";
import { Button, ButtonLink, PaperCard, Tag } from "@/components/kit";

export default function AppErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-sun flex items-center justify-center p-6">
      <PaperCard tint="paper" shadow="hero" padding="lg" className="max-w-md w-full text-center space-y-4">
        <Tag variant="tomato">SOMETHING WENT WRONG</Tag>
        <h1 className="font-display text-3xl text-ink">Page hit an unexpected error</h1>
        <p className="font-sans text-[1.125rem] text-ink leading-relaxed">
          {error.message || "The page could not finish rendering. Try reloading or return home."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button variant="primary" size="md" onClick={reset}>
            Try again
          </Button>
          <ButtonLink href="/" variant="secondary" size="md">
            Return Home
          </ButtonLink>
        </div>
      </PaperCard>
    </div>
  );
}
