'use client'
export default function Footer({ name }: { name: string }) {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '32px 24px',
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <p style={{
          fontSize: '13px',
          fontFamily: 'JetBrains Mono, monospace',
          color: 'rgba(138,143,152,0.5)',
        }}>
          © {new Date().getFullYear()} {name}
        </p>
          <p style={{
            fontSize: '12px',
            fontFamily: 'JetBrains Mono, monospace',
            color: 'rgba(138,143,152,0.35)',
          }}>
            built with next.js
          </p>
      </div>
    </footer>
  )
}

