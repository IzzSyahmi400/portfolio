'use client'

const educationData = [
  {
    degree: 'Diploma in Computer Science',
    institution: 'Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA)',
    period: '2022 – 2025',
    detail: 'CGPA: 3.25',
    icon: 'fa-graduation-cap',
  },
  {
    degree: 'Sijil Pelajaran Malaysia (SPM)',
    institution: 'Royal Military College',
    period: '2020 – 2022',
    detail: 'Result: 3A, 4B, 1C, 1D',
    icon: 'fa-scroll',
  },
]

const activitiesData = [
  { title: 'Industrial Visit – BlackBerry CCoE, Cyberjaya', desc: 'Gained exposure to cybersecurity practices, enterprise solutions, and real-world IT operations.' },
  { title: 'UMPSA Color Fun Run', desc: 'University-organized event demonstrating teamwork and community engagement.' },
  { title: 'PETRONAS SEEd.Lab English Camp', desc: 'Enhanced communication and English proficiency through presentations and group collaboration.' },
]

export default function Education() {
  return (
    <section
      id="education"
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
          }}>// academic background</p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 700, color: 'var(--fg)', letterSpacing: '-0.02em' }}>
            Education
          </h2>
        </div>

        {/* Degree cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '48px' }}>
          {educationData.map((item, i) => (
            <div
              key={i}
              className="card-hover section-fade"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '24px',
                transitionDelay: `${i * 0.1}s`,
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'rgba(34,197,94,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#22c55e',
                fontSize: '18px',
                marginBottom: '18px',
              }}>
                <i className={`fa-solid ${item.icon}`} />
              </div>

              <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--fg)', marginBottom: '6px' }}>
                {item.degree}
              </h3>
              <p style={{ fontSize: '13px', color: '#22c55e', marginBottom: '16px' }}>
                {item.institution}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--fg-muted)' }}>
                  {item.period}
                </span>
                <span style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: 'var(--fg)',
                  padding: '2px 10px',
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '50px',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}>
                  {item.detail}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Activities */}
        <div className="section-fade">
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '11px',
            color: 'var(--fg-muted)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '20px',
          }}>
            Activities & Involvement
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activitiesData.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: '16px',
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '12px',
                  padding: '18px 20px',
                }}
              >
                <div style={{
                  width: '3px',
                  borderRadius: '2px',
                  background: 'linear-gradient(to bottom, #22c55e, rgba(34,197,94,0.2))',
                  flexShrink: 0,
                  minHeight: '40px',
                }} />
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--fg)', marginBottom: '4px' }}>
                    {item.title}
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--fg-muted)', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
