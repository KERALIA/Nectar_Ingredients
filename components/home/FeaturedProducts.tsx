'use client'

import React from 'react'
import { motion } from 'motion/react'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import ProductCard from '../products/ProductCard'
import { products } from '../../lib/data'
import { EASE, REVEAL_VIEWPORT, STAGGER_CONTAINER, ITEM_POSE } from '../../lib/motion'

export default function FeaturedProducts() {
  const featuredProducts = products.filter(p => p.featured)

  return (
    <section className="py-16 sm:py-24 bg-transparent" aria-label="Featured food powders">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section header: Pose-to-Pose editorial split ── */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.56, ease: EASE.editorial }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
        >
          <SectionHeading
            tag="Ingredient catalog"
            heading="Single-source powders, zero additives"
            sub="Each powder is processed from whole produce, batch-tested, and available from 1 kg trial packs to 25 kg commercial bags."
          />
          <div className="flex-shrink-0">
            <Button variant="outline" size="md" href="/products" className="rounded-lg whitespace-nowrap text-xs sm:text-sm">
              View all {products.length} powders
            </Button>
          </div>
        </motion.div>

        {/* ── Symmetrical 4-column grid with Staging the Focus spotlight ── */}
        {featuredProducts.length > 0 && (
          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ni-stage-grid"
          >
            {featuredProducts.slice(0, 4).map((p, i) => (
              <motion.div
                key={p.id}
                variants={ITEM_POSE}
                className="h-full ni-stage-card"
              >
                <ProductCard
                  product={p}
                  showDescription={false}
                  highlighted={false}
                  priority={i < 4}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
