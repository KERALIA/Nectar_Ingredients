'use client'

import { useEffect, useState, useRef } from 'react'
import { easeInOutCubic } from '../../lib/motion'

interface AnimatedCounterProps {
  endValue: number
  duration?: number
  prefix?: string
  suffix?: string
  useGrouping?: boolean
}

/**
 * AnimatedCounter with:
 * - Slow In, Slow Out (cubic easeInOut — starts gently, races through middle, settles softly)
 * - Exaggerated Feedback / Squash & Stretch (crisp pop when final value locks in)
 */
export default function AnimatedCounter({
  endValue,
  duration = 1250,
  prefix = '',
  suffix = '',
  useGrouping = true,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const [settled, setSettled] = useState(false)
  const elementRef = useRef<HTMLSpanElement>(null)
  const hasStarted = useRef(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true

          if (prefersReducedMotion) {
            setCount(endValue)
            return
          }

          let startTime: number | null = null

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const runtime = timestamp - startTime
            const progress = Math.min(runtime / duration, 1)
            const eased = easeInOutCubic(progress)
            setCount(Math.round(eased * endValue))
            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setCount(endValue)
              setSettled(true)
            }
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    if (elementRef.current) observer.observe(elementRef.current)
    return () => observer.disconnect()
  }, [endValue, duration])

  const formattedCount = useGrouping
    ? count.toLocaleString()
    : count.toLocaleString(undefined, { useGrouping: false })

  return (
    <span
      ref={elementRef}
      className={`inline-block tabular-nums ${settled ? 'ni-badge-pop' : ''}`}
      style={{ transformOrigin: 'center bottom' }}
    >
      {prefix}
      {formattedCount}
      {suffix}
    </span>
  )
}
