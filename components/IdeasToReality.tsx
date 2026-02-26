"use client"
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, Bot, BarChart3, Binary, CheckCircle2 } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const features = [
  { icon: Mail, label: 'Email and web support' },
  { icon: Bot, label: 'Virtual Bot Assistance' },
  { icon: BarChart3, label: 'Metric Monitoring & Analysis Tools' },
  { icon: Binary, label: 'Infrastructure Support Systems' },
]

const TechIcon = ({ children }: { children: React.ReactNode }) => (
  <div className="w-10 h-10 rounded-full bg-white/3 border border-white/8 flex items-center justify-center hover:bg-white/8 transition-colors duration-300">
    {children}
  </div>
)

export default function IdeasToReality() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)
  const featureRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Entrance animation for the whole section
      gsap.fromTo(leftColRef.current, 
        { opacity: 0, x: -30 }, 
        { 
          opacity: 1, x: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' } 
        }
      )

      gsap.fromTo(rightColRef.current, 
        { opacity: 0, x: 30, scale: 0.95 }, 
        { 
          opacity: 1, x: 0, scale: 1, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' } 
        }
      )

      // 2. Staggered reveal for feature items
      gsap.fromTo(featureRefs.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: leftColRef.current, start: 'top 60%' }
        }
      )

      // 3. Parallax effect for the code window
      gsap.to(rightColRef.current, {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })

      // 4. Scroll-linked code reveal
      const codeLines = gsap.utils.toArray('.code-line')
      gsap.fromTo(codeLines, 
        { opacity: 0.1, x: -10 },
        {
          opacity: 1, x: 0,
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 40%',
            end: 'top 10%',
            scrub: 0.5
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#0a0a0a] min-h-screen py-32 px-8 md:px-20 flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Column */}
        <div ref={leftColRef} className="space-y-12">
          <div className="space-y-4 mt-10">
            <h3 className="text-white/40 font-jura text-[10px] uppercase tracking-[0.3em] font-medium">
              From Ideas to Reality
            </h3>
            <h2 className="text-white font-funnel-sans text-3xl md:text-4xl font-bold leading-tight tracking-tight max-w-md">
              Whatever you imagine in technology, we make it real from here, <span className="text-[#5227FF]">VOGUE.</span>
            </h2>
          </div>

          <div className="space-y-4">
            {features.map((f, i) => (
              <div 
                key={i}
                ref={el => { featureRefs.current[i] = el }}
                className="group flex items-center gap-4 py-4 border-b border-white/5 hover:border-white/15 transition-colors duration-300 cursor-default"
              >
                <div className="w-8 h-8 flex items-center justify-center text-white/40 group-hover:text-[#5227FF] transition-colors duration-300">
                  <f.icon size={20} strokeWidth={1.5} />
                </div>
                <span className="text-white/60 group-hover:text-white transition-colors duration-300 text-sm font-funnel-sans">
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Mockup Window */}
        <div ref={rightColRef} className="relative">
          {/* Main Card */}
          <div className="w-full aspect-4/3 max-w-2xl bg-[#111114] rounded-3xl border border-white/8 shadow-[0_40px_100px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col mx-auto mt-28">
            {/* Window Header */}
            <div className="px-6 py-4 border-b border-white/6 flex items-center justify-between">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>
              <div className="flex gap-3">
                <TechIcon>
                  <svg width="20" height="20" viewBox="0 0 256 256" fill="white"><path d="M128 0 0 256h256L128 0z" /></svg>
                </TechIcon>
                <TechIcon>
                  <div className="w-5 h-5 rounded-full border-2 border-white/40 flex items-center justify-center text-[8px] font-bold">N</div>
                </TechIcon>
                <TechIcon>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4.5c1.11-1.12 2.78-1.5 4.5-1.5" /><path d="M15 12v5a7.1 7.1 0 0 1-2 4.5 7.07 7.07 0 0 1-4.5 2V19" /><circle cx="15" cy="9" r="2" /></svg>
                </TechIcon>
                <TechIcon>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                </TechIcon>
              </div>
            </div>

            {/* Code Content */}
            <div className="flex-1 p-8 font-mono text-[13px] leading-relaxed overflow-hidden ">
              <div className="space-y-1">
                <p className="code-line"><span className="text-[#C678DD]">import</span> <span className="text-[#E06C75]">Vogue</span> <span className="text-[#C678DD]">from</span> <span className="text-[#98C379]">"vogue-softwares/Vogue"</span>;</p>
                <br />
                <p className="code-line"><span className="text-[#C678DD]">export default</span> () <span className="text-[#C678DD]">=&gt;</span> {'{'}</p>
                <p className="code-line pl-4"><span className="text-[#C678DD]">return</span> (</p>
                <p className="code-line pl-8 text-white/40">&lt;<span className="text-[#E06C75]">Vogue.Root</span> <span className="text-[#D19A66]">variant</span>=<span className="text-[#98C379]">"fancy"</span>&gt;</p>
                <p className="code-line pl-12 text-white/40">&lt;<span className="text-[#E06C75]">Vogue.Badge</span> <span className="text-[#D19A66]">intent</span>=<span className="text-[#98C379]">"primary"</span>&gt;</p>
                <p className="code-line pl-16 text-white">New</p>
                <p className="code-line pl-12 text-white/40">&lt;/<span className="text-[#E06C75]">Vogue.Badge</span>&gt;</p>
                <p className="code-line pl-12 text-white/40">&lt;<span className="text-[#E06C75]">Vogue.Message</span>&gt;</p>
                <p className="code-line pl-16 text-[#ABB2BF]">Experience the latest Vogue UI components!</p>
                <p className="code-line pl-12 text-white/40">&lt;/<span className="text-[#E06C75]">Vogue.Message</span>&gt;</p>
                <p className="code-line pl-8 text-white/40">&lt;/<span className="text-[#E06C75]">Vogue.Root</span>&gt;</p>
                <p className="code-line pl-4">);</p>
                <p className="code-line">{'};'}</p>
              </div>
            </div>
          </div>

          {/* Abstract glows */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#5227FF]/20 rounded-full blur-[100px] -z-10" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#3300ff]/10 rounded-full blur-[100px] -z-10" />
        </div>

      </div>
    </section>
  )
}
