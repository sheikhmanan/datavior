'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { label: 'Case Studies', href: '/case-studies/' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Process', href: '/#process' },
  { label: 'Writing', href: '/writing/' },
  { label: 'Contact', href: '/contact/' },
]

const CALENDLY_URL = 'https://calendly.com/sheikhmanan/30min'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_1px_3px_0_rgb(3_21_39/0.08)]' : 'border-b border-line'
      }`}
    >
      <nav className="container-site flex items-center justify-between h-16" aria-label="Main navigation">
        {/* Logo */}
        <Link
          href="/"
          className="font-bold text-xl text-ink tracking-tight hover:text-primary transition-colors"
          aria-label="Datavior — home"
        >
          Datavior
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm font-bold tracking-wide transition-colors duration-150 ${
                  pathname === link.href
                    ? 'text-primary'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Book Strategy Call
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] w-8 h-8 items-center justify-center"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span
            className={`block h-0.5 w-5 bg-ink transition-transform duration-200 ${
              open ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-ink transition-opacity duration-200 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-ink transition-transform duration-200 ${
              open ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-[400px] border-t border-line' : 'max-h-0'
        }`}
      >
        <ul className="container-site flex flex-col py-4 gap-1" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block py-3 text-sm font-bold text-ink-muted hover:text-ink transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-3">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              Book Strategy Call
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
