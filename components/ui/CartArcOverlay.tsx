'use client'

import React, { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  NI_ARC_EVENT,
  triggerCartLandImpact,
  type ArcLaunchPayload,
} from '../../lib/motion'

interface ActiveArc {
  id: number
  startX: number
  startY: number
  endX: number
  endY: number
  ctrlX: number
  ctrlY: number
  color: string
  xs: number[]
  ys: number[]
  rotates: number[]
  scaleXs: number[]
  scaleYs: number[]
}

const SAMPLES = 18

function resolveTargetRect(hint: 'cart' | 'contact-count' = 'cart'): DOMRect | null {
  if (hint === 'contact-count') {
    const contactEl = document.querySelector<HTMLElement>('[data-cart-target="contact-count"]')
    if (contactEl) {
      const r = contactEl.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) return r
    }
  }

  // Prefer the visible floating cart button when items are already in basket
  const floating = document.querySelector<HTMLElement>('[data-cart-target="floating"]')
  if (floating) {
    const r = floating.getBoundingClientRect()
    if (r.width > 0 && r.height > 0) return r
  }

  // Otherwise pick whichever navbar cart button is visible (desktop or mobile)
  const navTargets = Array.from(
    document.querySelectorAll<HTMLElement>('[data-cart-target="navbar"]')
  )
  for (const el of navTargets) {
    const r = el.getBoundingClientRect()
    if (r.width > 0 && r.height > 0) return r
  }

  return null
}

function buildArcKeyframes(
  sx: number,
  sy: number,
  cx: number,
  cy: number,
  ex: number,
  ey: number
) {
  const xs: number[] = []
  const ys: number[] = []
  const rotates: number[] = []
  const scaleXs: number[] = []
  const scaleYs: number[] = []

  for (let i = 0; i <= SAMPLES; i++) {
    // Slow-in / fast-mid / slow-out parameter t -> u
    const t = i / SAMPLES
    const u = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
    const inv = 1 - u

    // Quadratic Bézier position
    const x = inv * inv * sx + 2 * inv * u * cx + u * u * ex
    const y = inv * inv * sy + 2 * inv * u * cy + u * u * ey

    // Tangent vector for directional stretch & rotation
    const dx = 2 * inv * (cx - sx) + 2 * u * (ex - cx)
    const dy = 2 * inv * (cy - sy) + 2 * u * (ey - cy)
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI

    // Speed envelope peaks in the middle of the arc -> stretch along velocity!
    const speedFactor = Math.sin(t * Math.PI)
    const stretch = 1 + speedFactor * 0.42
    const squash = 1 / Math.sqrt(stretch)
    const shrink = 1 - Math.pow(t, 2.2) * 0.35

    xs.push(x)
    ys.push(y)
    rotates.push(angle)
    scaleXs.push(stretch * shrink)
    scaleYs.push(squash * shrink)
  }

  return { xs, ys, rotates, scaleXs, scaleYs }
}

/**
 * Global overlay that launches a curved Bézier powder droplet from any
 * "Add to Cart" button straight into the visible Cart indicator.
 * Combines: Moving in Arcs + Squash & Stretch + Secondary Action (dust trail)
 * + Anticipation (initial pop) + Follow Through / Exaggerated landing impact.
 */
export default function CartArcOverlay() {
  const [arcs, setArcs] = useState<ActiveArc[]>([])

  const handleLaunch = useCallback((event: Event) => {
    const custom = event as CustomEvent<ArcLaunchPayload>
    const detail = custom.detail
    if (!detail) return

    const targetRect = resolveTargetRect(detail.targetHint)
    if (!targetRect) {
      triggerCartLandImpact(detail.color || '#BC4B20')
      return
    }

    const startX = detail.fromRect.left + detail.fromRect.width / 2
    const startY = detail.fromRect.top + detail.fromRect.height / 2
    const endX = targetRect.left + targetRect.width / 2
    const endY = targetRect.top + targetRect.height / 2

    // Lift control point organically ABOVE the higher endpoint for a graceful tossed arc
    const dx = endX - startX
    const dy = endY - startY
    const dist = Math.hypot(dx, dy)
    const arcLift = Math.min(Math.max(dist * 0.34, 90), 210)
    const ctrlX = startX + dx * 0.42 + (dx >= 0 ? -24 : 24)
    const ctrlY = Math.min(startY, endY) - arcLift

    const { xs, ys, rotates, scaleXs, scaleYs } = buildArcKeyframes(
      startX,
      startY,
      ctrlX,
      ctrlY,
      endX,
      endY
    )

    const id = Date.now() + Math.random()
    const color = detail.color || '#BC4B20'

    setArcs((prev) => [
      ...prev.slice(-4),
      { id, startX, startY, endX, endY, ctrlX, ctrlY, color, xs, ys, rotates, scaleXs, scaleYs },
    ])

    // Trigger exaggerated landing squash on cart badge right as arc lands
    const flightMs = Math.min(Math.max(dist * 0.55, 420), 620)
    window.setTimeout(() => {
      triggerCartLandImpact(color)
    }, Math.round(flightMs * 0.92))

    window.setTimeout(() => {
      setArcs((prev) => prev.filter((a) => a.id !== id))
    }, flightMs + 160)
  }, [])

  useEffect(() => {
    window.addEventListener(NI_ARC_EVENT, handleLaunch)
    return () => window.removeEventListener(NI_ARC_EVENT, handleLaunch)
  }, [handleLaunch])

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9990] overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence mode="popLayout">
        {arcs.map((arc) => {
          const dist = Math.hypot(arc.endX - arc.startX, arc.endY - arc.startY)
          const dur = Math.min(Math.max(dist * 0.00055, 0.42), 0.62)

          return (
            <React.Fragment key={arc.id}>
              {/* Secondary trailing botanical dust speck #2 */}
              <motion.span
                initial={{ x: arc.startX - 4, y: arc.startY - 4, opacity: 0, scale: 0.4 }}
                animate={{
                  x: arc.xs.map((v) => v - 4),
                  y: arc.ys.map((v) => v - 4),
                  opacity: [0, 0.55, 0.35, 0],
                  scale: [0.4, 0.9, 0.55, 0.2],
                }}
                transition={{ duration: dur, delay: 0.075, ease: 'linear' }}
                className="fixed top-0 left-0 w-2 h-2 rounded-full"
                style={{ backgroundColor: arc.color }}
              />
              {/* Secondary trailing botanical dust speck #1 */}
              <motion.span
                initial={{ x: arc.startX - 5, y: arc.startY - 5, opacity: 0, scale: 0.6 }}
                animate={{
                  x: arc.xs.map((v) => v - 5),
                  y: arc.ys.map((v) => v - 5),
                  opacity: [0, 0.78, 0.55, 0],
                  scale: [0.6, 1.0, 0.7, 0.25],
                }}
                transition={{ duration: dur, delay: 0.038, ease: 'linear' }}
                className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: arc.color }}
              />
              {/* Primary powder droplet — curved arc + velocity squash & stretch */}
              <motion.span
                initial={{
                  x: arc.startX - 9,
                  y: arc.startY - 9,
                  scaleX: 0.5,
                  scaleY: 0.5,
                  opacity: 0.9,
                  rotate: arc.rotates[0] ?? 0,
                }}
                animate={{
                  x: arc.xs.map((v) => v - 9),
                  y: arc.ys.map((v) => v - 9),
                  scaleX: arc.scaleXs,
                  scaleY: arc.scaleYs,
                  rotate: arc.rotates,
                  opacity: [0.95, 1, 1, 0.92, 0.15],
                }}
                exit={{ opacity: 0, scale: 0.2 }}
                transition={{ duration: dur, ease: 'linear' }}
                className="fixed top-0 left-0 w-[18px] h-[18px] rounded-full border-2 border-white/90"
                style={{
                  backgroundColor: arc.color,
                  boxShadow: `0 6px 18px ${arc.color}88, 0 0 0 3px ${arc.color}28`,
                }}
              />
            </React.Fragment>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
