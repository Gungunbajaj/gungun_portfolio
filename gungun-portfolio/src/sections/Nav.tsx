import { useState } from "react";
import { Star } from "../components/Bits";
const links = ["about", "projects", "experience", "skills", "contact"];
export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-ink/15">
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 font-serif text-xl tracking-wide">
          <Star size={20} className="spin-slow" /> GUNGUN BAJAJ
        </a>
        <span className="mono hidden xl:inline-flex items-center gap-2 rounded-full bg-butter px-3 py-1 border border-ink/70">
          <span className="h-2 w-2 rounded-full bg-ink blink" /> Open to internships &amp; opportunities
        </span>
        <nav className="hidden md:flex gap-7 text-sm" aria-label="Main">
          {links.map((l) => <a key={l} href={`#${l}`} className="navlink">{l}</a>)}
        </nav>
        <button className="md:hidden btn btn-sm" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>{open ? "close ✕" : "menu ✳"}</button>
      </div>
      {open && (
        <nav id="mnav" aria-label="Mobile" className="md:hidden border-t border-ink/15 bg-cream px-5 py-4 flex flex-col">
          <span className="mono bg-butter self-start rounded-full px-3 py-1 mb-2 border border-ink/70">Open to internships &amp; opportunities</span>
          {links.map((l) => <a key={l} href={`#${l}`} onClick={() => setOpen(false)} className="font-serif text-3xl py-2 border-b border-ink/10">{l}</a>)}
        </nav>
      )}
    </header>
  );
}
