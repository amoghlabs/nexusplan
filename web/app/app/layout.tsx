import type { Metadata } from "next";
import "./command-center.css";

export const metadata: Metadata = {
  title: "Command Center — NexusPlan",
  description:
    "Event desk for the NexusPlan closed-loop agent: Observe, Reason, Act, and Verify in sandbox mode.",
};

export default function CommandCenterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
