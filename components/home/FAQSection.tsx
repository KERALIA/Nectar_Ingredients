'use client'

import React, { useState } from 'react'
import { motion } from 'motion/react'
import { EASE, SPRING, REVEAL_VIEWPORT, STAGGER_CONTAINER, ITEM_POSE } from '../../lib/motion'

type FAQItem = { question: string; answer: string }

const faqs: FAQItem[] = [
  {
    question: 'What is a single-ingredient Nectar Ingredients powder?',
    answer: `It is one dried vegetable, fruit, or spice, ground fine. No fillers, no preservatives, and no flow agents in the bag.`,
  },
  {
    question: 'What order quantities do you support?',
    answer: `We ship 1 kg trial packs for kitchen testing up to 25 kg commercial bags and 500 kg bulk lots. Send us your monthly requirement and we will reply with stock and pricing within one business day.`,
  },
  {
    question: 'Where are your powders made?',
    answer: `Everything is dried, tested, and packed at our plant in Surendranagar, Gujarat using raw produce sourced straight from farms.`,
  },
  {
    question: 'How do I search your product range?',
    answer: `Use the search bar in the header or on the Products page. Partial names like "tomato" or "turmeric" filter the catalog right away.`,
  },
  {
    question: 'Do you share lab reports and batch certificates?',
    answer: `Yes. Every order can include a COA covering moisture, Hunter Lab color, and mesh fineness. You can also download sample COAs directly from the B2B Specs section above.`,
  },
]

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const toggle = (idx: number) => setActiveIndex(activeIndex === idx ? null : idx)

  return (
    <section className="py-16 sm:py-24 bg-transparent border-t border-ni-border/20" aria-label="Frequently asked questions">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.56, ease: EASE.editorial }}
          className="text-center mb-12"
        >
          <p className="font-body text-xs font-semibold text-ni-rust tracking-[0.06em] uppercase mb-2">
            Common Questions
          </p>
          <h2 className="font-fraunces font-semibold text-3xl sm:text-4xl text-ni-primary tracking-[-0.025em]">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-ni-secondary mt-3 text-sm sm:text-base leading-relaxed">
            Specs, custom milling, lab testing, and dispatch.
          </p>
        </motion.div>

        {/* Accordion — Slow In/Out expand + Anticipation/Bounce chevron + Follow Through text */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="divide-y divide-ni-border/20"
        >
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx
            return (
              <motion.div key={idx} variants={ITEM_POSE} className="group">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left
                             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust
                             focus-visible:ring-offset-2 focus-visible:ring-offset-ni-bg cursor-pointer"
                >
                  <span className="font-heading font-bold text-ni-primary group-hover:text-ni-rust transition-colors duration-150 text-sm sm:text-base">
                    {faq.question}
                  </span>

                  {/* Animated chevron — Anticipation tap + Follow Through overshoot spin */}
                  <motion.span
                    animate={{
                      rotate: isOpen ? 180 : 0,
                      scale: isOpen ? 1.06 : 1,
                    }}
                    whileTap={{ scaleX: 1.12, scaleY: 0.85, rotate: isOpen ? 168 : -16 }}
                    transition={SPRING.bounce}
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
                                border transition-colors duration-150
                                ${
                                  isOpen
                                    ? 'bg-ni-rust border-ni-rust text-white'
                                    : 'border-ni-border/40 text-ni-muted group-hover:border-ni-rust group-hover:text-ni-rust'
                                }`}
                    aria-hidden="true"
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 4l4 4 4-4" />
                    </svg>
                  </motion.span>
                </button>

                {/* Answer panel — Slow In, Slow Out grid-rows + Follow Through text fade */}
                <div
                  className="grid transition-[grid-template-rows] duration-[350ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
                  style={{
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                  }}
                >
                  <div className="overflow-hidden">
                    <motion.p
                      initial={false}
                      animate={{
                        opacity: isOpen ? 1 : 0,
                        y: isOpen ? 0 : -8,
                      }}
                      transition={{
                        duration: 0.28,
                        delay: isOpen ? 0.08 : 0,
                        ease: EASE.editorial,
                      }}
                      className="font-body text-ni-secondary leading-relaxed pb-5 text-sm"
                    >
                      {faq.answer}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
