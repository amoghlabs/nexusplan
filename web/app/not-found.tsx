import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="text-sm font-mono text-danger uppercase tracking-widest mb-2">
        404 / NOT FOUND
      </div>
      <h1 className="text-4xl font-display font-bold text-text-1 mb-4">
        Page Not Found
      </h1>
      <p className="text-text-3 max-w-md mb-6 font-sans">
        The requested resource is not available or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-pill bg-bg-2 border border-line-2 text-text-1 hover:bg-bg-3 transition-colors text-sm font-medium"
      >
        Return to Home
      </Link>
    </div>
  );
}

