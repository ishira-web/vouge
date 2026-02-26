"use client"
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const companies = [
  { name: 'Sampath Bank',    logo: '/sampath-bank.png' },
  { name: 'Dialog H|ONE',    logo: '/sampath-bank.png' },
  { name: 'Dialog Axiata',   logo: '/sampath-bank.png' },
  { name: 'Kawaali',         logo: '/sampath-bank.png' },
  { name: 'Coop Hospital',   logo: '/sampath-bank.png' },
  { name: 'DYS',             logo: '/sampath-bank.png' },
  { name: 'Coop Life',       logo: '/sampath-bank.png' },
  { name: 'Ishan Soft Toys', logo: '/sampath-bank.png' },
]

const SLOT_W = 220

export default function CompaniesSlider() {
  const sectionRef    = useRef<HTMLElement>(null)
  const labelRef      = useRef<HTMLDivElement>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section    = sectionRef.current
    const label      = labelRef.current
    const scrollArea = scrollAreaRef.current
    if (!section || !label || !scrollArea) return

    /* ── entrance animations (fire before pin activates) ── */
    const ctx = gsap.context(() => {
      gsap.fromTo(section, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 88%', once: true },
      })

      gsap.set(label, { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 })
      gsap.to(label, {
        clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.9, delay: 0.25,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 85%', once: true },
      })
    }, sectionRef)

    /* ── horizontal scroll pin ──
       section pins when its top reaches viewport top.
       while pinned, vertical scroll drives scrollArea.scrollLeft.
       once logos are fully scrolled, section unpins → normal scroll resumes. */
    let st: ScrollTrigger | undefined

    const initPin = () => {
      const maxScroll = scrollArea.scrollWidth - scrollArea.clientWidth
      if (maxScroll <= 0) return

      st = ScrollTrigger.create({
        trigger:            section,
        start:              'top top',
        end:                () => `+=${maxScroll}`,
        pin:                true,
        scrub:              1,
        invalidateOnRefresh: true,
        onUpdate(self) {
          const max = scrollArea.scrollWidth - scrollArea.clientWidth
          scrollArea.scrollLeft = self.progress * max
        },
      })
    }

    /* delay so layout is fully painted before measuring */
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
      initPin()
    }, 400)

    return () => {
      clearTimeout(timer)
      ctx.revert()
      st?.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-[#0a0a0a] border-t border-white/5 h-screen flex flex-col justify-center px-8 md:px-20"
    >
      {/* label */}
      <div className="max-w-7xl mx-auto w-full mb-12">
        <div ref={labelRef} className="flex items-center gap-3">
          <div className="h-px w-6 bg-white/20" />
          <p className="text-[0.6rem] uppercase tracking-[0.4em] text-white/30 font-funnel-sans">
            Companies we worked with
          </p>
        </div>
      </div>

      {/* slider track */}
      <div className="relative">

        {/* edge fades */}
        <div
          className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none"
          style={{ width: '10rem', background: 'linear-gradient(to right, #0a0a0a 40%, transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none"
          style={{ width: '10rem', background: 'linear-gradient(to left, #0a0a0a 40%, transparent)' }}
        />

        {/* overflow area — scrollLeft driven by ScrollTrigger, scrollbar hidden */}
        <div
          ref={scrollAreaRef}
          className="overflow-x-auto select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="flex items-center w-max px-40">
            {companies.map((c, i) => (
              <div
                key={i}
                className="shrink-0 flex items-center justify-center"
                style={{ width: `${SLOT_W}px`, height: '80px', padding: '0 40px' }}
              >
                <img
                  src={c.logo}
                  alt={c.name}
                  draggable={false}
                  style={{
                    width:      '120px',
                    height:     '44px',
                    objectFit:  'contain',
                    filter:     'grayscale(1) brightness(0) invert(1)',
                    opacity:    0.4,
                    transition: 'opacity 0.3s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '0.95')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '0.4')}
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
