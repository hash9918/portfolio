const experiences = [
  {
    role: 'Software Engineer Intern',
    company: 'Company Name',
    period: 'Jun 2024 – Aug 2024',
    description: 'What you worked on, technologies used, and impact made.',
    tags: ['React', 'TypeScript', 'Node.js'],
  },
  {
    role: 'Frontend Intern',
    company: 'Another Company',
    period: 'Jan 2024 – Apr 2024',
    description: 'What you worked on, technologies used, and impact made.',
    tags: ['Vue', 'Tailwind', 'REST APIs'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen flex flex-col justify-center">
      <p className="text-xs tracking-widest uppercase text-violet-400/60 mb-2">What I've done</p>
      <h2 className="text-2xl font-semibold text-white mb-10">Experience</h2>

      <div className="space-y-4">
        {experiences.map((e) => (
          <div
            key={e.role + e.company}
            className="card-glow group relative border border-white/5 bg-white/2 rounded-xl p-6 transition-all duration-300"
          >
            {/* Left accent bar */}
            <div className="absolute left-0 top-6 bottom-6 w-px bg-gradient-to-b from-violet-500/60 to-sky-500/60 rounded-full" />

            <div className="pl-4">
              <div className="flex items-start justify-between gap-4 mb-1">
                <span className="font-semibold text-white">{e.role}</span>
                <span className="text-xs text-[#444] shrink-0 mt-0.5 font-mono">{e.period}</span>
              </div>
              <p className="text-sm text-violet-400/70 mb-3">{e.company}</p>
              <p className="text-sm text-[#666] leading-relaxed mb-4">{e.description}</p>
              <div className="flex flex-wrap gap-2">
                {e.tags.map((tag) => (
                  <span key={tag} className="text-xs text-[#555] border border-white/5 bg-white/3 px-2.5 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
