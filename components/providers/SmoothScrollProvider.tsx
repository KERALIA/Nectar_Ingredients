'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    // Disable on touch screens/mobile devices to prevent touch input hijacking on forms & inputs
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || isTouch) return

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
      prevent: (node) =>
        node.classList.contains('lenis-prevent') ||
        node.hasAttribute('data-lenis-prevent') ||
        node.closest('[data-lenis-prevent]') !== null,
    })
    lenisRef.current = lenis

    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Always start every new page at the top (both Lenis desktop and native mobile scroll),
  // unless navigating to an explicit hash anchor (e.g. /products#tomato-powder).
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.location.hash) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true })
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return <>{children}</>
}
