import Reveal from "../components/Reveal";
import { SectionTitle, Squiggle } from "../components/Bits";
const facts = [
  ["currently", "learning Spring Boot"],
  ["coding in", "Java & JavaScript"],
  ["most used", "React"],
  ["brain activity", "solving DSA problems"],
  ["interests", "frontend + AI-powered products"],
];
export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 md:px-8 py-20">
      <SectionTitle no="01" sub="about">a little about me.</SectionTitle>
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 items-start">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed md:columns-1">
            <p className="first-letter:serif first-letter:float-left first-letter:text-8xl first-letter:leading-[.8] first-letter:pr-3 first-letter:pt-2 first-letter:text-rose">I'm a third-year B.Tech student specializing in Artificial Intelligence &amp; Machine Learning, but I love working at the intersection of design, development, and problem-solving.</p>
            <p>I enjoy building responsive interfaces, experimenting with AI-powered applications, exploring machine learning concepts, and solving DSA problems. Recently, I've also started diving deeper into Java and Spring Boot to understand backend development and build more complete applications.</p>
            <p className="serif text-3xl md:text-4xl leading-tight">I'm still learning, still experimenting, and always building something.</p>
            <Squiggle />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative bg-paper border border-ink rounded-lg p-6 pt-8 rotate-[1.5deg] shadow-paper" style={{ backgroundImage: "repeating-linear-gradient(transparent 0 31px, rgba(201,184,240,.5) 31px 32px)" }}>
            <span className="tape -top-3 left-8 rotate-[-6deg]" />
            <p className="hand text-3xl mb-2">fun facts / currently ✳</p>
            <dl>
              {facts.map(([k, v]) => (
                <div key={k} className="flex flex-wrap items-baseline gap-x-3 min-h-8 leading-8">
                  <dt className="mono text-rose-700 text-[#b4586a]">{k}:</dt><dd className="hand text-2xl">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
