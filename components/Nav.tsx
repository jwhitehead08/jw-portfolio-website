'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const pathname = usePathname()
  const isDigsy = pathname === '/digsy'

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('')
      return
    }
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -60% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [pathname])

  const isActive = (id: string) => pathname === '/' && activeSection === id

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <div className="nav-inner">
        <Link href="/" className={`nav-logo${isDigsy ? ' nav-logo-teal' : ''}`}>
          JW
        </Link>
        <ul className="nav-links">
          <li>
            <Link href="/#work" className={isActive('work') ? 'active' : ''}>
              Work
            </Link>
          </li>
          <li>
            <Link href="/#about" className={isActive('about') ? 'active' : ''}>
              About
            </Link>
          </li>
          <li>
            <Link href="/#contact" className={isActive('contact') ? 'active' : ''}>
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
