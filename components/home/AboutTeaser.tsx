'use client'

import React from 'react'
import { motion } from 'motion/react'
import Button from '../ui/Button'
import Image from 'next/image'
import { EASE, SPRING, REVEAL_VIEWPORT, STAGGER_CONTAINER, ITEM_POSE } from '../../lib/motion'

export default function AboutTeaser() {
  return (
    <section className="py-16 sm:py-24 bg-ni-surface relative border-t border-ni-border/20" aria-label="About Nectar Ingredients">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* ── Left: text (Smooth Fade + Rise) ── */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.58, ease: EASE.editorial }}
          className="space-y-6 order-2 lg:order-1"
        >
          <p className="font-body text-xs font-semibold text-ni-rust tracking-[0.06em] uppercase">
            About the Facility
          </p>
          <h2 className="font-fraunces text-3xl sm:text-4xl font-semibold text-ni-primary tracking-[-0.025em] leading-[1.12]">
            Built in Surendranagar around direct farm supply.
          </h2>
          <div className="space-y-4 font-body text-ni-secondary text-sm sm:text-base leading-relaxed">
            <p>
              We started Nectar Ingredients in 2021 in Surendranagar, Gujarat so food makers could buy clean, single-ingredient powders straight from the plant without going through layers of brokers.
            </p>
            <p>
              Today we ship to ready-to-eat brands, cloud kitchens, spice blenders, and nutraceutical teams across India. Every lot starts with whole fresh produce. If a batch misses our moisture, color, or aroma check, it stays off the truck.
            </p>
          </div>

          {/* Proof points — staggered lift on hover */}
          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2"
          >
            {[
              { tag: 'Origin', label: 'Direct farm produce' },
              { tag: 'Label', label: 'No fillers or carriers' },
              { tag: 'QA', label: 'Batch COA on request' },
            ].map((item) => (
              <motion.div
                key={item.tag}
                variants={ITEM_POSE}
                whileHover={{ y: -3, transition: SPRING.follow }}
                className="p-4 rounded-2xl bg-ni-bg border border-ni-border/60 transition-colors hover:border-ni-rust/45"
              >
                <p className="font-body text-[11px] font-medium text-ni-rust mb-1">{item.tag}</p>
                <p className="font-heading text-xs font-semibold text-ni-primary">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="pt-2">
            <Button variant="outline" size="md" href="/about" className="rounded-full text-xs sm:text-sm px-6 py-2.5">
              Read Our Facility Story
            </Button>
          </div>
        </motion.div>

        {/* ── Right: showcase photo card with smooth fade + rise ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.62, delay: 0.08, ease: EASE.editorial }}
          className="relative order-1 lg:order-2 flex flex-col justify-center"
        >
          <div className="relative w-full h-[380px] sm:h-[440px] rounded-3xl overflow-hidden border border-ni-border/60 group">
            <Image
              src="/Images/Facility_Photo.jpg"
              alt="Dehydration and quality processing at Nectar Ingredients facility in Surendranagar"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

            {/* Plant info bar — follows through behind image zoom */}
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between p-4 rounded-2xl bg-black/70 border border-white/15 text-white backdrop-blur-sm transition-transform duration-300 delay-75 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1.5">
              <div>
                <p className="font-body text-xs font-semibold">Surendranagar Plant, Gujarat</p>
                <p className="font-body text-[11px] text-neutral-300 mt-0.5">Est. 2021</p>
              </div>
              <span className="font-body text-[11px] font-medium text-amber-200 px-2.5 py-1 rounded-full bg-white/10">
                Direct plant
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
