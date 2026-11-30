import { LINKS } from "../data";
import { Sparkle } from "../components/Bits";
export default function Contact() {
  const b = [["Email me", LINKS.email, "btn-ink"], ["LinkedIn", LINKS.linkedin, "bg-lilac"], ["GitHub", LINKS.github, "bg-butter"], ["LeetCode", LINKS.leetcode, "bg-rose"]];
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 md:px-8 pt-24 pb-10 text-center relative">
      <Sparkle className="absolute top-16 left-[8%] floaty hidden md:block" size={34} color="#E8A6A6" />
      <Sparkle className="absolute top-40 right-[10%] floaty hidden md:block" size={26} color="#C9B8F0" />
      <p className="mono text-ink-soft mb-5">07 — contact</p>
      <h2 className="serif text-5xl sm:text-7xl lg:text-8xl leading-[.95]">have something <em className="bg-butter px-2 rounded-md">cool</em> in mind?<br />let's build it.</h2>
      <p className="mt-8 max-w-2xl mx-auto text-lg text-ink-soft">I'm actively looking for internship opportunities and entry-level roles where I can learn, contribute, and build meaningful products.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {b.map(([l, h, c]) => <a key={l} href={h} target={l === "Email me" ? undefined : "_blank"} rel="noreferrer" className={`btn ${c}`}>{l} ↗</a>)}
      </div>
      <footer className="mt-24 pt-6 border-t border-ink/20 flex flex-col sm:flex-row justify-between gap-2 mono text-ink-soft">
        <span>made with curiosity &amp; too many tabs open ♡</span><span>Gungun Bajaj · 2026</span>
      </footer>
    </section>
  );
}
