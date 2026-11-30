import Reveal from "../components/Reveal";
import { SectionTitle, Tag, Star } from "../components/Bits";
import { REPOS } from "../data";

const Window = ({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) => (
  <div className={`bg-paper border border-ink rounded-xl overflow-hidden shadow-soft ${className}`}>
    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-ink/20 bg-cream">
      <i className="h-2.5 w-2.5 rounded-full bg-rose" /><i className="h-2.5 w-2.5 rounded-full bg-butter" /><i className="h-2.5 w-2.5 rounded-full bg-lilac" />
      <span className="mono text-[.6rem] ml-2 text-ink-soft truncate">{title}</span>
    </div>
    {children}
  </div>
);

const Links = ({ href }: { href: string }) => (
  <div className="flex flex-wrap gap-3 mt-6">
    <a href={href} target="_blank" rel="noreferrer" className="btn btn-ink btn-sm">GitHub ↗</a>
    <span className="mono self-center text-ink-soft">live demo: coming soon</span>
  </div>
);
const Features = ({ items }: { items: string[] }) => (
  <ul className="mt-5 space-y-2 text-[.95rem]">
    {items.map((i) => <li key={i} className="flex gap-2"><span className="text-rose">✳</span>{i}</li>)}
  </ul>
);
const Stack = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-2 mt-5">{items.map((t) => <Tag key={t} className="bg-cream">{t}</Tag>)}</div>
);

export default function Projects() {
  return (
    <section id="projects" className="bg-ink/[.04] border-y border-ink/15">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-20">
        <SectionTitle no="02" sub="selected work">projects i've <em>built.</em></SectionTitle>

        {/* 01 featured */}
        <Reveal>
          <article className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-center mb-24">
            <div className="relative">
              <Star className="absolute -top-5 -left-3 z-10 floaty" size={40} />
              <Window title="ai-insights-hub / chat" className="lift -rotate-1">
                <div className="grid grid-cols-[34%_1fr] min-h-[300px] sm:min-h-[360px]">
                  <div className="border-r border-ink/15 p-3 bg-cream space-y-2">
                    <p className="mono text-[.58rem] text-ink-soft">uploaded files</p>
                    {[["report.pdf", "bg-rose"], ["deck.pptx", "bg-butter"], ["sales.xlsx", "bg-lilac"], ["notes.docx", "bg-lilac"], ["chart.png", "bg-butter"]].map(([f, c]) => (
                      <div key={f} className="flex items-center gap-2 text-xs border border-ink/20 rounded-md bg-paper px-2 py-1.5"><i className={`h-3 w-3 rounded-sm ${c}`} />{f}</div>
                    ))}
                  </div>
                  <div className="p-4 flex flex-col gap-3 text-sm">
                    <div className="self-end bg-lilac rounded-2xl rounded-br-sm px-3 py-2 max-w-[85%]">Summarise the key risks across these files.</div>
                    <div className="bg-cream border border-ink/15 rounded-2xl rounded-bl-sm px-3 py-2 max-w-[90%]">1. Revenue concentrated in two regions…<br />2. Timeline slips noted in deck slide 6…<span className="blink">▍</span></div>
                    <p className="mono text-[.58rem] text-ink-soft">● streaming via server-sent events</p>
                    <div className="mt-auto border border-ink/30 rounded-full px-3 py-2 text-ink-soft text-xs">Ask anything about your files…</div>
                  </div>
                </div>
              </Window>
              <div className="hand absolute -bottom-6 right-2 text-2xl rotate-[-3deg] bg-butter px-3 py-1 shadow-soft hidden sm:block">featured ✳</div>
            </div>
            <div>
              <p className="mono text-ink-soft">project 01 · full-stack development / AI</p>
              <h3 className="serif text-5xl md:text-6xl leading-none mt-2">AI Insights Hub</h3>
              <p className="mt-4 text-lg text-ink-soft">An AI-powered platform that lets users interact with multiple file formats and get intelligent insights.</p>
              <Features items={["Supports PDFs, DOCX, PPTX, spreadsheets, and images.", "Integrated Claude API.", "Implemented real-time streaming responses using Server-Sent Events.", "Containerized the application with Docker.", "Deployed on AWS."]} />
              <Stack items={["React", "Node.js", "Express.js", "Docker", "AWS", "Claude API"]} />
              <Links href={REPOS.insights} />
            </div>
          </article>
        </Reveal>

        {/* 02 */}
        <Reveal>
          <article className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12 items-center mb-24">
            <div className="order-2 lg:order-1 bg-lilac/50 border border-ink rounded-2xl p-6 md:p-8 shadow-paper">
              <p className="mono text-ink-soft">project 02 · frontend development</p>
              <h3 className="serif text-5xl md:text-6xl leading-none mt-2">Uber Clone</h3>
              <p className="mt-4 text-lg text-ink-soft">A ride-booking experience inspired by Uber, with responsive UI and dynamic functionality.</p>
              <Features items={["Responsive ride-booking interface.", "Authentication screens.", "Reusable UI components.", "Client-side routing.", "Backend API integration."]} />
              <Stack items={["React.js", "Tailwind CSS", "REST APIs", "Node.js"]} />
              <Links href={REPOS.uber} />
            </div>
            <div className="order-1 lg:order-2 relative flex items-end justify-center gap-4 pb-6">
              <Window title="ride.app / book" className="lift w-[72%] rotate-1">
                <div className="h-44 sm:h-60 bg-[linear-gradient(135deg,#e9e4d6_25%,#f7f3ea_25%_50%,#e9e4d6_50%_75%,#f7f3ea_75%)] [background-size:28px_28px] relative">
                  <svg aria-hidden className="absolute inset-0 w-full h-full" viewBox="0 0 200 120" preserveAspectRatio="none"><path d="M20 100 C60 90 70 30 120 40 S170 20 180 20" fill="none" stroke="#25232B" strokeWidth="2.5" strokeDasharray="5 4" /></svg>
                  <i className="absolute left-[8%] bottom-[12%] h-4 w-4 rounded-full bg-butter border-2 border-ink" /><i className="absolute right-[8%] top-[14%] h-4 w-4 rounded-sm bg-ink" />
                  <div className="absolute bottom-3 left-3 right-3 bg-paper border border-ink rounded-lg p-2 text-xs flex justify-between"><span>Pickup → Campus Gate</span><b>₹182</b></div>
                </div>
              </Window>
              <div className="w-[28%] -ml-10 mb-[-10px] bg-ink rounded-[1.4rem] p-1.5 shadow-soft -rotate-3 lift">
                <div className="bg-cream rounded-[1.1rem] h-52 sm:h-72 p-2 flex flex-col gap-2 text-[.6rem]">
                  <div className="mono text-center text-[.5rem]">sign in</div>
                  <div className="border border-ink/30 rounded px-1.5 py-1.5 bg-paper">email</div>
                  <div className="border border-ink/30 rounded px-1.5 py-1.5 bg-paper">password</div>
                  <div className="bg-ink text-cream rounded text-center py-1.5 mt-1">continue</div>
                  <div className="mt-auto flex gap-1"><i className="flex-1 h-8 rounded bg-lilac" /><i className="flex-1 h-8 rounded bg-butter" /></div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* 03 */}
        <Reveal>
          <article className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-center">
            <Window title="resume-scorer / analysis" className="lift rotate-[.8deg]">
              <div className="grid sm:grid-cols-[1fr_1.2fr] gap-4 p-4">
                <div className="border border-ink/20 rounded-md bg-cream p-3 space-y-1.5">
                  <i className="block h-2.5 w-1/2 bg-ink/70 rounded" />
                  {[90, 70, 85, 60, 78, 50, 66].map((w, i) => <i key={i} className={`block h-1.5 rounded ${i === 2 || i === 4 ? "bg-butter" : "bg-ink/15"}`} style={{ width: `${w}%` }} />)}
                </div>
                <div>
                  <div className="flex items-center gap-4">
                    <div className="relative h-24 w-24 shrink-0 rounded-full grid place-items-center" style={{ background: "conic-gradient(#C9B8F0 0 78%, #e8e3d6 78% 100%)" }}>
                      <div className="h-[74px] w-[74px] rounded-full bg-paper grid place-items-center"><span className="serif text-3xl">78</span></div>
                    </div>
                    <p className="mono text-[.6rem] text-ink-soft">match score<br />vs. job description</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    {[["python", 92], ["tf-idf", 74], ["react", 61], ["sql", 40]].map(([k, v]) => (
                      <div key={k} className="flex items-center gap-2 text-xs"><span className="w-12 mono text-[.58rem]">{k}</span><div className="flex-1 h-2 bg-ink/10 rounded-full"><div className="h-2 rounded-full bg-rose" style={{ width: `${v}%` }} /></div></div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5"><Tag className="bg-butter text-[.58rem]">recommended: ML intern</Tag><Tag className="bg-lilac text-[.58rem]">data analyst</Tag></div>
                </div>
              </div>
            </Window>
            <div>
              <p className="mono text-ink-soft">project 03 · AI / machine learning / web development</p>
              <h3 className="serif text-5xl md:text-6xl leading-none mt-2">AI Resume Scoring Platform</h3>
              <p className="mt-4 text-lg text-ink-soft">An ML-powered platform that analyzes resumes and helps match candidates with relevant job descriptions.</p>
              <Features items={["Resume analysis and job recommendation functionality.", "TF-IDF.", "Feature engineering and preprocessing.", "Pandas and Scikit-learn.", "React frontend with API integration."]} />
              <Stack items={["Python", "Scikit-learn", "React", "Pandas"]} />
              <Links href={REPOS.resume} />
              <p className="mono text-[.6rem] text-ink-soft mt-3">* interface above is an illustrative mockup</p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
