"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatINR } from "@/lib/format";

export default function SetupWizardPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isDeploying, setIsDeploying] = useState(false);

  // Form State
  const [name, setName] = useState("Neural Nexus Meet-Up");
  const [headcount, setHeadcount] = useState(150);
  const [totalBudget, setTotalBudget] = useState(84000);
  const [foodCeiling, setFoodCeiling] = useState(45000);
  const [selectedVenue, setSelectedVenue] = useState("Hall A");
  const [venueCapacity, setVenueCapacity] = useState(200);
  const [selectedCaterer, setSelectedCaterer] = useState("Annapurna Caterers");
  const [pricePerPlate, setPricePerPlate] = useState(300);

  const initialFoodCommitment = headcount * pricePerPlate;
  const venueCommitment = 24000;
  const avCommitment = 15000;
  const totalCommitted = initialFoodCommitment + venueCommitment + avCommitment;
  const remainingBudget = totalBudget - totalCommitted;

  const handleDeploy = () => {
    setIsDeploying(true);
    setTimeout(() => {
      router.push("/app");
    }, 600);
  };

  return (
    <div className="min-h-screen p-6 max-w-3xl mx-auto flex flex-col justify-between">
      <header className="flex items-center justify-between border-b border-line-1 pb-4">
        <Link href="/app" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-observe/10 border border-observe/40 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-observe" />
          </div>
          <span className="font-display font-bold text-sm tracking-tight text-text-1">
            NexusPlan Setup Wizard
          </span>
        </Link>
        <span className="text-xs font-mono text-text-4">STEP {step} OF 3</span>
      </header>

      <main className="my-auto py-8">
        <div className="p-8 rounded-card border border-line-2 bg-bg-2 shadow-2xl space-y-6">
          {/* Step Stepper Header */}
          <div className="flex items-center justify-between border-b border-line-1 pb-4">
            {["1. Event Parameters", "2. Venue & Vendors", "3. Review & Deploy"].map((label, idx) => (
              <span
                key={label}
                className={`text-xs font-mono uppercase tracking-wider ${
                  step === idx + 1
                    ? "text-observe font-bold underline underline-offset-4 decoration-observe"
                    : step > idx + 1
                    ? "text-verify font-semibold"
                    : "text-text-4"
                }`}
              >
                {label}
              </span>
            ))}
          </div>

          {/* STEP 1: Event Parameters */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-display font-bold text-text-1">
                Event Parameters &amp; Targets
              </h2>
              <p className="text-xs text-text-3 font-sans">
                Set baseline capacity, headcount, and budget ceilings for your event operations.
              </p>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-xs font-mono text-text-3 uppercase block mb-1">
                    Event Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-sm bg-bg-4 border border-line-2 text-xs font-mono text-text-1 focus:outline-none focus:border-observe"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-mono text-text-3 uppercase block mb-1">
                      Planned Headcount
                    </label>
                    <input
                      type="number"
                      min={10}
                      max={500}
                      value={headcount}
                      onChange={(e) => setHeadcount(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-sm bg-bg-4 border border-line-2 text-xs font-mono text-text-1 focus:outline-none focus:border-observe"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-text-3 uppercase block mb-1">
                      Total Budget (₹)
                    </label>
                    <input
                      type="number"
                      step={1000}
                      value={totalBudget}
                      onChange={(e) => setTotalBudget(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-sm bg-bg-4 border border-line-2 text-xs font-mono text-text-1 focus:outline-none focus:border-observe"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-text-3 uppercase block mb-1">
                      Food Ceiling (₹)
                    </label>
                    <input
                      type="number"
                      step={1000}
                      value={foodCeiling}
                      onChange={(e) => setFoodCeiling(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-sm bg-bg-4 border border-line-2 text-xs font-mono text-text-1 focus:outline-none focus:border-observe"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Venue & Vendors */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-display font-bold text-text-1">
                Candidate Venues &amp; Caterers
              </h2>
              <p className="text-xs text-text-3 font-sans">
                Places API suggestions filtered by capacity and budget parameters.
              </p>

              <div className="space-y-4 pt-2">
                <div>
                  <label className="text-xs font-mono text-text-3 uppercase block mb-2">
                    Select Venue (Google Places)
                  </label>
                  <div className="space-y-2">
                    {[
                      { name: "Hall A", capacity: 200, address: "Campus Center Level 2", fit: "Ideal" },
                      { name: "Campus Seminar Hall B", capacity: 120, address: "West Wing Level 2", fit: "Tight" },
                      { name: "Student Center Forum", capacity: 150, address: "Student Hub Level 1", fit: "Exact" },
                    ].map((v) => (
                      <div
                        key={v.name}
                        onClick={() => {
                          setSelectedVenue(v.name);
                          setVenueCapacity(v.capacity);
                        }}
                        className={`p-3 rounded-sm border cursor-pointer transition-all flex items-center justify-between text-xs font-mono ${
                          selectedVenue === v.name
                            ? "border-observe bg-observe-bg/30 text-text-1"
                            : "border-line-1 bg-bg-1 text-text-3 hover:border-line-2"
                        }`}
                      >
                        <div>
                          <span className="font-bold text-text-1">{v.name}</span>
                          <span className="text-text-4 ml-2">({v.address})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>Cap: {v.capacity}</span>
                          <span className="text-observe font-semibold">{v.fit}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-text-3 uppercase block mb-2">
                    Select Catering Partner
                  </label>
                  <div className="p-3 rounded-sm border border-observe bg-observe-bg/20 flex items-center justify-between text-xs font-mono">
                    <div>
                      <span className="font-bold text-text-1">{selectedCaterer}</span>
                      <span className="text-text-4 ml-2">(Min Order: 50 meals · Cutoff: 24h)</span>
                    </div>
                    <span className="text-verify font-bold">{formatINR(pricePerPlate)} / plate</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Review & Commit */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-display font-bold text-text-1">
                Review Initial Baseline Plan
              </h2>
              <p className="text-xs text-text-3 font-sans">
                Review committed allocations before writing the initial state to the state of record.
              </p>

              <div className="space-y-2 pt-2 text-xs font-mono">
                <div className="p-3 rounded-sm bg-bg-1 border border-line-1 flex items-center justify-between">
                  <span className="text-text-3">Event &amp; Venue</span>
                  <span className="text-text-1 font-bold">{name} · {selectedVenue} (Cap: {venueCapacity})</span>
                </div>
                <div className="p-3 rounded-sm bg-bg-1 border border-line-1 flex items-center justify-between">
                  <span className="text-text-3">Food Commitment ({headcount} meals × {formatINR(pricePerPlate)})</span>
                  <span className="text-observe font-bold">{formatINR(initialFoodCommitment)}</span>
                </div>
                <div className="p-3 rounded-sm bg-bg-1 border border-line-1 flex items-center justify-between">
                  <span className="text-text-3">Venue &amp; AV Commitments</span>
                  <span className="text-text-2">{formatINR(venueCommitment + avCommitment)}</span>
                </div>
                <div className="p-3 rounded-sm bg-bg-4 border border-line-2 flex items-center justify-between font-bold">
                  <span className="text-text-1">Total Committed / Remaining Budget</span>
                  <span className={remainingBudget >= 0 ? "text-verify" : "text-danger"}>
                    {formatINR(totalCommitted)} / {formatINR(remainingBudget)} left
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Stepper Buttons */}
          <div className="flex items-center justify-between border-t border-line-1 pt-4">
            <button
              onClick={() => setStep((p) => Math.max(1, p - 1))}
              disabled={step === 1}
              className="px-4 py-2 rounded-sm bg-bg-3 text-text-3 hover:text-text-1 border border-line-2 text-xs font-mono disabled:opacity-40"
            >
              ← Back
            </button>

            {step < 3 ? (
              <button
                onClick={() => setStep((p) => Math.min(3, p + 1))}
                className="px-4 py-2 rounded-sm bg-observe text-bg-0 font-bold text-xs font-mono hover:bg-observe/90"
              >
                Next Step →
              </button>
            ) : (
              <button
                onClick={handleDeploy}
                disabled={isDeploying}
                className="px-5 py-2 rounded-sm bg-verify text-bg-0 font-bold text-xs font-mono hover:bg-verify/90 shadow-md"
              >
                {isDeploying ? "Deploying…" : "Deploy to Command Center ✓"}
              </button>
            )}
          </div>
        </div>
      </main>

      <footer className="text-center text-xs font-mono text-text-4">
        NexusPlan Event Configuration · Neural Nexus
      </footer>
    </div>
  );
}
