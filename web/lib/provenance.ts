/**
 * Maps event state keys to Google Sheet cells and deep links
 * Reference: docs/SPEC.md §3
 */

export interface CellMapping {
  tab: string;
  cell: string;
  label: string;
}

export const CELL_REGISTRY: Record<string, CellMapping> = {
  catering_qty: { tab: "Event", cell: "B12", label: "Catering Quantity" },
  food_budget: { tab: "Event", cell: "B13", label: "Food Budget" },
  status: { tab: "Event", cell: "B14", label: "Event Status" },
  confirmed_rsvps: { tab: "Event", cell: "B5", label: "Confirmed Headcount" },
  venue_name: { tab: "Event", cell: "B3", label: "Venue Name" },
  venue_capacity: { tab: "Event", cell: "B4", label: "Venue Capacity" },
};

export function cellRef(key: string): string {
  const mapping = CELL_REGISTRY[key];
  if (!mapping) return "Event!A1";
  return `${mapping.tab}!${mapping.cell}`;
}

export function sheetDeepLink(sheetId: string, key: string, gid: string = "0"): string {
  const ref = cellRef(key);
  return `https://docs.google.com/spreadsheets/d/${sheetId}/edit#gid=${gid}&range=${ref.split("!")[1]}`;
}

