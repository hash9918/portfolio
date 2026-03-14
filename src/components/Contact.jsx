const socials = [
  { label: "GitHub", href: "https://github.com/yourusername" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
];

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen flex flex-col justify-center">
      <p className="text-xs tracking-widest uppercase text-violet-400/60 mb-2">
        Get in touch
      </p>
      <h2 className="text-2xl font-semibold text-white mb-4">Contact</h2>

      <p className="text-[#666] leading-relaxed max-w-md mb-10 text-[15px]">
        Open to interesting projects and conversations. My inbox is always open.
      </p>

      <a
        href="saharshtripathi555@gmail.com"
        className="inline-flex items-center gap-2 w-fit px-6 py-3 bg-white text-black text-sm font-medium rounded-lg hover:bg-white/90 transition-colors mb-10"
      >
        Say hello →
      </a>

      <div className="flex gap-4">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-[#444] border border-white/5 px-4 py-2 rounded-lg hover:text-white hover:border-white/10 transition-all"
          >
            {s.label}
          </a>
        ))}
      </div>
    </section>
  );
}
