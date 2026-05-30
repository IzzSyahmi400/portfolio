'use client'

const categoryConfig: Record<string, { icon: string; color: string; tagClass: string }> = {
  'Technical': { icon: 'fa-bolt', color: '#22c55e', tagClass: 'skill-tag' },
  'Soft Skills': { icon: 'fa-brain', color: '#3b82f6', tagClass: 'skill-tag-blue' },
  'Languages': { icon: 'fa-globe', color: '#a78bfa', tagClass: 'skill-tag' },
}

export default function Skills({ skills }: { skills: Record<string, string[]> }) {
  return (
    <section
      id="skills"
      style={{
        padding: '96px 24px',
        background: 'rgba(255,255,255,0.015)',
      }}
    >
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
          }}>// what i know</p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 700, color: 'var(--fg)', letterSpacing: '-0.02em' }}>
            Skills
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {Object.entries(skills).map(([category, items], i) => {
            const cfg = categoryConfig[category] || { icon: 'fa-diamond', color: '#22c55e', tagClass: 'skill-tag' }
            return (
              <div
                key={category}
                className="card-hover section-fade"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '16px',
                  padding: '24px',
                  transitionDelay: `${i * 0.1}s`,
                }}
              >
                {/* Category header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '20px',
                }}>
                  <span style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: `rgba(${cfg.color === '#22c55e' ? '34,197,94' : cfg.color === '#3b82f6' ? '59,130,246' : '167,139,250'},0.1)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: cfg.color,
                    fontSize: '13px',
                  }}>
                    <i className={`fa-solid ${cfg.icon}`} />
                  </span>
                  <h3 style={{
                    fontSize: '12px',
                    fontFamily: 'JetBrains Mono, monospace',
                    color: 'var(--fg-muted)',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}>
                    {category}
                  </h3>
                </div>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {items.map((skill, j) => (
                    <span
                      key={skill}
                      className={cfg.tagClass}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '50px',
                        fontSize: '13px',
                        fontFamily: 'JetBrains Mono, monospace',
                        cursor: 'default',
                        transitionDelay: `${j * 0.04}s`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
