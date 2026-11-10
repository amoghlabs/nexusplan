export default function SetupWizardPage() {
  return (
    <div className="min-h-screen p-6 max-w-4xl mx-auto flex flex-col justify-center">
      <div className="p-8 rounded-card border border-line-2 bg-bg-2">
        <div className="text-xs font-mono text-observe uppercase tracking-widest mb-2">
          SETUP WIZARD (STRETCH)
        </div>
        <h1 className="text-2xl font-display font-bold text-text-1 mb-4">
          Configure Your Event
        </h1>
        <p className="text-text-3 text-sm">
          Setup wizard will guide initial event seed, budget parameters, and venue discovery.
        </p>
      </div>
    </div>
  );
}

