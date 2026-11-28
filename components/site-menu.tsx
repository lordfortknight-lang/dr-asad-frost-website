'use client'

import { ArrowDownRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { site } from '@/data/site'

export function SiteMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const lastLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstLinkRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
      if (event.key !== 'Tab') return
      if (event.shiftKey && document.activeElement === firstLinkRef.current) {
        event.preventDefault()
        lastLinkRef.current?.focus()
      } else if (!event.shiftKey && document.activeElement === lastLinkRef.current) {
        event.preventDefault()
        firstLinkRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const closeMenu = () => {
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <>
      <button
        aria-controls="full-screen-menu"
        aria-expanded={isOpen}
        aria-label={site.accessibility.menuButton}
        className={`menu-toggle${isOpen ? ' is-open' : ''}`}
        onClick={() => setIsOpen((open) => !open)}
        ref={triggerRef}
        type="button"
      >
        <span className="menu-toggle-label">{isOpen ? site.navigation.closeLabel : site.navigation.openLabel}</span>
        <span className="menu-toggle-icon" aria-hidden="true"><i /><i /></span>
      </button>
      {isOpen && <div aria-label={site.navigation.overlayLabel} aria-modal="true" className="menu-overlay" id="full-screen-menu" role="dialog">
        <nav aria-label={site.navigation.overlayLabel} className="menu-overlay-nav">
          {site.navigation.links.map((link, index) => (
            <a href={link.href} key={link.number} onClick={closeMenu} ref={index === 0 ? firstLinkRef : index === site.navigation.links.length - 1 ? lastLinkRef : undefined}>
              <span className="menu-overlay-number">{link.number}</span>
              <span className="menu-overlay-label">{link.label}</span>
              <ArrowDownRight aria-hidden="true" className="menu-overlay-arrow" size={25} strokeWidth={1.4} />
            </a>
          ))}
        </nav>
        <p className="menu-overlay-note">{site.brand.descriptor}</p>
      </div>}
    </>
  )
}
