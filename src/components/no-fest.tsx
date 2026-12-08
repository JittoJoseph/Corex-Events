/** Shown when no fest is selected in Studio → Website settings. */
export default function NoFest() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: "Audiowide, sans-serif" }}>
          COREX
        </h1>
        <p className="text-white/60">Something exciting is coming soon. Stay tuned!</p>
      </div>
    </main>
  );
}
