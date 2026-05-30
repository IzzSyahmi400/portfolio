import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Muhammad Izz Syahmi — Portfolio',
  description: 'WordPress Developer & SEO Specialist based in Ipoh, Perak, Malaysia.',
  openGraph: {
    title: 'Muhammad Izz Syahmi — Portfolio',
    description: 'WordPress Developer & SEO Specialist',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
