import Image from 'next/image'

export default function ProfilePhoto() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
      <div style={{
        width: '260px',
        height: '320px',
        borderRadius: '20px',
        overflow: 'hidden',
        border: '1.5px solid rgba(34,197,94,0.3)',
        boxShadow: '0 0 40px rgba(34,197,94,0.15), 0 20px 60px rgba(0,0,0,0.5)',
        position: 'relative',
      }}>
        <Image
          src="/profile.jpg"
          alt="Muhammad Izz Syahmi"
          width={260}
          height={320}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
          priority
        />
      </div>
    </div>
  )
}