import Reveal from "../components/Reveal";
import { SectionTitle } from "../components/Bits";
const items = [
  { date: "July 2026", org: "Tata Group — Data Visualization Virtual Experience", sub: "Forage", color: "bg-butter", pts: ["Built interactive Power BI dashboards to analyze sales, customer, and business KPIs.", "Performed data cleaning and transformation using Power Query.", "Presented insights through business recommendations and data storytelling."] },
  { date: "July 2026", org: "IBM SkillsBuild — AICTE — CSRBOX", sub: "Generative AI & Cloud Virtual Internship", color: "bg-lilac", pts: ["Built AI-powered applications using IBM foundation models and Generative AI tools.", "Worked with prompt engineering, LLMs, and cloud-native application concepts.", "Explored IBM Cloud services and AI integration workflows."] },
];
export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-5 md:px-8 py-20">
      <SectionTitle no="03" sub="experience">where i've <em>learned.</em></SectionTitle>
      <ol className="relative border-l-2 border-dashed border-ink/40 ml-3 space-y-12">
        {items.map((it) => (
          <li key={it.org} className="pl-8 md:pl-12 relative">
            <span className={`absolute -left-[11px] top-1 h-5 w-5 rounded-full border-2 border-ink ${it.color}`} />
            <Reveal>
              <span className={`mono inline-block ${it.color} border border-ink/70 px-3 py-1 -rotate-2`}>{it.date}</span>
              <h3 className="serif text-3xl md:text-4xl mt-3 leading-tight">{it.org}</h3>
              <p className="mono text-ink-soft mt-1">{it.sub}</p>
              <ul className="mt-4 space-y-2 max-w-2xl">{it.pts.map((p) => <li key={p} className="flex gap-2"><span className="text-rose">✳</span>{p}</li>)}</ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
