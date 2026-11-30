import { Arrow, Cursor, Sparkle, Star } from "../components/Bits";
export default function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-7xl px-5 md:px-8 pt-12 pb-20 md:pt-20 grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
      <div className="relative">
        <span className="mono inline-flex items-center gap-2 rounded-full border border-ink/70 px-3 py-1 mb-6 bg-paper">currently looking for internships <Sparkle size={12} /></span>
        <h1 className="serif text-[3.2rem] sm:text-7xl xl:text-[6.4rem] leading-[0.92] tracking-tight">
          building things<br />that make<br />the <em className="bg-lilac px-2 -mx-1 rounded-md">internet</em><br />a little <span className="relative inline-block">smarter.<svg aria-hidden className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 200 10" preserveAspectRatio="none" fill="none" stroke="#E8A6A6" strokeWidth="4" strokeLinecap="round"><path d="M2 6 Q50 0 100 5 T198 4" /></svg></span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-ink-soft leading-relaxed">Hey, I'm Gungun — a developer, AI/ML enthusiast, and currently figuring out how to turn ideas into things people can actually use.</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {["B.Tech AI & ML student · Class of 2028", "Frontend Developer", "AI/ML Explorer", "Java + Spring Boot learner"].map((t, i) => (
            <li key={t} className={`mono rounded-full border border-ink/80 px-3 py-1.5 ${["bg-paper", "bg-lilac", "bg-butter", "bg-rose"][i]}`}>{t}</li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-ink">Explore my work ↗</a>
          <a href="#contact" className="btn bg-paper">Let's connect</a>
        </div>
      </div>

      <div className="relative min-h-[460px] sm:min-h-[540px] max-w-md mx-auto w-full" aria-hidden="false">
        <Star className="absolute -top-2 right-6 floaty" size={44} />
        <Sparkle className="absolute top-1/3 -left-2 floaty" size={26} color="#E8A6A6" />
        <Star className="absolute bottom-24 right-0 floaty hidden sm:block" size={30} fill="#C9B8F0" />
        {/* code window */}
        <div className="absolute top-0 left-0 w-[78%] bg-ink text-cream rounded-xl shadow-soft border border-ink -rotate-3 z-10" style={{ ["--r" as string]: "-3deg" }}>
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-cream/15">
            <i className="h-2.5 w-2.5 rounded-full bg-rose" /><i className="h-2.5 w-2.5 rounded-full bg-butter" /><i className="h-2.5 w-2.5 rounded-full bg-lilac" />
            <span className="mono ml-2 text-[.6rem] text-cream/60">hello.java</span>
          </div>
          <pre className="font-mono text-[.72rem] sm:text-xs p-4 leading-relaxed overflow-hidden"><span className="text-lilac">class</span> Gungun {"{"}{"\n"}  <span className="text-lilac">void</span> <span className="text-butter">build</span>() {"{"}{"\n"}    System.out.println({"\n"}      <span className="text-rose">"hello, world"</span>);{"\n"}  {"}"}{"\n"}{"}"}</pre>
        </div>
        {/* profile card */}
        <div className="absolute top-32 sm:top-36 right-0 w-[62%] bg-paper border border-ink rounded-lg p-3 pb-4 shadow-paper rotate-[5deg] z-20 floaty" style={{ ["--r" as string]: "5deg" }}>
          <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
          <img src="/img/avatar.png" alt="Illustrated portrait of Gungun" className="w-full aspect-[4/5] object-cover rounded-sm border border-ink/20" />
          <p className="hand text-2xl text-center mt-2 leading-none">gungun ♡</p>
          <p className="mono text-center text-[.6rem] text-ink-soft mt-1">AI/ML · frontend · java</p>
        </div>
        {/* sticky note */}
        <div className="absolute bottom-6 left-0 w-[52%] bg-butter p-4 shadow-soft -rotate-[4deg] z-30 border border-ink/20">
          <p className="mono text-[.62rem]">currently building</p>
          <p className="hand text-2xl leading-6 mt-1">spring boot APIs + a lot of DSA</p>
        </div>
        <div className="absolute bottom-0 right-4 mono bg-lilac border border-ink rounded-full px-3 py-1 z-30 rotate-2">currently debugging<span className="blink">_</span></div>
        <Cursor className="absolute top-[58%] left-[44%] z-40 floaty" />
        <Arrow className="absolute top-[44%] left-[2%] -rotate-12 hidden sm:block" />
      </div>
      <a href="#about" className="mono hidden lg:flex absolute bottom-3 left-8 items-center gap-2 text-ink-soft">scroll <span className="floaty inline-block">↓</span></a>
    </section>
  );
}
