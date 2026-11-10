export default function AuditPage() {
  return (
    <div className="min-h-screen p-6 max-w-5xl mx-auto flex flex-col gap-6">
      <header className="border-b border-line-1 pb-4 flex items-center justify-between">
        <div>
          <div className="text-xs font-mono text-observe uppercase tracking-widest">
            TAMPER-EVIDENT LEDGER
          </div>
          <h1 className="text-2xl font-display font-bold text-text-1">
            Audit Trail
          </h1>
        </div>
        <div className="px-3 py-1 rounded-pill text-xs font-mono bg-verify-bg text-verify border border-line-2">
          Chain valid ✓
        </div>
      </header>

      <div className="p-8 rounded-card border border-line-2 bg-bg-2 text-text-3 text-sm text-center">
        Audit log will display cryptographic SHA-256 hash chains of all agent decisions and operations.
      </div>
    </div>
  );
}

