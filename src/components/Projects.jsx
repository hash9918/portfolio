const projects = [
  {
    title: 'Project One',
    description: 'A short description of what this project does and the problem it solves.',
    tags: ['React', 'Node.js'],
    link: 'https://github.com/yourusername/project-one',
  },
  {
    title: 'Project Two',
    description: 'A short description of what this project does and the problem it solves.',
    tags: ['TypeScript', 'PostgreSQL'],
    link: 'https://github.com/yourusername/project-two',
  },
  {
    title: 'Project Three',
    description: 'A short description of what this project does and the problem it solves.',
    tags: ['Python', 'Docker'],
    link: 'https://github.com/yourusername/project-three',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen flex flex-col justify-center">
      <p className="text-xs tracking-widest uppercase text-violet-400/60 mb-2">What I've built</p>
      <h2 className="text-2xl font-semibold text-white mb-10">Projects</h2>

      <div className="grid gap-4">
        {projects.map((p) => (
          <a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="card-glow group relative border border-white/5 bg-white/2 rounded-xl p-6 hover:border-violet-500/20 transition-all duration-300 block"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <span className="font-semibold text-white group-hover:text-violet-200 transition-colors">{p.title}</span>
              <span className="text-[#444] group-hover:text-violet-400 transition-colors text-lg leading-none">↗</span>
            </div>
            <p className="text-sm text-[#666] leading-relaxed mb-4">{p.description}</p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((tag) => (
                <span key={tag} className="text-xs text-[#555] border border-white/5 bg-white/3 px-2.5 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
