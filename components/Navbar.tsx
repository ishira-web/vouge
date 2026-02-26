"use client"
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NAV_ITEMS = [
  { label: 'Home',     href: '/' },
  { label: 'About',   href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact',  href: '/contact' },
]

export default function Navbar() {
  const navRef          = useRef<HTMLElement>(null)
  const logoRef         = useRef<HTMLDivElement>(null)
  const linkRefs        = useRef<(HTMLAnchorElement | null)[]>([])
  const underlineRefs   = useRef<(HTMLSpanElement | null)[]>([])
  const ctaRef          = useRef<HTMLAnchorElement>(null)
  const mobileMenuRef   = useRef<HTMLDivElement>(null)
  const burgerRefs      = useRef<(HTMLSpanElement | null)[]>([])
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileOpenRef   = useRef(false)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    /* ── entrance ──────────────────────────────────────── */
    gsap.set(logoRef.current, { opacity: 0, x: -20 })
    gsap.set(linkRefs.current.filter(Boolean), { opacity: 0, y: -14 })
    gsap.set(ctaRef.current,  { opacity: 0, x: 20 })
    gsap.set(underlineRefs.current.filter(Boolean), {
      scaleX: 0, transformOrigin: 'left center',
    })

    gsap.timeline({ delay: 0.4 })
      .to(logoRef.current, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' })
      .to(linkRefs.current.filter(Boolean), {
        opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out',
      }, '-=0.5')
      .to(ctaRef.current, { opacity: 1, x: 0, duration: 0.55, ease: 'power3.out' }, '-=0.4')

    /* ── scroll-driven backdrop ────────────────────────── */
    ScrollTrigger.create({
      start: 'top+=64 top',
      onEnter: () =>
        gsap.to(nav, { backgroundColor: 'rgba(8,8,8,0.94)', duration: 0.5, ease: 'power2.out', overwrite: 'auto' }),
      onLeaveBack: () =>
        gsap.to(nav, { backgroundColor: 'rgba(8,8,8,0)', duration: 0.5, ease: 'power2.out', overwrite: 'auto' }),
    })

    /* ── link hover ────────────────────────────────────── */
    const cleanups: (() => void)[] = []

    linkRefs.current.forEach((link, i) => {
      if (!link) return
      const under = underlineRefs.current[i]

      const onEnter = () => {
        gsap.to(link,  { color: '#ffffff', duration: 0.22 })
        if (under) {
          gsap.set(under, { transformOrigin: 'left center' })
          gsap.to(under,  { scaleX: 1, duration: 0.38, ease: 'power3.out' })
        }
      }
      const onLeave = () => {
        gsap.to(link,  { color: 'rgba(255,255,255,0.5)', duration: 0.22 })
        if (under) {
          gsap.set(under, { transformOrigin: 'right center' })
          gsap.to(under,  { scaleX: 0, duration: 0.3, ease: 'power3.in' })
        }
      }

      link.addEventListener('mouseenter', onEnter)
      link.addEventListener('mouseleave', onLeave)
      cleanups.push(() => {
        link.removeEventListener('mouseenter', onEnter)
        link.removeEventListener('mouseleave', onLeave)
      })
    })

    return () => {
      cleanups.forEach(fn => fn())
      ScrollTrigger.getAll().forEach(st => st.kill())
    }
  }, [])

  /* ── click: press + spring animation ──────────────── */
  const handleClick = (i: number) => {
    const link  = linkRefs.current[i]
    const under = underlineRefs.current[i]
    if (!link) return

    gsap.timeline()
      .to(link,  { y: 4, color: '#F97316', duration: 0.1, ease: 'power2.in' })
      .to(link,  { y: 0, color: '#ffffff', duration: 0.5, ease: 'back.out(4)' })
    if (under) {
      gsap.timeline()
        .to(under, { scaleX: 1, transformOrigin: 'left center', duration: 0.15 })
        .to(under, { scaleX: 0, transformOrigin: 'right center', duration: 0.35, ease: 'power3.in', delay: 0.2 })
    }
  }

  /* ── mobile toggle ─────────────────────────────────── */
  const toggleMobile = () => {
    const next = !mobileOpenRef.current
    mobileOpenRef.current = next
    setMobileOpen(next)

    const menu = mobileMenuRef.current
    const [l1, l2, l3] = burgerRefs.current

    if (next) {
      gsap.set(menu, { display: 'flex', height: 0, opacity: 0 })
      gsap.to(menu, { height: 'auto', opacity: 1, duration: 0.45, ease: 'power3.out' })
      if (l1) gsap.to(l1, { rotation: 45,  y: 6.5, duration: 0.3, ease: 'power3.inOut' })
      if (l2) gsap.to(l2, { opacity: 0, scaleX: 0, duration: 0.18 })
      if (l3) gsap.to(l3, { rotation: -45, y: -6.5, duration: 0.3, ease: 'power3.inOut' })
    } else {
      gsap.to(menu, {
        height: 0, opacity: 0, duration: 0.35, ease: 'power3.in',
        onComplete: () => gsap.set(menu, { display: 'none' }),
      })
      if (l1) gsap.to(l1, { rotation: 0, y: 0, duration: 0.3, ease: 'power3.inOut' })
      if (l2) gsap.to(l2, { opacity: 1, scaleX: 1, duration: 0.3 })
      if (l3) gsap.to(l3, { rotation: 0, y: 0, duration: 0.3, ease: 'power3.inOut' })
    }
  }

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.05] select-none"
      style={{ backgroundColor: 'rgba(8,8,8,0)' }}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-20 h-[68px] flex items-center justify-between">

        {/* Logo */}
        <div ref={logoRef}>
          <a href="/" aria-label="Vouge home">
            <img
              src="/vogue-logo-light.png"
              alt="Vouge Software"
              className="h-7 w-auto object-contain"
              draggable={false}
            />
          </a>
        </div>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-10 list-none m-0 p-0">
          {NAV_ITEMS.map((item, i) => (
            <li key={item.label}>
              <a
                ref={el => { linkRefs.current[i] = el }}
                href={item.href}
                className="relative block pb-[3px] text-[0.68rem] tracking-[0.2em] uppercase font-funnel-sans font-medium"
                style={{ color: 'rgba(255,255,255,0.5)' }}
                onClick={() => handleClick(i)}
              >
                {item.label}
                <span
                  ref={el => { underlineRefs.current[i] = el }}
                  className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#F97316]"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          ref={ctaRef}
          href="/contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-[9px] text-[0.68rem] tracking-[0.2em] uppercase font-funnel-sans text-white/60 border border-white/[0.14] hover:border-[#F97316] hover:text-[#F97316] transition-colors duration-300"
        >
          Let&apos;s Talk
          <span className="text-sm leading-none">→</span>
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] p-2 bg-transparent border-0 cursor-pointer"
          onClick={toggleMobile}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          <span ref={el => { burgerRefs.current[0] = el }} className="block w-6 h-[1.5px] bg-white/80 origin-center" />
          <span ref={el => { burgerRefs.current[1] = el }} className="block w-[14px] h-[1.5px] bg-white/80 origin-center" />
          <span ref={el => { burgerRefs.current[2] = el }} className="block w-6 h-[1.5px] bg-white/80 origin-center" />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        ref={mobileMenuRef}
        className="md:hidden flex-col bg-[#080808] border-t border-white/[0.05] overflow-hidden"
        style={{ display: 'none', height: 0 }}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="px-8 py-5 text-white/50 text-[0.72rem] tracking-[0.25em] uppercase font-funnel-sans font-medium border-b border-white/[0.04] hover:text-[#F97316] hover:bg-white/[0.02] transition-colors block"
          >
            {item.label}
          </a>
        ))}
        <a
          href="/contact"
          className="mx-8 my-6 py-3 text-center text-[0.68rem] tracking-[0.2em] uppercase font-funnel-sans text-[#F97316] border border-[#F97316]/30 hover:bg-[#F97316]/[0.07] transition-colors block"
        >
          Let&apos;s Talk →
        </a>
      </div>
    </nav>
  )
}
