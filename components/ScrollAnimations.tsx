'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function ScrollAnimations() {
  const pathname = usePathname()

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(
      '.work-item, .skill-tag, .digsy-pillar, .digsy-tech-card, .contact-block, .cs-app-grid'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )

    els.forEach((el) => {
      el.classList.add('fade-in')
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname])

  return null
}
