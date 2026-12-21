'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import SwatchStrip from './SwatchStrip'
import Button from '../ui/Button'
import Magnet from '../ui/Magnet'
import { EASE, NI_SITE_REVEAL_EVENT } from '../../lib/motion'

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)

  /* Sync Hero Staging choreography with Preloader curtain opening */
  useEffect(() => {
    const win = window as unknown as { __niPreloaderDone?: boolean }
    if (win.__niPreloaderDone || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true)
      return
    }
    const onReveal = () => setRevealed(true)
    window.addEventListener(NI_SITE_REVEAL_EVENT, onReveal)
    // Safety fallback in case preloader is skipped or delayed
    const fallback = window.setTimeout(() => setRevealed(true), 3200)
    return () => {
      window.removeEventListener(NI_SITE_REVEAL_EVENT, onReveal)
      window.clearTimeout(fallback)
    }
  }, [])

  /* Continuous lerped physics parallax — 120fps buttery smooth depth + gentle scale breath */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let rafId: number
    let targetY = 0
    let currentY = 0
    let targetScale = 1
    let currentScale = 1
    let isRunning = false

    const updateParallax = () => {
      currentY += (targetY - currentY) * 0.1
      currentScale += (targetScale - currentScale) * 0.08
      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`
      }
      if (Math.abs(targetY - currentY) > 0.05 || Math.abs(targetScale - currentScale) > 0.0005) {
        rafId = requestAnimationFrame(updateParallax)
      } else {
        isRunning = false
      }
    }

    const handleScroll = () => {
      targetY = -window.scrollY * 0.15
      targetScale = 1 + Math.min(window.scrollY * 0.00012, 0.08)
      if (!isRunning) {
        isRunning = true
        rafId = requestAnimationFrame(updateParallax)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const pose = (delay: number, y = 20) => ({
    initial: { opacity: 1, y },
    animate: revealed
      ? { opacity: 1, y: [y, -2, 0] }
      : { opacity: 1, y },
    transition: {
      duration: 0.55,
      delay,
      times: [0, 0.74, 1],
      ease: EASE.editorial,
    },
  })

  return (
    <section
      className="relative flex flex-col justify-end overflow-hidden bg-black"
      style={{ minHeight: 'var(--vh100)' }}
      aria-label="Hero"
    >
      {/* Full-bleed hero background image with ample vertical bleed for smooth depth */}
      <div
        ref={imgRef}
        className="absolute inset-x-0 -top-[12%] h-[124%] pointer-events-none z-0 will-change-transform transform-gpu"
        aria-hidden="true"
      >
        {/* Hero Background Image Container */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/Images/hero-powder-flatlay.jpg"
            alt="Pure dehydrated ingredient powders flat-lay background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-100 opacity-100"
          />
        </div>

        {/* Crisp Dark Vignette Overlay (NO white haze) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/30 pointer-events-none" />
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
      </div>

      {/* Hero content — Staging the Focus & Pose-to-Pose choreography */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12 sm:pb-16 pt-32 sm:pt-36 lg:pt-44">
        <div className="max-w-3xl">

          {/* Location eyebrow — arrives first to anchor context */}
          <motion.p
            {...pose(0, 14)}
            className="inline-flex items-center gap-1.5 font-body text-xs font-medium tracking-[0.06em] uppercase text-amber-200/95 mb-5"
          >
            <svg
              className="w-3.5 h-3.5 text-ni-rust flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Surendranagar, Gujarat · Est. 2021</span>
          </motion.p>

          {/* Headline — Fraunces editorial serif steals focus with two-beat pose reveal */}
          <h1 className="font-fraunces text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold text-white leading-[1.06] tracking-[-0.025em] mb-6 drop-shadow-md">
            <motion.span {...pose(0.08, 30)} className="inline-block">
              <span className="italic text-amber-200 font-medium">Pure Nectar</span>{' '}
              Ingredients.
            </motion.span>
            <br />
            <motion.span {...pose(0.18, 30)} className="inline-block text-white">
              Whole produce, dried right.
            </motion.span>
          </h1>

          {/* Clear, human B2B value statement */}
          <motion.p
            {...pose(0.28, 22)}
            className="font-body text-base sm:text-lg text-neutral-200 font-normal leading-relaxed max-w-xl mb-8 sm:mb-10 drop-shadow-sm"
          >
            Dehydrated vegetable, fruit, and spice powders milled in Surendranagar for food brands and commercial kitchens. One ingredient per bag. No fillers, no flow agents.
          </motion.p>

          {/* CTA Buttons — Enhanced Magnet + Squash & Stretch + Follow Through */}
          <motion.div
            {...pose(0.36, 20)}
            className="flex flex-wrap gap-3.5 pt-1 mb-10 sm:mb-12 items-center"
          >
            <Magnet magnetStrength={3.2} padding={75} maxOffset={12} tilt={4} scale={1.03}>
              <Button
                variant="primary"
                size="lg"
                href="/products"
                className="h-12 sm:h-13 px-7 flex items-center justify-center rounded-full text-sm font-medium
                           bg-ni-rust text-white hover:bg-ni-rust-lt shadow-md
                           min-w-[180px]"
              >
                Explore 40 Powders
              </Button>
            </Magnet>
            <Button
              variant="ghost"
              size="lg"
              href="/contact"
              className="h-12 sm:h-13 px-7 flex items-center justify-center rounded-full text-sm font-medium
                         border border-white/30 text-white bg-black/35
                         hover:border-amber-200 hover:text-amber-100
                         min-w-[180px]"
            >
              Order Trial Pack
            </Button>
          </motion.div>

          {/* Clean technical spec strip — Secondary Action settle */}
          <motion.div
            {...pose(0.46, 16)}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8 pt-6 border-t border-white/20 max-w-2xl"
          >
            <div>
              <div className="font-body text-[11px] font-medium uppercase tracking-[0.08em] text-amber-200/85">Purity</div>
              <div className="text-white font-medium text-sm mt-1">100% single-source</div>
            </div>
            <div>
              <div className="font-body text-[11px] font-medium uppercase tracking-[0.08em] text-amber-200/85">Particle Size</div>
              <div className="text-white font-medium text-sm mt-1">80 to 100 mesh</div>
            </div>
            <div>
              <div className="font-body text-[11px] font-medium uppercase tracking-[0.08em] text-amber-200/85">Pack Scale</div>
              <div className="text-white font-medium text-sm mt-1">1 kg trial to 25 kg bags</div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Swatch Pill Strip — follows through smoothly without hiding */}
      <motion.div
        initial={{ opacity: 1, y: 14 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 1, y: 14 }}
        transition={{ duration: 0.52, delay: 0.25, ease: EASE.editorial }}
        className="relative z-10 mt-6 sm:mt-8 w-full"
      >
        <SwatchStrip />
      </motion.div>
    </section>
  )
}

