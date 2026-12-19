'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useTheme } from './ThemeProvider'
import { EASE, SPRING } from '../../lib/motion'

/**
 * Orbital Theme Toggle combining:
 * - Moving in Arcs (sun & moon rise/set along curved orbital trajectories)
 * - Anticipation / Wind-up (subtle pull-back rotation on press)
 * - Follow Through (overshoot spring settle on arrival)
 * - Snappy Timing (instantaneous tactile click response)
 */
export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const context = useTheme()
  const theme = context?.theme ?? 'dark'
  const toggleTheme = context?.toggleTheme ?? (() => {})

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-10 h-10" aria-hidden="true" />
  }

  const isLight = theme === 'light'

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scaleX: 1.08, scaleY: 0.88, rotate: isLight ? -16 : 16 }}
      transition={SPRING.snappy}
      className="group relative w-10 h-10 flex items-center justify-center text-ni-secondary hover:text-ni-rust hover:bg-ni-surface2/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust rounded-full transition-[background-color,color] duration-150 cursor-pointer select-none overflow-hidden"
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isLight ? (
          <motion.span
            key="moon"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ x: -12, y: 12, rotate: -70, scale: 0.55, opacity: 0 }}
            animate={{
              x: [-12, -4, 0],
              y: [12, -4, 0],
              rotate: [-70, 14, 0],
              scale: [0.55, 1.14, 1],
              opacity: 1,
            }}
            exit={{
              x: [0, 6, 13],
              y: [0, -3, 12],
              rotate: [0, -18, 65],
              scale: [1, 0.9, 0.5],
              opacity: 0,
            }}
            transition={{ duration: 0.36, ease: EASE.editorial }}
          >
            <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ x: -12, y: 12, rotate: -95, scale: 0.5, opacity: 0 }}
            animate={{
              x: [-12, -3, 0],
              y: [12, -4, 0],
              rotate: [-95, 18, 0],
              scale: [0.5, 1.16, 1],
              opacity: 1,
            }}
            exit={{
              x: [0, 5, 13],
              y: [0, -3, 12],
              rotate: [0, -15, 85],
              scale: [1, 0.9, 0.5],
              opacity: 0,
            }}
            transition={{ duration: 0.38, ease: EASE.editorial }}
          >
            <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
