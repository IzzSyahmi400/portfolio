'use client'
import { useEffect, useState } from 'react'
import ProfilePhoto from './ProfilePhoto'

interface HeroProps {
  name: string
  title: string
  summary: string
  email: string
  linkedin: string
  location: string
}

export default function Hero({ name, title, summary, email, linkedin, location }: HeroProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '120px 24px 80px' }}>
      <div className="blob" style={{ width: '520px', height: '520px', background: 'radial-gradient(circle, rgba(34,197,94,0.14) 0%, transparent 70%)', top: '10%', left: '10%', animation: 'blobFloat 25s ease-in-out infinite' }} />
      <div className="blob" style={{ width: '440px', height: '440px', background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)', bottom: '15%', right: '10%', animation: 'blobFloat 30s ease-in-out infinite reverse', animationDelay: '-10s' }} />
      <div className="dot-grid" />

      <div style={{
        maxWidth: '1100px', width: '100%', position: 'relative', zIndex: 1,
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '60px', alignItems: 'center',
        transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
      }}>
        <div>
          <div style={{ marginBottom: '24px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: '50px', fontSize: '12px', fontWeight: 600, color: '#22c55e', letterSpacing: '0.05em' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', animation: 'pulseDot 2s ease-in-out infinite', flexShrink: 0 }} />
              AVAILABLE FOR WORK
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 6vw, 4.2rem)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            <span className="gradient-text">{name}</span>
          </h1>

          <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: 'var(--fg-muted)', fontWeight: 400, marginBottom: '12px' }}>
            {title}
          </p>

          <p style={{ fontSize: '13px', color: 'rgba(138,143,152,0.7)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <i className="fa-solid fa-location-dot" style={{ color: '#22c55e', fontSize: '11px' }} />
            {location}
          </p>

          <p style={{ fontSize: '0.97rem', color: 'rgba(237,237,239,0.6)', lineHeight: 1.75, maxWidth: '540px', marginBottom: '36px' }}>
            {summary}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '52px' }}>
            <a href={`mailto:${email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: '#22c55e', color: '#020203', borderRadius: '50px', fontWeight: 600, fontSize: '14px', textDecoration: 'none', transition: 'opacity 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.85' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}>
              <i className="fa-solid fa-envelope" /> Get In Touch
            </a>
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--fg)', borderRadius: '50px', fontWeight: 500, fontSize: '14px', textDecoration: 'none', transition: 'border-color 0.2s, background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}>
                <i className="fa-brands fa-linkedin" /> LinkedIn
              </a>
            )}
            <a href="#projects" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--fg-muted)', borderRadius: '50px', fontWeight: 500, fontSize: '14px', textDecoration: 'none', transition: 'border-color 0.2s, color 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'var(--fg)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'var(--fg-muted)' }}>
              View Work <i className="fa-solid fa-arrow-down" style={{ fontSize: '11px' }} />
            </a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(138,143,152,0.5)', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace' }}>
            <div style={{ width: '24px', height: '40px', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '12px', display: 'flex', justifyContent: 'center', paddingTop: '6px' }}>
              <div style={{ width: '4px', height: '8px', background: '#22c55e', borderRadius: '2px', animation: 'scrollBounce 1.8s ease-in-out infinite' }} />
            </div>
            scroll to explore
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <ProfilePhoto />
        </div>
      </div>
    </section>
  )
}