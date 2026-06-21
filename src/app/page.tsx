export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
      <div className="text-center px-6">
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight">
          StreamHub Premium
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-neutral-400 max-w-xl mx-auto">
          Stream premium content, anywhere, anytime.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button className="px-6 py-3 rounded-full bg-white text-neutral-950 font-medium hover:bg-neutral-200 transition-colors">
            Start Watching
          </button>
          <button className="px-6 py-3 rounded-full border border-neutral-700 text-white font-medium hover:bg-neutral-900 transition-colors">
            Browse Plans
          </button>
        </div>
      </div>
    </main>
  );
}
