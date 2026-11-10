interface RsvpPageProps {
  params: {
    slug: string;
  };
}

export default function RsvpPage({ params }: RsvpPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md p-8 rounded-card border border-line-2 bg-bg-2 text-center">
        <div className="text-xs font-mono text-observe uppercase tracking-widest mb-2">
          RSVP PORTAL
        </div>
        <h1 className="text-2xl font-display font-bold text-text-1 mb-2">
          RSVP — Neural Nexus Meet-Up
        </h1>
        <p className="text-xs text-text-3 font-mono mb-6">Event: {params.slug}</p>
        
        <form className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-mono text-text-3 uppercase mb-1">Your Name</label>
            <input
              type="text"
              placeholder="e.g. Alex Chen"
              className="w-full px-4 py-2.5 rounded-sm bg-bg-1 border border-line-2 text-text-1 text-sm focus:outline-none focus:border-observe"
              disabled
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-text-3 uppercase mb-1">Email Address</label>
            <input
              type="email"
              placeholder="alex@example.org"
              className="w-full px-4 py-2.5 rounded-sm bg-bg-1 border border-line-2 text-text-1 text-sm focus:outline-none focus:border-observe"
              disabled
            />
          </div>
          <button
            type="button"
            className="w-full py-3 rounded-pill bg-text-1 text-bg-0 font-medium hover:bg-white transition-colors cursor-not-allowed opacity-80"
          >
            Count me in
          </button>
        </form>
      </div>
    </div>
  );
}

