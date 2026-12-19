'use client'

import React from 'react'
import { MotionConfig } from 'motion/react'
import CartArcOverlay from '../ui/CartArcOverlay'

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <CartArcOverlay />
    </MotionConfig>
  )
}
