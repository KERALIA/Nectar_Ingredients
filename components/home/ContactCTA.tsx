'use client'

import React from 'react'
import { motion } from 'motion/react'
import Button from '../ui/Button'
import { EASE, REVEAL_VIEWPORT, STAGGER_CONTAINER, ITEM_POSE } from '../../lib/motion'

const proofPoints = [
  { icon: 'box',      text: '1 kg trial packs dispatched' },
  { icon: 'factory',  text: 'Up to 2 MT monthly facility capacity' },
  { icon: 'location', text: 'Surendranagar, Gujarat plant' },
]

function Icon({ name }: { name: string }) {
  const cls = 'w-4 h-4 text-ni-rust flex-shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/proof:scale-[1.2] group-hover/proof:-rotate-6'
  if (name === 'box') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  )
  if (name === 'factory') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  )
  return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}

export default function ContactCTA() {
  return (
    <section className="relative py-16 sm:py-24 bg-ni-surface border-t border-ni-border/20" aria-label="Contact and sample requests">
      <motion.div
        variants={STAGGER_CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={REVEAL_VIEWPORT}
        className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center"
      >
        <motion.p
          variants={ITEM_POSE}
          className="font-body text-xs font-semibold text-ni-rust tracking-[0.06em] uppercase mb-3"
        >
          Direct Procurement
        </motion.p>

        <motion.h2
          variants={ITEM_POSE}
          className="font-fraunces font-semibold text-3xl sm:text-4xl lg:text-5xl text-ni-primary tracking-[-0.025em] leading-[1.1] mb-4"
        >
          Need a sample or bulk quote?
        </motion.h2>

        <motion.p
          variants={ITEM_POSE}
          className="font-body text-ni-secondary text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-8 font-normal"
        >
          Send over your mesh spec and estimated volume. Our Surendranagar desk will confirm stock, pricing, and sample dispatch within one business day.
        </motion.p>

        <motion.div
          variants={ITEM_POSE}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 items-center"
        >
          <Button
            variant="primary"
            size="lg"
            href="/contact"
            className="h-12 sm:h-13 px-7 flex items-center justify-center rounded-full text-sm font-medium
                       bg-ni-rust text-white hover:bg-ni-rust-lt shadow-sm min-w-[180px]"
          >
            Send Inquiry
          </Button>
          <Button
            variant="outline"
            size="lg"
            href="mailto:nectaringredients@gmail.com"
            className="h-12 sm:h-13 px-7 flex items-center justify-center rounded-full text-sm font-medium
                       border border-ni-border/70 text-ni-primary bg-ni-bg
                       hover:border-ni-rust hover:text-ni-rust min-w-[180px]"
          >
            Email Directly
          </Button>
        </motion.div>

        {/* Proof points row — Secondary Action icon micro-reaction */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.5, delay: 0.14, ease: EASE.editorial }}
          className="flex flex-wrap justify-center gap-6 mt-10 pt-8 border-t border-ni-border/15"
        >
          {proofPoints.map(({ icon, text }) => (
            <span
              key={text}
              className="group/proof flex items-center gap-2 font-body text-xs text-ni-secondary hover:text-ni-primary transition-colors cursor-default"
            >
              <Icon name={icon} />
              {text}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
