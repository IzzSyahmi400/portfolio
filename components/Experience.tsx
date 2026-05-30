'use client'
interface ExperienceItem {
  id: number
  company: string
  role: string
  start_date: string
  end_date: string
  is_current: number
  description: string[]
  location: string
}

export default function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <section id="experience" style={{ padding: '96px 24px' }}>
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
          }}>// work history</p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 700, color: 'var(--fg)', letterSpacing: '-0.02em' }}>
            Experience
          </h2>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {items.map((item, i) => (
            <div
              key={item.id}
              className="section-fade"
              style={{
                position: 'relative',
                paddingLeft: '40px',
                paddingBottom: i < items.length - 1 ? '48px' : 0,
                transitionDelay: `${i * 0.12}s`,
              }}
            >
              {/* Timeline line */}
              {i < items.length - 1 && (
                <div style={{
                  position: 'absolute',
                  left: '9px',
                  top: '28px',
                  bottom: 0,
                  width: '1px',
                  background: 'linear-gradient(to bottom, rgba(34,197,94,0.4), transparent)',
                }} />
              )}

              {/* Dot */}
              <div style={{
                position: 'absolute',
                left: 0,
                top: '8px',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: item.is_current === 1 ? '#22c55e' : 'rgba(34,197,94,0.3)',
                border: '2px solid var(--bg-deep)',
                boxShadow: item.is_current === 1 ? '0 0 12px rgba(34,197,94,0.5)' : 'none',
              }} />

              {/* Card */}
              <div
                className="card-hover"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '16px',
                  padding: '24px',
                }}
              >
                {/* Header row */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  marginBottom: '20px',
                }}>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--fg)', marginBottom: '4px' }}>
                      {item.role}
                    </h3>
                    <p style={{ fontSize: '14px', color: '#22c55e', fontWeight: 500 }}>
                      {item.company}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    {item.is_current === 1 && (
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '3px 10px',
                        borderRadius: '50px',
                        background: 'rgba(34,197,94,0.1)',
                        border: '1px solid rgba(34,197,94,0.25)',
                        color: '#22c55e',
                        fontSize: '11px',
                        fontWeight: 600,
                        marginBottom: '4px',
                      }}>
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: '#22c55e',
                          animation: 'pulseDot 2s ease-in-out infinite',
                          flexShrink: 0,
                        }} />
                        Current
                      </span>
                    )}
                    <p style={{
                      fontSize: '12px',
                      fontFamily: 'JetBrains Mono, monospace',
                      color: 'var(--fg-muted)',
                      marginTop: item.is_current ? '4px' : 0,
                    }}>
                      {item.start_date} — {item.is_current ? 'Present' : item.end_date}
                    </p>
                    {item.location && (
                      <p style={{ fontSize: '11px', color: 'rgba(138,143,152,0.5)', marginTop: '2px', fontFamily: 'JetBrains Mono, monospace' }}>
                        <i className="fa-solid fa-location-dot" style={{ marginRight: '4px', fontSize: '10px' }} />
                        {item.location}
                      </p>
                    )}
                  </div>
                </div>

                {/* Responsibilities */}
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {item.description.map((point, j) => (
                    <li key={j} style={{ display: 'flex', gap: '12px', fontSize: '14px', color: 'rgba(237,237,239,0.6)', lineHeight: 1.65 }}>
                      <span style={{ color: '#22c55e', flexShrink: 0, marginTop: '1px', fontSize: '12px' }}>›</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
