'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Button from '../ui/Button'
import { EASE, SPRING, REVEAL_VIEWPORT } from '../../lib/motion'

interface CertificateItem {
  id: string
  title: string
  category: 'core' | 'vegetables' | 'dairy-colors' | 'botanicals'
  categoryLabel: string
  filename: string
  date: string
  fileSize: string
  highlight?: boolean
  description: string
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: 'all-report',
    title: 'Master Batch Quality & Lab Analysis Portfolio',
    category: 'core',
    categoryLabel: 'Full Catalog Master',
    filename: 'ALL REPORT.pdf',
    date: 'Official Master Document',
    fileSize: '4.9 MB',
    highlight: true,
    description: 'Comprehensive multi-parameter lab analysis report covering heavy metals, moisture, mesh fineness, and micro-biology across all core powders.',
  },
  {
    id: 'tomato-coa',
    title: 'Tomato Powder Certificate of Analysis (COA)',
    category: 'vegetables',
    categoryLabel: 'Dehydrated Vegetables',
    filename: 'tomato powder 12-8-2024.pdf',
    date: 'Aug 2024 Certified',
    fileSize: '685 KB',
    highlight: true,
    description: 'Official test report validating 80-mesh particle sizing, lycopene content, zero artificial dyes, and moisture below 6%.',
  },
  {
    id: 'beetroot-coa',
    title: 'Beetroot Powder Certificate of Analysis & Lab Test',
    category: 'vegetables',
    categoryLabel: 'Dehydrated Vegetables',
    filename: 'Beetroot Powder coa.pdf',
    date: 'Quality Certified',
    fileSize: '471 KB',
    highlight: true,
    description: 'Analytical report certifying betalain pigment preservation, cold-processing standards, and absence of synthetic additives.',
  },
  {
    id: 'cheese-coa',
    title: 'Cheese Powder Grade A Technical Specification COA',
    category: 'dairy-colors',
    categoryLabel: 'Dairy Powders',
    filename: 'Cheese Powder-A- COA.pdf',
    date: 'Dairy Grade Report',
    fileSize: '284 KB',
    highlight: true,
    description: 'Dairy lab report confirming fat percentage, moisture stability, and microbiological safety for savory snack seasonings.',
  },
  {
    id: 'caramel-coa',
    title: 'Liquid Caramel Color Technical Analysis Report',
    category: 'dairy-colors',
    categoryLabel: 'Natural Colors',
    filename: 'LIQUID CARAMEL.pdf',
    date: 'Color Class Test',
    fileSize: '530 KB',
    description: 'Color intensity and specific gravity test certificate for beverage and culinary sauce formulations.',
  },
  {
    id: 'sounth-coa',
    title: 'Sounth (Ginger) Powder Certificate of Analysis',
    category: 'vegetables',
    categoryLabel: 'Spices & Botanicals',
    filename: 'SOUNTH.pdf',
    date: 'Batch Verified',
    fileSize: '554 KB',
    description: 'Assay confirming active gingerol retention, volatile oil percentage, and 80-mesh powder consistency.',
  },
  {
    id: 'kokum-coa',
    title: 'Kokum Dehydrated Powder Lab Analysis',
    category: 'botanicals',
    categoryLabel: 'Dehydrated Fruits',
    filename: 'KOKUM.pdf',
    date: 'Batch Verified',
    fileSize: '544 KB',
    description: 'Garcinia indica acid content certificate for authentic culinary souring applications.',
  },
  {
    id: 'ajwain-coa',
    title: 'Ajwain Seed Powder Technical Test Report',
    category: 'botanicals',
    categoryLabel: 'Spices & Botanicals',
    filename: 'AJOWAIN.pdf',
    date: 'Batch Verified',
    fileSize: '553 KB',
    description: 'Thymol essential oil retention and purity test certificate for spice seasonings.',
  },
  {
    id: 'mulethi-coa',
    title: 'Mulethi (Licorice) Powder Lab Certificate',
    category: 'botanicals',
    categoryLabel: 'Botanical Extracts',
    filename: 'MULETHI.pdf',
    date: 'Batch Verified',
    fileSize: '544 KB',
    description: 'Glycyrrhizin content assay and ash analysis report for nutraceutical formulations.',
  },
  {
    id: 'senna-coa',
    title: 'Senna Leaf Powder Quality Certificate',
    category: 'botanicals',
    categoryLabel: 'Botanical Extracts',
    filename: 'SENNA.pdf',
    date: 'Batch Verified',
    fileSize: '555 KB',
    description: 'Sennoside assay purity certificate for herbal tea and health supplement manufacturers.',
  },
  {
    id: 'himej-coa',
    title: 'Himej Powder Certificate of Analysis',
    category: 'botanicals',
    categoryLabel: 'Botanical Extracts',
    filename: 'HIMEJ.pdf',
    date: 'Batch Verified',
    fileSize: '553 KB',
    description: 'Terminalia chebula tannin profile and moisture test report.',
  },
  {
    id: 'vidang-coa',
    title: 'Vidang Powder Lab Analysis Report',
    category: 'botanicals',
    categoryLabel: 'Botanical Extracts',
    filename: 'VIDANG.pdf',
    date: 'Batch Verified',
    fileSize: '554 KB',
    description: 'Embelia ribes active marker test and micro-biological safety certificate.',
  },
  {
    id: 'nishoth-coa',
    title: 'Nishoth Powder Laboratory Test Report',
    category: 'botanicals',
    categoryLabel: 'Botanical Extracts',
    filename: 'NISHOTH.pdf',
    date: 'Batch Verified',
    fileSize: '555 KB',
    description: 'Operculina turpethum resin content and heavy metal analysis report.',
  },
  {
    id: 'white-nasotar-coa',
    title: 'White Nasotar Powder Certificate of Analysis',
    category: 'botanicals',
    categoryLabel: 'Botanical Extracts',
    filename: 'WHITE NASOTAR.pdf',
    date: 'Batch Verified',
    fileSize: '554 KB',
    description: 'High-purity botanical extract assay report for pharma and wellness formulators.',
  },
]

type CategoryFilter = 'all' | 'core' | 'vegetables' | 'dairy-colors' | 'botanicals'

export default function CertificatesSection() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all')

  const filteredCerts = activeFilter === 'all'
    ? CERTIFICATES
    : CERTIFICATES.filter(c => c.category === activeFilter)

  return (
    <section id="certificates-section" className="py-20 sm:py-28 bg-ni-bg border-t border-ni-border/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.56, ease: EASE.editorial }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
        >
          <div className="max-w-2xl">
            <p className="font-body text-xs font-semibold text-ni-rust tracking-[0.06em] uppercase mb-3">
              Lab Reports &amp; COAs
            </p>

            <h2 className="font-fraunces text-3xl sm:text-4xl lg:text-5xl font-semibold text-ni-primary tracking-[-0.025em] leading-[1.08]">
              Certificates of Analysis for every batch.
            </h2>

            <p className="font-body text-ni-secondary text-sm sm:text-base mt-3 leading-relaxed">
              Every lot from Surendranagar is checked for moisture, mesh size, heavy metals, and microbiology. Open or save the verified PDFs below.
            </p>
          </div>

          <a
            href="/Certificates_of_ananalysis/ALL REPORT.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group/dl inline-flex items-center justify-center gap-2 font-body text-xs sm:text-sm font-medium text-white bg-ni-rust hover:bg-ni-rust-lt px-6 py-3 rounded-full transition-[background-color,box-shadow] duration-150 btn-press whitespace-nowrap self-start lg:self-end"
          >
            <svg className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/dl:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
            </svg>
            <span>Download Master Report (PDF)</span>
          </a>
        </motion.div>

        {/* Filter Pills — Sliding layoutId Pill (Staging the Focus + Follow Through) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-ni-border/50 scrollbar-hide">
          {[
            { id: 'all', label: 'All Documents (14)' },
            { id: 'core', label: 'Master Portfolio' },
            { id: 'vegetables', label: 'Vegetables & Spices' },
            { id: 'dairy-colors', label: 'Dairy & Colors' },
            { id: 'botanicals', label: 'Botanicals & Extracts' },
          ].map((tab) => {
            const isActive = activeFilter === tab.id
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileTap={{ scaleX: 1.04, scaleY: 0.92 }}
                transition={{ duration: 0.09, ease: EASE.snappy }}
                onClick={() => setActiveFilter(tab.id as CategoryFilter)}
                className={`relative px-4 py-2 rounded-full font-body text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust ${
                  isActive
                    ? 'text-white border-ni-rust'
                    : 'bg-ni-surface text-ni-secondary border-ni-border/60 hover:border-ni-rust/50 hover:text-ni-primary'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="coa-filter-pill"
                    transition={SPRING.pill}
                    className="absolute inset-0 rounded-full bg-ni-rust shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            )
          })}
        </div>

        {/* Editorial PDF Document Cards Grid — Pose-to-Pose AnimatePresence */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
          {filteredCerts.map((cert) => (
            <motion.a
              key={cert.id}
              layout="position"
              initial={{ opacity: 1, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -8 }}
              transition={{ duration: 0.24, ease: EASE.editorial }}
              whileHover="hover"
              href={`/Certificates_of_ananalysis/${encodeURIComponent(cert.filename)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-6 sm:p-7 rounded-2xl border transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 flex flex-col justify-between group ${
                cert.highlight
                  ? 'bg-ni-surface border-ni-rust/35 hover:border-ni-rust shadow-[0_2px_12px_rgba(26,26,26,0.03)] hover:shadow-[0_10px_28px_rgba(26,26,26,0.07)]'
                  : 'bg-ni-surface border-ni-border/60 hover:border-ni-rust/50 shadow-[0_2px_12px_rgba(26,26,26,0.02)] hover:shadow-[0_10px_28px_rgba(26,26,26,0.06)]'
              }`}
            >
              <div>
                {/* Quiet top metadata line — no pill clutter */}
                <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-ni-border/40">
                  <span className="font-body text-xs font-medium text-ni-rust">
                    {cert.categoryLabel}
                  </span>
                  <span className="font-body text-[11px] font-medium text-ni-muted">
                    PDF · {cert.fileSize}
                  </span>
                </div>

                {/* Editorial serif title */}
                <h3 className="font-fraunces text-[1.15rem] font-semibold text-ni-primary group-hover:text-ni-rust transition-colors duration-200 leading-snug">
                  {cert.title}
                </h3>

                {/* Description */}
                <p className="font-body text-xs sm:text-sm text-ni-secondary mt-2.5 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {/* Clean bottom action row — Anticipation arrow lift-then-plunge */}
              <div className="mt-6 pt-4 border-t border-ni-border/40 flex items-center justify-between">
                <span className="font-body text-xs text-ni-muted">
                  {cert.date}
                </span>

                <span className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-ni-primary group-hover:text-ni-rust transition-colors">
                  <span>Open PDF</span>
                  <motion.svg
                    variants={{
                      hover: {
                        y: [0, -3.5, 3, 0],
                        transition: { duration: 0.4, ease: EASE.slowInOut },
                      },
                    }}
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                  </motion.svg>
                </span>
              </div>
            </motion.a>
          ))}
          </AnimatePresence>
        </motion.div>

        {/* Custom COA Request Footer Bar */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl border border-ni-border/60 bg-ni-surface flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h4 className="font-fraunces text-xl font-semibold text-ni-primary">
              Need a lot-specific COA or custom lab test?
            </h4>
            <p className="font-body text-xs sm:text-sm text-ni-secondary leading-relaxed">
              Our QA team arranges batch-specific microbiology, moisture, or HPLC assay reports for commercial orders on request.
            </p>
          </div>

          <Button variant="primary" size="lg" href="/contact" className="rounded-full px-6 whitespace-nowrap flex-shrink-0 text-xs sm:text-sm font-medium">
            Request Custom Lot COA
          </Button>
        </div>

      </div>
    </section>
  )
}
