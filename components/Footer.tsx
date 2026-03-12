import Link from 'next/link'

interface FooterProps {
  links?: { label: string; href: string }[]
}

export default function Footer({ links }: FooterProps) {
  const defaultLinks = [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/' },
  ]
  const footerLinks = links ?? defaultLinks

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="footer-copy">© 2026 Jeff Whitehead</span>
        <div className="footer-links">
          {footerLinks.map((link) =>
            link.href.startsWith('http') ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener">
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            )
          )}
        </div>
      </div>
    </footer>
  )
}
