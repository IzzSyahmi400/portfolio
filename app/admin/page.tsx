'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

type Tab = 'dashboard' | 'experience' | 'projects' | 'skills' | 'inbox' | 'settings'

interface Project { id: number; title: string; description: string; tech_stack: string; url: string; github_url: string; featured: number }
interface Experience { id: number; company: string; role: string; start_date: string; end_date: string; is_current: number; description: string; location: string; order_index: number }
interface Skill { id: number; name: string; category: string; order_index: number }
interface Message { id: number; name: string; email: string; message: string; read: number; created_at: string }
interface Settings { name: string; title: string; email: string; phone: string; location: string; linkedin: string; github: string; summary: string }

const S = {
  bg: '#020203',
  surface: 'rgba(255,255,255,0.03)',
  border: 'rgba(255,255,255,0.07)',
  borderHover: 'rgba(255,255,255,0.14)',
  fg: '#ededef',
  muted: '#8a8f98',
  accent: '#22c55e',
  danger: '#ef4444',
  radius: '12px',
}

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('dashboard')
  const [projects, setProjects] = useState<Project[]>([])
  const [experience, setExperience] = useState<Experience[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [settings, setSettings] = useState<Settings>({ name: '', title: '', email: '', phone: '', location: '', linkedin: '', github: '', summary: '' })
  const [toast, setToast] = useState('')
  const router = useRouter()

  const showToast = (text: string) => {
    setToast(text)
    setTimeout(() => setToast(''), 3000)
  }

  const load = useCallback(async () => {
    const [p, e, s, m, st] = await Promise.all([
      fetch('/api/projects').then(r => r.json()),
      fetch('/api/experience').then(r => r.json()),
      fetch('/api/skills').then(r => r.json()),
      fetch('/api/messages').then(r => r.ok ? r.json() : []),
      fetch('/api/settings').then(r => r.ok ? r.json() : {}),
    ])
    if (Array.isArray(p)) setProjects(p)
    else router.push('/admin/login')
    if (Array.isArray(e)) setExperience(e)
    if (Array.isArray(s)) setSkills(s)
    if (Array.isArray(m)) setMessages(m)
    const stTyped = st as Settings & { error?: string }
    if (stTyped && !stTyped.error) setSettings(stTyped)
  }, [router])

  useEffect(() => { load() }, [load])

  async function logout() {
    await fetch('/api/auth', { method: 'DELETE' })
    router.push('/admin/login')
  }

  const unread = messages.filter(m => m.read === 0).length

  const tabs: { key: Tab; icon: string; label: string; badge?: number }[] = [
    { key: 'dashboard', icon: 'fa-gauge', label: 'Dashboard' },
    { key: 'experience', icon: 'fa-briefcase', label: 'Experience' },
    { key: 'projects', icon: 'fa-rocket', label: 'Projects' },
    { key: 'skills', icon: 'fa-code', label: 'Skills' },
    { key: 'inbox', icon: 'fa-envelope', label: 'Inbox', badge: unread },
    { key: 'settings', icon: 'fa-gear', label: 'Settings' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: S.bg, color: S.fg, fontFamily: 'Inter, sans-serif' }}>
      {/* Top bar */}
      <header style={{
        borderBottom: `1px solid ${S.border}`,
        padding: '0 24px',
        height: '56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(5,5,6,0.9)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: S.accent, fontSize: '15px', letterSpacing: '2px' }}>
            IZZ
          </span>
          <span style={{
            padding: '2px 8px',
            borderRadius: '4px',
            background: 'rgba(34,197,94,0.1)',
            border: '1px solid rgba(34,197,94,0.2)',
            color: S.accent,
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '0.1em',
          }}>
            ADMIN
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <a
            href="/"
            target="_blank"
            style={{
              fontSize: '13px',
              color: S.muted,
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 12px',
              border: `1px solid ${S.border}`,
              borderRadius: '8px',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = S.borderHover
              e.currentTarget.style.color = S.fg
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = S.border
              e.currentTarget.style.color = S.muted
            }}
          >
            <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: '11px' }} />
            View Site
          </a>
          <div style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            background: 'rgba(34,197,94,0.15)',
            border: '1px solid rgba(34,197,94,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '11px',
            fontWeight: 700,
            color: S.accent,
          }}>
            IS
          </div>
          <button
            onClick={logout}
            style={{
              fontSize: '13px',
              color: S.muted,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '5px 8px',
              transition: 'color 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = S.danger }}
            onMouseLeave={e => { e.currentTarget.style.color = S.muted }}
          >
            <i className="fa-solid fa-right-from-bracket" />
          </button>
        </div>
      </header>

      {/* Tab bar */}
      <div style={{
        padding: '12px 24px',
        borderBottom: `1px solid ${S.border}`,
        background: 'rgba(5,5,6,0.6)',
        display: 'flex',
        gap: '4px',
        overflowX: 'auto',
      }}>
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              padding: '7px 14px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: 500,
              whiteSpace: 'nowrap',
              position: 'relative',
              transition: 'background 0.15s, color 0.15s',
              background: tab === t.key ? 'rgba(34,197,94,0.1)' : 'transparent',
              color: tab === t.key ? S.accent : S.muted,
            }}
          >
            <i className={`fa-solid ${t.icon}`} style={{ fontSize: '12px' }} />
            {t.label}
            {t.badge ? (
              <span style={{
                minWidth: '18px',
                height: '18px',
                borderRadius: '9px',
                background: S.danger,
                color: '#fff',
                fontSize: '10px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 4px',
              }}>
                {t.badge}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed',
          top: '70px',
          right: '20px',
          zIndex: 200,
          background: 'rgba(34,197,94,0.1)',
          border: '1px solid rgba(34,197,94,0.3)',
          color: S.accent,
          padding: '10px 16px',
          borderRadius: '10px',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backdropFilter: 'blur(12px)',
        }}>
          <i className="fa-solid fa-circle-check" />
          {toast}
        </div>
      )}

      {/* Content */}
      <main style={{ maxWidth: '960px', margin: '0 auto', padding: '28px 24px' }}>
        {tab === 'dashboard' && (
          <DashboardTab
            projects={projects}
            experience={experience}
            skills={skills}
            messages={messages}
            onTabSwitch={setTab}
          />
        )}
        {tab === 'experience' && <ExperienceTab experience={experience} onRefresh={load} onMsg={showToast} />}
        {tab === 'projects' && <ProjectsTab projects={projects} onRefresh={load} onMsg={showToast} />}
        {tab === 'skills' && <SkillsTab skills={skills} onRefresh={load} onMsg={showToast} />}
        {tab === 'inbox' && <InboxTab messages={messages} onRefresh={load} onMsg={showToast} />}
        {tab === 'settings' && <SettingsTab settings={settings} onRefresh={load} onMsg={showToast} />}
      </main>
    </div>
  )
}

// ─── Dashboard ───────────────────────────────────────────────────────────────
function DashboardTab({
  projects, experience, skills, messages, onTabSwitch
}: {
  projects: Project[]
  experience: Experience[]
  skills: Skill[]
  messages: Message[]
  onTabSwitch: (t: Tab) => void
}) {
  const unread = messages.filter(m => m.read === 0).length

  const stats = [
    { label: 'Projects', value: projects.length, icon: 'fa-rocket', color: '#22c55e' },
    { label: 'Experiences', value: experience.length, icon: 'fa-briefcase', color: '#3b82f6' },
    { label: 'Skills', value: skills.length, icon: 'fa-code', color: '#a78bfa' },
    { label: 'New Messages', value: unread, icon: 'fa-envelope', color: unread > 0 ? '#ef4444' : '#8a8f98', danger: unread > 0 },
  ]

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: S.fg, marginBottom: '4px' }}>Dashboard</h1>
        <p style={{ fontSize: '13px', color: S.muted }}>Overview of your portfolio content</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '28px' }}>
        {stats.map(stat => (
          <div
            key={stat.label}
            style={{
              background: stat.danger ? 'rgba(239,68,68,0.06)' : S.surface,
              border: `1px solid ${stat.danger ? 'rgba(239,68,68,0.2)' : S.border}`,
              borderRadius: S.radius,
              padding: '18px 20px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <i className={`fa-solid ${stat.icon}`} style={{ color: stat.color, fontSize: '16px' }} />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: stat.danger ? '#ef4444' : S.fg, lineHeight: 1 }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '12px', color: S.muted, marginTop: '4px' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Two column grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {/* Recent messages */}
        <div style={{ background: S.surface, border: `1px solid ${S.border}`, borderRadius: S.radius, padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: 600, color: S.fg }}>Recent Messages</h3>
            <button
              onClick={() => onTabSwitch('inbox')}
              style={{ fontSize: '12px', color: S.accent, background: 'none', border: 'none', cursor: 'pointer' }}
            >
              View all →
            </button>
          </div>
          {messages.length === 0 ? (
            <p style={{ fontSize: '13px', color: S.muted, textAlign: 'center', padding: '20px 0' }}>No messages yet</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {messages.slice(0, 4).map(msg => (
                <div key={msg.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 12px',
                  background: msg.read === 0 ? 'rgba(34,197,94,0.04)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${msg.read === 0 ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.05)'}`,
                  borderRadius: '8px',
                }}>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: S.fg, marginBottom: '2px' }}>{msg.name}</p>
                    <p style={{ fontSize: '12px', color: S.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '200px' }}>
                      {msg.message}
                    </p>
                  </div>
                  {msg.read === 0 && (
                    <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#ef4444', flexShrink: 0 }} />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: S.surface, border: `1px solid ${S.border}`, borderRadius: S.radius, padding: '20px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: 600, color: S.fg, marginBottom: '12px' }}>Quick Actions</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {[
                { label: '+ Add Project', tab: 'projects' as Tab, primary: true },
                { label: '+ Add Experience', tab: 'experience' as Tab },
                { label: '+ Add Skill', tab: 'skills' as Tab },
                { label: 'Settings', tab: 'settings' as Tab },
              ].map(action => (
                <button
                  key={action.label}
                  onClick={() => onTabSwitch(action.tab)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: `1px solid ${action.primary ? 'rgba(34,197,94,0.4)' : S.border}`,
                    background: action.primary ? 'rgba(34,197,94,0.08)' : 'transparent',
                    color: action.primary ? S.accent : S.muted,
                    transition: 'all 0.15s',
                  }}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Experience summary */}
          <div style={{ background: S.surface, border: `1px solid ${S.border}`, borderRadius: S.radius, padding: '20px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: 600, color: S.fg, marginBottom: '12px' }}>Experience</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {experience.slice(0, 3).map(e => (
                <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: '12px', fontWeight: 500, color: S.fg }}>{e.role}</p>
                    <p style={{ fontSize: '11px', color: S.muted }}>{e.company}</p>
                  </div>
                  {e.is_current === 1 && (
                    <span style={{
                      fontSize: '10px',
                      padding: '2px 7px',
                      borderRadius: '4px',
                      background: 'rgba(34,197,94,0.1)',
                      color: S.accent,
                      fontWeight: 600,
                    }}>Current</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Inbox ───────────────────────────────────────────────────────────────────
function InboxTab({ messages, onRefresh, onMsg }: { messages: Message[]; onRefresh: () => void; onMsg: (m: string) => void }) {
  const [selected, setSelected] = useState<Message | null>(null)

  async function markRead(msg: Message) {
    if (msg.read === 0) {
      await fetch(`/api/messages/${msg.id}`, { method: 'PATCH' })
      onRefresh()
    }
    setSelected(msg)
  }

  async function del(id: number) {
    if (!confirm('Delete this message?')) return
    await fetch(`/api/messages/${id}`, { method: 'DELETE' })
    if (selected?.id === id) setSelected(null)
    onRefresh()
    onMsg('Message deleted')
  }

  function timeAgo(dateStr: string) {
    const diff = Date.now() - new Date(dateStr).getTime()
    const m = Math.floor(diff / 60000)
    if (m < 1) return 'just now'
    if (m < 60) return `${m}m ago`
    const h = Math.floor(m / 60)
    if (h < 24) return `${h}h ago`
    return `${Math.floor(h / 24)}d ago`
  }

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.3rem', fontWeight: 700, color: S.fg, marginBottom: '4px' }}>Inbox</h1>
        <p style={{ fontSize: '13px', color: S.muted }}>
          {messages.filter(m => m.read === 0).length} unread · {messages.length} total
        </p>
      </div>

      {messages.length === 0 ? (
        <div style={{
          background: S.surface,
          border: `1px solid ${S.border}`,
          borderRadius: S.radius,
          padding: '60px 24px',
          textAlign: 'center',
        }}>
          <i className="fa-regular fa-envelope-open" style={{ fontSize: '32px', color: S.muted, marginBottom: '12px', display: 'block' }} />
          <p style={{ color: S.muted, fontSize: '14px' }}>No messages yet.</p>
          <p style={{ color: 'rgba(138,143,152,0.5)', fontSize: '12px', marginTop: '4px' }}>Messages from the contact form will appear here.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: selected ? '320px 1fr' : '1fr', gap: '16px' }}>
          {/* List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {messages.map(msg => (
              <div
                key={msg.id}
                onClick={() => markRead(msg)}
                style={{
                  background: selected?.id === msg.id
                    ? 'rgba(34,197,94,0.06)'
                    : msg.read === 0
                      ? 'rgba(255,255,255,0.04)'
                      : S.surface,
                  border: `1px solid ${selected?.id === msg.id ? 'rgba(34,197,94,0.25)' : S.border}`,
                  borderRadius: '10px',
                  padding: '14px 16px',
                  cursor: 'pointer',
                  transition: 'border-color 0.15s, background 0.15s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {msg.read === 0 && (
                      <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#ef4444', flexShrink: 0 }} />
                    )}
                    <span style={{ fontSize: '13px', fontWeight: msg.read === 0 ? 600 : 400, color: S.fg }}>{msg.name}</span>
                  </div>
                  <span style={{ fontSize: '11px', color: S.muted }}>{timeAgo(msg.created_at)}</span>
                </div>
                <p style={{ fontSize: '12px', color: S.muted, marginLeft: msg.read === 0 ? '15px' : 0 }}>
                  {msg.email}
                </p>
                <p style={{
                  fontSize: '12px',
                  color: 'rgba(138,143,152,0.7)',
                  marginTop: '4px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  marginLeft: msg.read === 0 ? '15px' : 0,
                }}>
                  {msg.message}
                </p>
              </div>
            ))}
          </div>

          {/* Detail */}
          {selected && (
            <div style={{
              background: S.surface,
              border: `1px solid ${S.border}`,
              borderRadius: S.radius,
              padding: '24px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, color: S.fg, marginBottom: '4px' }}>{selected.name}</h3>
                  <a
                    href={`mailto:${selected.email}`}
                    style={{ fontSize: '13px', color: S.accent, textDecoration: 'none' }}
                  >
                    {selected.email}
                  </a>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <a
                    href={`mailto:${selected.email}?subject=Re: Your message`}
                    style={{
                      padding: '6px 14px',
                      background: 'rgba(34,197,94,0.08)',
                      border: '1px solid rgba(34,197,94,0.2)',
                      borderRadius: '8px',
                      color: S.accent,
                      fontSize: '12px',
                      fontWeight: 600,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <i className="fa-solid fa-reply" />
                    Reply
                  </a>
                  <button
                    onClick={() => del(selected.id)}
                    style={{
                      padding: '6px 12px',
                      background: 'rgba(239,68,68,0.06)',
                      border: '1px solid rgba(239,68,68,0.15)',
                      borderRadius: '8px',
                      color: S.danger,
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    <i className="fa-solid fa-trash" />
                  </button>
                </div>
              </div>

              <div style={{
                padding: '16px',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${S.border}`,
                borderRadius: '10px',
                fontSize: '14px',
                color: 'rgba(237,237,239,0.8)',
                lineHeight: 1.7,
                whiteSpace: 'pre-wrap',
              }}>
                {selected.message}
              </div>

              <p style={{ fontSize: '11px', color: S.muted, marginTop: '12px', fontFamily: 'JetBrains Mono, monospace' }}>
                {new Date(selected.created_at).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Projects Tab ────────────────────────────────────────────────────────────
function ProjectsTab({ projects, onRefresh, onMsg }: { projects: Project[]; onRefresh: () => void; onMsg: (m: string) => void }) {
  const empty = { title: '', description: '', tech_stack: '', url: '', github_url: '', featured: 0 }
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState<number | null>(null)

  function startEdit(p: Project) {
    setEditing(p.id)
    setForm({ ...p, tech_stack: typeof p.tech_stack === 'string' ? JSON.parse(p.tech_stack).join(', ') : (p.tech_stack as unknown as string[]).join(', ') })
  }

  async function save() {
    const body = { ...form, tech_stack: form.tech_stack.split(',').map(s => s.trim()).filter(Boolean) }
    if (editing) {
      await fetch(`/api/projects/${editing}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    } else {
      await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    }
    setForm(empty); setEditing(null); onRefresh(); onMsg('Saved!')
  }

  async function del(id: number) {
    if (!confirm('Delete this project?')) return
    await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    onRefresh(); onMsg('Deleted')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <AdminCard title={editing ? 'Edit Project' : 'Add Project'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <AField label="Title" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} />
          <AField label="Description" value={form.description} onChange={v => setForm(p => ({ ...p, description: v }))} textarea />
          <AField label="Tech Stack (comma-separated)" value={form.tech_stack} onChange={v => setForm(p => ({ ...p, tech_stack: v }))} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <AField label="Live URL" value={form.url} onChange={v => setForm(p => ({ ...p, url: v }))} />
            <AField label="GitHub URL" value={form.github_url} onChange={v => setForm(p => ({ ...p, github_url: v }))} />
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: S.muted, cursor: 'pointer' }}>
            <input type="checkbox" checked={form.featured === 1} onChange={e => setForm(p => ({ ...p, featured: e.target.checked ? 1 : 0 }))} style={{ accentColor: S.accent }} />
            Featured project
          </label>
        </div>
        <FormActions onSave={save} onCancel={editing ? () => { setForm(empty); setEditing(null) } : undefined} />
      </AdminCard>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {projects.map(p => (
          <ItemRow
            key={p.id}
            title={p.title}
            subtitle={p.description}
            onEdit={() => startEdit(p)}
            onDelete={() => del(p.id)}
          />
        ))}
      </div>
    </div>
  )
}

// ─── Experience Tab ──────────────────────────────────────────────────────────
function ExperienceTab({ experience, onRefresh, onMsg }: { experience: Experience[]; onRefresh: () => void; onMsg: (m: string) => void }) {
  const empty = { company: '', role: '', start_date: '', end_date: '', is_current: 0, description: '', location: '', order_index: 0 }
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState<number | null>(null)

  function startEdit(e: Experience) {
    setEditing(e.id)
    const desc = typeof e.description === 'string' ? JSON.parse(e.description) : e.description
    setForm({ ...e, description: (desc as string[]).join('\n') })
  }

  async function save() {
    const body = { ...form, description: form.description.split('\n').filter(Boolean) }
    if (editing) {
      await fetch(`/api/experience/${editing}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    } else {
      await fetch('/api/experience', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    }
    setForm(empty); setEditing(null); onRefresh(); onMsg('Saved!')
  }

  async function del(id: number) {
    if (!confirm('Delete this entry?')) return
    await fetch(`/api/experience/${id}`, { method: 'DELETE' })
    onRefresh(); onMsg('Deleted')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <AdminCard title={editing ? 'Edit Experience' : 'Add Experience'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <AField label="Company" value={form.company} onChange={v => setForm(p => ({ ...p, company: v }))} />
            <AField label="Role / Position" value={form.role} onChange={v => setForm(p => ({ ...p, role: v }))} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <AField label="Start Date" value={form.start_date} onChange={v => setForm(p => ({ ...p, start_date: v }))} placeholder="e.g. January 2026" />
            <AField label="End Date" value={form.end_date} onChange={v => setForm(p => ({ ...p, end_date: v }))} placeholder="Leave empty if current" disabled={form.is_current === 1} />
          </div>
          <AField label="Location" value={form.location} onChange={v => setForm(p => ({ ...p, location: v }))} />
          <AField label="Responsibilities (one per line)" value={form.description} onChange={v => setForm(p => ({ ...p, description: v }))} textarea rows={6} />
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: S.muted, cursor: 'pointer' }}>
            <input type="checkbox" checked={form.is_current === 1} onChange={e => setForm(p => ({ ...p, is_current: e.target.checked ? 1 : 0, end_date: e.target.checked ? '' : p.end_date }))} style={{ accentColor: S.accent }} />
            Currently working here
          </label>
        </div>
        <FormActions onSave={save} onCancel={editing ? () => { setForm(empty); setEditing(null) } : undefined} />
      </AdminCard>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {experience.map(e => (
          <ItemRow
            key={e.id}
            title={e.role}
            subtitle={`${e.company} · ${e.start_date} — ${e.is_current ? 'Present' : e.end_date}`}
            badge={e.is_current ? 'Current' : undefined}
            onEdit={() => startEdit(e)}
            onDelete={() => del(e.id)}
          />
        ))}
      </div>
    </div>
  )
}

// ─── Skills Tab ──────────────────────────────────────────────────────────────
function SkillsTab({ skills, onRefresh, onMsg }: { skills: Skill[]; onRefresh: () => void; onMsg: (m: string) => void }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Technical')
  const categories = ['Technical', 'Soft Skills', 'Languages']

  async function add() {
    if (!name.trim()) return
    await fetch('/api/skills', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name.trim(), category, order_index: skills.length }) })
    setName(''); onRefresh(); onMsg('Added!')
  }

  async function del(id: number) {
    await fetch(`/api/skills/${id}`, { method: 'DELETE' })
    onRefresh(); onMsg('Deleted')
  }

  const grouped: Record<string, Skill[]> = {}
  skills.forEach(s => {
    if (!grouped[s.category]) grouped[s.category] = []
    grouped[s.category].push(s)
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <AdminCard title="Add Skill">
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <AField label="Skill Name" value={name} onChange={setName} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '11px', color: S.muted, marginBottom: '6px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.05em' }}>Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="admin-field"
              style={{ minWidth: '140px' }}
            >
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <button
            onClick={add}
            style={{
              padding: '10px 20px',
              background: S.accent,
              color: '#020203',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <i className="fa-solid fa-plus" />
            Add
          </button>
        </div>
      </AdminCard>

      {Object.entries(grouped).map(([cat, items]) => (
        <AdminCard key={cat} title={cat}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {items.map(s => (
              <div
                key={s.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  background: 'rgba(34,197,94,0.07)',
                  border: '1px solid rgba(34,197,94,0.18)',
                  borderRadius: '50px',
                  paddingLeft: '12px',
                  paddingRight: '4px',
                  paddingTop: '4px',
                  paddingBottom: '4px',
                }}
              >
                <span style={{ fontSize: '13px', color: 'rgba(134,239,172,0.9)', fontFamily: 'JetBrains Mono, monospace' }}>{s.name}</span>
                <button
                  onClick={() => del(s.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(138,143,152,0.5)',
                    cursor: 'pointer',
                    padding: '2px 6px',
                    borderRadius: '50%',
                    fontSize: '11px',
                    transition: 'color 0.15s',
                    lineHeight: 1,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = S.danger }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(138,143,152,0.5)' }}
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>
            ))}
          </div>
        </AdminCard>
      ))}
    </div>
  )
}

// ─── Settings Tab ────────────────────────────────────────────────────────────
function SettingsTab({ settings, onRefresh, onMsg }: { settings: Settings; onRefresh: () => void; onMsg: (m: string) => void }) {
  const [form, setForm] = useState(settings)
  const [newPassword, setNewPassword] = useState('')

  useEffect(() => { setForm(settings) }, [settings])

  async function save() {
    const body: Record<string, string> = { ...form }
    if (newPassword) body.admin_password = newPassword
    await fetch('/api/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    setNewPassword(''); onRefresh(); onMsg('Settings saved!')
  }

  return (
    <AdminCard title="Profile Settings">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
          <AField label="Full Name" value={form.name} onChange={v => setForm(p => ({ ...p, name: v }))} />
          <AField label="Job Title" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} />
          <AField label="Email" value={form.email} onChange={v => setForm(p => ({ ...p, email: v }))} type="email" />
          <AField label="Phone" value={form.phone} onChange={v => setForm(p => ({ ...p, phone: v }))} />
          <AField label="Location" value={form.location} onChange={v => setForm(p => ({ ...p, location: v }))} />
          <AField label="LinkedIn URL" value={form.linkedin} onChange={v => setForm(p => ({ ...p, linkedin: v }))} />
          <AField label="GitHub URL" value={form.github} onChange={v => setForm(p => ({ ...p, github: v }))} />
        </div>
        <AField label="Professional Summary" value={form.summary} onChange={v => setForm(p => ({ ...p, summary: v }))} textarea rows={4} />

        <div style={{ paddingTop: '16px', borderTop: `1px solid ${S.border}` }}>
          <p style={{ fontSize: '12px', color: S.muted, fontFamily: 'JetBrains Mono, monospace', marginBottom: '10px' }}>
            Change Password
          </p>
          <AField label="New Password (leave blank to keep current)" value={newPassword} onChange={setNewPassword} type="password" />
        </div>

        <button
          onClick={save}
          style={{
            alignSelf: 'flex-start',
            padding: '10px 24px',
            background: S.accent,
            color: '#020203',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '13px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
          }}
        >
          <i className="fa-solid fa-floppy-disk" />
          Save Settings
        </button>
      </div>
    </AdminCard>
  )
}

// ─── Shared components ───────────────────────────────────────────────────────

function AdminCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{
      background: S.surface,
      border: `1px solid ${S.border}`,
      borderRadius: S.radius,
      padding: '20px 24px',
    }}>
      <h2 style={{ fontSize: '14px', fontWeight: 600, color: S.fg, marginBottom: '16px' }}>{title}</h2>
      {children}
    </div>
  )
}

function FormActions({ onSave, onCancel }: { onSave: () => void; onCancel?: () => void }) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
      <button
        onClick={onSave}
        style={{
          padding: '9px 20px',
          background: S.accent,
          color: '#020203',
          border: 'none',
          borderRadius: '8px',
          fontWeight: 600,
          fontSize: '13px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
        }}
      >
        <i className="fa-solid fa-floppy-disk" />
        Save
      </button>
      {onCancel && (
        <button
          onClick={onCancel}
          style={{
            padding: '9px 16px',
            background: 'transparent',
            border: `1px solid ${S.border}`,
            borderRadius: '8px',
            color: S.muted,
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          Cancel
        </button>
      )}
    </div>
  )
}

function ItemRow({
  title, subtitle, badge, onEdit, onDelete
}: {
  title: string; subtitle: string; badge?: string; onEdit: () => void; onDelete: () => void
}) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '12px',
      background: S.surface,
      border: `1px solid ${S.border}`,
      borderRadius: '10px',
      padding: '12px 16px',
    }}>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <p style={{ fontSize: '13px', fontWeight: 500, color: S.fg }}>{title}</p>
          {badge && (
            <span style={{
              fontSize: '10px',
              padding: '1px 7px',
              borderRadius: '4px',
              background: 'rgba(34,197,94,0.1)',
              color: S.accent,
              fontWeight: 600,
            }}>{badge}</span>
          )}
        </div>
        <p style={{ fontSize: '12px', color: S.muted, marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{subtitle}</p>
      </div>
      <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
        <button
          onClick={onEdit}
          style={{
            padding: '5px 12px',
            background: 'transparent',
            border: `1px solid ${S.border}`,
            borderRadius: '7px',
            color: S.muted,
            fontSize: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            transition: 'border-color 0.15s, color 0.15s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = S.borderHover
            e.currentTarget.style.color = S.fg
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = S.border
            e.currentTarget.style.color = S.muted
          }}
        >
          <i className="fa-solid fa-pen" style={{ fontSize: '10px' }} />
          Edit
        </button>
        <button
          onClick={onDelete}
          style={{
            padding: '5px 10px',
            background: 'rgba(239,68,68,0.06)',
            border: '1px solid rgba(239,68,68,0.15)',
            borderRadius: '7px',
            color: S.danger,
            fontSize: '12px',
            cursor: 'pointer',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.12)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.06)' }}
        >
          <i className="fa-solid fa-trash" style={{ fontSize: '10px' }} />
        </button>
      </div>
    </div>
  )
}

function AField({ label, value, onChange, textarea, rows, type, placeholder, disabled }: {
  label: string; value: string; onChange: (v: string) => void
  textarea?: boolean; rows?: number; type?: string; placeholder?: string; disabled?: boolean
}) {
  return (
    <div>
      <label style={{
        display: 'block',
        fontSize: '11px',
        color: S.muted,
        marginBottom: '6px',
        fontFamily: 'JetBrains Mono, monospace',
        letterSpacing: '0.05em',
      }}>
        {label}
      </label>
      {textarea ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          rows={rows || 3}
          className="admin-field"
          placeholder={placeholder}
          disabled={disabled}
          style={{ resize: 'vertical' }}
        />
      ) : (
        <input
          type={type || 'text'}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="admin-field"
          placeholder={placeholder}
          disabled={disabled}
        />
      )}
    </div>
  )
}
