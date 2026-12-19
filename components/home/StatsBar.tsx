'use client'

import { motion } from 'motion/react'
import { products } from '../../lib/data'
import AnimatedCounter from '../ui/AnimatedCounter'
import { EASE, REVEAL_VIEWPORT } from '../../lib/motion'

export default function StatsBar() {
  const productCount = products.length

  return (
    <section className="relative mt-6 sm:mt-10 z-20" aria-label="Facility and supply capacity">
      <motion.div
        initial={{ opacity: 1, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.45, ease: EASE.editorial }}
        className="max-w-6xl mx-auto px-4 sm:px-6"
      >
        <div className="bg-ni-surface border border-ni-border/70 rounded-3xl overflow-hidden shadow-card">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-ni-border/50">
            <div
              className="group relative flex flex-col justify-center px-6 py-7 sm:py-9 transition-colors duration-200 hover:bg-ni-bg/50"
            >
              <span aria-hidden="true" className="absolute top-0 inset-x-0 h-0.5 bg-ni-rust origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              <span className="font-body text-[11px] font-semibold uppercase tracking-[0.08em] text-ni-muted mb-2 group-hover:text-ni-rust transition-colors">Catalog</span>
              <span className="font-fraunces font-semibold text-3xl sm:text-4xl text-ni-primary tracking-tight tabular-nums">
                <AnimatedCounter endValue={productCount} suffix="+" />
              </span>
              <span className="font-body text-xs text-ni-secondary mt-1.5">Vegetable, fruit &amp; spice powders</span>
            </div>

            <div
              className="group relative flex flex-col justify-center px-6 py-7 sm:py-9 transition-colors duration-200 hover:bg-ni-bg/50"
            >
              <span aria-hidden="true" className="absolute top-0 inset-x-0 h-0.5 bg-ni-rust origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              <span className="font-body text-[11px] font-semibold uppercase tracking-[0.08em] text-ni-muted mb-2 group-hover:text-ni-rust transition-colors">Order Scale</span>
              <span className="font-fraunces font-semibold text-3xl sm:text-4xl text-ni-primary tracking-tight tabular-nums">
                1 kg–<AnimatedCounter endValue={50} suffix=" MT" />
              </span>
              <span className="font-body text-xs text-ni-secondary mt-1.5">R&amp;D trials to bulk dispatch</span>
            </div>

            <div
              className="group relative flex flex-col justify-center px-6 py-7 sm:py-9 transition-colors duration-200 hover:bg-ni-bg/50"
            >
              <span aria-hidden="true" className="absolute top-0 inset-x-0 h-0.5 bg-ni-rust origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              <span className="font-body text-[11px] font-semibold uppercase tracking-[0.08em] text-ni-muted mb-2 group-hover:text-ni-rust transition-colors">Purity</span>
              <span className="font-fraunces font-semibold text-3xl sm:text-4xl text-ni-rust tracking-tight tabular-nums">
                <AnimatedCounter endValue={100} suffix="%" />
              </span>
              <span className="font-body text-xs text-ni-secondary mt-1.5">No fillers or preservatives</span>
            </div>

            <div
              className="group relative flex flex-col justify-center px-6 py-7 sm:py-9 transition-colors duration-200 hover:bg-ni-bg/50"
            >
              <span aria-hidden="true" className="absolute top-0 inset-x-0 h-0.5 bg-ni-rust origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              <span className="font-body text-[11px] font-semibold uppercase tracking-[0.08em] text-ni-muted mb-2 group-hover:text-ni-rust transition-colors">Origin</span>
              <span className="font-fraunces font-semibold text-2xl sm:text-3xl text-ni-primary tracking-tight">
                Surendranagar
              </span>
              <span className="font-body text-xs text-ni-secondary mt-1.5">Gujarat plant, running since 2021</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
