import { useState } from "react";
import { NAV_LINKS } from "../config.js";

export default function NavBar({ active, onSelect }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-ink text-paper">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex items-center justify-between h-12">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-coral" />
            <span className="text-xs uppercase tracking-widest font-semibold">Dispatch</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => onSelect(link.id)}
                className={
                  "text-xs uppercase tracking-wider font-medium transition-colors " +
                  (active === link.id ? "text-paper" : "text-paper/50 hover:text-paper/80")
                }
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            className="md:hidden text-paper/80 hover:text-paper"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <nav className="md:hidden flex flex-col pb-3 gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onSelect(link.id);
                  setOpen(false);
                }}
                className={
                  "text-left text-xs uppercase tracking-wider font-medium py-2 transition-colors " +
                  (active === link.id ? "text-paper" : "text-paper/50 hover:text-paper/80")
                }
              >
                {link.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
