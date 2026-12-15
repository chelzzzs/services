import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-neutral-50 text-neutral-900">
      <h1 className="text-4xl font-semibold">servicos</h1>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded-lg bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-700"
      >
        Cliques: {count}
      </button>
    </main>
  );
}
