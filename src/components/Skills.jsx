const skillGroups = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Tailwind CSS', 'HTML / CSS'],
  },
  {
    category: 'Backend & Infra',
    items: ['Node.js', 'PostgreSQL', 'Docker', 'Git'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen flex flex-col justify-center">
      <p className="text-xs tracking-widest uppercase text-violet-400/60 mb-2">What I work with</p>
      <h2 className="text-2xl font-semibold text-white mb-10">Skills</h2>

      <div className="space-y-8">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <p className="text-xs text-[#444] uppercase tracking-widest mb-3">{group.category}</p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="text-sm text-[#999] border border-white/5 bg-white/2 hover:border-violet-500/30 hover:text-white hover:bg-violet-500/5 transition-all px-4 py-2 rounded-lg cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
