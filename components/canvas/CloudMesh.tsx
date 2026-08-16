'use client'

import { useEffect, useRef } from 'react'

type Node = {
  x: number
  y: number
  originX: number
  originY: number
  vx: number
  vy: number
  radius: number
}

function seeded(seed: number) {
  const value = Math.sin(seed * 999.91) * 43758.5453
  return value - Math.floor(value)
}

function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let width = 0
    let height = 0
    let nodes: Node[] = []
    const pointer = { x: 0.5, y: 0.42 }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    function layout() {
      const parent = canvas!.parentElement
      width = parent?.clientWidth || window.innerWidth
      height = parent?.clientHeight || 640
      canvas!.width = Math.floor(width * dpr)
      canvas!.height = Math.floor(height * dpr)
      canvas!.style.width = `${width}px`
      canvas!.style.height = `${height}px`
      context!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.round(Math.min(34, Math.max(18, width / 48)))
      nodes = Array.from({ length: count }, (_, index) => {
        const x = 0.08 + seeded(index + 11) * 0.84
        const y = 0.12 + seeded(index + 71) * 0.72
        return {
          x,
          y,
          originX: x,
          originY: y,
          vx: (seeded(index + 131) - 0.5) * 0.00018,
          vy: (seeded(index + 191) - 0.5) * 0.00016,
          radius: 1.1 + seeded(index + 251) * 1.15,
        }
      })
      if (media.matches) draw(0)
    }

    function draw(time: number) {
      context!.clearRect(0, 0, width, height)
      const t = time * 0.00012
      const parallaxX = (pointer.x - 0.5) * 0.035
      const parallaxY = (pointer.y - 0.5) * 0.028

      for (const node of nodes) {
        if (!media.matches) {
          node.x = node.originX + Math.sin(t + node.originY * 8) * 0.012 + node.vx * 120 + parallaxX
          node.y = node.originY + Math.cos(t * 0.85 + node.originX * 7) * 0.01 + node.vy * 120 + parallaxY
        }
      }

      context!.lineWidth = 1
      for (let index = 0; index < nodes.length; index += 1) {
        for (let other = index + 1; other < nodes.length; other += 1) {
          const dx = (nodes[index].x - nodes[other].x) * width
          const dy = (nodes[index].y - nodes[other].y) * height
          const distance = Math.hypot(dx, dy)
          if (distance > Math.min(width, height) * 0.16) continue
          const alpha = (1 - distance / (Math.min(width, height) * 0.16)) * 0.09
          context!.strokeStyle = `rgba(59, 130, 246, ${alpha})`
          context!.beginPath()
          context!.moveTo(nodes[index].x * width, nodes[index].y * height)
          context!.lineTo(nodes[other].x * width, nodes[other].y * height)
          context!.stroke()
        }
      }

      for (const node of nodes) {
        context!.beginPath()
        context!.fillStyle = 'rgba(59, 130, 246, 0.22)'
        context!.arc(node.x * width, node.y * height, node.radius + 1.8, 0, Math.PI * 2)
        context!.fill()
        context!.beginPath()
        context!.fillStyle = 'rgba(16, 33, 61, 0.28)'
        context!.arc(node.x * width, node.y * height, node.radius, 0, Math.PI * 2)
        context!.fill()
      }

      if (!media.matches) frame = window.requestAnimationFrame(draw)
    }

    function onPointerMove(event: PointerEvent) {
      pointer.x = event.clientX / window.innerWidth
      pointer.y = event.clientY / window.innerHeight
    }

    layout()
    draw(0)
    window.addEventListener('resize', layout)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', layout)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 size-full" />
}

export function CloudMesh() {
  const meshRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')

    function onPointerMove(event: PointerEvent) {
      if (media.matches || !mesh) return
      const x = (event.clientX / window.innerWidth - 0.5) * 18
      const y = (event.clientY / window.innerHeight - 0.5) * 12
      mesh.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  return (
    <div className="hero-atmosphere pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="hero-atmosphere-wash" />
      <div ref={meshRef} className="hero-atmosphere-motion">
        <div className="hero-atmosphere-mesh" />
        <div className="hero-atmosphere-orb hero-atmosphere-orb-a" />
        <div className="hero-atmosphere-orb hero-atmosphere-orb-b" />
        <div className="hero-atmosphere-orb hero-atmosphere-orb-c" />
        <div className="hero-atmosphere-grid" />
        <NetworkCanvas />
      </div>
      <div className="hero-atmosphere-vignette" />
    </div>
  )
}
