import { useEffect, useState } from "react";

export default function Masthead({ query, onQueryChange }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const dateStr = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 pt-8 pb-5 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-baseline gap-3">
            <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight text-ink">
              Dispatch
            </h1>
            <span className="hidden md:inline-block h-2 w-2 rounded-full bg-coral animate-pulse-soft" title="Live" />
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-widest text-muted font-medium">{dateStr}</p>
            <p className="text-xs text-muted mt-0.5">Edition · North America</p>
          </div>
        </div>

        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search today's stories…"
            className="w-full bg-white border border-hairline rounded-none px-4 py-2.5 text-sm placeholder:text-muted focus:outline-none focus:border-indigo transition-colors"
          />
          <svg
            className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0a7.5 7.5 0 10-10.6 0 7.5 7.5 0 0010.6 0z" />
          </svg>
        </div>
      </div>
    </header>
  );
}
