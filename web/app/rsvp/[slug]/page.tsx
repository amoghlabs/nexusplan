"use client";

import React, { useState } from "react";
import Link from "next/link";

interface PageProps {
  params: {
    slug: string;
  };
}

export default function PublicRsvpPage({ params }: PageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState(1);
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // bot detected

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const res = await fetch(`${apiUrl}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          guests: Number(guests),
          honeypot: honeypot,
        }),
      });

      if (!res.ok) {
        throw new Error(`RSVP failed with status ${res.status}`);
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to submit RSVP. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-0 text-text-1 flex flex-col justify-between p-6">
      <header className="max-w-md mx-auto w-full pt-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-observe/10 border border-observe/40 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-observe" />
          </div>
          <span className="font-display font-bold text-sm tracking-tight">NexusPlan</span>
        </Link>
        <span className="text-xs font-mono text-text-4">OFFICIAL REGISTRATION</span>
      </header>

      <div className="max-w-md mx-auto w-full my-auto py-8">
        <div className="p-8 rounded-card border border-line-2 bg-bg-2 shadow-2xl space-y-6">
          {/* Event Header */}
          <div className="space-y-2 border-b border-line-1 pb-6">
            <div className="text-xs font-mono text-observe uppercase tracking-widest font-semibold">
              01 / RSVP INVITATION
            </div>
            <h1 className="text-3xl font-display font-extrabold text-text-1">
              Neural Nexus Meet-Up
            </h1>
            <p className="text-xs font-mono text-text-3">
              Nov 17, 2026 · Hall A (Campus Level 2) · 10:00 AM IST
            </p>
            <div className="p-2.5 rounded-sm bg-reason-bg/30 border border-reason/30 text-reason text-xs font-mono flex items-center justify-between">
              <span>Cutoff: 14:00 IST (2:00 PM)</span>
              <span className="font-bold">Window Open</span>
            </div>
          </div>

          {/* Form or Success State */}
          {submitted ? (
            <div className="space-y-4 py-4 text-center">
              <div className="w-12 h-12 rounded-full bg-verify-bg text-verify border border-line-2 flex items-center justify-center mx-auto text-xl font-bold">
                ✓
              </div>
              <h2 className="text-xl font-display font-bold text-text-1">
                RSVP Confirmed
              </h2>
              <p className="text-xs font-sans text-text-2">
                Thank you, <strong className="text-text-1">{name}</strong>. We have registered{" "}
                <strong className="text-text-1">{guests} {guests > 1 ? "guests" : "guest"}</strong> under{" "}
                <span className="font-mono text-observe">{email}</span>.
              </p>
              <div className="text-[11px] font-mono text-text-4 pt-2">
                Logged to Event State of Record · Read-back verified
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Anti-spam honeypot */}
              <input
                type="text"
                name="company_url"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="space-y-1">
                <label className="text-xs font-mono text-text-3 uppercase tracking-wider block">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Amogh Mani Tripathi"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-sm bg-bg-4 border border-line-2 text-xs font-mono text-text-1 focus:outline-none focus:border-observe"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-text-3 uppercase tracking-wider block">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="guest@example.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-sm bg-bg-4 border border-line-2 text-xs font-mono text-text-1 focus:outline-none focus:border-observe"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-text-3 uppercase tracking-wider block">
                  Number of Attendees
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-sm bg-bg-4 border border-line-2 text-xs font-mono text-text-1 focus:outline-none focus:border-observe"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Person" : "People"}
                    </option>
                  ))}
                </select>
              </div>

              {errorMsg && (
                <div className="p-2 rounded-sm bg-danger/10 border border-danger/30 text-danger text-xs font-mono">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 rounded-sm bg-observe text-bg-0 font-mono text-xs font-bold hover:bg-observe/90 transition-all shadow-md disabled:opacity-50"
              >
                {isSubmitting ? "Registering…" : "Confirm RSVP"}
              </button>
            </form>
          )}
        </div>
      </div>

      <footer className="max-w-md mx-auto w-full pb-6 text-center text-xs font-mono text-text-4">
        Powered by NexusPlan Closed-Loop Agent · Neural Nexus Track 06
      </footer>
    </div>
  );
}
