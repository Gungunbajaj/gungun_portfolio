import Reveal from "../components/Reveal";
import { SectionTitle, Star } from "../components/Bits";
const items = [
  ["200+", "Solved 200+ DSA problems across LeetCode and coding platforms.", "bg-butter", "-1.5deg", "milestone"],
  ["PY", "Infosys Springboard — Python Programming Certification.", "bg-lilac", "1deg", "certification"],
  ["NE", "Nestlé — Resilience Workshop Certification.", "bg-rose", "-.8deg", "certification"],
];
export default function Achievements() {
  return (
    <section id="achievements" className="bg-ink/[.04] border-y border-ink/15">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-20">
        <SectionTitle no="06" sub="achievements & certifications">little <em>trophies.</em></SectionTitle>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map(([big, text, c, r, kind], i) => (
            <Reveal key={text} delay={i * 0.08}>
              <div className={`${c} relative border-2 border-ink rounded-lg p-6 min-h-[220px] flex flex-col shadow-paper lift`} style={{ rotate: r, ["--hr" as string]: "0deg" }}>
                <Star className="absolute -top-4 -right-3" size={34} fill="#F7F3EA" />
                <span className="mono">{kind}</span>
                <span className="serif text-6xl my-3">{big}</span>
                <p className="mt-auto">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
