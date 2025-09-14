'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center cyberpunk-bg p-4">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4 text-neon-pink">⚠️</div>
        <h2 className="text-2xl font-bold text-text-primary-dark mb-4">
          Something went wrong!
        </h2>
        <p className="text-text-primary-dark/70 mb-6">
          We encountered an error while loading ChronoSculpt. Please try again.
        </p>
        <button
          onClick={reset}
          className="bg-neon-blue/20 text-neon-blue border border-neon-blue/40 px-6 py-3 rounded-md hover:bg-neon-blue/30 transition-colors font-medium"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
