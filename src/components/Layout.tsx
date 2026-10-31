import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { clinic, navItems, seoFor, services, SITE_URL } from '../data/site'
import ChatWidget from './ChatWidget'
import { Button, Container } from './ui'

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" aria-label="Dental Syndicate home" className="flex items-center gap-2.5">
      <img src={`/images/logo-${light ? 'ivory' : 'navy'}.webp`} alt="" width="256" height="255" className="size-10" />
      <span className="text-lg leading-none font-semibold tracking-tight">Dental Syndicate</span>
    </Link>
  )
}

function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return undefined
    document.body.style.overflow = 'hidden'
    firstLinkRef.current?.focus()
    const toggle = toggleRef.current
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      toggle?.focus()
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`mx-auto transition-all duration-500 ease-out-expo ${scrolled ? 'max-w-6xl px-3 pt-3' : 'max-w-[1500px] px-0 pt-0'}`}>
        <nav
          aria-label="Main"
          className={`relative z-50 flex items-center justify-between transition-all duration-500 ease-out-expo ${
            scrolled && !open
              ? 'rounded-full bg-white/90 py-2 pr-2 pl-5 shadow-[0_8px_40px_rgb(11_31_58/0.12)] backdrop-blur-md'
              : 'px-5 py-5 sm:px-8 lg:px-12'
          }`}
        >
          <Logo />
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className="relative block rounded-full px-4 py-2 text-[0.95rem]">
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-navy/[0.07]"
                          transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
                        />
                      )}
                      <span className="relative">{label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block">
            <Button to="/appointment" variant="blue">Book Appointment</Button>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="flex size-12 items-center justify-center rounded-full bg-navy text-ivory lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ivory px-5 pt-28 pb-8 sm:px-8 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul>
              {navItems.map(({ to, label }, i) => (
                <motion.li
                  key={to}
                  className="border-b border-line"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink
                    ref={i === 0 ? firstLinkRef : undefined}
                    to={to}
                    end={to === '/'}
                    onClick={() => setOpen(false)}
                    className="block py-4 text-4xl tracking-tight"
                  >
                    {label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 space-y-5">
              <Button to="/appointment" variant="blue" className="w-full">Book Appointment</Button>
              <a href={clinic.phoneHref} className="block text-center text-ink">{clinic.phone}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

const YEAR = new Date().getFullYear()

function Footer() {
  const heading = 'mb-4 text-sm text-ivory/55'
  const link = 'text-ivory/90 transition-colors hover:text-teal-light'
  return (
    <footer className="bg-navy text-ivory">
      <Container className="pt-20 pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.1fr_1.3fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs leading-relaxed text-ivory/70">
              Specialist dental care at {clinic.name}, Broadway Commercial, DHA Phase 8, Lahore.
            </p>
            <ul className="mt-6 flex gap-5">
              {clinic.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${link} underline underline-offset-4`}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading} style={{ letterSpacing: 0, lineHeight: 1.4 }}>Explore</h2>
            <ul className="space-y-2.5">
              {navItems.map((n) => (
                <li key={n.to}><Link to={n.to} className={link}>{n.label}</Link></li>
              ))}
              <li><Link to="/appointment" className={link}>Book Appointment</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={heading} style={{ letterSpacing: 0, lineHeight: 1.4 }}>Services</h2>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.id}><Link to={`/#${s.id}`} className={link}>{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading} style={{ letterSpacing: 0, lineHeight: 1.4 }}>Visit</h2>
            <address className="leading-relaxed not-italic text-ivory/90">
              {clinic.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
            </address>
            <a href={clinic.phoneHref} className={`${link} mt-3 block`}>{clinic.phone}</a>
            <ul className="mt-3 space-y-1 text-sm text-ivory/70">
              {clinic.hours.map((h) => <li key={h.days}>{h.days}: {h.time}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-sm text-ivory/60 sm:flex-row sm:justify-between">
          <p>© {YEAR} {clinic.brand}. All rights reserved.</p>
          <p className="flex gap-5">
            <Link to="/privacy" className="hover:text-ivory">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-ivory">Terms of Service</Link>
          </p>
        </div>
      </Container>
    </footer>
  )
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function usePageMeta(pathname: string) {
  useEffect(() => {
    const { title, description, noindex } = seoFor(pathname)
    const url = SITE_URL + (pathname === '/' ? '/' : pathname)
    document.title = title
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [pathname])
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  const firstRender = useRef(true)
  const [landingPath] = useState(pathname)
  usePageMeta(pathname)

  useEffect(() => {
    const isFirst = firstRender.current
    firstRender.current = false
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    if (!isFirst) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-navy px-5 py-3 text-ivory focus:translate-y-0"
      >
        Skip to main content
      </a>
      <Header />
      <motion.main
        key={pathname}
        id="main"
        tabIndex={-1}
        className="outline-none"
        initial={pathname === landingPath ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <ChatWidget />
    </MotionConfig>
  )
}
