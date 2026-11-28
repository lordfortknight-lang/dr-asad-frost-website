'use client'

import { useEffect, useRef } from 'react'

 type PaperScrap = {
  x: number
  y: number
  size: number
  depth: number
  rotation: number
  spin: number
  sway: number
  phase: number
  speed: number
}

export function PaperParticles({ label }: { label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return

    let width = 0
    let height = 0
    let dpr = 1
    let frame = 0
    let active = false
    let visible = document.visibilityState === 'visible'
    let lastScrollY = window.scrollY
    let scrollPush = 0
    const scraps: PaperScrap[] = []

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = width < 700 ? 16 : 30
      scraps.length = 0
      for (let index = 0; index < count; index += 1) {
        scraps.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: 4 + Math.random() * 10,
          depth: 0.2 + Math.random() * 0.8,
          rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.012,
          sway: 0.25 + Math.random() * 0.75,
          phase: Math.random() * Math.PI * 2,
          speed: 0.16 + Math.random() * 0.35,
        })
      }
    }

    const draw = () => {
      frame = 0
      if (!active || !visible || reducedMotion.matches) return
      context.clearRect(0, 0, width, height)
      scrollPush *= 0.92

      for (const scrap of scraps) {
        scrap.phase += 0.009 * scrap.sway
        scrap.y += scrap.speed + scrollPush * scrap.depth * 0.018
        scrap.x += Math.sin(scrap.phase) * scrap.sway * 0.25
        scrap.rotation += scrap.spin + scrollPush * 0.00004 * scrap.depth
        if (scrap.y > height + 24) {
          scrap.y = -20
          scrap.x = Math.random() * width
        }

        const halfWidth = scrap.size * 0.55
        const halfHeight = scrap.size * 0.38
        context.save()
        context.translate(scrap.x, scrap.y)
        context.rotate(scrap.rotation)
        context.globalAlpha = 0.24 + scrap.depth * 0.3
        context.shadowColor = 'rgba(58, 42, 56, 0.2)'
        context.shadowBlur = 7
        context.shadowOffsetX = 1
        context.shadowOffsetY = 2
        context.fillStyle = '#fffdf8'
        context.beginPath()
        context.moveTo(-halfWidth, -halfHeight * 0.65)
        context.lineTo(halfWidth * 0.8, -halfHeight)
        context.lineTo(halfWidth, halfHeight * 0.55)
        context.lineTo(-halfWidth * 0.55, halfHeight)
        context.closePath()
        context.fill()
        context.restore()
      }

      frame = requestAnimationFrame(draw)
    }

    const requestFrame = () => {
      if (active && visible && !frame) frame = requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting
      if (active) requestFrame()
      else if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    observer.observe(canvas)

    const handleScroll = () => {
      const nextY = window.scrollY
      scrollPush = Math.max(-60, Math.min(60, nextY - lastScrollY))
      lastScrollY = nextY
      requestFrame()
    }
    const handleVisibility = () => {
      visible = document.visibilityState === 'visible'
      if (visible) requestFrame()
      else if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    requestFrame()

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('visibilitychange', handleVisibility)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas aria-hidden="true" aria-label={label} className="paper-particles" ref={canvasRef} />
}
