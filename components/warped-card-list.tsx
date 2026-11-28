'use client'

import { ArrowDownRight } from 'lucide-react'
import { useEffect, useRef } from 'react'

type CardItem = {
  title: string
  description: string
  category: string
  href: string
  color: string
  artLabel: string
}

type WarpedCardListProps = {
  items: readonly CardItem[]
  cursorLabel: string
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export function WarpedCardList({ items, cursorLabel }: WarpedCardListProps) {
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return

    const cards = Array.from(list.querySelectorAll<HTMLElement>('[data-warp-card]'))
    const visibleMedia = new Set<Element>()
    let active = false
    let frame = 0
    let previousY = window.scrollY
    let targetVelocity = 0
    let velocity = 0

    const cardObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleMedia.add(entry.target)
        else visibleMedia.delete(entry.target)
      }
    }, { rootMargin: '120px 0px' })

    cards.forEach((card) => cardObserver.observe(card))

    const listObserver = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting
      if (active) requestFrame()
      else if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }, { rootMargin: '120px 0px' })
    listObserver.observe(list)

    const handleScroll = () => {
      const nextY = window.scrollY
      targetVelocity = clamp((nextY - previousY) / 18, -5, 5)
      previousY = nextY
      requestFrame()
    }

    const requestFrame = () => {
      if (active && !frame) frame = requestAnimationFrame(updateCards)
    }

    const updateCards = () => {
      frame = 0
      velocity += (targetVelocity - velocity) * 0.12
      targetVelocity *= 0.86
      const viewportCenter = window.innerHeight * 0.5
      const velocitySkew = clamp(velocity * 0.11, -1.1, 1.1)

      for (const card of cards) {
        if (!visibleMedia.has(card)) continue
        const bounds = card.getBoundingClientRect()
        const distance = clamp((bounds.top + bounds.height / 2 - viewportCenter) / (window.innerHeight * 0.72), -1, 1)
        const tilt = -distance * 3.4
        const stretch = 1 + Math.min(Math.abs(velocity) * 0.0012, 0.008)
        card.style.transform = `perspective(1200px) rotateX(${tilt}deg) skewY(${velocitySkew}deg) scaleY(${stretch})`
        const media = card.querySelector<HTMLElement>('[data-warp-media]')
        if (media) media.style.transform = `translate3d(0, ${-distance * 12}px, 0) scale(1.08)`
      }

      if (Math.abs(velocity) > 0.015 || Math.abs(targetVelocity) > 0.015) requestFrame()
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    requestFrame()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      cardObserver.disconnect()
      listObserver.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [items])

  return (
    <div className="warp-list" ref={listRef}>
      {items.map((item, index) => (
        <a
          className="warp-card"
          data-warp-card
          data-cursor={cursorLabel}
          href={item.href}
          key={`${item.title}-${index}`}
          rel={item.href.startsWith('https://') ? 'noreferrer' : undefined}
          style={{ '--card-color': item.color } as React.CSSProperties}
          target={item.href.startsWith('https://') ? '_blank' : undefined}
        >
          <span className="warp-card-frame">
            <span className="warp-card-art" role="img" aria-label={item.artLabel}>
              <span className="warp-art-halo" data-warp-media aria-hidden="true" />
              <span className="warp-art-orbit" aria-hidden="true" />
              <span className="warp-art-grain" aria-hidden="true" />
              <span className="warp-card-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            </span>
            <span className="warp-card-copy">
              <span className="warp-card-category">{item.category}</span>
              <span className="warp-card-title">{item.title}</span>
              <span className="warp-card-description">{item.description}</span>
              <span className="warp-card-bottom">
                <span className="warp-card-underline" aria-hidden="true" />
                <ArrowDownRight aria-hidden="true" className="warp-card-arrow" size={22} strokeWidth={1.4} />
              </span>
            </span>
          </span>
        </a>
      ))}
    </div>
  )
}
