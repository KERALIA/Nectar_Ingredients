'use client'

import { useEffect, useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import ProductGrid from '../../components/products/ProductGrid'
import SectionHeading from '../../components/ui/SectionHeading'
import Button from '../../components/ui/Button'
import RevealSection from '../../components/ui/RevealSection'
import { extendedRange, products } from '../../lib/data'
import { useSampleBasket } from '../../context/SampleBasketContext'
import { useSearch } from '../../context/SearchContext'
import { useDebounce } from '../../lib/hooks'
import { createClient } from '@/lib/supabase/client'
import { User } from '@supabase/supabase-js'
import CertificatesSection from '@/components/products/CertificatesSection'
import { EASE, SPRING } from '../../lib/motion'

// ── Order Cart discovery banner with real-time tracker ─────────────────────
function SampleBoxBanner() {
  const { totalItems } = useSampleBasket()
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  if (!mounted) return null

  // Active progress meter when powders are selected (Staging + Pose-to-Pose swap)
  return (
    <AnimatePresence mode="wait">
      {totalItems > 0 ? (
        <motion.div
          key="banner-active"
          initial={{ opacity: 0, y: 10, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.985 }}
          transition={SPRING.follow}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4
                     border border-emerald-500/35 bg-ni-surface p-6 mb-10 rounded-3xl shadow-sm"
        >
          <div className="flex items-center gap-4">
            <motion.div
              key={`check-${totalItems}`}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={SPRING.bounce}
              className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center flex-shrink-0"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </motion.div>
            <div>
              <h4 className="font-fraunces font-semibold text-ni-primary text-lg tabular-nums">
                Cart: {totalItems} Ingredient{totalItems !== 1 ? 's' : ''} Selected
              </h4>
              <p className="font-body text-xs sm:text-sm text-ni-secondary mt-0.5 leading-relaxed">
                1 kg trial samples and bulk bags, batch-checked for moisture and color.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('open-sample-basket'))
              }
            }}
            className="flex-shrink-0 w-full sm:w-auto mt-2 sm:mt-0 px-6 py-3 rounded-full bg-ni-rust text-white font-body text-xs sm:text-sm font-medium hover:bg-ni-rust-lt transition-colors cursor-pointer btn-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust"
          >
            Review Cart &amp; Checkout
          </button>
        </motion.div>
      ) : (
        <motion.div
          key="banner-empty"
          initial={{ opacity: 0, y: 10, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.985 }}
          transition={{ duration: 0.32, ease: EASE.editorial }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4
                     border border-ni-border/60 bg-ni-surface p-6 mb-10 rounded-3xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-ni-rust/10 text-ni-rust flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <h4 className="font-fraunces font-semibold text-ni-primary text-lg">Order 1 kg trial packs or bulk bags</h4>
              <p className="font-body text-xs sm:text-sm text-ni-secondary mt-0.5 leading-relaxed">
                Pick any single-ingredient powders below and add them to your cart for lab trials or production runs.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('open-sample-basket'))
              }
            }}
            className="flex-shrink-0 w-full sm:w-auto mt-2 sm:mt-0 px-6 py-2.5 rounded-full border border-ni-rust text-ni-rust hover:bg-ni-rust hover:text-white font-body text-xs sm:text-sm font-medium transition-colors cursor-pointer btn-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust"
          >
            View Cart
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ── Main client component ────────────────────────────────────────────────────
interface ProductsClientProps {
  initialPrices?: Record<string, number>
}

export default function ProductsClient({ initialPrices = {} }: ProductsClientProps) {
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [mounted, setMounted] = useState(false)
  const searchParams = useSearchParams()
  const { searchTerm, setSearchTerm } = useSearch()
  const supabase = createClient()

  // Debounce search
  const debouncedSearch = useDebounce(searchTerm, 300)

  useEffect(() => {
    setMounted(true)

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Sync search term from URL param
  useEffect(() => {
    const query = searchParams.get('search')
    if (query) setSearchTerm(query)
  }, [searchParams, setSearchTerm])

  // Scroll-highlight & smooth scroll handling
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash
      if (!hash) return

      const slug = decodeURIComponent(hash.replace(/^#(product-)?/, ''))
      if (slug) {
        setSearchTerm('')
        setHighlightedSlug(slug)
      }
    }

    handleHash()
    window.addEventListener('hashchange', handleHash)
    window.addEventListener('popstate', handleHash)
    return () => {
      window.removeEventListener('hashchange', handleHash)
      window.removeEventListener('popstate', handleHash)
    }
  }, [setSearchTerm])

  // Scroll to element whenever highlightedSlug updates
  useEffect(() => {
    if (!highlightedSlug) return
    const slug = highlightedSlug

    const scrollTimer = setTimeout(() => {
      const el = document.getElementById(slug) || document.getElementById(`product-${slug}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 150)

    const clearTimer = setTimeout(() => {
      setHighlightedSlug(null)
    }, 3000)

    return () => {
      clearTimeout(scrollTimer)
      clearTimeout(clearTimer)
    }
  }, [highlightedSlug])

  const extendedItems = useMemo(() => extendedRange, [])

  return (
    <div className="pt-24 bg-ni-bg min-h-screen">

      {/* ── Page Header Section ── */}
      <div className="border-b border-ni-border/20 relative overflow-hidden bg-gradient-to-b from-ni-surface2/30 via-transparent to-transparent">
        <div
          className="absolute right-0 top-0 w-[60%] h-full pointer-events-none -z-10 opacity-70"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse 70% 80% at 100% 0%, var(--glow-color-strong) 0%, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <motion.p
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: EASE.editorial }}
            className="font-body text-xs font-semibold uppercase tracking-[0.06em] text-ni-rust mb-4"
          >
            Product Catalog
          </motion.p>

          <motion.h1
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: [16, -2, 0] }}
            transition={{ duration: 0.46, delay: 0.04, times: [0, 0.74, 1], ease: EASE.editorial }}
            className="font-fraunces font-semibold text-ni-primary tracking-[-0.025em] max-w-3xl leading-[1.08]"
            style={{ fontSize: 'var(--text-h1)' }}
          >
            {products.length} pure dehydrated food powders.
          </motion.h1>

          <motion.p
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.08, ease: EASE.editorial }}
            className="font-body text-ni-secondary mt-4 max-w-2xl leading-relaxed text-sm sm:text-base"
          >
            Made in Surendranagar, Gujarat. Packed from 1 kg trial pouches to 25 kg commercial bags, with moisture, mesh, and color checked on every batch.
          </motion.p>

          {/* Clean inline specs row — no boxy checkmark pills */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12, ease: EASE.editorial }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 pt-6 border-t border-ni-border/50 font-body text-xs font-medium text-ni-secondary"
          >
            <span>Single-ingredient only</span>
            <span className="text-ni-border2" aria-hidden="true">·</span>
            <span>No fillers or anti-caking agents</span>
            <span className="text-ni-border2" aria-hidden="true">·</span>
            <span>FSSAI &amp; ISO standard</span>
            <span className="text-ni-border2" aria-hidden="true">·</span>
            <span>80 to 100 mesh grind</span>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16, ease: EASE.editorial }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="/NECTAR_BROCHURE.pdf"
              download
              className="group/dl inline-flex items-center gap-2 font-body text-xs sm:text-sm font-medium text-white bg-ni-rust hover:bg-ni-rust-lt px-6 py-3 rounded-full transition-[background-color,box-shadow] duration-150 btn-press"
            >
              <svg className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/dl:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
              </svg>
              <span>Download Brochure (PDF)</span>
            </a>

            <Button
              variant="outline"
              size="md"
              href="/contact"
              className="rounded-full px-6 border-ni-border/70 text-ni-primary hover:border-ni-rust hover:text-ni-rust"
            >
              Request Custom Formulation
            </Button>
          </motion.div>
        </div>
      </div>

      {/* ── Product Grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

        <SampleBoxBanner />

        <ProductGrid
          showFilter={true}
          showDescription={true}
          highlightedSlug={highlightedSlug}
          prices={initialPrices}
          user={user}
        />

        {/* Quick Navigation Index — shown AFTER all 40 cards so users can jump back up */}
        <nav aria-label="Quick Product Index" className="mt-16 p-6 rounded-2xl bg-ni-surface border border-ni-border/30 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-ni-border/20">
            <div>
              <h2 className="font-heading text-base font-bold text-ni-primary">
                Quick Product Index ({products.length} Ingredients)
              </h2>
              <p className="font-body text-xs text-ni-secondary mt-0.5">
                Select any powder to jump directly to its specifications, mesh size, and commercial details.
              </p>
            </div>
            <span className="hidden sm:inline-block font-body text-xs font-medium text-ni-rust bg-ni-rust/10 px-2.5 py-0.5 rounded-md border border-ni-rust/20">
              Direct index jump
            </span>
          </div>

          <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1 scrollbar-thin">
            {products.map((p) => (
              <a
                key={p.id}
                href={`#${p.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  setSearchTerm('')
                  setHighlightedSlug(p.slug)

                  if (window.location.hash !== `#${p.slug}`) {
                    window.history.pushState(null, '', `#${p.slug}`)
                    window.dispatchEvent(new Event('hashchange'))
                  } else {
                    setTimeout(() => {
                      const el = document.getElementById(p.slug) || document.getElementById(`product-${p.slug}`)
                      if (el) {
                        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
                      }
                    }, 100)
                  }
                }}
                className="font-body text-xs font-medium px-3 py-1.5 rounded-lg bg-ni-bg text-ni-primary border border-ni-border/20 hover:border-ni-rust hover:text-ni-rust transition-colors flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.swatchHex || 'var(--rust)' }} />
                <span>{p.name}</span>
              </a>
            ))}
          </div>
        </nav>

        {/* ── Extended Dehydrated Range Section ── */}
        <RevealSection as="section" className="mt-24 pt-16 border-t border-ni-border/20">
          <SectionHeading
            tag="Custom and bulk orders"
            heading="Extended Dehydrated Catalog"
            sub="Beyond our core 40 powders, we manufacture custom dehydrated flakes, granules, chopped cuts, and specialized botanical ingredients on demand."
          />

          {/* Inquiry Instruction Notice */}
          <div className="mt-8 mb-6 p-5 sm:p-6 rounded-xl border border-ni-border/30 bg-ni-surface flex items-start sm:items-center gap-4 shadow-sm max-w-4xl mx-auto">
            <div className="w-9 h-9 rounded-lg bg-ni-rust/10 flex items-center justify-center text-ni-rust flex-shrink-0" aria-hidden="true">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p className="font-body text-xs sm:text-sm text-ni-secondary leading-relaxed">
              <strong className="font-semibold text-ni-primary">Inquiry Notice:</strong> To send an inquiry or request custom cuts for these extended items, use our chat assistant (bottom-right widget) or contact page. The standard sample cart above processes our 40 core listed powders.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {extendedItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between p-5 rounded-xl
                           border border-ni-border/30 bg-ni-surface
                           hover:border-ni-rust/45 hover:-translate-y-1 hover:shadow-card
                           transition-[border-color,transform,box-shadow] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-ni-rust flex-shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-150" aria-hidden="true" />
                  <span className="font-body text-sm font-semibold text-ni-primary group-hover:text-ni-rust transition-colors">{item.name}</span>
                </div>
                <span className="font-mono text-xs text-ni-muted bg-ni-bg px-2.5 py-1 rounded border border-ni-border/20">
                  {item.forms}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="ghost" size="lg" href="/contact" className="rounded-xl text-ni-rust hover:bg-ni-rust/10 text-sm font-semibold">
              Inquire About Custom Cuts &amp; Bulk Rates
            </Button>
          </div>
        </RevealSection>

        {/* ── Certificates of Analysis (COA) Hub Section ── */}
        <CertificatesSection />
      </div>
    </div>
  )
}
