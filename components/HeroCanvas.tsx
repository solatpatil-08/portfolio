import { useEffect, useRef } from 'react'

interface Point {
  x: number
  y: number
  vx: number
  vy: number
  baseX: number
  baseY: number
  hue: 'indigo' | 'cyan'
  radius: number
}

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = 0
    let height = 0
    let points: Point[] = []
    let mouseX = -1000
    let mouseY = -1000
    let isVisible = true
    let isDark = document.documentElement.classList.contains('dark')

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const getPalette = () =>
      isDark
        ? {
            indigo: '99, 102, 241',
            cyan: '6, 182, 212',
            dotAlpha: 0.34,
            dotHoverAlpha: 0.78,
            lineAlpha: 0.16,
            haloInner: 'rgba(99, 102, 241, 0.15)',
            haloMid: 'rgba(6, 182, 212, 0.06)',
          }
        : {
            indigo: '79, 70, 229',
            cyan: '2, 132, 199',
            dotAlpha: 0.28,
            dotHoverAlpha: 0.65,
            lineAlpha: 0.13,
            haloInner: 'rgba(79, 70, 229, 0.10)',
            haloMid: 'rgba(2, 132, 199, 0.04)',
          }

    const seedPoints = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.parentElement?.clientWidth || window.innerWidth
      height = canvas.parentElement?.clientHeight || 600
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      points = []
      const spacing = width < 640 ? 64 : 58
      const rows = Math.ceil(height / spacing)
      const cols = Math.ceil(width / spacing)

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * spacing + (Math.random() - 0.5) * 14
          const y = r * spacing + (Math.random() - 0.5) * 14
          points.push({
            x,
            y,
            baseX: x,
            baseY: y,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
            hue: Math.random() > 0.7 ? 'cyan' : 'indigo',
            radius: Math.random() > 0.8 ? 1.85 : 1.25,
          })
        }
      }
    }

    const drawStatic = () => {
      const palette = getPalette()
      ctx.clearRect(0, 0, width, height)
      for (const pt of points) {
        ctx.fillStyle = `rgba(${pt.hue === 'cyan' ? palette.cyan : palette.indigo}, ${palette.dotAlpha})`
        ctx.beginPath()
        ctx.arc(pt.baseX, pt.baseY, pt.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    seedPoints()

    // Watch root class changes so toggling Light/Dark immediately recolors the canvas
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark')
      if (prefersReducedMotion) drawStatic()
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    if (prefersReducedMotion) {
      drawStatic()
      return () => themeObserver.disconnect()
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouseX = -1000
      mouseY = -1000
    }

    const handleResize = () => seedPoints()

    window.addEventListener('resize', handleResize)
    const parent = canvas.parentElement
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove)
      parent.addEventListener('mouseleave', handleMouseLeave)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    observer.observe(canvas)

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render)
        return
      }

      const palette = getPalette()
      ctx.clearRect(0, 0, width, height)

      // Subtle cursor radial spotlight halo
      if (mouseX > -500 && mouseY > -500) {
        const halo = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 175)
        halo.addColorStop(0, palette.haloInner)
        halo.addColorStop(0.5, palette.haloMid)
        halo.addColorStop(1, 'rgba(6, 182, 212, 0)')
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(mouseX, mouseY, 175, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let i = 0; i < points.length; i++) {
        const pt = points[i]

        pt.x += pt.vx
        pt.y += pt.vy

        if (Math.abs(pt.x - pt.baseX) > 14) pt.vx *= -1
        if (Math.abs(pt.y - pt.baseY) > 14) pt.vy *= -1

        const dx = mouseX - pt.x
        const dy = mouseY - pt.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const nearMouse = dist < 140
        if (nearMouse && dist > 0) {
          const force = (140 - dist) / 140
          pt.x -= (dx / dist) * force * 2.2
          pt.y -= (dy / dist) * force * 2.2
        }

        const alpha = nearMouse ? palette.dotHoverAlpha : palette.dotAlpha
        ctx.fillStyle = `rgba(${pt.hue === 'cyan' ? palette.cyan : palette.indigo}, ${alpha})`
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, nearMouse ? pt.radius + 0.55 : pt.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.lineWidth = 0.65
      for (let i = 0; i < points.length; i += 2) {
        const p1 = points[i]
        for (let j = i + 1; j < points.length; j += 3) {
          const p2 = points[j]
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distSq = dx * dx + dy * dy

          if (distSq < 4600) {
            const alpha = (1 - distSq / 4600) * palette.lineAlpha
            const rgb = p1.hue === 'cyan' || p2.hue === 'cyan' ? palette.cyan : palette.indigo
            ctx.strokeStyle = `rgba(${rgb}, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove)
        parent.removeEventListener('mouseleave', handleMouseLeave)
      }
      observer.disconnect()
      themeObserver.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80 dark:opacity-90 transition-opacity"
      aria-hidden="true"
    />
  )
}
