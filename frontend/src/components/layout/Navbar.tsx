import { Bus, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

import { ThemeToggle } from '@/components/ThemeToggle'
import { Button } from '@/components/ui/Button'
import { buttonVariants } from '@/components/ui/button-variants'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

interface NavItem {
  to: string
  label: string
}

const PUBLIC_LINKS: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/billing', label: 'Fare Estimator' },
]

const AUTHED_LINKS: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/book', label: 'Book a Ride' },
  { to: '/travel-log', label: 'Travel Log' },
  { to: '/billing', label: 'Fare Estimator' },
]

export function Navbar() {
  const { isAuthenticated, account, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = isAuthenticated ? AUTHED_LINKS : PUBLIC_LINKS
  const closeMenu = () => setMenuOpen(false)
  const handleLogout = () => {
    logout()
    closeMenu()
    navigate('/')
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary',
      isActive ? 'text-primary' : 'text-muted-foreground',
    )

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-16 items-center justify-between gap-4" aria-label="Main navigation">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2 text-lg font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Bus className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>TravelDaily</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.to === '/'} className={linkClass}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {isAuthenticated ? (
            <div className="hidden items-center gap-3 md:flex">
              <span className="max-w-[10rem] truncate text-sm text-muted-foreground">
                Hi, {account?.name}
              </span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Logout
              </Button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/login" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                Login
              </Link>
              <Link to="/register" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
                Get Started
              </Link>
            </div>
          )}

          <button
            type="button"
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'md:hidden')}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="animate-fade-in border-t border-border md:hidden">
          <ul className="container flex flex-col gap-1 py-3">
            {links.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} onClick={closeMenu} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="mt-2 border-t border-border pt-3">
              {isAuthenticated ? (
                <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Logout
                </Button>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className={buttonVariants({ variant: 'primary', size: 'sm' })}
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
