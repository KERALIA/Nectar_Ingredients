'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { SQUASH_STRETCH, SPRING, EASE } from '../../lib/motion'

interface ButtonProps {
  variant?: 'primary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  children: React.ReactNode
  className?: string
  onClick?: (e: React.MouseEvent<HTMLElement>) => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

const MotionLink = motion.create(Link)

const sizeClasses: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'text-sm px-4 py-2',
  md: 'text-sm px-6 py-3',
  lg: 'text-base px-8 py-4',
}

const variantClasses: Record<'primary' | 'ghost' | 'outline', string> = {
  primary:
    'bg-ni-rust hover:bg-ni-rust-lt text-white hover:shadow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust focus-visible:ring-offset-2 focus-visible:ring-offset-ni-bg',
  ghost:
    'bg-transparent border border-ni-border2 text-ni-secondary hover:border-ni-secondary hover:text-ni-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-ni-bg',
  outline:
    'bg-transparent border border-ni-rust text-ni-rust hover:bg-ni-rust hover:text-white hover:shadow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust focus-visible:ring-offset-2 focus-visible:ring-offset-ni-bg',
}

/**
 * Tactile Button combining:
 * - Squash & Stretch (volume-preserving tap compression + vertical release stretch)
 * - Snappy Timing (instantaneous tap feedback)
 * - Follow Through (gentle underdamped spring settle)
 * - Secondary Action (subtle warm sheen sweep on hover for primary CTAs)
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  children,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const classes = `group/btn relative overflow-hidden inline-flex items-center justify-center rounded-full font-body font-bold uppercase tracking-widest text-[11px] transition-[background-color,border-color,color,box-shadow] duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`

  const innerContent = (
    <>
      {variant === 'primary' && !disabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover/btn:animate-[ni-sheen-sweep_680ms_cubic-bezier(0.65,0,0.35,1)_1]"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  )

  const motionProps = disabled
    ? {}
    : {
        whileHover: {
          ...SQUASH_STRETCH.buttonHover,
          transition: SPRING.follow,
        },
        whileTap: {
          ...SQUASH_STRETCH.buttonTap,
          transition: { duration: 0.085, ease: EASE.snappy },
        },
        style: { transformOrigin: 'center bottom' },
      }

  if (href) {
    return (
      <MotionLink
        href={href}
        onClick={onClick}
        className={classes}
        {...motionProps}
      >
        {innerContent}
      </MotionLink>
    )
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
      {...motionProps}
    >
      {innerContent}
    </motion.button>
  )
}
