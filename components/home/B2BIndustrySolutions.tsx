'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Button from '../ui/Button'
import {
  EASE,
  SPRING,
  REVEAL_VIEWPORT,
  STAGGER_CONTAINER,
  ITEM_POSE,
} from '../../lib/motion'

interface IndustryVertical {
  id: string
  title: string
  subtitle: string
  tag: string
  ingredients: string[]
  applications: string[]
  advantage: string
}

const VERTICALS: IndustryVertical[] = [
  {
    id: 'snack-seasoning',
    title: 'Snack Seasonings & Extruded Foods',
    subtitle: 'High-dispersion 80 to 100 mesh powders engineered for even surface adhesion and zero seasoning clumping.',
    tag: 'Snacks & Seasoning',
    ingredients: ['White and Pink Onion Powder', 'Garlic Powder (100 mesh)', 'Spray-Dried Tomato Powder', 'Cheese Powder'],
    applications: ['Potato Chips & Wafers', 'Extruded Corn Snacks', 'Roasted Makhana & Nuts', 'Noodle Tastemaker Sachets'],
    advantage: 'Instant dispersion with high surface-binding affinity under commercial oil-spray tumbler systems.',
  },
  {
    id: 'soups-sauces',
    title: 'Instant Soups, Sauces & Curries',
    subtitle: 'Concentrated natural umami and thermal-stable pigments for ready-to-cook premixes.',
    tag: 'Premixes & Gravies',
    ingredients: ['Tomato Powder (High Lycopene)', 'Ginger Powder (High Gingerol)', 'Green Chilly Powder', 'Tamarind Powder'],
    applications: ['Dehydrated Soup Premixes', 'Ready-to-Cook Curry Paste', 'Pasta & Pizza Sauce Bases', 'Gravy Concentrates'],
    advantage: 'Thermal color and aroma stability across high-temperature retort and pasteurization cycles.',
  },
  {
    id: 'nutraceuticals',
    title: 'Nutraceuticals & Functional Foods',
    subtitle: 'Cold-processed botanical powders retaining bio-active curcuminoids, betalains, and natural vitamin C.',
    tag: 'Wellness & Nutrition',
    ingredients: ['Turmeric Powder (Min 3% Curcumin)', 'Beetroot Powder (Betalain rich)', 'Amla Powder (Vitamin C)', 'Jamun Powder'],
    applications: ['Dietary Supplements', 'Sports Nutrition Blends', 'Functional Wellness Drinks', 'Botanical Extract Formulations'],
    advantage: 'Processed at strictly controlled low temperatures to maximize active phytonutrient retention.',
  },
  {
    id: 'bakery-dairy',
    title: 'Bakery, Confectionery & Dairy',
    subtitle: 'Authentic fruit pulps and dairy bases spray-dried without synthetic additives or artificial colors.',
    tag: 'Bakery & Dairy',
    ingredients: ['Alphonso Mango Powder', 'Strawberry Powder', 'Spray-Dried Coconut Milk Powder', 'Cream & Curd Powders'],
    applications: ['Cake & Muffin Premixes', 'Fruit-Filled Chocolates', 'Ice Cream & Frozen Desserts', 'Dairy-Free Smoothies'],
    advantage: 'Pure raw fruit flavor profile with zero artificial sugars, carriers, or synthetic dyes.',
  },
]

const PACKAGING_SPECS = [
  {
    tier: 'R&D Trial Scale',
    capacity: '1 kg sample box',
    packaging: 'Triple-layer vacuum-sealed aluminium foil pouches',
    useCase: 'Benchtop formulation testing, sensory evaluation, and pilot batch validation.',
  },
  {
    tier: 'Commercial Bulk Dispatches',
    capacity: '25 kg commercial bags',
    packaging: 'Double poly-lined moisture barrier HDPE bags and corrugated cartons',
    useCase: 'High-speed automated packaging lines and bulk seasoning blenders.',
  },
  {
    tier: 'Wholesale & Export Logistics',
    capacity: 'Multi-metric ton container dispatches',
    packaging: 'Palletized, shrink-wrapped containers with Certificate of Analysis (CoA)',
    useCase: 'Commercial food processors, institutional kitchen chains, and specialty importers.',
  },
]

function CategoryIcon({ id, active }: { id: string; active: boolean }) {
  const cls = `w-5 h-5 transition-colors duration-150 ${active ? 'text-white' : 'text-ni-rust'}`
  if (id === 'snack-seasoning') {
    return (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    )
  }
  if (id === 'soups-sauces') {
    return (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    )
  }
  if (id === 'nutraceuticals') {
    return (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    )
  }
  return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
  )
}

function PackagingIcon({ idx }: { idx: number }) {
  if (idx === 0) {
    return (
      <svg className="w-5 h-5 text-ni-rust" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    )
  }
  if (idx === 1) {
    return (
      <svg className="w-5 h-5 text-ni-rust" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    )
  }
  return (
    <svg className="w-5 h-5 text-ni-rust" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 5h16" />
    </svg>
  )
}

export default function B2BIndustrySolutions() {
  const [activeTab, setActiveTab] = useState(VERTICALS[0].id)

  const activeVertical = VERTICALS.find((v) => v.id === activeTab) || VERTICALS[0]

  return (
    <section className="py-16 sm:py-24 bg-ni-surface relative border-t border-b border-ni-border/20" aria-label="B2B industry applications">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.56, ease: EASE.editorial }}
          className="max-w-3xl mb-12"
        >
          <p className="font-body text-xs font-semibold text-ni-rust tracking-[0.06em] uppercase mb-3">
            Industry Applications
          </p>

          <h2 className="font-fraunces text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-ni-primary tracking-[-0.025em] leading-[1.1]">
            Made for real production lines
          </h2>

          <p className="font-body text-ni-secondary text-sm sm:text-base mt-3 leading-relaxed font-normal">
            From snack seasoning tumblers to instant curry mixes and supplement blends, our 80 to 100 mesh powders stay free-flowing and consistent batch after batch.
          </p>
        </motion.div>

        {/* Tab Selectors — Sliding layoutId Pill (Staging the Focus + Follow Through) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-ni-border/50 scrollbar-hide">
          {VERTICALS.map((v) => {
            const isActive = v.id === activeTab
            return (
              <motion.button
                key={v.id}
                type="button"
                onClick={() => setActiveTab(v.id)}
                whileTap={{ scaleX: 1.04, scaleY: 0.92 }}
                transition={{ duration: 0.1, ease: EASE.snappy }}
                className={`relative flex items-center gap-2.5 px-4 py-2.5 rounded-full font-body text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 border cursor-pointer ${
                  isActive
                    ? 'text-white border-ni-rust'
                    : 'bg-ni-bg text-ni-secondary border-ni-border/60 hover:text-ni-primary hover:border-ni-rust/50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="industry-active-pill"
                    transition={SPRING.pill}
                    className="absolute inset-0 rounded-full bg-ni-rust shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5">
                  <CategoryIcon id={v.id} active={isActive} />
                  <span>{v.title}</span>
                </span>
              </motion.button>
            )
          })}
        </div>

        {/* Active Vertical Bento Showcase — Pose-to-Pose AnimatePresence */}
        <div className="rounded-3xl bg-ni-bg border border-ni-border/70 p-6 sm:p-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeVertical.id}
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.3, ease: EASE.editorial }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Left Column: Overview and Advantage */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <span className="font-body text-xs font-medium text-ni-rust px-3 py-1 rounded-full bg-ni-rust-bg border border-ni-rust-dim inline-block mb-4">
                    {activeVertical.tag}
                  </span>

                  <h3 className="font-fraunces text-2xl sm:text-3xl font-semibold text-ni-primary leading-tight">
                    {activeVertical.title}
                  </h3>

                  <p className="font-body text-sm sm:text-base text-ni-secondary mt-3 leading-relaxed">
                    {activeVertical.subtitle}
                  </p>

                  {/* Technical Processing Advantage */}
                  <div className="mt-6 p-5 rounded-2xl bg-ni-surface border border-ni-border/60">
                    <p className="font-body text-xs font-semibold text-ni-rust mb-1.5">
                      Line Advantage
                    </p>
                    <p className="font-body text-xs sm:text-sm text-ni-secondary leading-relaxed">
                      {activeVertical.advantage}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button variant="primary" size="md" href="/products" className="rounded-full text-xs sm:text-sm px-6 py-2.5">
                    View Ingredients
                  </Button>
                  <Button variant="outline" size="md" href="/contact" className="rounded-full border-ni-border/70 text-ni-primary hover:border-ni-rust text-xs sm:text-sm px-6 py-2.5">
                    Request Custom Formulation
                  </Button>
                </div>
              </div>

              {/* Right Column: Ingredients & Applications — slight Follow Through lag */}
              <motion.div
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.34, delay: 0.06, ease: EASE.editorial }}
                className="lg:col-span-5 flex flex-col justify-between space-y-5"
              >
                <div className="p-5 sm:p-6 rounded-2xl bg-ni-surface border border-ni-border/60">
                  <h4 className="font-body text-xs font-semibold text-ni-muted mb-3">
                    Recommended Ingredients
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-ni-primary">
                    {activeVertical.ingredients.map((ing) => (
                      <li key={ing} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-ni-rust flex-shrink-0" aria-hidden="true" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-ni-surface border border-ni-border/60">
                  <h4 className="font-body text-xs font-semibold text-ni-muted mb-3">
                    End-Products
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeVertical.applications.map((app) => (
                      <span
                        key={app}
                        className="font-body text-xs text-ni-secondary bg-ni-bg px-3 py-1 rounded-full border border-ni-border/60"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Commercial Packaging & Bulk Dispatch */}
        <div className="mt-16 pt-12 border-t border-ni-border/50">
          <div className="max-w-2xl mb-8">
            <p className="font-body text-xs font-semibold text-ni-rust tracking-[0.06em] uppercase mb-2">
              Packaging &amp; Dispatch
            </p>
            <h3 className="font-fraunces text-2xl sm:text-3xl font-semibold text-ni-primary tracking-tight">
              From trial pouches to multi-ton lots
            </h3>
          </div>

          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {PACKAGING_SPECS.map((pkg, idx) => (
              <motion.div
                key={pkg.tier}
                variants={ITEM_POSE}
                whileHover={{ y: -4, transition: SPRING.follow }}
                className="group p-6 rounded-2xl bg-ni-bg border border-ni-border/70 flex flex-col justify-between transition-[border-color,box-shadow] duration-200 hover:border-ni-rust/45 hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-ni-rust/10 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-6">
                      <PackagingIcon idx={idx} />
                    </div>
                    <span className="font-body text-[11px] font-medium text-ni-rust px-2.5 py-1 rounded-full bg-ni-surface border border-ni-border/60">
                      {pkg.capacity}
                    </span>
                  </div>

                  <h4 className="font-fraunces text-lg font-semibold text-ni-primary mb-1.5 group-hover:text-ni-rust transition-colors">
                    {pkg.tier}
                  </h4>

                  <p className="font-body text-xs text-ni-rust mb-2 font-medium">
                    {pkg.packaging}
                  </p>

                  <p className="font-body text-xs text-ni-secondary leading-relaxed">
                    {pkg.useCase}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-ni-border/50 flex items-center justify-between font-body text-xs text-ni-muted">
                  <span>Surendranagar</span>
                  <span className="text-ni-primary font-medium">Moisture-sealed</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
