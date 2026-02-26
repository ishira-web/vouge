"use client"
import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    // Keep a stable reference so we can remove it on cleanup
    const rafFn = (time: number) => lenis.raf(time * 1000)

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(rafFn)
    gsap.ticker.lagSmoothing(0)

    // Let ScrollTrigger know about the scroll source after Lenis is ready
    setTimeout(() => ScrollTrigger.refresh(), 100)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(rafFn)
    }
  }, [])

  return <>{children}</>
}
