import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RSVP Invitation — Campus Meet-Up · NexusPlan",
  description: "Confirm guest attendance for the Campus Meet-Up event managed by NexusPlan.",
};

export default function RsvpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
