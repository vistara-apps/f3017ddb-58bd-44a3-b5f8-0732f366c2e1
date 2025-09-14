export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center cyberpunk-bg">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-neon-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-text-primary-dark mb-2">
          Loading ChronoSculpt
        </h2>
        <p className="text-text-primary-dark/70">
          Preparing your AR experience...
        </p>
      </div>
    </div>
  );
}
