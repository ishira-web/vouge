"use client"
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const words: { text: string; orange?: boolean }[] = [
  { text: 'Vouge'            },
  { text: 'Software'         },
  { text: 'allows'           },
  { text: 'you'              },
  { text: 'to'               },
  { text: 'effortlessly',      orange: true  },
  { text: 'automate',          orange: true  },
  { text: 'anything'         },
  { text: 'your'             },
  { text: 'business'         },
  { text: 'needs.'           },
  { text: 'Delivering'       },
  { text: 'high-performance', orange: true  },
  { text: 'code'             },
  { text: 'and'              },
  { text: 'unmatched',        orange: true  },
  { text: 'support'          },
  { text: 'so'               },
  { text: 'you'              },
  { text: 'can'              },
  { text: 'focus'            },
  { text: 'on'               },
  { text: 'scale.',           orange: true  },
]

const WORD_END   = 0.78
const REVERT_S   = 0.85
const REVERT_E   = 1.00
const REVERT_IDX = 17

const DIM_OP  = 0.12
const FULL_OP = 1.00

/* floating element images */
const FLOAT_IMGS = [
  '/circle-448f73d1.png',
  '/download.png',
  '/worm-e8f0c8f6.png',
]

export default function WhyDifferent() {
  const wrapperRef    = useRef<HTMLDivElement>(null)
  const wordsRef      = useRef<(HTMLSpanElement | null)[]>([])
  const badgeRef      = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLParagraphElement>(null)
  const floatingRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrapper   = wrapperRef.current
    const container = floatingRef.current
    const els = wordsRef.current.filter(Boolean) as HTMLSpanElement[]
    if (!wrapper || !container || els.length === 0) return

    const N = els.length

    /* quickSetters — one pair per word, zero tween overhead */
    const setOpacity = els.map(el => gsap.quickSetter(el, 'opacity'))
    const setY       = els.map(el => gsap.quickSetter(el, 'y', 'px'))

    gsap.set(els, { opacity: DIM_OP, y: 8 })

    /* ── badge entrance ─────────────────────────────────── */
    gsap.from(badgeRef.current, {
      opacity: 0, y: -12, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: wrapper, start: 'top top', once: true },
    })

    /* ── scroll hint fade ───────────────────────────────── */
    gsap.to(scrollHintRef.current, {
      opacity: 0, y: 8, duration: 0.4, ease: 'power2.in',
      scrollTrigger: { trigger: wrapper, start: 'top top', end: '+=200', scrub: true },
    })

    /* ── word scrub ─────────────────────────────────────── */
    const st = ScrollTrigger.create({
      trigger: wrapper,
      start:  'top top',
      end:    'bottom bottom',
      scrub:  1,
      onUpdate(self) {
        const p        = self.progress
        const litFront = Math.min(p / WORD_END, 1) * (N + 4)

        for (let i = 0; i < N; i++) {
          const wp      = Math.max(0, Math.min(1, litFront - i))
          let   opacity = DIM_OP + wp * (FULL_OP - DIM_OP)
          let   yVal    = (1 - wp) * 8

          if (i >= REVERT_IDX && p > REVERT_S) {
            const rp = Math.min(1, (p - REVERT_S) / (REVERT_E - REVERT_S))
            opacity  = FULL_OP - rp * (FULL_OP - DIM_OP)
            yVal     = rp * 8
          }

          setOpacity[i](opacity)
          setY[i](yVal)
        }
      },
    })

    /* ── floating elements ──────────────────────────────────
       Elements pop up at random positions over the text,
       jump upward, then fall with gravity.                  */
    let sectionVisible = false
    let loopActive     = true
    let spawnTimer: ReturnType<typeof setTimeout> | null = null

    const observer = new IntersectionObserver(
      ([entry]) => { sectionVisible = entry.isIntersecting },
      { threshold: 0.05 }
    )
    observer.observe(wrapper)

    const spawnOne = () => {
      const src = FLOAT_IMGS[Math.floor(Math.random() * FLOAT_IMGS.length)]
      const img = document.createElement('img')
      img.src   = src
      img.style.cssText =
        'position:absolute;object-fit:contain;pointer-events:none;user-select:none;'

      const size   = 38 + Math.random() * 36          /* 38–74 px */
      img.style.width  = `${size}px`
      img.style.height = `${size}px`
      container.appendChild(img)

      const cw     = container.offsetWidth
      const ch     = container.offsetHeight
      const startX = 80 + Math.random() * (cw - 160)  /* avoid very edges */
      const startY = ch * (0.22 + Math.random() * 0.48)/* middle area = text zone */
      const jumpH  = 80 + Math.random() * 120
      const rot    = (Math.random() - 0.5) * 80
      const wobble = (Math.random() - 0.5) * 30        /* slight x drift on fall */

      gsap.set(img, { x: startX, y: startY, scale: 0, rotation: 0 })

      gsap.timeline({ onComplete: () => img.remove() })
        /* 1. pop in with spring */
        .to(img, {
          scale: 1, duration: 0.18, ease: 'back.out(3)',
        })
        /* 2. jump upward */
        .to(img, {
          y: startY - jumpH, rotation: rot, duration: 0.44, ease: 'power2.out',
        }, '-=0.06')
        /* 3. brief hang at peak — squash slightly */
        .to(img, { scaleY: 0.85, scaleX: 1.1, duration: 0.12, ease: 'power1.out' })
        .to(img, { scaleY: 1,    scaleX: 1,   duration: 0.08 })
        /* 4. fall with gravity */
        .to(img, {
          y:        startY + ch * 0.65,
          x:        startX + wobble,
          rotation: rot + (Math.random() - 0.5) * 60,
          scale:    0.55,
          duration: 0.72,
          ease:     'power3.in',
        })
    }

    const scheduleNext = () => {
      if (!loopActive) return
      spawnTimer = setTimeout(() => {
        if (sectionVisible) {
          spawnOne()
          /* occasionally spawn a second one shortly after */
          if (Math.random() > 0.55) {
            setTimeout(spawnOne, 220 + Math.random() * 360)
          }
        }
        scheduleNext()
      }, 1100 + Math.random() * 1600)
    }

    scheduleNext()
    setTimeout(() => ScrollTrigger.refresh(), 300)

    return () => {
      st.kill()
      loopActive = false
      if (spawnTimer) clearTimeout(spawnTimer)
      observer.disconnect()
      /* kill any in-flight tweens and remove orphaned elements */
      const orphans = container.querySelectorAll('img')
      orphans.forEach(el => { gsap.killTweensOf(el); el.remove() })
    }
  }, [])

  return (
    <div ref={wrapperRef} style={{ height: '800vh' }} className="bg-[#0a0a0a]">

      <div className="sticky top-0 h-screen flex flex-col justify-center px-8 md:px-20 select-none overflow-hidden">

        {/* word content — rendered first so floating elements appear on top */}
        <div className="max-w-7xl mx-auto w-full">

          <div ref={badgeRef} className="flex items-center gap-2 text-[#5227FF] mb-12">
            <span className="text-2xl font-light font-jura leading-none">{'{'}</span>
            <span className="text-[0.65rem] uppercase tracking-[0.3em] font-medium font-funnel-sans">
              Why Vouge ®
            </span>
            <span className="text-2xl font-light font-jura leading-none">{'}'}</span>
          </div>

          <h2 className="font-normal leading-[1.3] tracking-tight font-funnel-sans text-[clamp(1.4rem,3.5vw,2.8rem)]">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <span
                  ref={el => { wordsRef.current[i] = el }}
                  className="inline-block"
                  style={{ opacity: DIM_OP, color: w.orange ? '#F97316' : '#ffffff' }}
                >
                  {w.text}
                </span>
                {i < words.length - 1 && (
                  <span className="inline-block select-none text-transparent">&nbsp;</span>
                )}
              </span>
            ))}
          </h2>

          <p
            ref={scrollHintRef}
            className="mt-12 text-[0.65rem] tracking-[0.35em] uppercase text-white/30 font-funnel-sans"
          >
            Scroll to read
          </p>
        </div>
        {/* floating element stage — sits above text, pointer-events:none */}
        <div
          ref={floatingRef}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        />

      </div>
    </div>
  )
}
