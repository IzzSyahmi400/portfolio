'use client'
interface Project {
  id: number
  title: string
  description: string
  tech_stack: string[]
  url: string
  github_url: string
  featured: number
}

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" style={{ padding: '96px 24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Section header */}
        <div className="section-fade" style={{ marginBottom: '64px' }}>
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '12px',
            color: '#22c55e',
            letterSpacing: '0.15em',
            marginBottom: '10px',
            opacity: 0.8,
          }}>// what i built</p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 700, color: 'var(--fg)', letterSpacing: '-0.02em' }}>
            Projects
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {projects.map((project, i) => (
            <div
              key={project.id}
              className="card-hover section-fade"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: project.featured
                  ? '1px solid rgba(34,197,94,0.2)'
                  : '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                transitionDelay: `${i * 0.1}s`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Featured glow */}
              {project.featured === 1 && (
                <div style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '200px',
                  height: '200px',
                  background: 'radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }} />
              )}

              {/* Top row */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'rgba(34,197,94,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#22c55e',
                    fontSize: '16px',
                    flexShrink: 0,
                  }}>
                    <i className="fa-solid fa-rocket" />
                  </div>
                  {project.featured === 1 && (
                    <span style={{
                      padding: '2px 10px',
                      borderRadius: '50px',
                      background: 'rgba(34,197,94,0.08)',
                      border: '1px solid rgba(34,197,94,0.2)',
                      color: '#22c55e',
                      fontSize: '11px',
                      fontWeight: 600,
                      fontFamily: 'JetBrains Mono, monospace',
                    }}>
                      Featured
                    </span>
                  )}
                </div>

                {/* Links */}
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--fg-muted)', textDecoration: 'none', fontSize: '16px', transition: 'color 0.2s' }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--fg)' }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'var(--fg-muted)' }}
                      title="GitHub"
                    >
                      <i className="fa-brands fa-github" />
                    </a>
                  )}
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--fg-muted)', textDecoration: 'none', fontSize: '16px', transition: 'color 0.2s' }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--fg)' }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'var(--fg-muted)' }}
                      title="Live Site"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square" />
                    </a>
                  )}
                </div>
              </div>

              {/* Title */}
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--fg)', marginBottom: '10px' }}>
                {project.title}
              </h3>

              {/* Description */}
              <p style={{ fontSize: '14px', color: 'rgba(237,237,239,0.55)', lineHeight: 1.7, marginBottom: '20px', flex: 1 }}>
                {project.description}
              </p>

              {/* Tech stack */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.tech_stack.map(tech => (
                  <span
                    key={tech}
                    style={{
                      padding: '3px 10px',
                      borderRadius: '50px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: 'var(--fg-muted)',
                      fontSize: '12px',
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
