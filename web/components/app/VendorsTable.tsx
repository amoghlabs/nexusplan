"use client";

import React, { useState } from "react";
import { VendorItem, simUpdateVendorPrice } from "@/lib/api";
import { formatINR } from "@/lib/format";

interface VendorsTableProps {
  vendors: VendorItem[];
  onVendorUpdated?: () => void;
  isLoading?: boolean;
}

export function VendorsTable({ vendors, onVendorUpdated, isLoading }: VendorsTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<number>(300);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStartEdit = (vendor: VendorItem) => {
    if (vendor.category === "catering" && vendor.price_per_plate) {
      setEditingId(vendor.id);
      setTempPrice(vendor.price_per_plate);
    }
  };

  const handleSave = async (vendorId: string) => {
    try {
      setIsUpdating(true);
      await simUpdateVendorPrice(vendorId, tempPrice);
      setEditingId(null);
      if (onVendorUpdated) onVendorUpdated();
    } catch (err) {
      console.error("Failed to update vendor price", err);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="p-6 rounded-card border border-line-2 bg-bg-2">
      <div className="flex items-center justify-between border-b border-line-1 pb-3 mb-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-text-3">
            VENDORS & COMMITMENTS
          </div>
          <div className="text-xs text-text-4 font-sans mt-0.5">
            Inline edit caterer price triggers dynamic closed-loop budget replan
          </div>
        </div>
        <span className="text-xs font-mono text-observe">Synced with Sheet</span>
      </div>

      <div className="overflow-x-auto">
        {isLoading ? (
          <div className="py-10 text-center text-xs font-mono text-text-4" aria-live="polite" aria-busy="true">
            <span className="animate-pulse">Loading vendors…</span>
          </div>
        ) : vendors.length === 0 ? (
          <div className="py-10 text-center text-xs font-mono text-text-4">
            No vendor commitments recorded yet. Run a loop replay to populate.
          </div>
        ) : (
        <table className="w-full text-left text-xs font-mono" aria-label="Vendor commitments">
          <thead>
            <tr className="border-b border-line-1 text-text-4 uppercase tracking-wider">
              <th scope="col" className="py-2.5 px-3">Vendor / Role</th>
              <th scope="col" className="py-2.5 px-3">Price / Plate</th>
              <th scope="col" className="py-2.5 px-3">Min Order</th>
              <th scope="col" className="py-2.5 px-3">Change Cutoff</th>
              <th scope="col" className="py-2.5 px-3">Notified Qty</th>
              <th scope="col" className="py-2.5 px-3">Status</th>
              <th scope="col" className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-1 text-text-2">
            {vendors.map((vendor) => {
              const isEditing = editingId === vendor.id;

              return (
                <tr key={vendor.id} className="hover:bg-bg-1/50 transition-colors">
                  <td className="py-3 px-3">
                    <div className="font-semibold text-text-1">{vendor.name}</div>
                    <div className="text-[11px] text-text-4 capitalize">{vendor.category}</div>
                  </td>

                  <td className="py-3 px-3">
                    {isEditing ? (
                      <input
                        type="number"
                        min={50}
                        max={1000}
                        value={tempPrice}
                        onChange={(e) => setTempPrice(Number(e.target.value))}
                        className="w-20 px-2 py-1 rounded-sm bg-bg-4 border border-line-3 text-text-1 font-mono text-xs focus:outline-none focus:border-observe"
                        disabled={isUpdating}
                      />
                    ) : vendor.price_per_plate ? (
                      <span className="text-text-1 font-bold">{formatINR(vendor.price_per_plate)}</span>
                    ) : (
                      <span className="text-text-4">—</span>
                    )}
                  </td>

                  <td className="py-3 px-3">
                    {vendor.min_order ? `${vendor.min_order} meals` : "—"}
                  </td>

                  <td className="py-3 px-3">
                    {vendor.change_cutoff_hours ? `${vendor.change_cutoff_hours}h` : "—"}
                  </td>

                  <td className="py-3 px-3">
                    {vendor.last_notified_qty ? `${vendor.last_notified_qty} meals` : "—"}
                  </td>

                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-pill text-[10px] uppercase font-bold bg-verify-bg text-verify border border-line-2">
                      {vendor.status}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-right">
                    {vendor.category === "catering" && (
                      isEditing ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleSave(vendor.id)}
                            disabled={isUpdating}
                            data-compact
                            aria-label={`Save price for ${vendor.name}`}
                            className="px-2 py-1 rounded-sm bg-observe-bg text-observe border border-line-2 hover:bg-bg-3 font-semibold"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            disabled={isUpdating}
                            data-compact
                            aria-label="Cancel edit"
                            className="px-2 py-1 rounded-sm bg-bg-4 text-text-4 hover:text-text-2"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleStartEdit(vendor)}
                          data-compact
                          aria-label={`Edit price for ${vendor.name}`}
                          className="px-2.5 py-1 rounded-sm bg-bg-3 text-text-3 hover:text-text-1 border border-line-2 transition-colors"
                        >
                          Edit Price
                        </button>
                      )
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        )}
      </div>
    </div>
  );
}
