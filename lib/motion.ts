'use client'

import type { Transition, Variants } from 'motion/react'

/**
 * Nectar Ingredients — Motion System
 * Built around the 10 principles of animation, tuned to feel refined,
 * tactile, and botanical (never cartoonish).
 *
 * Principles map:
 *  1. Squash & Stretch       — volume-preserving deformation (scaleX * scaleY ≈ 1)
 *  2. Anticipation / Wind-up — tiny pull-back before forward launch
 *  3. Staging the Focus      — layered hierarchy + active spotlights
 *  4. Pose to Pose           — explicit start, breakdown, overshoot & rest poses
 *  5. Follow Through         — secondary settling via springs & micro-delays
 *  6. Slow In, Slow Out      — cubic-bezier acceleration/deceleration
 *  7. Moving in Arcs         — curved Bézier trajectories & orbital icon paths
 *  8. Secondary Action       — shadows, hairlines, halos, icons reacting
 *  9. Snappy Timing          — 100–160ms feedback on clicks & toggles
 * 10. Exaggerated Feedback   — amplified ring bursts, shakes & overshoot pops
 */

// ─── Slow In, Slow Out Easing Curves ────────────────────────────────────────
export const EASE = {
  /** Balanced slow start, brisk middle, silky slow finish (tabs, panels, draws) */
  slowInOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
  /** Refined editorial deceleration for pose-to-pose reveals */
  editorial: [0.22, 1, 0.36, 1] as [number, number, number, number],
  /** Decisive exit that accelerates quietly out of frame */
  exit: [0.4, 0, 1, 1] as [number, number, number, number],
  /** Snappy UI press & micro-feedback */
  snappy: [0.25, 0.9, 0.3, 1] as [number, number, number, number],
  /** Gentle overshoot for expressive single-shot pops */
  overshoot: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
}

// ─── Snappy Timing Scale (seconds) ──────────────────────────────────────────
export const DURATION = {
  tap: 0.1,
  snap: 0.15,
  quick: 0.22,
  normal: 0.38,
  slow: 0.64,
  draw: 0.9,
}

// ─── Follow Through & Exaggerated Spring Physics ────────────────────────────
export const SPRING = {
  /** Instant crisp interaction feedback */
  snappy: { type: 'spring', stiffness: 520, damping: 30, mass: 0.7 } satisfies Transition,
  /** Sliding pills / tabs with subtle organic settle */
  pill: { type: 'spring', stiffness: 420, damping: 29, mass: 0.82 } satisfies Transition,
  /** Secondary parts lagging and settling past rest */
  follow: { type: 'spring', stiffness: 300, damping: 19, mass: 0.92 } satisfies Transition,
  /** Satisfying exaggerated bounce for badges, checkmarks & add-to-cart */
  bounce: { type: 'spring', stiffness: 460, damping: 15, mass: 0.85 } satisfies Transition,
  /** Heavy weighted drawer / sheet glide */
  drawer: { type: 'spring', stiffness: 340, damping: 32, mass: 1.0 } satisfies Transition,
}

// ─── Squash & Stretch Keyframes (Volume-Preserving) ─────────────────────────
export const SQUASH_STRETCH = {
  /** Landing thud when a flying powder item drops into the cart */
  cartLanding: {
    scaleX: [1, 0.9, 1.16, 0.94, 1.04, 1],
    scaleY: [1, 1.12, 0.84, 1.08, 0.96, 1],
    y: [0, -5, 2, -2, 0.5, 0],
  },
  /** Crisp tactile pop when a count or badge updates */
  badgePop: {
    scaleX: [1, 0.85, 1.24, 0.93, 1.04, 1],
    scaleY: [1, 1.2, 0.8, 1.1, 0.96, 1],
  },
  /** Subtle organic tap squash for buttons */
  buttonTap: {
    scaleX: 1.035,
    scaleY: 0.93,
    y: 1.5,
  },
  /** Gentle button lift pose on hover */
  buttonHover: {
    scaleX: 1.015,
    scaleY: 1.025,
    y: -2.5,
  },
}

// ─── Anticipation / Wind-up Keyframes ───────────────────────────────────────
export const ANTICIPATION = {
  /** Slight horizontal pull-back then launch for forward arrows */
  arrowRight: {
    x: [0, -3.5, 4.5, 2.5],
    transition: { duration: 0.36, ease: EASE.slowInOut },
  },
  /** Lift up briefly then plunge downward for download icons */
  downloadDrop: {
    y: [0, -3.5, 3.5, 0],
    transition: { duration: 0.42, ease: EASE.slowInOut },
  },
  /** Horizontal shake for validation errors (Exaggerated Feedback) */
  errorShake: {
    x: [0, -8, 8, -5.5, 4.5, -2, 0],
    transition: { duration: 0.38, ease: EASE.slowInOut },
  },
}

// ─── Pose to Pose Variants (Silky Fade + Rise, Early Viewport Trigger) ───────
export const SECTION_POSE: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      ease: EASE.editorial,
    },
  },
}

export const STAGGER_CONTAINER: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
}

export const ITEM_POSE: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE.editorial,
    },
  },
}

/** Shared viewport config — triggers as soon as any pixel enters viewport */
export const REVEAL_VIEWPORT = {
  once: true,
  amount: 'some' as const,
}

// ─── Moving in Arcs — Powder-to-Cart Event Bus ──────────────────────────────
export interface ArcLaunchPayload {
  fromRect: {
    left: number
    top: number
    width: number
    height: number
  }
  color?: string
  label?: string
  targetHint?: 'cart' | 'contact-count'
}

export const NI_ARC_EVENT = 'ni-powder-arc-launch'
export const NI_CART_LAND_EVENT = 'ni-cart-land-impact'
export const NI_SITE_REVEAL_EVENT = 'ni-site-reveal'

export function launchPowderArc(
  sourceEl: HTMLElement | null,
  options?: { color?: string; label?: string; targetHint?: 'cart' | 'contact-count' }
) {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!sourceEl) return

  const rect = sourceEl.getBoundingClientRect()
  const payload: ArcLaunchPayload = {
    fromRect: {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    },
    color: options?.color || '#BC4B20',
    label: options?.label,
    targetHint: options?.targetHint || 'cart',
  }

  window.dispatchEvent(new CustomEvent<ArcLaunchPayload>(NI_ARC_EVENT, { detail: payload }))
}

export function triggerCartLandImpact(color = '#BC4B20') {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent<{ color: string }>(NI_CART_LAND_EVENT, { detail: { color } }))
}

/** Cubic slow-in, slow-out easing function for requestAnimationFrame counters */
export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}
