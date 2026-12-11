"use client";

import React, { useState } from "react";
import { VendorItem, simUpdateVendorPrice } from "@/lib/api";
import { formatINR } from "@/lib/format";
import { Button, HandRule, PaperCard, Tag } from "@/components/kit";

interface VendorsTableProps {
  vendors: VendorItem[];
  onVendorUpdated?: () => void;
  isLoading?: boolean;
  isSandbox: boolean;
}

export function VendorsTable({ vendors, onVendorUpdated, isLoading, isSandbox }: VendorsTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<number>(300);
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleStartEdit = (vendor: VendorItem) => {
    if (vendor.category === "catering" && vendor.price_per_plate) {
      setEditingId(vendor.id);
      setTempPrice(vendor.price_per_plate);
      setErrorMsg(null);
    }
  };

  const handleSave = async (vendorId: string) => {
    try {
      setIsUpdating(true);
      setErrorMsg(null);
      await simUpdateVendorPrice(vendorId, tempPrice);
      setEditingId(null);
      if (onVendorUpdated) onVendorUpdated();
    } catch {
      setErrorMsg("Price change could not be applied. Check the API connection and try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <PaperCard tint="paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-3 mb-4">
        <div>
          <Tag variant="ink" className="mb-1.5">
            VENDORS &amp; COMMITMENTS
          </Tag>
          <p className="font-sans text-[1rem] text-ink-2">
            {isSandbox
              ? "Edit the sample caterer price to trigger a sandbox budget replan."
              : "Live vendor commitments are read-only in this dashboard."}
          </p>
        </div>
        <Tag variant={isUpdating ? "sun" : isSandbox ? "mint" : "sky"}>
          {isUpdating ? "Replanning…" : isSandbox ? "Sample State" : "Live · Read Only"}
        </Tag>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-4 p-3 rounded-sm bg-tint-butter border-2 border-ink font-sans text-[1rem] font-bold text-ink"
        >
          {errorMsg}
        </div>
      )}

      <div className="overflow-x-auto">
        {isLoading ? (
          <div
            className="py-10 text-center font-sans text-[1.125rem] text-ink-2"
            aria-live="polite"
            aria-busy="true"
          >
            Loading vendor commitments…
          </div>
        ) : vendors.length === 0 ? (
          <div className="py-10 text-center font-sans text-[1.125rem] text-ink-2">
            No vendors yet. Add one or run the demo and the agent will price it in.
          </div>
        ) : (
          <table className="w-full text-left" aria-label="Vendor commitments">
            <thead>
              <tr className="border-b-2 border-ink font-mono font-bold text-[0.875rem] uppercase tracking-[0.06em] text-ink">
                <th scope="col" className="py-3 px-3">
                  Vendor / Role
                </th>
                <th scope="col" className="py-3 px-3">
                  Price / Plate
                </th>
                <th scope="col" className="py-3 px-3">
                  Min Order
                </th>
                <th scope="col" className="py-3 px-3">
                  Change Cutoff
                </th>
                <th scope="col" className="py-3 px-3">
                  Notified Qty
                </th>
                <th scope="col" className="py-3 px-3">
                  Status
                </th>
                <th scope="col" className="py-3 px-3 text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-dashed divide-ink-2/35 font-sans text-[1rem] text-ink">
              {vendors.map((vendor) => {
                const isEditing = editingId === vendor.id;

                return (
                  <tr
                    key={vendor.id}
                    className={
                      isUpdating && isEditing
                        ? "bg-sun/40 transition-colors"
                        : "hover:bg-tint-butter/40 transition-colors"
                    }
                  >
                    <td className="py-3.5 px-3">
                      <div className="font-bold text-[1.0625rem] text-ink">{vendor.name}</div>
                      <div className="font-mono text-[0.875rem] text-ink-2 capitalize">
                        {vendor.category}
                      </div>
                    </td>

                    <td className="py-3.5 px-3 font-mono font-bold tabular-nums">
                      {isEditing ? (
                        <input
                          type="number"
                          min={50}
                          max={1000}
                          value={tempPrice}
                          onChange={(e) => setTempPrice(Number(e.target.value))}
                          aria-label={`Price per plate for ${vendor.name}`}
                          className="w-28 px-3 py-2 rounded-sm bg-paper border-2 border-ink text-ink font-mono font-bold text-[1rem]"
                          disabled={isUpdating}
                        />
                      ) : vendor.price_per_plate ? (
                        <span className="border-b-2 border-dashed border-ink pb-0.5">
                          {formatINR(vendor.price_per_plate)}
                        </span>
                      ) : (
                        <span className="text-ink-2">—</span>
                      )}
                    </td>

                    <td className="py-3.5 px-3 font-mono text-[0.9375rem]">
                      {vendor.min_order ? `${vendor.min_order} meals` : "—"}
                    </td>

                    <td className="py-3.5 px-3 font-mono text-[0.9375rem]">
                      {vendor.change_cutoff_hours ? `${vendor.change_cutoff_hours}h` : "—"}
                    </td>

                    <td className="py-3.5 px-3 font-mono text-[0.9375rem]">
                      {vendor.last_notified_qty ? `${vendor.last_notified_qty} meals` : "—"}
                    </td>

                    <td className="py-3.5 px-3">
                      <Tag variant="mint">{vendor.status}</Tag>
                    </td>

                    <td className="py-3.5 px-3 text-right">
                      {isSandbox && vendor.category === "catering" &&
                        (isEditing ? (
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handleSave(vendor.id)}
                              disabled={isUpdating}
                              aria-label={`Save price for ${vendor.name}`}
                            >
                              Save
                            </Button>
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => setEditingId(null)}
                              disabled={isUpdating}
                              aria-label="Cancel edit"
                            >
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleStartEdit(vendor)}
                            aria-label={`Edit price for ${vendor.name}`}
                          >
                            Edit Price
                          </Button>
                        ))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      <HandRule variant="dashed" className="mt-3 mb-0" />
    </PaperCard>
  );
}

