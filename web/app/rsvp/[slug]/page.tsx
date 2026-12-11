"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button, HandRule, PaperCard, Stamp, Tag } from "@/components/kit";
import { getApiBaseUrl } from "@/lib/env";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function PublicRsvpPage({ params }: PageProps) {
  const { slug } = React.use(params);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState(1);
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const apiUrl = getApiBaseUrl();
      if (!apiUrl) {
        throw new Error("Backend API is offline in static preview mode.");
      }
      const res = await fetch(`${apiUrl}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          guests: Number(guests),
          honeypot,
        }),
      });

      if (!res.ok) {
        throw new Error(`RSVP failed with status ${res.status}`);
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to submit RSVP. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-sun py-8 px-4 flex flex-col justify-between gap-8">
      <header className="max-w-lg mx-auto w-full flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="inline-flex items-center gap-1.5">
          <span className="font-display text-xl text-ink tracking-tight">Nexus</span>
          <span className="font-display text-xl bg-violet text-paper px-2 py-0.5 border-2 border-ink shadow-[2px_2px_0_var(--ink)] -rotate-1">
            Plan
          </span>
        </Link>
        <Tag variant="paper">RSVP INVITATION · {slug.toUpperCase()}</Tag>
      </header>

      <div className="max-w-lg mx-auto w-full my-auto">
        <PaperCard
          tint="paper"
          shadow="hero"
          padding="lg"
          tapes={[
            { position: "top-left", color: "yellow", rotate: -7 },
            { position: "top-right", color: "pink", rotate: 6 },
          ]}
          className="space-y-6"
        >
          <div className="space-y-2 border-b-2 border-ink pb-5">
            <Tag variant="mint" className="mb-2">
              01 / GUEST INVITATION
            </Tag>
            <h1 className="font-display text-3xl sm:text-4xl text-ink">Campus Meet-Up</h1>
            <p className="font-sans text-[1rem] text-ink-2">
              Nov 17, 2026 · Hall A (Campus Level 2) · 10:00 AM IST
            </p>
            <div className="p-3 rounded-sm bg-tint-butter border-2 border-ink flex flex-wrap items-center justify-between gap-2 font-mono font-bold text-[0.875rem] text-ink">
              <span>Cutoff: 14:00 IST (2:00 PM)</span>
              <Tag variant="mint">Window Open</Tag>
            </div>
          </div>

          {submitted ? (
            <div className="space-y-4 py-4 text-center">
              <div className="flex justify-center">
                <Stamp tone="mint" rotate={-2}>
                  YOU ARE IN
                </Stamp>
              </div>
              <h2 className="font-display text-2xl text-ink">RSVP Confirmed</h2>
              <p className="font-sans text-[1.125rem] text-ink leading-relaxed">
                Thank you, <strong>{name}</strong>. We registered{" "}
                <strong>
                  {guests} {guests > 1 ? "guests" : "guest"}
                </strong>{" "}
                under <span className="font-mono font-bold">{email}</span>.
              </p>
              <HandRule />
              <p className="font-sans text-[1rem] text-ink-2">
                Recorded in the event ledger. Sandbox mode does not send real email.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="company_url"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                aria-hidden="true"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="space-y-1.5">
                <label
                  htmlFor="rsvp-name"
                  className="font-mono font-bold text-[0.875rem] text-ink uppercase block"
                >
                  Full Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-sm bg-paper border-2 border-ink font-sans text-[1rem] text-ink placeholder:text-ink-2"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rsvp-email"
                  className="font-mono font-bold text-[0.875rem] text-ink uppercase block"
                >
                  Email Address
                </label>
                <input
                  id="rsvp-email"
                  type="email"
                  required
                  placeholder="guest@example.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-sm bg-paper border-2 border-ink font-sans text-[1rem] text-ink placeholder:text-ink-2"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rsvp-guests"
                  className="font-mono font-bold text-[0.875rem] text-ink uppercase block"
                >
                  Number of Attendees
                </label>
                <select
                  id="rsvp-guests"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-sm bg-paper border-2 border-ink font-sans text-[1rem] text-ink"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Person" : "People"}
                    </option>
                  ))}
                </select>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-sm bg-tint-butter border-2 border-ink font-sans text-[1rem] font-bold text-ink"
                >
                  {errorMsg}
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Registering…" : "Confirm RSVP"}
              </Button>
            </form>
          )}
        </PaperCard>
      </div>

      <div className="max-w-lg mx-auto w-full text-center">
        <Tag variant="ink">Sandbox Demo · Track 06 — AI Event Planning Agent</Tag>
      </div>
    </div>
  );
}
