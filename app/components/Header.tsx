'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import Asterisk from './Asterisk'

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Escape closes the menu and hands focus back to its button
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  // The menu covers the page: close it when focus moves on to what's behind
  const onBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (menuOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false)
  }

  const link = (href: string, active: boolean) => ({
    href,
    className: active ? 'active' : '',
    'aria-current': pathname === href ? ('page' as const) : undefined,
    // Also closes the menu when the link points to the current page
    onClick: () => setMenuOpen(false),
  })

  const links = (
    <>
      <Link {...link('/about', pathname === '/about')}>About</Link>
      <Link {...link('/projects', pathname.startsWith('/projects'))}>Projects</Link>
      <Link {...link('/contact', pathname === '/contact')}>Contact</Link>
      <a href="https://www.serp-secrets.com" target="_blank" rel="noopener">Blog</a>
    </>
  )

  return (
    <header onBlur={onBlur}>
      <div className="header-content">
        <Link href="/" className="logo" translate="no">
          <Asterisk />
          Filippo Danesi
        </Link>

        {/* Desktop nav */}
        <nav className="nav-desktop" aria-label="Main">{links}</nav>

        {/* Mobile menu toggle */}
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle nav-icon"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile fullscreen menu */}
      <div id="mobile-menu" className={`nav-mobile-overlay ${menuOpen ? 'open' : ''}`}>
        <nav className="nav-mobile-content" aria-label="Main">{links}</nav>
      </div>
    </header>
  )
}
