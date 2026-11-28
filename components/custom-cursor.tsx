'use client'

import { useEffect, useRef, useState } from 'react'

export function CustomCursor({ label, defaultLabel }: { label: string; defaultLabel: string }) {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [activeLabel, setActiveLabel] = useState(defaultLabel)

  useEffect(() => {
    const cursor = cursorRef.current
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!cursor || !finePointer.matches || reducedMotion.matches) return

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let x = targetX
    let y = targetY
    let frame = 0
    let visible = false

    const render = () => {
      frame = 0
      x += (targetX - x) * 0.22
      y += (targetY - y) * 0.22
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      if (Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1) frame = requestAnimationFrame(render)
    }

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      if (!visible) {
        visible = true
        cursor.classList.add('is-visible')
      }
      if (!frame) frame = requestAnimationFrame(render)
    }

    const onOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cursor]') : null
      const nextLabel = target?.dataset.cursor || defaultLabel
      cursor.classList.toggle('is-active', Boolean(target))
      setActiveLabel((current) => current === nextLabel ? current : nextLabel)
    }

    const onLeave = () => {
      visible = false
      cursor.classList.remove('is-visible', 'is-active')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [defaultLabel])

  return <div aria-hidden="true" className="custom-cursor" data-label={activeLabel} ref={cursorRef}>
    <span>{activeLabel || label}</span>
  </div>
}
