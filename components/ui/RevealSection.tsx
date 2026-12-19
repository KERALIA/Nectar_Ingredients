'use client'

import React from 'react'
import { motion } from 'motion/react'
import { EASE, REVEAL_VIEWPORT } from '../../lib/motion'

interface RevealSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'section' | 'article'
}

/**
 * Reusable Pose-to-Pose scroll reveal with subtle overshoot settle
 * and Slow In, Slow Out pacing.
 */
export default function RevealSection({
  children,
  className = '',
  delay = 0,
  y = 26,
  as = 'div',
}: RevealSectionProps) {
  const Component = motion[as]
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: 0.56,
        delay,
        ease: EASE.editorial,
      }}
      className={className}
    >
      {children}
    </Component>
  )
}
