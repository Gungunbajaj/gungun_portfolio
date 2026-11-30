import Reveal from "../components/Reveal";
import { SectionTitle, Tag } from "../components/Bits";
import { skills } from "../data";
export default function Skills() {
  return (
    <section id="skills" className="bg-ink/[.04] border-y border-ink/15">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-20">
        <SectionTitle no="04" sub="skills map">my little <em>toolbox.</em></SectionTitle>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className={`${s.color} border border-ink rounded-lg p-5 shadow-paper lift ${i % 3 === 1 ? "lg:mt-8" : ""}`} style={{ rotate: s.rot, ["--hr" as string]: "0deg" }}>
                <h3 className="mono text-[.72rem] border-b border-ink/40 pb-2 mb-4">{s.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {s.items.map((t) => <li key={t}><Tag className="bg-paper normal-case !text-[.72rem]">{t}</Tag></li>)}
                </ul>
                {s.note && <p className="hand text-2xl mt-4 leading-6">↳ {s.note}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
