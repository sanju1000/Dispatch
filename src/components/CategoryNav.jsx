import { CATEGORIES } from "../config.js";

export default function CategoryNav({ active, onSelect }) {
  return (
    <nav className="border-b border-hairline sticky top-0 bg-paper/95 backdrop-blur z-10">
      <div className="max-w-6xl mx-auto px-5 flex gap-1 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={
              "whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors " +
              (active === c.id
                ? "border-indigo text-indigo"
                : "border-transparent text-muted hover:text-ink")
            }
          >
            {c.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
