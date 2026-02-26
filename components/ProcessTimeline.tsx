"use client"
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── types ─────────────────────────────────────────────── */
interface StepEvent {
  label:     string
  labelSide: 'up' | 'down'
  xOffset:   number
  threshold: number
}
interface StepDef {
  label:     string
  sub:       string
  side:      'up' | 'down'
  x:         number
  threshold: number
  events?:   StepEvent[]
}

/* ── data ──────────────────────────────────────────────── */
/*
 * x positions are chosen so each step lands ~400 px inside the visible window
 * at its threshold (visible window = pan..pan+containerW, pan = getPan*min(t*1.2,1)).
 * QA Testing uses side:'up' so its branch is above the line – visually
 * separate from Developing's branch which runs below.
 */
const STEPS: StepDef[] = [
  {
    label: 'Client Meeting',
    sub:   'Discovery & Goals',
    side:  'up',
    x:     600,
    threshold: 0.07,
  },
  {
    label: 'Requirement Gathering',
    sub:   'Scope & Timeline',
    side:  'down',
    x:     900,
    threshold: 0.14,
    events: [
      { label: 'docs ready', labelSide: 'down', xOffset: 260, threshold: 0.20 },
    ],
  },
  {
    label: 'Designing',
    sub:   'UI / UX Prototypes',
    side:  'up',
    x:     1450,
    threshold: 0.30,
    events: [
      { label: 'review',   labelSide: 'up', xOffset: 140, threshold: 0.36 },
      { label: 'approved', labelSide: 'up', xOffset: 280, threshold: 0.42 },
    ],
  },
  {
    label: 'Developing',
    sub:   'Build & Iterate',
    side:  'down',
    x:     2050,
    threshold: 0.47,
    events: [
      { label: 'PR open',        labelSide: 'down', xOffset: 170, threshold: 0.52 },
      { label: 'PR merged',      labelSide: 'down', xOffset: 340, threshold: 0.57 },
      { label: 'branch deleted', labelSide: 'down', xOffset: 510, threshold: 0.62 },
    ],
  },
  {
    label: 'QA Testing',
    sub:   'Test & Validate',
    side:  'up',
    x:     3000,
    threshold: 0.70,
    events: [
      { label: 'QA test',     labelSide: 'up', xOffset: 160, threshold: 0.76 },
      { label: 'QA approved', labelSide: 'up', xOffset: 300, threshold: 0.82 },
    ],
  },
  {
    label: 'Handover',
    sub:   'Launch & Support',
    side:  'down',
    x:     3550,
    threshold: 0.87,
  },
  {
    label: 'Manage',
    sub:   'Ongoing Operations',
    side:  'up',
    x:     4050,
    threshold: 0.93,
  },
]

const stepEventOffset = STEPS.map((_, i) =>
  STEPS.slice(0, i).reduce((s, st) => s + (st.events?.length ?? 0), 0)
)
const totalEvents = STEPS.reduce((s, st) => s + (st.events?.length ?? 0), 0)

/* ── constants ─────────────────────────────────────────── */
const SVG_W    = 4200
const SVG_H    = 500
const LINE_Y   = 250
const BRANCH_H = 140
const TICK_GAP = 32

export default function ProcessTimeline() {
  /* Desktop refs */
  const wrapperRef      = useRef<HTMLDivElement>(null)
  const trackRef        = useRef<HTMLDivElement>(null)
  const badgeRef        = useRef<HTMLDivElement>(null)
  const headingRef      = useRef<HTMLHeadingElement>(null)
  const hintRef         = useRef<HTMLParagraphElement>(null)
  const progLineRef     = useRef<SVGLineElement>(null)
  const stepVBranchRefs = useRef<(SVGLineElement | null)[]>([])
  const stepHBranchRefs = useRef<(SVGLineElement | null)[]>([])
  const stepNodeRefs    = useRef<(SVGGElement | null)[]>([])
  const stepLabelRefs   = useRef<(SVGGElement | null)[]>([])
  const evNodeRefs      = useRef<(SVGGElement | null)[]>(Array(totalEvents).fill(null))
  const evLabelRefs     = useRef<(SVGGElement | null)[]>(Array(totalEvents).fill(null))

  /* Mobile refs */
  const mobileSectionRef = useRef<HTMLDivElement>(null)
  const mobileStepRefs   = useRef<(HTMLDivElement | null)[]>([])
  const mobileLineRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {
    /* ── DESKTOP ─────────────────────────────────────── */
    const wrapper  = wrapperRef.current
    const track    = trackRef.current
    const progLine = progLineRef.current

    if (wrapper && track && progLine) {
      const progLen = SVG_W - 100
      progLine.style.strokeDasharray  = String(progLen)
      progLine.style.strokeDashoffset = String(progLen)

      stepVBranchRefs.current.forEach(el => {
        if (!el) return
        el.style.strokeDasharray  = String(BRANCH_H)
        el.style.strokeDashoffset = String(BRANCH_H)
      })

      stepNodeRefs.current.forEach(el => {
        if (!el) return
        gsap.set(el, { scale: 0, opacity: 0, transformOrigin: '50% 50%', transformBox: 'fill-box' })
      })
      stepLabelRefs.current.forEach(el => { if (el) el.style.opacity = '0' })

      STEPS.forEach((step, si) => {
        if (!step.events?.length) return
        const hB  = stepHBranchRefs.current[si]
        if (!hB) return
        const len = step.events[step.events.length - 1].xOffset
        hB.style.strokeDasharray  = String(len)
        hB.style.strokeDashoffset = String(len)
      })

      evNodeRefs.current.forEach(el => {
        if (!el) return
        gsap.set(el, { scale: 0, opacity: 0, transformOrigin: '50% 50%', transformBox: 'fill-box' })
      })
      evLabelRefs.current.forEach(el => { if (el) el.style.opacity = '0' })

      gsap.set(badgeRef.current,   { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 })
      gsap.set(headingRef.current, { opacity: 0, y: 18 })
      gsap.set(hintRef.current,    { opacity: 0 })

      gsap.to(badgeRef.current, {
        clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: wrapper, start: 'top 80%', once: true },
      })
      gsap.to(headingRef.current, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.15,
        scrollTrigger: { trigger: wrapper, start: 'top 80%', once: true },
      })
      gsap.to(hintRef.current, {
        opacity: 1, duration: 0.6, delay: 0.5,
        scrollTrigger: { trigger: wrapper, start: 'top 80%', once: true },
      })
      gsap.to(hintRef.current, {
        opacity: 0,
        scrollTrigger: { trigger: wrapper, start: 'top top', end: '+=280', scrub: true },
      })

      const getPan = () => Math.max(0, SVG_W - (wrapper.clientWidth || window.innerWidth) + 80)

      ScrollTrigger.create({
        trigger: wrapper,
        start:   'top top',
        end:     'bottom bottom',
        scrub:   1.5,
        onUpdate(self) {
          const p = self.progress
          track.style.transform = `translateX(-${getPan() * Math.min(p * 1.2, 1)}px)`
          progLine.style.strokeDashoffset = String(progLen * (1 - Math.min(p * 1.35, 1)))

          STEPS.forEach((step, si) => {
            const sp = Math.max(0, Math.min(1, (p - step.threshold) / 0.06))

            const vb = stepVBranchRefs.current[si]
            if (vb) vb.style.strokeDashoffset = String(BRANCH_H * (1 - sp))

            const nd = stepNodeRefs.current[si]
            if (nd) gsap.set(nd, { scale: Math.min(sp * 1.6, 1), opacity: sp > 0.05 ? 1 : 0 })

            const lb = stepLabelRefs.current[si]
            if (lb) lb.style.opacity = String(Math.max(0, (sp - 0.45) / 0.55))

            if (step.events?.length) {
              const lastEv  = step.events[step.events.length - 1]
              const hBLen   = lastEv.xOffset
              const hBranch = stepHBranchRefs.current[si]
              if (hBranch) {
                const hStart = step.threshold + 0.04
                const hEnd   = lastEv.threshold
                const hP     = Math.max(0, Math.min(1, (p - hStart) / Math.max(0.01, hEnd - hStart)))
                hBranch.style.strokeDashoffset = String(hBLen * (1 - hP))
              }
              step.events.forEach((ev, ei) => {
                const fi  = stepEventOffset[si] + ei
                const evP = Math.max(0, Math.min(1, (p - ev.threshold) / 0.055))
                const eNd = evNodeRefs.current[fi]
                if (eNd) gsap.set(eNd, { scale: Math.min(evP * 1.6, 1), opacity: evP > 0.05 ? 1 : 0 })
                const eLb = evLabelRefs.current[fi]
                if (eLb) eLb.style.opacity = String(Math.max(0, (evP - 0.4) / 0.6))
              })
            }
          })
        },
      })
    }

    /* ── MOBILE ──────────────────────────────────────── */
    const mobileSection = mobileSectionRef.current
    if (mobileSection) {
      const steps = mobileStepRefs.current.filter(Boolean) as HTMLDivElement[]
      gsap.set(steps, { opacity: 0, x: 24 })
      gsap.set(mobileLineRef.current, { scaleY: 0, transformOrigin: 'top center' })

      gsap.to(mobileLineRef.current, {
        scaleY: 1, duration: 1.4, ease: 'power3.out',
        scrollTrigger: { trigger: mobileSection, start: 'top 75%', once: true },
      })
      gsap.to(steps, {
        opacity: 1, x: 0, duration: 0.6, stagger: 0.18, ease: 'power3.out',
        scrollTrigger: { trigger: mobileSection, start: 'top 75%', once: true },
      })
    }

    return () => ScrollTrigger.getAll().forEach(st => st.kill())
  }, [])

  /* tick positions */
  const ticks: number[] = []
  for (let x = 40; x < SVG_W; x += TICK_GAP) ticks.push(x)

  return (
    <div className="bg-[#0a0a0a] px-4 md:px-8 lg:px-16" style={{ overflowX: 'clip' }}>
      {/* ══════════════ DESKTOP ══════════════ */}
      <div ref={wrapperRef} style={{ height: '800vh' }} className="hidden md:block bg-[#0a0a0a]">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden select-none">

          {/* Header */}
          <div className="px-8 md:px-20 max-w-7xl mx-auto w-full mb-12">
            <div ref={badgeRef} className="flex items-center gap-2 text-[#5227FF] mb-5">
              <span className="text-2xl font-light font-jura leading-none">{'{'}</span>
              <span className="text-[0.65rem] uppercase tracking-[0.3em] font-medium font-funnel-sans">How We Work</span>
              <span className="text-2xl font-light font-jura leading-none">{'}'}</span>
            </div>
            <h2 ref={headingRef}
              className="font-normal font-funnel-sans tracking-tight leading-[1.1] text-[clamp(2rem,5vw,4rem)]">
              <span className="text-white">Our</span>
              <span className="text-white/20 ml-3">Production Process.</span>
            </h2>
          </div>

          {/* SVG Track */}
          <div ref={trackRef} style={{ width: `${SVG_W}px`, flexShrink: 0 }}>
            <svg
              width={SVG_W} height={SVG_H}
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              style={{ overflow: 'visible' }}
            >
              <defs>
                {/* Glow filter for pills */}
                <filter id="pill-glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#F97316" floodOpacity="0.45"/>
                </filter>
                {/* Noise / displacement for border wobble */}
                <filter id="noise-border" x="-8%" y="-20%" width="116%" height="140%">
                  <feTurbulence type="turbulence" baseFrequency="0.035 0.06" numOctaves="3" seed="8" result="noise"/>
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6"
                    xChannelSelector="R" yChannelSelector="G"/>
                </filter>
                {/* Subtle glow for main step pills */}
                <filter id="step-glow" x="-20%" y="-40%" width="140%" height="180%">
                  <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#F97316" floodOpacity="0.2"/>
                </filter>
              </defs>

              {/* Fine ticks */}
              {ticks.map(x => (
                <line key={x}
                  x1={x} y1={LINE_Y - 9} x2={x} y2={LINE_Y + 9}
                  stroke="rgba(255,255,255,0.045)" strokeWidth={1}
                />
              ))}
              {/* Bold ticks every 5 */}
              {ticks.filter((_, i) => i % 5 === 0).map(x => (
                <line key={`b-${x}`}
                  x1={x} y1={LINE_Y - 17} x2={x} y2={LINE_Y + 17}
                  stroke="rgba(255,255,255,0.09)" strokeWidth={1}
                />
              ))}

              {/* Base dim line */}
              <line x1={50} y1={LINE_Y} x2={SVG_W - 50} y2={LINE_Y}
                stroke="rgba(255,255,255,0.07)" strokeWidth={1}
              />
              {/* Orange progress line */}
              <line ref={progLineRef}
                x1={50} y1={LINE_Y} x2={SVG_W - 50} y2={LINE_Y}
                stroke="#F97316" strokeWidth={1.5} strokeLinecap="round"
                style={{ strokeDasharray: SVG_W - 100, strokeDashoffset: SVG_W - 100 }}
              />

              {/* prod pill */}
              <g>
                <rect x={0} y={LINE_Y - 14} width={106} height={28} rx={14}
                  fill="#0f0f0f" stroke="rgba(255,255,255,0.1)" strokeWidth={1}
                />
                <circle cx={13} cy={LINE_Y} r={3} fill="rgba(249,115,22,0.65)" />
                <text x={27} y={LINE_Y + 4.5}
                  fill="rgba(255,255,255,0.45)" fontSize={9} fontFamily="monospace">
                  production
                </text>
              </g>
              <text x={SVG_W - 38} y={LINE_Y + 5}
                fill="rgba(249,115,22,0.4)" fontSize={13} fontFamily="monospace">→</text>

              {/* ── STEPS ── */}
              {STEPS.map((step, si) => {
                const isUp    = step.side === 'up'
                const branchY = isUp ? LINE_Y - BRANCH_H : LINE_Y + BRANCH_H
                const pw      = Math.max(180, step.label.length * 9 + 36)
                const ph      = 32
                const pillY   = isUp ? branchY - ph - 10 : branchY + 10
                const hasEvs  = !!step.events?.length
                const lastEvX = hasEvs
                  ? step.x + step.events![step.events!.length - 1].xOffset
                  : step.x

                return (
                  <g key={step.label}>
                    {/* Vertical branch stem */}
                    <line
                      ref={el => { stepVBranchRefs.current[si] = el }}
                      x1={step.x} y1={LINE_Y} x2={step.x} y2={branchY}
                      stroke="rgba(249,115,22,0.45)" strokeWidth={1}
                      style={{ strokeDasharray: BRANCH_H, strokeDashoffset: BRANCH_H }}
                    />

                    {/* Horizontal branch extension */}
                    {hasEvs && (
                      <line
                        ref={el => { stepHBranchRefs.current[si] = el }}
                        x1={step.x} y1={branchY} x2={lastEvX} y2={branchY}
                        stroke="rgba(249,115,22,0.35)" strokeWidth={1}
                        style={{ strokeDasharray: step.events![step.events!.length - 1].xOffset, strokeDashoffset: step.events![step.events!.length - 1].xOffset }}
                      />
                    )}

                    {/* Sub-events */}
                    {step.events?.map((ev, ei) => {
                      const fi      = stepEventOffset[si] + ei
                      const evX     = step.x + ev.xOffset
                      const evUp    = ev.labelSide === 'up'
                      const connLen = 28
                      const connY2  = evUp ? branchY - connLen : branchY + connLen
                      const epw     = Math.max(88, ev.label.length * 7.4 + 30)
                      const eph     = 26
                      const epx     = evX - epw / 2
                      const epy     = evUp ? connY2 - eph : connY2

                      return (
                        <g key={ev.label}>
                          {/* Event node */}
                          <g ref={el => { evNodeRefs.current[fi] = el }} style={{ opacity: 0 }}>
                            <circle cx={evX} cy={branchY} r={9}
                              fill="rgba(249,115,22,0.07)"
                              stroke="rgba(249,115,22,0.22)" strokeWidth={1}
                            />
                            <circle cx={evX} cy={branchY} r={3.5}
                              fill="#F97316" stroke="#0a0a0a" strokeWidth={1.5}
                            />
                          </g>

                          {/* Event label pill */}
                          <g ref={el => { evLabelRefs.current[fi] = el }} style={{ opacity: 0 }}>
                            {/* dashed connector */}
                            <line
                              x1={evX} y1={branchY} x2={evX} y2={connY2}
                              stroke="rgba(249,115,22,0.3)" strokeWidth={1} strokeDasharray="3 2"
                            />

                            {/* noise border (wobbly outer ring) */}
                            <rect
                              x={epx - 1} y={epy - 1}
                              width={epw + 2} height={eph + 2} rx={14}
                              fill="none"
                              stroke="rgba(249,115,22,0.18)" strokeWidth={1.5}
                              filter="url(#noise-border)"
                            />

                            {/* animated marching-ants border */}
                            <rect
                              x={epx} y={epy}
                              width={epw} height={eph} rx={13}
                              fill="none"
                              stroke="#F97316" strokeWidth={1}
                              strokeDasharray="8 5"
                              strokeOpacity={0.55}
                            >
                              <animate
                                attributeName="stroke-dashoffset"
                                from="0" to="-39"
                                dur="2.4s" repeatCount="indefinite"
                              />
                            </rect>

                            {/* pill fill */}
                            <rect
                              x={epx} y={epy}
                              width={epw} height={eph} rx={13}
                              fill="#0f0f0f"
                              filter="url(#pill-glow)"
                            />

                            {/* orange dot */}
                            <circle cx={epx + 13} cy={epy + eph / 2} r={3} fill="#F97316" />

                            {/* centered text */}
                            <text
                              x={epx + 13 + (epw - 13) / 2}
                              y={epy + eph / 2 + 4}
                              textAnchor="middle"
                              fill="rgba(255,255,255,0.8)"
                              fontSize={10}
                              fontFamily="monospace"
                              letterSpacing="0.04em"
                            >
                              {ev.label}
                            </text>
                          </g>
                        </g>
                      )
                    })}

                    {/* Main node */}
                    <g ref={el => { stepNodeRefs.current[si] = el }} style={{ opacity: 0 }}>
                      <circle cx={step.x} cy={LINE_Y} r={12}
                        fill="rgba(249,115,22,0.07)"
                        stroke="rgba(249,115,22,0.18)" strokeWidth={1}
                      />
                      <circle cx={step.x} cy={LINE_Y} r={5}
                        fill="#F97316" stroke="#0a0a0a" strokeWidth={2}
                      />
                    </g>

                    {/* Step pill label */}
                    <g ref={el => { stepLabelRefs.current[si] = el }} style={{ opacity: 0 }}>
                      {/* animated border */}
                      <rect
                        x={step.x - pw / 2} y={pillY}
                        width={pw} height={ph} rx={16}
                        fill="none"
                        stroke="#F97316" strokeWidth={1}
                        strokeDasharray="12 6"
                        strokeOpacity={0.4}
                        filter="url(#step-glow)"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="0" to="-54"
                          dur="3s" repeatCount="indefinite"
                        />
                      </rect>
                      {/* pill fill */}
                      <rect
                        x={step.x - pw / 2} y={pillY}
                        width={pw} height={ph} rx={16}
                        fill="#111" stroke="rgba(249,115,22,0.18)" strokeWidth={1}
                      />
                      <circle cx={step.x - pw / 2 + 16} cy={pillY + ph / 2} r={3.5} fill="#F97316" />
                      <text
                        x={step.x - pw / 2 + 28} y={pillY + ph / 2 + 4.5}
                        fill="rgba(255,255,255,0.85)" fontSize={11.5}
                        fontFamily="'Funnel Sans', sans-serif" fontWeight="500"
                      >
                        {step.label}
                      </text>
                      {/* sub-label */}
                      <text
                        x={step.x}
                        y={isUp ? pillY - 11 : pillY + ph + 20}
                        textAnchor="middle"
                        fill="rgba(255,255,255,0.24)" fontSize={9.5}
                        fontFamily="monospace" letterSpacing="0.06em"
                      >
                        {step.sub}
                      </text>
                      {/* step number */}
                      <text
                        x={step.x}
                        y={isUp ? pillY - 25 : pillY + ph + 36}
                        textAnchor="middle"
                        fill="rgba(249,115,22,0.38)" fontSize={9}
                        fontFamily="monospace"
                      >
                        {String(si + 1).padStart(2, '0')}
                      </text>
                      {/* branch-tip circle */}
                      <circle cx={step.x} cy={branchY} r={3}
                        fill="none" stroke="rgba(249,115,22,0.38)" strokeWidth={1.5}
                      />
                    </g>
                  </g>
                )
              })}
            </svg>
          </div>

          <p ref={hintRef}
            className="mt-10 px-8 md:px-20 text-[0.6rem] tracking-[0.35em] uppercase text-white/20 font-funnel-sans">
            Scroll to explore process
          </p>
        </div>
      </div>

      {/* ══════════════ MOBILE ══════════════ */}
      <div ref={mobileSectionRef}
        className="md:hidden bg-[#0a0a0a] px-6 py-20 select-none">

        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-[#5227FF] mb-5">
            <span className="text-xl font-light font-jura leading-none">{'{'}</span>
            <span className="text-[0.6rem] uppercase tracking-[0.28em] font-medium font-funnel-sans">How We Work</span>
            <span className="text-xl font-light font-jura leading-none">{'}'}</span>
          </div>
          <h2 className="font-normal font-funnel-sans tracking-tight leading-[1.15] text-[clamp(1.8rem,8vw,3rem)]">
            <span className="text-white">Our</span>
            <span className="text-white/20 ml-2">Production Process.</span>
          </h2>
        </div>

        {/* Vertical timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            ref={mobileLineRef}
            className="absolute left-[11px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#F97316] via-[#F97316]/40 to-transparent"
            style={{ transform: 'scaleY(0)', transformOrigin: 'top center' }}
          />

          <div className="flex flex-col gap-0">
            {STEPS.map((step, si) => (
              <div
                key={step.label}
                ref={el => { mobileStepRefs.current[si] = el }}
                className="relative pl-10 pb-10"
                style={{ opacity: 0, transform: 'translateX(24px)' }}
              >
                {/* Dot on the line */}
                <div className="absolute left-0 top-1.5 w-6 h-6 flex items-center justify-center">
                  <div className="w-[18px] h-[18px] rounded-full bg-[#0a0a0a] border border-[#F97316]/30 flex items-center justify-center">
                    <div className="w-[7px] h-[7px] rounded-full bg-[#F97316]" />
                  </div>
                </div>

                {/* Step number */}
                <p className="text-[0.6rem] font-mono text-[#F97316]/50 mb-2 tracking-widest">
                  {String(si + 1).padStart(2, '0')}
                </p>

                {/* Step pill */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F97316]/20 bg-[#111] mb-2"
                  style={{ boxShadow: '0 0 12px rgba(249,115,22,0.08)' }}>
                  <div className="w-2 h-2 rounded-full bg-[#F97316] flex-shrink-0" />
                  <span className="text-[0.82rem] font-funnel-sans font-medium text-white/85">
                    {step.label}
                  </span>
                </div>

                {/* Sub label */}
                <p className="text-[0.68rem] font-mono text-white/25 tracking-wider mb-3">
                  {step.sub}
                </p>

                {/* Sub-events */}
                {step.events && step.events.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {step.events.map(ev => (
                      <div
                        key={ev.label}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#F97316]/25 bg-[#0f0f0f]"
                        style={{
                          boxShadow: '0 0 8px rgba(249,115,22,0.12)',
                          animation: 'mobile-pill-glow 2.5s ease-in-out infinite alternate',
                        }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                        <span className="text-[0.65rem] font-mono text-white/70 tracking-wide">
                          {ev.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes mobile-pill-glow {
            from { border-color: rgba(249,115,22,0.15); box-shadow: 0 0 6px rgba(249,115,22,0.08); }
            to   { border-color: rgba(249,115,22,0.45); box-shadow: 0 0 14px rgba(249,115,22,0.22); }
          }
        `}</style>
      </div>
    </div>
  )
}
