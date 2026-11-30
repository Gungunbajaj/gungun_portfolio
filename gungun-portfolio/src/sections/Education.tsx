import Reveal from "../components/Reveal";
import { SectionTitle } from "../components/Bits";
export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-7xl px-5 md:px-8 py-20">
      <SectionTitle no="05" sub="education">the <em>classroom</em> part.</SectionTitle>
      <div className="grid md:grid-cols-[1.4fr_1fr] gap-8">
        <Reveal>
          <div className="relative border border-ink bg-paper p-7 md:p-10 h-full">
            <span className="mono absolute top-4 right-5 text-ink-soft">2024–2028</span>
            <p className="mono text-ink-soft">B.Tech</p>
            <h3 className="serif text-4xl md:text-5xl leading-tight mt-2">Vivekananda Institute of Professional Studies – Technical Campus</h3>
            <p className="mt-4 text-lg">B.Tech in Artificial Intelligence &amp; Machine Learning · GGSIPU</p>
            <p className="mt-8 inline-flex items-baseline gap-3 bg-lilac border border-ink/70 rounded-full px-5 py-2"><span className="mono">CGPA</span><span className="serif text-3xl">8.6 / 10</span></p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="border border-ink bg-butter/60 rounded-lg p-7 md:p-8 h-full -rotate-1">
            <p className="mono text-ink-soft">school</p>
            <h3 className="serif text-3xl md:text-4xl leading-tight mt-2">Sri Guru Nanak Public School</h3>
            <dl className="mt-6 space-y-3">
              <div className="flex justify-between border-b border-dashed border-ink/40 pb-2"><dt>Class XII</dt><dd className="serif text-3xl">93%</dd></div>
              <div className="flex justify-between border-b border-dashed border-ink/40 pb-2"><dt>Class X</dt><dd className="serif text-3xl">89.4%</dd></div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
