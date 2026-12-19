'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'motion/react'
import { EASE, REVEAL_VIEWPORT, STAGGER_CONTAINER, ITEM_POSE, SPRING } from '../../lib/motion'

const COA_DOCUMENTS = [
  {
    label: 'Master Batch Lab Report',
    spec: 'ALL REPORT.pdf',
    meta: 'Heavy metals · Micro · Moisture',
    href: '/Certificates_of_ananalysis/ALL%20REPORT.pdf',
  },
  {
    label: 'Tomato Powder COA',
    spec: 'LYCOPENE & PURITY',
    meta: 'Aug 2024 batch analysis',
    href: '/Certificates_of_ananalysis/tomato%20powder%2012-8-2024.pdf',
  },
  {
    label: 'Beetroot Powder COA',
    spec: '80 MESH · BETALAIN',
    meta: 'Pigment & sieve report',
    href: '/Certificates_of_ananalysis/Beetroot%20Powder%20coa.pdf',
  },
  {
    label: 'Ginger (Sounth) COA',
    spec: 'VOLATILE OILS',
    meta: 'Assay & moisture check',
    href: '/Certificates_of_ananalysis/SOUNTH.pdf',
  },
  {
    label: 'Cheese Powder-A COA',
    spec: 'DAIRY GRADE',
    meta: 'Fat ratio & spec sheet',
    href: '/Certificates_of_ananalysis/Cheese%20Powder-A-%20COA.pdf',
  },
]

const TECH_SPECS = [
  { label: 'Fineness', value: '80–100', unit: 'MESH' },
  { label: 'Moisture', value: '< 8%', unit: 'MAX' },
  { label: 'Additives', value: '0%', unit: 'PURE' },
  { label: 'Lead Time', value: '3–5', unit: 'DAYS' },
]

export default function B2BOverviewSection() {
  return (
    <section
      className="py-20 sm:py-28 bg-ni-bg border-t border-b border-ni-border/60 relative"
      aria-label="Commercial supply, technical specifications, and lab COA downloads"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header — Pose to Pose */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.58, ease: EASE.editorial }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div className="max-w-2xl">
            <p className="font-body text-xs font-semibold text-ni-rust tracking-[0.06em] uppercase mb-3">
              B2B Specs &amp; Documentation
            </p>
            <h2 className="font-fraunces text-3xl sm:text-4xl lg:text-5xl font-semibold text-ni-primary tracking-[-0.025em] leading-[1.08]">
              Built for food teams who check the <span className="italic font-normal text-ni-rust">lab sheet</span> first.
            </h2>
          </div>
          <p className="font-body text-ni-secondary text-sm sm:text-base max-w-md leading-relaxed">
            Every lot leaves Surendranagar with its mesh, moisture, and color verified. Download batch COAs right here or pull a 1 kg trial pack for your R&amp;D bench.
          </p>
        </motion.div>

        {/* Modular Bento Grid — Staggered Pose-to-Pose + Secondary Actions */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5 sm:gap-6"
        >

          {/* Tile 1: Editorial Hero Feature Card (Span 7) */}
          <motion.div
            variants={ITEM_POSE}
            className="group md:col-span-6 lg:col-span-7 rounded-3xl bg-ni-surface border border-ni-border/70 p-7 sm:p-10 flex flex-col justify-between min-h-[340px] relative overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-ni-rust/40 hover:shadow-card"
          >
            <div className="relative z-10 max-w-lg">
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="font-body text-[11px] font-medium px-3 py-1 rounded-full bg-ni-rust-bg text-ni-rust border border-ni-rust-dim">
                  Air-dried &amp; Spray-dried
                </span>
                <span className="font-body text-[11px] font-medium px-3 py-1 rounded-full bg-ni-sage text-ni-primary border border-ni-border/60">
                  Clean Label
                </span>
              </div>

              <h3 className="font-fraunces text-2xl sm:text-3xl font-semibold text-ni-primary leading-[1.15] tracking-tight mb-4">
                Single-ingredient powders milled straight from fresh harvests.
              </h3>

              <p className="font-body text-sm text-ni-secondary leading-relaxed mb-6">
                We dry whole Gujarat and Maharashtra produce at low temperatures to hold natural pigment, volatile oils, and aroma. No maltodextrin, no anti-caking chemicals, no synthetic colorants.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="group/cta inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ni-rust text-white font-body text-xs sm:text-sm font-medium hover:bg-ni-rust-lt transition-[background-color,box-shadow] duration-150 btn-press"
                >
                  <span>Browse 40+ Powders</span>
                  <motion.span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/cta:translate-x-1"
                  >
                    →
                  </motion.span>
                </Link>
                <a
                  href="/Company_Brochure/Nectar_Ingredients_Brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body text-xs font-semibold text-ni-primary hover:text-ni-rust transition-colors ni-link-underline"
                >
                  2026 Brochure (PDF)
                </a>
              </div>
            </div>

            {/* Secondary Action: macro powder crop gently breathes on card hover */}
            <div className="mt-8 lg:mt-0 lg:absolute lg:right-6 lg:bottom-6 lg:w-52 lg:h-52 w-full h-44 rounded-2xl overflow-hidden border border-ni-border/60">
              <Image
                src="/Images/hero-powder-flatlay.jpg"
                alt="Macro texture of pure dehydrated vegetable, fruit, and spice powders"
                fill
                sizes="(max-width: 1024px) 100vw, 220px"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
              />
            </div>
          </motion.div>

          {/* Tile 2: Real COA Download Hub (Span 5) — Anticipation arrow lift-then-plunge */}
          <motion.div
            variants={ITEM_POSE}
            className="md:col-span-6 lg:col-span-5 rounded-3xl bg-ni-surface border border-ni-border/70 p-7 sm:p-8 flex flex-col justify-between transition-[border-color,box-shadow] duration-300 hover:border-ni-rust/40 hover:shadow-card"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <p className="font-body text-[11px] font-semibold uppercase tracking-[0.06em] text-ni-rust">
                    Verified Lab Reports
                  </p>
                  <h3 className="font-fraunces text-xl sm:text-2xl font-semibold text-ni-primary mt-1">
                    COA Downloads
                  </h3>
                </div>
                <span className="font-body text-[11px] font-medium px-2.5 py-1 rounded-full bg-ni-bg border border-ni-border/70 text-ni-muted">
                  PDF
                </span>
              </div>

              <div className="divide-y divide-ni-border/50">
                {COA_DOCUMENTS.map((doc) => (
                  <motion.a
                    key={doc.href}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover="hover"
                    whileTap={{ scale: 0.985 }}
                    className="group flex items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                      <p className="font-body text-sm font-medium text-ni-primary group-hover:text-ni-rust transition-colors truncate">
                        {doc.label}
                      </p>
                      <p className="font-body text-[11px] text-ni-muted mt-0.5 truncate">
                        {doc.spec} · {doc.meta}
                      </p>
                    </div>
                    <motion.span
                      variants={{
                        hover: {
                          y: [0, -3.5, 3, 0],
                          scale: [1, 1.04, 1.08, 1.05],
                          transition: { duration: 0.42, ease: EASE.slowInOut },
                        },
                      }}
                      className="flex-shrink-0 w-8 h-8 rounded-full border border-ni-border/70 bg-ni-bg flex items-center justify-center text-ni-muted group-hover:border-ni-rust group-hover:bg-ni-rust group-hover:text-white transition-colors duration-200"
                      aria-hidden="true"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                      </svg>
                    </motion.span>
                  </motion.a>
                ))}
              </div>
            </div>

            <p className="font-body text-xs text-ni-muted mt-4 pt-4 border-t border-ni-border/50">
              Need a COA for another SKU? Mention the product code when you{' '}
              <Link href="/contact" className="text-ni-rust hover:underline font-medium">
                request a quote
              </Link>
              .
            </p>
          </motion.div>

          {/* Tile 3: Technical Spec Matrix (Span 4) */}
          <motion.div
            variants={ITEM_POSE}
            whileHover={{ y: -4, transition: SPRING.follow }}
            className="md:col-span-3 lg:col-span-4 rounded-3xl bg-[#1A1A1A] text-[#F5F0E8] border border-white/10 p-7 flex flex-col justify-between transition-shadow duration-300 hover:shadow-premium"
          >
            <div className="flex items-center justify-between mb-6">
              <p className="font-body text-xs font-medium text-amber-200/90">
                Standard Release Specs
              </p>
              <span className="w-2 h-2 rounded-full bg-ni-rust animate-pulse" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-6">
              {TECH_SPECS.map((item) => (
                <div key={item.label} className="group border-t border-white/15 hover:border-ni-rust/70 transition-colors pt-3">
                  <p className="font-body text-xs text-neutral-400">
                    {item.label}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="font-fraunces text-2xl sm:text-3xl font-semibold text-white tabular-nums transition-transform duration-200 inline-block group-hover:-translate-y-0.5">
                      {item.value}
                    </span>
                    <span className="font-body text-[10px] font-medium text-amber-200/80 uppercase tracking-wide">
                      {item.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="font-body text-[11px] text-neutral-400 mt-6 pt-4 border-t border-white/10">
              Hunter Lab color checked · Batch traceable
            </p>
          </motion.div>

          {/* Tile 4: Flexible Pack Scale (Span 4) */}
          <motion.div
            variants={ITEM_POSE}
            whileHover={{ y: -4, transition: SPRING.follow }}
            className="md:col-span-3 lg:col-span-4 rounded-3xl bg-ni-sage border border-ni-border/60 p-7 flex flex-col justify-between transition-[border-color,box-shadow] duration-300 hover:border-ni-rust/40 hover:shadow-card"
          >
            <div>
              <p className="font-body text-xs font-semibold text-ni-rust mb-3">
                Packaging &amp; MOQ
              </p>
              <h3 className="font-fraunces text-2xl font-semibold text-ni-primary leading-snug mb-3">
                Start with 1 kg. Scale to multi-ton lots.
              </h3>
              <p className="font-body text-sm text-ni-secondary leading-relaxed">
                Test in your kitchen with vacuum-sealed aluminium pouches before locking in 25 kg poly-lined HDPE bags for production runs.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-ni-border/50">
              <span className="font-body text-xs font-medium px-3 py-1 rounded-full bg-ni-surface text-ni-primary border border-ni-border/60">
                1 kg Foil Pouch
              </span>
              <span className="font-body text-xs font-medium px-3 py-1 rounded-full bg-ni-surface text-ni-primary border border-ni-border/60">
                25 kg HDPE Bag
              </span>
            </div>
          </motion.div>

          {/* Tile 5: Custom Mesh / Direct Sales CTA (Span 4) */}
          <motion.div
            variants={ITEM_POSE}
            whileHover={{ y: -4, transition: SPRING.follow }}
            className="md:col-span-6 lg:col-span-4 rounded-3xl bg-ni-rust-bg border border-ni-rust-dim p-7 flex flex-col justify-between transition-[border-color,box-shadow] duration-300 hover:border-ni-rust hover:shadow-card"
          >
            <div>
              <p className="font-body text-xs font-semibold text-ni-rust mb-3">
                Custom Milling
              </p>
              <h3 className="font-fraunces text-2xl font-semibold text-ni-primary leading-snug mb-3">
                Need 40, 60, or a custom grind?
              </h3>
              <p className="font-body text-sm text-ni-secondary leading-relaxed">
                Tell us your target mesh size, application, and monthly volume. Our Surendranagar desk replies within one business day.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-ni-rust-dim/60 flex items-center justify-between gap-3">
              <Link
                href="/contact"
                className="group/link font-body text-sm font-semibold text-ni-rust hover:text-ni-rust-lt transition-colors inline-flex items-center gap-1.5"
              >
                <span>Talk to technical sales</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/link:translate-x-1.5">→</span>
              </Link>
              <span className="font-body text-xs text-ni-muted">
                24h reply
              </span>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
