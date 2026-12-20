import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean }
type Packet = { a: number; b: number; t: number; speed: number }

const LINK_DISTANCE = 140
const MAX_PACKETS = 16

function readColors() {
  const s = getComputedStyle(document.documentElement)
  return {
    node: s.getPropertyValue('--network-node').trim() || '#888',
    edge: s.getPropertyValue('--network-edge').trim() || '#888',
    packet: s.getPropertyValue('--network-packet').trim() || '#2a9',
  }
}

/**
 * Animated distributed-network canvas: nodes drift, nearby nodes link up,
 * and message packets travel along the links. Colors come from CSS tokens so
 * it follows light/dark mode; with prefers-reduced-motion it renders one still frame.
 */
export function HeroNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let nodes: Node[] = []
    let packets: Packet[] = []
    let colors = readColors()
    let frame = 0
    let inView = true

    const seed = () => {
      const count = Math.round(Math.min(72, Math.max(22, (width * height) / 15000)))
      nodes = Array.from({ length: count }, () => {
        const hub = Math.random() < 0.14
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: hub ? 2.6 : 1.3 + Math.random() * 0.9,
          hub,
        }
      })
      packets = []
    }

    const distance = (a: Node, b: Node) => Math.hypot(a.x - b.x, a.y - b.y)

    const spawnPacket = () => {
      const a = Math.floor(Math.random() * nodes.length)
      const neighbours: number[] = []
      for (let j = 0; j < nodes.length; j++) {
        if (j !== a && distance(nodes[a], nodes[j]) < LINK_DISTANCE) neighbours.push(j)
      }
      if (!neighbours.length) return
      const b = neighbours[Math.floor(Math.random() * neighbours.length)]
      packets.push({ a, b, t: 0, speed: 0.008 + Math.random() * 0.012 })
    }

    const step = () => {
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
      }
      if (packets.length < MAX_PACKETS && Math.random() < 0.08) spawnPacket()
      const next: Packet[] = []
      for (const p of packets) {
        p.t += p.speed
        if (p.t < 1 && distance(nodes[p.a], nodes[p.b]) < LINK_DISTANCE * 1.15) {
          next.push(p)
        } else if (p.t >= 1 && Math.random() < 0.55) {
          // Forward the message to another hop, like a request fanning out.
          const from = p.b
          for (let j = 0; j < nodes.length; j++) {
            if (j !== from && j !== p.a && distance(nodes[from], nodes[j]) < LINK_DISTANCE) {
              next.push({ a: from, b: j, t: 0, speed: p.speed })
              break
            }
          }
        }
      }
      packets = next
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 1

      ctx.strokeStyle = colors.edge
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = distance(nodes[i], nodes[j])
          if (d < LINK_DISTANCE) {
            ctx.globalAlpha = (1 - d / LINK_DISTANCE) * 0.35
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
          }
        }
      }

      ctx.strokeStyle = colors.packet
      for (const p of packets) {
        const a = nodes[p.a]
        const b = nodes[p.b]
        ctx.globalAlpha = 0.35
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      for (const n of nodes) {
        ctx.globalAlpha = n.hub ? 0.85 : 0.55
        ctx.fillStyle = n.hub ? colors.packet : colors.node
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
        if (n.hub) {
          ctx.globalAlpha = 0.18
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r * 3, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.fillStyle = colors.packet
      for (const p of packets) {
        const a = nodes[p.a]
        const b = nodes[p.b]
        const x = a.x + (b.x - a.x) * p.t
        const y = a.y + (b.y - a.y) * p.t
        ctx.globalAlpha = 0.25
        ctx.beginPath()
        ctx.arc(x, y, 5, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const shouldAnimate = () => inView && !document.hidden && !reducedMotion.matches

    const loop = () => {
      step()
      draw()
      frame = shouldAnimate() ? requestAnimationFrame(loop) : 0
    }

    const sync = () => {
      if (shouldAnimate()) {
        if (!frame) frame = requestAnimationFrame(loop)
      } else {
        cancelAnimationFrame(frame)
        frame = 0
        draw()
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      if (reducedMotion.matches) {
        // Show a few static packets so the still frame still reads as a network.
        for (let i = 0; i < 8; i++) spawnPacket()
        packets.forEach((p) => (p.t = Math.random()))
      }
      draw()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    })
    intersection.observe(canvas)

    const themeObserver = new MutationObserver(() => {
      colors = readColors()
      draw()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    document.addEventListener('visibilitychange', sync)
    reducedMotion.addEventListener('change', sync)

    resize()
    sync()

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersection.disconnect()
      themeObserver.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reducedMotion.removeEventListener('change', sync)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
