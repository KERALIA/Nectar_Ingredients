'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(CustomEase)

interface AmbientMote {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  baseAlpha: number
  phase: number
  color: string
  depth: number
}

const MOTE_COLORS = ['#FDE68A', '#F5E6C8', '#E0B473', '#D4A017', '#F5F0E8']

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [done, setDone] = useState(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const creviceLightRef = useRef<HTMLDivElement>(null)
  const leftLiningRef = useRef<HTMLDivElement>(null)
  const rightLiningRef = useRef<HTMLDivElement>(null)
  const leftPanelRef = useRef<HTMLDivElement>(null)
  const rightPanelRef = useRef<HTMLDivElement>(null)
  const seamBeamRef = useRef<HTMLDivElement>(null)
  const centerStageRef = useRef<HTMLDivElement>(null)
  const logoWrapRef = useRef<HTMLDivElement>(null)
  const logoImgRef = useRef<HTMLImageElement>(null)
  const logoSheenRef = useRef<HTMLDivElement>(null)
  const logoHaloRef = useRef<HTMLDivElement>(null)
  const wordmarkRef = useRef<HTMLSpanElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)
  const sublabelRef = useRef<HTMLSpanElement>(null)
  const bottomBarWrapRef = useRef<HTMLDivElement>(null)
  const bottomBarRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const leftFrameRef = useRef<HTMLDivElement>(null)
  const rightFrameRef = useRef<HTMLDivElement>(null)
  const topClaspRef = useRef<HTMLDivElement>(null)
  const bottomClaspRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const mainContent = document.querySelector<HTMLElement>('[data-site-content]')

    if (prefersReduced) {
      if (mainContent) gsap.set(mainContent, { opacity: 1 })
      ;(window as unknown as { __niPreloaderDone?: boolean }).__niPreloaderDone = true
      window.dispatchEvent(new CustomEvent('ni-site-reveal'))
      setDone(true)
      onCompleteRef.current?.()
      return
    }

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    const restoreScroll = () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
    }

    // ─── Subtle Overhead Gallery Dust Motes (Restrained Luxury) ───────────
    const canvas = canvasRef.current
    const pCtx = canvas?.getContext('2d') ?? null
    let rafId = 0
    let width = window.innerWidth
    let height = window.innerHeight
    let cx = width / 2
    let cy = height / 2

    const isMobile = width < 768
    const moteCount = isMobile ? 28 : 48
    const motes: AmbientMote[] = []

    const sim = {
      phase: 'calm' as 'calm' | 'open',
      globalAlpha: 0,
    }

    const seedMotes = () => {
      motes.length = 0
      const coneSpreadX = isMobile ? width * 0.42 : width * 0.34
      for (let i = 0; i < moteCount; i++) {
        const depth = 0.4 + Math.random() * 0.8
        const x = cx + (Math.random() - 0.5) * 2 * coneSpreadX * (0.4 + Math.random() * 0.85)
        const y = Math.random() * height
        motes.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.14 * depth,
          vy: (-0.12 - Math.random() * 0.24) * depth,
          size: (0.55 + Math.random() * 1.15) * depth,
          alpha: 0,
          baseAlpha: (0.14 + Math.random() * 0.32) * depth,
          phase: Math.random() * Math.PI * 2,
          color: MOTE_COLORS[Math.floor(Math.random() * MOTE_COLORS.length)],
          depth,
        })
      }
    }

    const resizeCanvas = () => {
      if (!canvas || !pCtx) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      cx = width / 2
      cy = height / 2
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resizeCanvas()
    seedMotes()
    window.addEventListener('resize', resizeCanvas)

    let lastTime = performance.now()

    const renderMotes = (now: number) => {
      if (!pCtx) return
      const dt = Math.min((now - lastTime) / 16.6667, 2.5)
      lastTime = now
      pCtx.clearRect(0, 0, width, height)

      // Faint directional gallery overhead falloff cone
      if (sim.globalAlpha > 0.01) {
        const coneGrad = pCtx.createRadialGradient(
          cx,
          height * 0.08,
          10,
          cx,
          height * 0.42,
          Math.max(width, height) * 0.52
        )
        coneGrad.addColorStop(0, `rgba(253, 230, 138, ${0.075 * sim.globalAlpha})`)
        coneGrad.addColorStop(0.45, `rgba(188, 75, 32, ${0.032 * sim.globalAlpha})`)
        coneGrad.addColorStop(1, 'rgba(26, 26, 26, 0)')
        pCtx.fillStyle = coneGrad
        pCtx.fillRect(0, 0, width, height)
      }

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i]
        if (sim.phase === 'calm') {
          m.x += (m.vx + Math.sin(now * 0.0006 + m.phase) * 0.08) * dt
          m.y += m.vy * dt
          if (m.y < -12) m.y = height + 12
          const pulse = 0.68 + 0.32 * Math.sin(now * 0.0014 + m.phase)
          m.alpha = m.baseAlpha * pulse * sim.globalAlpha
        } else {
          const side = m.x < cx ? -1 : 1
          m.vx += side * (0.18 + 0.14 * m.depth) * dt
          m.x += m.vx * dt
          m.y += m.vy * dt
          m.alpha *= Math.pow(0.955, dt)
        }

        if (m.alpha <= 0.008) continue

        pCtx.save()
        pCtx.globalAlpha = Math.min(1, m.alpha)
        pCtx.fillStyle = m.color
        pCtx.beginPath()
        pCtx.arc(m.x, m.y, m.size, 0, Math.PI * 2)
        pCtx.fill()
        pCtx.restore()
      }

      rafId = requestAnimationFrame(renderMotes)
    }

    rafId = requestAnimationFrame(renderMotes)

    // ─── GSAP Master Choreography ─────────────────────────────────────────
    const counterState = { val: 0 }

    const ctx = gsap.context(() => {
      CustomEase.create('curtainEase', '0.77, 0, 0.175, 1')
      CustomEase.create('liningTrail', '0.73, 0, 0.14, 1')

      // Initial resting states
      gsap.set([leftPanelRef.current, rightPanelRef.current], { xPercent: 0, autoAlpha: 1 })
      gsap.set([leftLiningRef.current, rightLiningRef.current], { xPercent: 0, autoAlpha: 1 })
      gsap.set(creviceLightRef.current, { opacity: 0, scaleX: 0.25 })
      gsap.set([leftFrameRef.current, rightFrameRef.current], { opacity: 0 })
      gsap.set([topClaspRef.current, bottomClaspRef.current], { scale: 0, opacity: 0 })
      gsap.set(seamBeamRef.current, { scaleY: 0, opacity: 0, transformOrigin: 'center center' })

      gsap.set(logoWrapRef.current, {
        clipPath: 'inset(18% 0% 0% 0%)',
        opacity: 0,
        scale: 0.94,
        y: 8,
      })
      gsap.set(logoSheenRef.current, { xPercent: -135, opacity: 0.85 })
      gsap.set(logoHaloRef.current, { opacity: 0, scale: 0.82 })
      gsap.set(wordmarkRef.current, { yPercent: 115, opacity: 0 })
      gsap.set(dividerRef.current, { scaleX: 0, opacity: 0 })
      gsap.set(sublabelRef.current, { opacity: 0, y: 6, letterSpacing: '0.52em' })
      gsap.set(bottomBarWrapRef.current, { opacity: 0, y: 6 })
      gsap.set(bottomBarRef.current, { scaleX: 0, transformOrigin: 'center center' })

      if (mainContent) {
        gsap.set(mainContent, { opacity: 1 })
      }

      const tl = gsap.timeline({
        onComplete: () => {
          cancelAnimationFrame(rafId)
          restoreScroll()
          setDone(true)
          onCompleteRef.current?.()
        },
      })

      // ── ACT I (0.00s – 0.40s): Gallery Awakening & Logo Reveal (0.4s) ──
      tl.to(sim, { globalAlpha: 1, duration: 0.55, ease: 'power2.out' }, 0)
        .to(
          [leftFrameRef.current, rightFrameRef.current],
          { opacity: 1, duration: 0.65, ease: 'power2.out' },
          0.04
        )
        .to(
          [topClaspRef.current, bottomClaspRef.current],
          { scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' },
          0.08
        )
        .to(
          logoHaloRef.current,
          { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' },
          0
        )
        .to(
          logoWrapRef.current,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.4,
            ease: 'power3.out',
          },
          0
        )
        .to(
          wordmarkRef.current,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.48,
            ease: 'power3.out',
          },
          0.1
        )
        .to(
          dividerRef.current,
          { scaleX: 1, opacity: 1, duration: 0.45, ease: 'power3.out' },
          0.16
        )
        .to(
          sublabelRef.current,
          { opacity: 1, y: 0, letterSpacing: '0.42em', duration: 0.45, ease: 'power2.out' },
          0.2
        )
        .to(
          bottomBarWrapRef.current,
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
          0.08
        )
        // Calm center-out hairline progress & quiet serif counter across 1.0s
        .to(
          bottomBarRef.current,
          { scaleX: 1, duration: 1.0, ease: 'power2.inOut' },
          0
        )
        .to(
          counterState,
          {
            val: 100,
            duration: 1.0,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(Math.round(counterState.val)).padStart(2, '0')
              }
            },
          },
          0
        )

        // ── ACT II (0.40s – 1.00s): Poised Hold (0.6s) + Foil Sheen Sweep ──
        .to(
          logoSheenRef.current,
          {
            xPercent: 135,
            duration: 0.72,
            ease: 'power2.inOut',
          },
          0.32
        )
        // Warm gallery light seam quietly builds down the middle just before unlock
        .to(
          seamBeamRef.current,
          {
            scaleY: 1,
            opacity: 0.9,
            duration: 0.34,
            ease: 'power3.inOut',
          },
          0.74
        )

        // ── ACT III (1.00s – 2.20s): Unlatch, Light Pour & Theater Split ───
        .addLabel('open', 1.0)
        .add(() => {
          sim.phase = 'open'
          for (let i = 0; i < motes.length; i++) {
            const m = motes[i]
            const side = m.x < cx ? -1 : 1
            m.vx = side * (1.1 + Math.random() * 2.4) * m.depth
            m.vy += (Math.random() - 0.5) * 0.6
          }
        }, 'open')
        // Logo & caption exhale softly as doors unseal
        .to(
          logoImgRef.current,
          { opacity: 0, scale: 1.04, duration: 0.32, ease: 'power2.in' },
          'open'
        )
        .to(
          logoHaloRef.current,
          { opacity: 0, scale: 1.25, duration: 0.45, ease: 'power2.out' },
          'open'
        )
        .to(
          centerStageRef.current,
          { opacity: 0, y: -10, duration: 0.36, ease: 'power2.in' },
          'open'
        )
        .to(
          bottomBarWrapRef.current,
          { opacity: 0, y: 8, duration: 0.25, ease: 'power2.in' },
          'open'
        )
        .to(
          [topClaspRef.current, bottomClaspRef.current],
          { scale: 0, opacity: 0, duration: 0.2, ease: 'power2.in' },
          'open'
        )
        .to(
          seamBeamRef.current,
          { opacity: 0, duration: 0.28, ease: 'power2.out' },
          'open+=0.08'
        )
        // Warm golden crevice light flares softly behind the opening crack
        .to(
          creviceLightRef.current,
          { opacity: 0.92, scaleX: 1.2, duration: 0.42, ease: 'power2.out' },
          'open+=0.02'
        )
        .to(
          creviceLightRef.current,
          { opacity: 0, scaleX: 2.8, duration: 0.85, ease: 'power2.inOut' },
          'open+=0.42'
        )
        // Subtle inner-frame fade right as the doors part
        .to(
          [leftFrameRef.current, rightFrameRef.current],
          { opacity: 0, duration: 0.45, ease: 'power2.in' },
          'open+=0.05'
        )
        // Primary heavy architectural #1A1A1A panels glide open (1.2s exact curve)
        .to(
          leftPanelRef.current,
          { xPercent: -100, duration: 1.2, ease: 'curtainEase' },
          'open'
        )
        .to(
          rightPanelRef.current,
          { xPercent: 100, duration: 1.2, ease: 'curtainEase' },
          'open'
        )
        // Tailored dark-umber inner lining trails just behind for real door thickness
        .to(
          leftLiningRef.current,
          { xPercent: -100, duration: 1.2, ease: 'liningTrail' },
          'open+=0.065'
        )
        .to(
          rightLiningRef.current,
          { xPercent: 100, duration: 1.2, ease: 'liningTrail' },
          'open+=0.065'
        )
        // Clear off-screen shadow bleed cleanly
        .set([leftPanelRef.current, rightPanelRef.current], { autoAlpha: 0 }, 'open+=1.2')
        .set([leftLiningRef.current, rightLiningRef.current], { autoAlpha: 0 }, 'open+=1.27')
        // Restore scrolling the instant the curtain clears the viewport
        .add(() => {
          restoreScroll()
          if (containerRef.current) {
            containerRef.current.style.pointerEvents = 'none'
          }
        }, 'open+=1.2')

      // ── ACT IV: Reveal site smoothly right behind the parting curtains ──
      if (mainContent) {
        gsap.set(mainContent, { opacity: 1 })
        tl.add(() => {
          ;(window as unknown as { __niPreloaderDone?: boolean }).__niPreloaderDone = true
          window.dispatchEvent(new CustomEvent('ni-site-reveal'))
        }, 'open+=0.2')
      }
    }, containerRef)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resizeCanvas)
      ctx.revert()
      restoreScroll()
      if (mainContent) {
        gsap.set(mainContent, { clearProps: 'opacity' })
      }
    }
  }, [])

  if (done) return null

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] overflow-hidden touch-none select-none pointer-events-auto"
      aria-hidden="true"
    >
      {/* Inline SVG tactile grain (subtle matte plaster / cotton rag feel) */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="ni-gallery-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>

      {/* Volumetric warm daylight glow visible right through the parting seam */}
      <div
        ref={creviceLightRef}
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background:
            'radial-gradient(ellipse 36% 78% at 50% 50%, rgba(253,230,138,0.42) 0%, rgba(188,75,32,0.18) 42%, rgba(26,26,26,0) 76%)',
        }}
      />

      {/* Tailored secondary dark-umber inner curtain lining (door thickness) */}
      <div
        ref={leftLiningRef}
        className="absolute inset-y-0 left-0 w-1/2 will-change-transform"
        style={{
          background:
            'linear-gradient(90deg, #12100E 0%, #1F1611 82%, #2D1A11 100%)',
          boxShadow: '22px 0 64px rgba(0, 0, 0, 0.72)',
        }}
      >
        <div
          className="absolute inset-y-0 right-0 w-px"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(212,160,23,0.42) 30%, rgba(253,230,138,0.65) 50%, rgba(212,160,23,0.42) 70%, transparent 100%)',
          }}
        />
      </div>

      <div
        ref={rightLiningRef}
        className="absolute inset-y-0 right-0 w-1/2 will-change-transform"
        style={{
          background:
            'linear-gradient(270deg, #12100E 0%, #1F1611 82%, #2D1A11 100%)',
          boxShadow: '-22px 0 64px rgba(0, 0, 0, 0.72)',
        }}
      >
        <div
          className="absolute inset-y-0 left-0 w-px"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(212,160,23,0.42) 30%, rgba(253,230,138,0.65) 50%, rgba(212,160,23,0.42) 70%, transparent 100%)',
          }}
        />
      </div>

      {/* Primary Left Panel — Rich Architectural Matte #1A1A1A */}
      <div
        ref={leftPanelRef}
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-[#1A1A1A] will-change-transform"
        style={{
          boxShadow:
            '14px 0 56px rgba(0, 0, 0, 0.75), inset -1px 0 0 rgba(253, 230, 138, 0.14)',
        }}
      >
        {/* Soft gallery lighting falloff — lighter toward center seam, deeper at outer edge */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 95% 75% at 100% 38%, rgba(253,230,138,0.055) 0%, rgba(188,75,32,0.025) 38%, rgba(0,0,0,0.34) 100%)',
          }}
        />
        {/* Ultra-fine matte plaster / cotton grain */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.036] mix-blend-overlay"
          style={{ filter: 'url(#ni-gallery-grain)' }}
        />
        {/* Fine architectural inset gallery frame (left half) */}
        <div
          ref={leftFrameRef}
          className="pointer-events-none absolute inset-y-4 left-4 right-0 border-y border-l border-[#F5F0E8]/[0.09] opacity-0 sm:inset-y-7 sm:left-7"
        />
        {/* Subtle brushed brass inner bevel edge */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-px"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(224,180,115,0.22) 25%, rgba(253,230,138,0.38) 50%, rgba(224,180,115,0.22) 75%, transparent 100%)',
          }}
        />
      </div>

      {/* Primary Right Panel — Rich Architectural Matte #1A1A1A */}
      <div
        ref={rightPanelRef}
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-[#1A1A1A] will-change-transform"
        style={{
          boxShadow:
            '-14px 0 56px rgba(0, 0, 0, 0.75), inset 1px 0 0 rgba(253, 230, 138, 0.14)',
        }}
      >
        {/* Soft gallery lighting falloff — lighter toward center seam, deeper at outer edge */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 95% 75% at 0% 38%, rgba(253,230,138,0.055) 0%, rgba(188,75,32,0.025) 38%, rgba(0,0,0,0.34) 100%)',
          }}
        />
        {/* Ultra-fine matte plaster / cotton grain */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.036] mix-blend-overlay"
          style={{ filter: 'url(#ni-gallery-grain)' }}
        />
        {/* Fine architectural inset gallery frame (right half) */}
        <div
          ref={rightFrameRef}
          className="pointer-events-none absolute inset-y-4 left-0 right-4 border-y border-r border-[#F5F0E8]/[0.09] opacity-0 sm:inset-y-7 sm:right-7"
        />
        {/* Subtle brushed brass inner bevel edge */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-px"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(224,180,115,0.22) 25%, rgba(253,230,138,0.38) 50%, rgba(224,180,115,0.22) 75%, transparent 100%)',
          }}
        />
      </div>

      {/* Overhead Gallery Dust Motes Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10"
      />

      {/* Luminous Center Seam Beam (ignites delicately right before doors unlatch) */}
      <div
        ref={seamBeamRef}
        className="pointer-events-none absolute inset-y-0 left-1/2 z-[15] w-px -translate-x-1/2 opacity-0"
        style={{
          background:
            'linear-gradient(to bottom, transparent 4%, rgba(253,230,138,0.55) 28%, rgba(255,250,235,0.95) 50%, rgba(212,160,23,0.55) 72%, transparent 96%)',
          boxShadow: '0 0 22px rgba(253, 230, 138, 0.5)',
        }}
      />

      {/* Delicate Brass Diamond Clasps at Frame Top & Bottom Center */}
      <div
        ref={topClaspRef}
        className="pointer-events-none absolute left-1/2 top-4 z-[16] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#E0B473]/80 opacity-0 sm:top-7"
      />
      <div
        ref={bottomClaspRef}
        className="pointer-events-none absolute bottom-4 left-1/2 z-[16] h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rotate-45 bg-[#E0B473]/80 opacity-0 sm:bottom-7"
      />

      {/* Center Focal Stage — Logo Dead-Center Vertically & Horizontally */}
      <div
        ref={centerStageRef}
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
      >
        <div className="relative flex items-center justify-center">
          {/* Soft warm ambient halo behind the mark */}
          <div
            ref={logoHaloRef}
            className="pointer-events-none absolute h-[200px] w-[200px] rounded-full opacity-0 blur-3xl md:h-[300px] md:w-[300px]"
            style={{
              background:
                'radial-gradient(circle, rgba(212,160,23,0.20) 0%, rgba(188,75,32,0.14) 44%, transparent 74%)',
            }}
          />

          {/* Logo Container (exact 80px mobile / 120px desktop, mathematically centered) */}
          <div
            ref={logoWrapRef}
            className="relative h-[80px] w-[80px] opacity-0 md:h-[120px] md:w-[120px]"
            style={{
              filter: 'drop-shadow(0 18px 36px rgba(0, 0, 0, 0.7))',
            }}
          >
            <img
              ref={logoImgRef}
              src="/Nectar_Logo.png"
              alt="Nectar Ingredients"
              className="h-full w-full object-contain"
              draggable={false}
            />

            {/* Precision pixel-masked foil sheen rolling exclusively across the logo */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{
                WebkitMaskImage: "url('/Nectar_Logo.png')",
                maskImage: "url('/Nectar_Logo.png')",
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
            >
              <div
                ref={logoSheenRef}
                className="h-full w-full"
                style={{
                  background:
                    'linear-gradient(112deg, transparent 28%, rgba(255,248,225,0.68) 49%, rgba(255,255,255,0.25) 54%, transparent 72%)',
                }}
              />
            </div>
          </div>

          {/* Quiet Luxury Brand Lockup tucked below the exact center logo */}
          <div className="absolute top-full mt-5 flex flex-col items-center md:mt-7">
            <div className="overflow-hidden px-2">
              <span
                ref={wordmarkRef}
                className="block font-fraunces italic font-normal leading-none tracking-[0.04em] text-[#F5F0E8] opacity-0"
                style={{ fontSize: 'clamp(1.35rem, 2.3vw, 1.95rem)' }}
              >
                Nectar
              </span>
            </div>
            <div
              ref={dividerRef}
              className="my-2.5 h-px w-8 bg-gradient-to-r from-transparent via-[#E0B473]/75 to-transparent opacity-0"
            />
            <span
              ref={sublabelRef}
              className="font-mono text-[8.5px] uppercase tracking-[0.42em] text-[#FDE68A]/65 opacity-0 md:text-[9.5px]"
            >
              Ingredients
            </span>
          </div>
        </div>
      </div>

      {/* Discreet Quiet-Luxury Progress Counter & Center-Out Hairline */}
      <div
        ref={bottomBarWrapRef}
        className="pointer-events-none absolute inset-x-0 bottom-9 z-20 flex flex-col items-center gap-2.5 opacity-0 sm:bottom-12"
      >
        <span
          ref={counterRef}
          className="font-fraunces italic text-[13px] tracking-[0.14em] text-[#F5F0E8]/55 tabular-nums sm:text-[14px]"
        >
          00
        </span>
        <div className="relative h-px w-28 overflow-hidden bg-[#F5F0E8]/[0.12] sm:w-36">
          <div
            ref={bottomBarRef}
            className="h-full w-full scale-x-0"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, #BC4B20 22%, #FDE68A 50%, #BC4B20 78%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </div>
  )
}
