'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import SectionHeading from '../ui/SectionHeading'
import { EASE, SPRING, REVEAL_VIEWPORT, STAGGER_CONTAINER, ITEM_POSE } from '../../lib/motion'

const steps = [
  { num: '01', label: 'Source', desc: 'Whole fresh produce bought directly from farms in Gujarat and Maharashtra. Never from paste or concentrate.' },
  { num: '02', label: 'Wash & Sort', desc: 'Every lot is washed, inspected by hand, and graded before it touches a dryer.' },
  { num: '03', label: 'Low-Temp Dry', desc: 'Gentle drying holds natural color, aroma, and active oils without chemical preservatives.' },
  { num: '04', label: 'Precision Mill', desc: 'Ground to the sieve size your line needs: 40, 60, 80, or 100 mesh for steady flow and dispersion.' },
  { num: '05', label: 'Lab Check', desc: 'Moisture, Hunter Lab color, and aroma are checked on every batch before we clear it for packing.' },
  { num: '06', label: 'Pack & Dispatch', desc: 'Sealed in moisture-barrier pouches or 25 kg HDPE bags. Most orders leave within 3 to 5 business days.' },
]

const FLOW_LABELS = ['SOURCE', 'WASH', 'DRY', 'MILL', 'TEST', 'PACK']

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState<number | null>(null)

  return (
    <section className="py-[var(--space-section)] relative overflow-hidden bg-ni-surface border-t border-ni-border/10">
      {/* Subtle top rule */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-ni-border/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* ── Left: facility photo with Secondary Action caption lift ── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.6, ease: EASE.editorial }}
            className="lg:sticky lg:top-28 w-full rounded-2xl overflow-hidden border border-ni-border/30 group z-10"
            style={{ aspectRatio: '4/3' }}
          >
            <div className="relative w-full h-full">
              <Image
                src="/Images/facility-process.jpg"
                alt="Nectar Ingredients processing facility — dehydration and grinding equipment in Surendranagar"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              {/* Caption badge — Follow Through subtle lift */}
              <div className="absolute bottom-5 left-5 transition-transform duration-300 delay-75 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1">
                <span className="px-3 py-1 rounded bg-black/70 text-white/90 text-xs font-normal backdrop-blur-sm border border-white/15">
                  Surendranagar processing facility
                </span>
              </div>
            </div>
          </motion.div>

          {/* ── Right: animated pipeline SVG + interactive numbered steps ── */}
          <div className="space-y-2">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.54, ease: EASE.editorial }}
            >
              <SectionHeading
                tag="Processing pipeline"
                heading="From raw harvest to fine powder"
              />
            </motion.div>

            {/* Editorial flow strip — Line draws Slow In, Slow Out; Nodes pop Pose to Pose */}
            <div className="mt-7 p-4 rounded-2xl bg-ni-bg border border-ni-border/60 overflow-x-auto">
              <svg
                viewBox="0 0 600 56"
                className="w-full min-w-[460px] h-auto"
                role="img"
                aria-label="Six-stage flow: Source, Wash, Dry, Mill, Test, Pack"
              >
                {/* Base dashed guide */}
                <line
                  x1="36"
                  y1="22"
                  x2="564"
                  y2="22"
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeWidth="1.5"
                  strokeDasharray="3 4"
                  className="text-ni-primary"
                />
                {/* Animated terracotta draw line (Slow In, Slow Out) */}
                <motion.line
                  x1="36"
                  y1="22"
                  x2="564"
                  y2="22"
                  stroke="#BC4B20"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  whileInView={{
                    pathLength: activeStep !== null ? activeStep / 5 : 1,
                    opacity: 0.9,
                  }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{
                    pathLength: {
                      duration: activeStep !== null ? 0.35 : 1.05,
                      ease: EASE.slowInOut,
                    },
                    opacity: { duration: 0.25 },
                  }}
                />
                {['01', '02', '03', '04', '05', '06'].map((code, idx) => {
                  const x = 36 + idx * 105.6
                  const isActive = activeStep === idx
                  const isPassed = activeStep !== null && idx <= activeStep
                  return (
                    <motion.g
                      key={code}
                      initial={{ opacity: 1, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: isActive ? 1.18 : 1 }}
                      viewport={REVEAL_VIEWPORT}
                      transition={
                        activeStep !== null
                          ? SPRING.bounce
                          : { duration: 0.32, delay: 0.06 + idx * 0.05, ease: EASE.overshoot }
                      }
                      style={{ transformOrigin: `${x}px 22px`, cursor: 'pointer' }}
                      onMouseEnter={() => setActiveStep(idx)}
                      onMouseLeave={() => setActiveStep(null)}
                    >
                      <circle
                        cx={x}
                        cy="22"
                        r="14"
                        className={
                          isActive
                            ? 'fill-ni-rust stroke-ni-rust'
                            : isPassed
                            ? 'fill-ni-rust-bg stroke-ni-rust'
                            : 'fill-ni-surface stroke-ni-rust'
                        }
                        strokeWidth={isActive ? '2.2' : '1.5'}
                      />
                      <text
                        x={x}
                        y="25.5"
                        textAnchor="middle"
                        className={`font-body ${isActive ? 'fill-white' : 'fill-ni-primary'}`}
                        fontSize="9.5"
                        fontWeight="600"
                      >
                        {code}
                      </text>
                      <text
                        x={x}
                        y="49"
                        textAnchor="middle"
                        className={`font-body ${isActive ? 'fill-ni-rust' : 'fill-ni-muted'}`}
                        fontSize="8.5"
                        fontWeight={isActive ? '700' : '500'}
                        letterSpacing="0.06em"
                      >
                        {FLOW_LABELS[idx]}
                      </text>
                    </motion.g>
                  )
                })}
              </svg>
            </div>

            <motion.div
              variants={STAGGER_CONTAINER}
              initial="hidden"
              whileInView="visible"
              viewport={REVEAL_VIEWPORT}
              className="mt-6 space-y-0"
            >
              {steps.map((step, i) => {
                const isActive = activeStep === i
                return (
                  <motion.div
                    key={step.num}
                    variants={ITEM_POSE}
                    onMouseEnter={() => setActiveStep(i)}
                    onMouseLeave={() => setActiveStep(null)}
                    onFocus={() => setActiveStep(i)}
                    onBlur={() => setActiveStep(null)}
                    tabIndex={0}
                    className={`group flex gap-5 py-5 border-b border-ni-border/40 last:border-0 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-xl px-2 -mx-2 outline-none focus-visible:ring-2 focus-visible:ring-ni-rust ${
                      isActive ? 'translate-x-1.5 bg-ni-bg/70' : 'hover:translate-x-1.5'
                    }`}
                  >
                    {/* Number */}
                    <span
                      className={`font-body text-xs font-semibold flex-shrink-0 w-8 pt-1.5 transition-[color,transform] duration-200 tabular-nums ${
                        isActive ? 'text-ni-rust scale-110' : 'text-ni-rust/75 group-hover:text-ni-rust'
                      }`}
                    >
                      {step.num}
                    </span>
                    <div>
                      <h3
                        className={`font-fraunces text-lg font-semibold mb-1 transition-colors duration-200 ${
                          isActive ? 'text-ni-rust' : 'text-ni-primary group-hover:text-ni-rust'
                        }`}
                      >
                        {step.label}
                      </h3>
                      <p className="font-body text-sm text-ni-secondary leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-ni-border/40 to-transparent" />
    </section>
  )
}
