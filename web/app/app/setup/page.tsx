"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatINR } from "@/lib/format";
import { Button, HandRule, PaperCard, Tag } from "@/components/kit";

export default function SetupWizardPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isDeploying, setIsDeploying] = useState(false);

  const [name, setName] = useState("Campus Meet-Up");
  const [headcount, setHeadcount] = useState(150);
  const [totalBudget, setTotalBudget] = useState(84000);
  const [foodCeiling, setFoodCeiling] = useState(45000);
  const [selectedVenue, setSelectedVenue] = useState("Hall A");
  const [venueCapacity, setVenueCapacity] = useState(200);
  const selectedCaterer = "Annapurna Caterers";
  const pricePerPlate = 300;

  const initialFoodCommitment = headcount * pricePerPlate;
  const venueCommitment = 24000;
  const avCommitment = 15000;
  const totalCommitted = initialFoodCommitment + venueCommitment + avCommitment;
  const remainingBudget = totalBudget - totalCommitted;

  const handleDeploy = () => {
    setIsDeploying(true);
    setTimeout(() => {
      router.push("/app");
    }, 500);
  };

  return (
    <div className="min-h-screen bg-mint py-8 px-4">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <PaperCard tint="paper" padding="sm">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/app" className="inline-flex items-center gap-2">
              <span className="font-display text-xl text-ink">Nexus</span>
              <span className="font-display text-xl bg-violet text-paper px-2 py-0.5 border-2 border-ink shadow-[2px_2px_0_var(--ink)] -rotate-1">
                Plan
              </span>
              <span className="font-sans font-bold text-[1.0625rem] text-ink ml-1">
                Setup Wizard
              </span>
            </Link>
            <Tag variant="sun">STEP {step} OF 3</Tag>
          </header>
        </PaperCard>

        <PaperCard
          tint="paper"
          shadow="hero"
          padding="lg"
          tapes={[{ position: "top-right", color: "yellow", rotate: 5 }]}
          className="space-y-6"
        >
          {/* Step Stepper Header */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b-2 border-ink pb-4">
            {["1. Event Parameters", "2. Venue & Vendors", "3. Review & Deploy"].map((label, idx) => (
              <div
                key={label}
                className={`px-3 py-2 border-2 border-ink rounded-sm font-mono font-bold text-[0.875rem] text-center ${
                  step === idx + 1
                    ? "bg-sun text-ink shadow-[2px_2px_0_var(--ink)]"
                    : step > idx + 1
                    ? "bg-mint text-ink"
                    : "bg-paper text-ink-2"
                }`}
              >
                {label}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <h1 className="font-display text-2xl sm:text-3xl text-ink">
                Event Parameters &amp; Targets
              </h1>
              <p className="font-sans text-[1.125rem] text-ink-2">
                Set baseline capacity, headcount, and budget ceilings for your event.
              </p>

              <div className="space-y-4 pt-2">
                <div>
                  <label
                    htmlFor="setup-event-name"
                    className="font-mono font-bold text-[0.875rem] text-ink uppercase block mb-1.5"
                  >
                    Event Name
                  </label>
                  <input
                    id="setup-event-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-sm bg-paper border-2 border-ink font-sans text-[1rem] text-ink"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="setup-headcount"
                      className="font-mono font-bold text-[0.875rem] text-ink uppercase block mb-1.5"
                    >
                      Planned Headcount
                    </label>
                    <input
                      id="setup-headcount"
                      type="number"
                      min={10}
                      max={500}
                      value={headcount}
                      onChange={(e) => setHeadcount(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-sm bg-paper border-2 border-ink font-mono font-bold text-[1rem] text-ink"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="setup-total-budget"
                      className="font-mono font-bold text-[0.875rem] text-ink uppercase block mb-1.5"
                    >
                      Total Budget (₹)
                    </label>
                    <input
                      id="setup-total-budget"
                      type="number"
                      step={1000}
                      value={totalBudget}
                      onChange={(e) => setTotalBudget(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-sm bg-paper border-2 border-ink font-mono font-bold text-[1rem] text-ink"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="setup-food-ceiling"
                      className="font-mono font-bold text-[0.875rem] text-ink uppercase block mb-1.5"
                    >
                      Food Ceiling (₹)
                    </label>
                    <input
                      id="setup-food-ceiling"
                      type="number"
                      step={1000}
                      value={foodCeiling}
                      onChange={(e) => setFoodCeiling(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-sm bg-paper border-2 border-ink font-mono font-bold text-[1rem] text-ink"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h1 className="font-display text-2xl sm:text-3xl text-ink">
                Candidate Venues &amp; Caterers
              </h1>
              <p className="font-sans text-[1.125rem] text-ink-2">
                Select venue capacity and vendor pricing rules.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  { name: "Hall A", capacity: 200, address: "Campus Center Level 2", fit: "Ideal" },
                  { name: "Campus Seminar Hall B", capacity: 120, address: "West Wing Level 2", fit: "Tight" },
                  { name: "Student Center Forum", capacity: 150, address: "Student Hub Level 1", fit: "Exact" },
                ].map((v) => {
                  const selected = selectedVenue === v.name;
                  return (
                    <button
                      key={v.name}
                      type="button"
                      onClick={() => {
                        setSelectedVenue(v.name);
                        setVenueCapacity(v.capacity);
                      }}
                      className={`w-full text-left p-3.5 min-h-[44px] rounded-sm border-2 border-ink flex flex-wrap items-center justify-between gap-2 ${
                        selected ? "bg-sun shadow-[2px_2px_0_var(--ink)]" : "bg-paper hover:bg-tint-butter/50"
                      }`}
                    >
                      <span className="font-sans text-[1rem] text-ink">
                        <strong>{v.name}</strong> ({v.address})
                      </span>
                      <Tag variant="mint">
                        Cap: {v.capacity} · {v.fit}
                      </Tag>
                    </button>
                  );
                })}

                <HandRule />

                <div className="p-3.5 rounded-sm border-2 border-ink bg-tint-mint/50 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-sans text-[1rem] text-ink">
                    <strong>{selectedCaterer}</strong> (Min 50 meals · 24h cutoff)
                  </span>
                  <Tag variant="sun">{formatINR(pricePerPlate)} / plate</Tag>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h1 className="font-display text-2xl sm:text-3xl text-ink">
                Review Initial Baseline Plan
              </h1>
              <p className="font-sans text-[1.125rem] text-ink-2">
                Review committed allocations before opening the Command Center.
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="p-3.5 rounded-sm bg-paper border-2 border-ink flex flex-wrap justify-between gap-2 font-sans text-[1rem]">
                  <span className="text-ink-2">Event &amp; Venue</span>
                  <strong className="text-ink">
                    {name} · {selectedVenue} (Cap: {venueCapacity})
                  </strong>
                </div>
                <div className="p-3.5 rounded-sm bg-paper border-2 border-ink flex flex-wrap justify-between gap-2 font-sans text-[1rem]">
                  <span className="text-ink-2">
                    Food Commitment ({headcount} × {formatINR(pricePerPlate)})
                  </span>
                  <strong className="font-mono text-ink">{formatINR(initialFoodCommitment)}</strong>
                </div>
                <div className="p-3.5 rounded-sm bg-paper border-2 border-ink flex flex-wrap justify-between gap-2 font-sans text-[1rem]">
                  <span className="text-ink-2">Venue &amp; AV Commitments</span>
                  <strong className="font-mono text-ink">
                    {formatINR(venueCommitment + avCommitment)}
                  </strong>
                </div>
                <div className="p-3.5 rounded-sm bg-tint-butter border-2 border-ink flex flex-wrap justify-between gap-2 font-sans text-[1rem] font-bold">
                  <span className="text-ink">Total Committed / Remaining Budget</span>
                  <span className="font-mono text-ink">
                    {formatINR(totalCommitted)} / {formatINR(remainingBudget)} left
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between border-t-2 border-ink pt-4">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setStep((p) => Math.max(1, p - 1))}
              disabled={step === 1}
            >
              ← Back
            </Button>

            {step < 3 ? (
              <Button variant="primary" size="md" onClick={() => setStep((p) => Math.min(3, p + 1))}>
                Next Step →
              </Button>
            ) : (
              <Button variant="mint" size="md" onClick={handleDeploy} disabled={isDeploying}>
                {isDeploying ? "Opening…" : "Open Command Center"}
              </Button>
            )}
          </div>
        </PaperCard>
      </div>
    </div>
  );
}
