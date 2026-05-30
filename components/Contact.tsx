'use client'
import { useState } from 'react'

interface ContactProps {
  email: string
  phone: string
  location: string
  linkedin: string
}

export default function Contact({ email, phone, location, linkedin }: ContactProps) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const contactItems = [
    { label: 'Email', value: email, href: `mailto:${email}`, icon: 'fa-envelope' },
    { label: 'Phone', value: phone, href: `tel:${phone}`, icon: 'fa-phone' },
    { label: 'Location', value: location, href: `https://maps.google.com/?q=${encodeURIComponent(location)}`, icon: 'fa-location-dot' },
    ...(linkedin ? [{ label: 'LinkedIn', value: 'muhammad-izz-syahmi', href: linkedin, icon: 'fa-brands fa-linkedin' }] : []),
  ]

  return (
    <section id="contact" style={{ padding: '96px 24px' }}>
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
          }}>// reach out</p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 700, color: 'var(--fg)', letterSpacing: '-0.02em' }}>
            Get In Touch
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {/* Contact form */}
          <div
            className="section-fade"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '16px',
              padding: '28px',
            }}
          >
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--fg)', marginBottom: '8px' }}>
              Send a message
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--fg-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
              Open to full-time positions as a Web Designer, WordPress Developer, or Technical SEO Specialist.
            </p>

            {status === 'sent' ? (
              <div style={{
                padding: '20px',
                background: 'rgba(34,197,94,0.08)',
                border: '1px solid rgba(34,197,94,0.2)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: '#22c55e',
              }}>
                <i className="fa-solid fa-circle-check" style={{ fontSize: '20px' }} />
                <div>
                  <p style={{ fontWeight: 600, marginBottom: '2px' }}>Message sent!</p>
                  <p style={{ fontSize: '13px', opacity: 0.8 }}>I'll get back to you soon.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', color: 'var(--fg-muted)', marginBottom: '6px', fontFamily: 'JetBrains Mono, monospace' }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="Ahmad Faris"
                    required
                    className="admin-field"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', color: 'var(--fg-muted)', marginBottom: '6px', fontFamily: 'JetBrains Mono, monospace' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="ahmad@example.com"
                    required
                    className="admin-field"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', color: 'var(--fg-muted)', marginBottom: '6px', fontFamily: 'JetBrains Mono, monospace' }}>
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    placeholder="I'd like to discuss a project..."
                    required
                    rows={4}
                    className="admin-field"
                    style={{ resize: 'vertical', minHeight: '100px' }}
                  />
                </div>

                {status === 'error' && (
                  <p style={{ fontSize: '13px', color: '#ef4444' }}>
                    <i className="fa-solid fa-circle-exclamation" style={{ marginRight: '6px' }} />
                    Something went wrong. Please try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  style={{
                    padding: '12px 24px',
                    background: '#22c55e',
                    color: '#020203',
                    border: 'none',
                    borderRadius: '50px',
                    fontWeight: 600,
                    fontSize: '14px',
                    cursor: status === 'sending' ? 'wait' : 'pointer',
                    opacity: status === 'sending' ? 0.7 : 1,
                    transition: 'opacity 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  {status === 'sending' ? (
                    <>
                      <i className="fa-solid fa-circle-notch fa-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-paper-plane" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="section-fade" style={{ display: 'flex', flexDirection: 'column', gap: '12px', transitionDelay: '0.1s' }}>
            {contactItems.map(item => (
              <a
                key={item.label}
                href={item.href}
                target={['LinkedIn', 'Location'].includes(item.label) ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  textDecoration: 'none',
                  transition: 'border-color 0.2s, background 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(34,197,94,0.3)'
                  e.currentTarget.style.background = 'rgba(34,197,94,0.04)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                }}
              >
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '9px',
                  background: 'rgba(34,197,94,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#22c55e',
                  fontSize: '14px',
                  flexShrink: 0,
                }}>
                  <i className={`fa-solid ${item.icon}`} />
                </div>
                <div>
                  <p style={{ fontSize: '11px', color: 'var(--fg-muted)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '2px' }}>
                    {item.label}
                  </p>
                  <p style={{ fontSize: '14px', color: 'var(--fg)' }}>{item.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
