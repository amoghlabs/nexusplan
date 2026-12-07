import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cryptographic Audit Trail — NexusPlan",
  description:
    "Tamper-evident SHA-256 hash chain verified client-side with Web Crypto SubtleCrypto.",
};

export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return children;
}
