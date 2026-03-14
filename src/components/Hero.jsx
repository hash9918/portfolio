export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center relative"
    >
      {/* Ambient glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-20 w-80 h-80 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative">
        <div className="inline-flex items-center gap-2 border border-violet-500/20 bg-violet-500/5 text-violet-400 text-xs px-3 py-1 rounded-full mb-6 tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          Available for work
        </div>

        <h1 className="text-5xl font-bold tracking-tight mb-4 leading-tight">
          <span className="gradient-text">Saharsh Tripathi</span>
        </h1>

        <p className="text-xl text-[#888] mb-6 font-light">
          Software Engineer · Builder of things
        </p>

        <p className="text-[#666] leading-relaxed max-w-lg mb-10 text-[15px]">
          I build clean, thoughtful software. Currently focused on{" "}
          <span className="text-[#ccc]">web apps</span> and{" "}
          <span className="text-[#ccc]">developer tooling</span>.
        </p>

        <div className="flex gap-3">
          <a
            href="#projects"
            className="px-5 py-2.5 bg-white text-black text-sm font-medium rounded-lg hover:bg-white/90 transition-colors"
          >
            View Projects
          </a>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 border border-white/10 text-[#aaa] text-sm rounded-lg hover:border-white/20 hover:text-white transition-all"
          >
            GitHub ↗
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 border border-white/10 text-[#aaa] text-sm rounded-lg hover:border-white/20 hover:text-white transition-all"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
