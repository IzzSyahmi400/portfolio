'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function FaceScene3D() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    const W = 300, H = 370

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    // Scene + camera
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 10)
    camera.position.z = 3.2

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.2))
    const dir1 = new THREE.DirectionalLight(0xffffff, 0.6)
    dir1.position.set(2, 3, 3)
    scene.add(dir1)
    const dir2 = new THREE.DirectionalLight(0xffffff, 0.3)
    dir2.position.set(-2, -1, 2)
    scene.add(dir2)

    // Programmatic depth map — nose/forehead closest, edges recede
    const dSize = 512
    const dCanvas = document.createElement('canvas')
    dCanvas.width = dCanvas.height = dSize
    const dCtx = dCanvas.getContext('2d')!

    const g1 = dCtx.createRadialGradient(
      dSize * 0.5, dSize * 0.42, dSize * 0.02,
      dSize * 0.5, dSize * 0.45, dSize * 0.47
    )
    g1.addColorStop(0,    '#ffffff')
    g1.addColorStop(0.22, '#e0e0e0')
    g1.addColorStop(0.48, '#a0a0a0')
    g1.addColorStop(0.75, '#505050')
    g1.addColorStop(1,    '#000000')
    dCtx.fillStyle = g1
    dCtx.fillRect(0, 0, dSize, dSize)

    // Extra nose bump
    const g2 = dCtx.createRadialGradient(
      dSize * 0.5, dSize * 0.53, 0,
      dSize * 0.5, dSize * 0.53, dSize * 0.09
    )
    g2.addColorStop(0,   'rgba(255,255,255,0.55)')
    g2.addColorStop(1,   'rgba(0,0,0,0)')
    dCtx.fillStyle = g2
    dCtx.fillRect(0, 0, dSize, dSize)

    const depthTex = new THREE.CanvasTexture(dCanvas)

    // Face mesh
    const geo = new THREE.PlaneGeometry(2, 2.5, 180, 180)
    const loader = new THREE.TextureLoader()
    const mat = new THREE.MeshStandardMaterial({
      displacementMap: depthTex,
      displacementScale: 0.55,
      displacementBias: -0.1,
    })
    loader.load('/profile.jpg', (tex) => { mat.map = tex; mat.needsUpdate = true })
    const mesh = new THREE.Mesh(geo, mat)
    scene.add(mesh)

    // Scroll → rotation
    let targetY = 0, targetX = 0, scroll = 0
    const onScroll = () => {
      scroll = window.scrollY / window.innerHeight
      targetY = Math.sin(scroll * Math.PI * 2) * 0.65
      targetX = Math.sin(scroll * Math.PI) * 0.18
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // Animation loop
    let rafId: number
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      mesh.rotation.y += (targetY - mesh.rotation.y) * 0.07
      mesh.rotation.x += (targetX - mesh.rotation.x) * 0.07
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      renderer.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div style={{ position: 'relative', width: '300px', height: '370px', flexShrink: 0 }}>
      {/* Glow */}
      <div style={{
        position: 'absolute', inset: '-14px', borderRadius: '20px',
        background: 'radial-gradient(circle, rgba(34,197,94,0.3) 0%, transparent 70%)',
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />
      {/* Canvas mount */}
      <div ref={mountRef} style={{ borderRadius: '16px', overflow: 'hidden', position: 'relative', zIndex: 1 }} />
      {/* Online dot */}
      <div style={{
        position: 'absolute', bottom: '10px', right: '10px',
        width: '20px', height: '20px', borderRadius: '50%',
        background: '#22c55e', border: '3px solid #020203',
        boxShadow: '0 0 12px rgba(34,197,94,0.8)', zIndex: 2,
        animation: 'pulseDot 2s ease-in-out infinite',
      }} />
    </div>
  )
}