import { Bus, Github, Heart, Instagram, Linkedin, Mail, Youtube } from 'lucide-react'
import { type ComponentType } from 'react'
import { Link } from 'react-router-dom'

import { siteConfig } from '@/lib/site'

interface SocialLink {
  label: string
  href: string
  icon: ComponentType<{ className?: string }>
}

const socials: SocialLink[] = [
  { label: 'LinkedIn', href: siteConfig.links.linkedin, icon: Linkedin },
  { label: 'GitHub', href: siteConfig.links.github, icon: Github },
  { label: 'YouTube', href: siteConfig.links.youtube, icon: Youtube },
  { label: 'Instagram', href: siteConfig.links.instagram, icon: Instagram },
]

const productLinks = [
  { to: '/', label: 'Home' },
  { to: '/book', label: 'Book a Ride' },
  { to: '/travel-log', label: 'Travel Log' },
  { to: '/billing', label: 'Fare Estimator' },
]

const resourceLinks = [
  { href: siteConfig.repo, label: 'Source Code' },
  { href: `${siteConfig.repo}#readme`, label: 'Documentation' },
  { href: `${siteConfig.repo}/issues/new/choose`, label: 'Report an Issue' },
  { href: `${siteConfig.repo}/blob/main/CONTRIBUTING.md`, label: 'Contributing' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand + contact */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Bus className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>{siteConfig.shortName}</span>
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground">{siteConfig.description}</p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {siteConfig.email}
          </a>
        </div>

        {/* Product */}
        <nav aria-label="Product" className="space-y-3">
          <h2 className="text-sm font-semibold">Product</h2>
          <ul className="space-y-2">
            {productLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Resources */}
        <nav aria-label="Resources" className="space-y-3">
          <h2 className="text-sm font-semibold">Resources</h2>
          <ul className="space-y-2">
            {resourceLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Connect */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold">Connect</h2>
          <div className="flex flex-wrap gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-center text-sm text-muted-foreground sm:flex-row sm:text-left">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Open source — built for learning &amp; community
            <Heart className="h-4 w-4 text-destructive" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  )
}
