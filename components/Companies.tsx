"use client"
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    name: '100% Customizable',
    category: 'Custom Build',
    desc: 'Every solution is tailored precisely to your business logic, workflows, and brand identity — nothing off-the-shelf, ever. We build from scratch so it fits like a glove.',
  },
  {
    name: 'Secure Developments',
    category: 'Security',
    desc: 'Bank-grade security practices baked into every layer — from architecture design through to production deployment. Your data and your clients\' trust are never compromised.',
  },
  {
    name: 'Lightning-Fast Analytics',
    category: 'Performance',
    desc: 'Real-time dashboards and data pipelines that surface actionable insights the exact moment they happen. Make decisions at the speed your business demands.',
  },
  {
    name: 'Seamless Data Migration',
    category: 'Infrastructure',
    desc: 'Zero-downtime migrations that move your data safely, cleanly, and completely — with no disruption to operations. We handle the complexity so your team doesn\'t have to.',
  },
  {
    name: 'High-Level Resource Outsourcing',
    category: 'Talent',
    desc: 'Elite engineering talent on demand, embedded directly into your team, culture, and delivery rhythm. Senior engineers who ship — without the overhead of a full hire.',
  },
]

const LINE1 = ['Why', 'We', 'Are', 'Different']
const LINE2 = ['from', 'Others.']

export default function Companies() {
  const wrapperRef  = useRef<HTMLDivElement>(null)
  const sectionRef  = useRef<HTMLElement>(null)
  const headingRef  = useRef<HTMLDivElement>(null)
  const badgeRef    = useRef<HTMLDivElement>(null)
  const wordRefs    = useRef<(HTMLSpanElement | null)[]>([])
  const rowRefs     = useRef<(HTMLDivElement | null)[]>([])
  const contentRefs = useRef<(HTMLDivElement | null)[]>([])
  const arrowRefs   = useRef<(HTMLSpanElement | null)[]>([])
  const lineRefs    = useRef<(HTMLDivElement | null)[]>([])
  const numRefs     = useRef<(HTMLSpanElement | null)[]>([])
  const nameRefs    = useRef<(HTMLSpanElement | null)[]>([])
  const catRefs     = useRef<(HTMLSpanElement | null)[]>([])
  const descRefs    = useRef<(HTMLParagraphElement | null)[]>([])

  useEffect(() => {
    /* track which row is open (-1 = none) */
    let openIdx = -1

    const closeRow = (i: number) => {
      const row     = rowRefs.current[i]
      const content = contentRefs.current[i]
      const arrow   = arrowRefs.current[i]
      const line    = lineRefs.current[i]
      const num     = numRefs.current[i]
      const name    = nameRefs.current[i]
      const cat     = catRefs.current[i]
      const desc    = descRefs.current[i]

      if (row)     gsap.to(row,     { backgroundColor: 'rgba(0,0,0,0)', duration: 0.6, ease: 'power2.inOut' })
      if (content) gsap.to(content, { height: 0, opacity: 0, duration: 0.55, ease: 'power3.inOut' })
      if (line)    gsap.to(line,    { scaleX: 0, duration: 0.5, ease: 'power3.inOut' })
      if (arrow)   gsap.to(arrow,   { rotation: 0, color: 'rgba(255,255,255,0.3)', duration: 0.45 })
      if (num)     gsap.to(num,     { color: 'rgba(255,255,255,0.2)', duration: 0.45 })
      if (name)    gsap.to(name,    { color: 'rgba(255,255,255,0.85)', duration: 0.45 })
      if (cat)     gsap.to(cat,     { color: 'rgba(255,255,255,0.2)', duration: 0.45 })
      if (desc)    gsap.to(desc,    { color: 'rgba(255,255,255,0.45)', duration: 0.45 })

      openIdx = -1
    }

    const openRow = (i: number) => {
      if (openIdx !== -1 && openIdx !== i) closeRow(openIdx)
      if (openIdx === i) return

      const row     = rowRefs.current[i]
      const content = contentRefs.current[i]
      const arrow   = arrowRefs.current[i]
      const line    = lineRefs.current[i]
      const num     = numRefs.current[i]
      const name    = nameRefs.current[i]
      const cat     = catRefs.current[i]
      const desc    = descRefs.current[i]

      if (row)     gsap.to(row,     { backgroundColor: '#F97316', duration: 0.6, ease: 'power2.inOut' })
      if (content) {
        gsap.fromTo(content,
          { height: 0, opacity: 0 },
          { height: content.scrollHeight, opacity: 1, duration: 0.7, ease: 'power2.out' }
        )
      }
      if (line)  gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power3.out' })
      if (arrow) gsap.to(arrow, { rotation: 45, color: '#000000', duration: 0.45, ease: 'back.out(2)' })
      if (num)   gsap.to(num,   { color: '#000000', duration: 0.4 })
      if (name)  gsap.to(name,  { color: '#000000', duration: 0.4 })
      if (cat)   gsap.to(cat,   { color: '#000000', duration: 0.4 })
      if (desc)  gsap.to(desc,  { color: '#000000', duration: 0.4 })

      openIdx = i
    }

    /* ── initial states + entrance animations ─────────────── */
    const ctx = gsap.context(() => {
      const words    = wordRefs.current.filter(Boolean) as HTMLSpanElement[]
      const rows     = rowRefs.current.filter(Boolean)  as HTMLDivElement[]
      const contents = contentRefs.current.filter(Boolean) as HTMLDivElement[]

      gsap.set(contents, { height: 0, opacity: 0, overflow: 'hidden' })
      gsap.set(lineRefs.current.filter(Boolean),  { scaleX: 0, transformOrigin: 'left center' })
      gsap.set(numRefs.current.filter(Boolean),   { color: 'rgba(255,255,255,0.2)' })
      gsap.set(nameRefs.current.filter(Boolean),  { color: 'rgba(255,255,255,0.85)' })
      gsap.set(catRefs.current.filter(Boolean),   { color: 'rgba(255,255,255,0.2)' })
      gsap.set(arrowRefs.current.filter(Boolean), { color: 'rgba(255,255,255,0.3)' })
      gsap.set(descRefs.current.filter(Boolean),  { color: 'rgba(255,255,255,0.45)' })

      /* badge wipe */
      gsap.set(badgeRef.current, { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 })
      gsap.to(badgeRef.current, {
        clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.75, ease: 'power3.out',
        scrollTrigger: { trigger: badgeRef.current, start: 'top 85%', once: true },
      })

      /* heading word reveal */
      gsap.set(words, { y: '110%' })
      gsap.to(words, {
        y: '0%', duration: 0.95, stagger: 0.07, ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 80%', once: true },
      })

      /* rows stagger in */
      gsap.fromTo(rows,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: rows[0], start: 'top 85%', once: true },
        }
      )
    }, wrapperRef)

    /* ── native hover + click listeners ───────────────────── */
    const cleanups: (() => void)[] = []

    rowRefs.current.forEach((row, i) => {
      if (!row) return
      const onEnter = () => openRow(i)
      const onLeave = () => { if (openIdx === i) closeRow(i) }
      const onClick = () => openIdx === i ? closeRow(i) : openRow(i)
      row.addEventListener('mouseenter', onEnter)
      row.addEventListener('mouseleave', onLeave)
      row.addEventListener('click', onClick)
      cleanups.push(() => {
        row.removeEventListener('mouseenter', onEnter)
        row.removeEventListener('mouseleave', onLeave)
        row.removeEventListener('click', onClick)
      })
    })

    return () => {
      ctx.revert()
      cleanups.forEach(fn => fn())
    }
  }, [])

  return (
    <div ref={wrapperRef} className="overflow-hidden">
      <section ref={sectionRef} className="bg-[#0a0a0a] px-8 md:px-20 pt-12 pb-8 select-none">
        <div className="max-w-7xl mx-auto">

          {/* heading */}
          <div ref={headingRef} className="mb-14">
            <div ref={badgeRef} className="flex items-center gap-2 text-[#5227FF] mb-6">
              <span className="text-2xl font-light font-jura leading-none">{'{'}</span>
              <span className="text-[0.65rem] uppercase tracking-[0.3em] font-medium font-funnel-sans">Our Edge</span>
              <span className="text-2xl font-light font-jura leading-none">{'}'}</span>
            </div>

            <h2 className="font-normal tracking-tight font-funnel-sans leading-[1.15] text-[clamp(2rem,5vw,4.5rem)]">
              <div>
                {LINE1.map((word, i) => (
                  <span key={word} className="inline-block overflow-hidden align-bottom" style={{ marginRight: '0.28em' }}>
                    <span ref={el => { wordRefs.current[i] = el }} className="inline-block text-white">{word}</span>
                  </span>
                ))}
              </div>
              <div>
                {LINE2.map((word, i) => (
                  <span key={word} className="inline-block overflow-hidden align-bottom" style={{ marginRight: '0.28em' }}>
                    <span ref={el => { wordRefs.current[LINE1.length + i] = el }} className="inline-block text-white/20">{word}</span>
                  </span>
                ))}
              </div>
            </h2>
          </div>

          {/* accordion rows */}
          <div>
            {features.map((f, i) => (
              <div
                key={f.name}
                ref={el => { rowRefs.current[i] = el }}
                className="relative border-t border-white/[0.07] cursor-pointer"
                style={{ opacity: 0 }}
              >
                {/* orange sweep line */}
                <div
                  ref={el => { lineRefs.current[i] = el }}
                  className="absolute top-0 left-0 right-0 h-px bg-[#F97316]"
                />

                {/* header */}
                <div className="flex items-center justify-between py-6 gap-4">
                  <div className="flex items-center gap-5 min-w-0">
                    <span ref={el => { numRefs.current[i] = el }}
                      className="text-[0.58rem] font-mono shrink-0 w-5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span ref={el => { nameRefs.current[i] = el }}
                      className="text-[clamp(1.1rem,2.8vw,2.2rem)] font-normal font-funnel-sans tracking-tight truncate">
                      {f.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span ref={el => { catRefs.current[i] = el }}
                      className="hidden sm:block text-[0.6rem] tracking-[0.25em] uppercase font-funnel-sans">
                      {f.category}
                    </span>
                    <span ref={el => { arrowRefs.current[i] = el }}
                      className="text-lg leading-none"
                      style={{ display: 'inline-block' }}>
                      +
                    </span>
                  </div>
                </div>

                {/* expandable description */}
                <div ref={el => { contentRefs.current[i] = el }}>
                  <div className="pb-7 pl-10">
                    <p ref={el => { descRefs.current[i] = el }}
                      className="text-[0.88rem] leading-[1.9] font-funnel-sans max-w-2xl">
                      {f.desc}
                    </p>
                  </div>
                </div>

              </div>
            ))}

            {/* final bottom border */}
            <div className="border-t border-white/[0.07]" />
          </div>

        </div>
      </section>
    </div>
  )
}
