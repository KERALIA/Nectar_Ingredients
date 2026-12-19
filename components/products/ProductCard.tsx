'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Product } from '../../types'
import Image from 'next/image'
import { useSampleBasket } from '../../context/SampleBasketContext'
import { User } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import { launchPowderArc } from '../../lib/motion'

interface ProductCardProps {
  product: Product
  showDescription?: boolean
  highlighted?: boolean
  onOpenDrawer?: (product: Product) => void
  priority?: boolean
  price?: number
  user?: User | null
}

const TARGET_REPLACED_IMAGES = new Set([
  '/Images/Amla_Powder.webp',
  '/Images/Annatto_Colour.webp',
  '/Images/Banana_Powder.webp',
  '/Images/Beetroot_Powder.webp',
  '/Images/Butter_Powder.webp',
  '/Images/Caramel_Colour.webp',
  '/Images/Carrot_Powder.webp',
  '/Images/Cheese_Powder.webp',
  '/Images/Cream_Powder.webp',
  '/Images/Curd_Powder.webp',
  '/Images/Garlic_Powder.webp',
  '/Images/Ginger_Powder.webp',
  '/Images/Lemon_Powder.webp',
  '/Images/Mango_Powder.webp',
  '/Images/Onion_Powder.webp',
  '/Images/Orange_Powder.webp',
  '/Images/Pomegranate_Powder.webp',
  '/Images/Spinach_Powder.webp',
  '/Images/Strawberry_Powder.webp',
  '/Images/Tamarind_Powder.webp',
  '/Images/Tomato_Powder.webp',
  '/Images/Turmeric_Powder.webp',
])

function CategorySprig({ category }: { category: Product['category'] }) {
  if (category === 'fruit') {
    return (
      <svg className="w-4 h-4 text-ni-rust/85 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20c4.4 0 7.5-3.1 7.5-7.2 0-3.3-2.1-5.8-4.7-6.3-1-.2-2 .2-2.8.8-.8-.6-1.8-1-2.8-.8C6.6 7 4.5 9.5 4.5 12.8 4.5 16.9 7.6 20 12 20Z" />
        <path d="M12 7c.1-2.1 1.4-3.6 3.5-4" />
        <path d="M12 6.8c-.4-1.4-1.5-2.3-2.9-2.5.4 1.4 1.4 2.3 2.9 2.5Z" />
      </svg>
    )
  }
  if (category === 'spice') {
    return (
      <svg className="w-4 h-4 text-ni-rust/85 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v18M5.2 7.5l13.6 9M18.8 7.5l-13.6 9" />
        <circle cx="12" cy="12" r="2.2" className="fill-ni-rust/20" />
      </svg>
    )
  }
  return (
    <svg className="w-4 h-4 text-ni-rust/85 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 19c2-7.5 6.5-12 14-14-1.5 7.5-6 12-14 14Z" />
      <path d="M5 19c4-3.5 7.5-6.5 11.5-9.5" />
    </svg>
  )
}

export default function ProductCard({
  product,
  showDescription = true,
  highlighted = false,
  onOpenDrawer,
  priority = false,
  price,
  user = null,
}: ProductCardProps) {
  const isReplacedImage = product.imageSrc ? TARGET_REPLACED_IMAGES.has(product.imageSrc) : false
  const router = useRouter()
  const cardRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [imgError, setImgError] = useState(false)
  const [justAddedKey, setJustAddedKey] = useState(0)

  /* Intersection Observer with pre-emptive reveal to prevent scroll pauses */
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true)
      return
    }

    if (!cardRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '160px 0px 40px 0px' }
    )
    observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  const { toggleBasket, isInBasket } = useSampleBasket()
  const inBasket = isInBasket(product.id)

  const handleOpenSpecs = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    if (onOpenDrawer) {
      onOpenDrawer(product)
    } else {
      router.push(`/products#product-${product.slug}`)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleOpenSpecs()
    }
  }

  return (
    <article
      ref={cardRef}
      id={product.slug}
      data-legacy-id={`product-${product.slug}`}
      aria-label={`Bulk ${product.name} Supplier & Wholesale Distributor — Nectar Ingredients`}
      className={`
        scroll-mt-28 relative flex flex-col h-full group rounded-2xl overflow-hidden
        border select-none
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-3'}
        ${
          highlighted
            ? 'bg-ni-rust-bg border-ni-rust ring-2 ring-ni-rust/40 shadow-lg ni-focus-spotlight'
            : 'bg-ni-surface border-ni-border/30 hover:border-ni-rust/55 shadow-sm hover:shadow-hover hover:-translate-y-1.5'
        }
        transition-[opacity,transform,border-color,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
      `}
    >
      {/* Secondary legacy anchor for backward compatibility */}
      <span id={`product-${product.slug}`} className="sr-only" aria-hidden="true" />

      {/* Top Banner Bar: Artful botanical category mark + animated hairline rule + SKU */}
      <div className="px-4 pt-4 pb-0 flex items-center gap-2.5 z-10">
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span className="inline-flex transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-12 group-hover:scale-110">
            <CategorySprig category={product.category} />
          </span>
          <span className="font-fraunces italic text-[13px] font-medium capitalize text-ni-primary tracking-[0.01em] leading-none">
            {product.category}
          </span>
        </div>
        <span className="relative flex-1 h-px bg-ni-border/60 overflow-hidden" aria-hidden="true">
          <span className="absolute inset-0 bg-ni-rust origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
        </span>
        <span className="font-body text-[11px] font-medium text-ni-muted/90 tracking-[0.04em] tabular-nums select-none flex-shrink-0">
          {product.sku}
        </span>
      </div>

      {/* Image Area with Botanical Swatch Tint & Layered Follow-Through Aura */}
      <div className="px-4 pt-3 pb-2">
        <div
          onClick={handleOpenSpecs}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleOpenSpecs(); } }}
          className={`relative w-full overflow-hidden flex items-center justify-center rounded-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust ${
            isReplacedImage ? 'p-2' : 'p-6'
          }`}
          style={{
            aspectRatio: '4/3',
            backgroundColor: product.swatchHex ? `${product.swatchHex}0C` : 'var(--ni-rust-bg)',
          }}
        >
          {/* Ambient Swatch Glow Effect — trails behind card lift (Secondary Action + Follow Through) */}
          <div
            className="absolute w-32 h-32 rounded-full filter blur-[28px] opacity-25 group-hover:opacity-45 pointer-events-none transition-[transform,opacity] motion-reduce:transition-none duration-500 delay-75 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.35]"
            style={{ backgroundColor: product.swatchHex || 'var(--rust)' }}
          />

          {!imgError && product.imageSrc ? (
            <Image
              src={product.imageSrc}
              alt={`Bulk ${product.name} Supplier & Wholesale Distributor — Nectar Ingredients`}
              fill
              priority={priority}
              className={`relative object-contain transition-transform duration-500 delay-[40ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] drop-shadow-md group-hover:-translate-y-1.5 group-hover:-rotate-2 ${
                isReplacedImage
                  ? 'p-0 scale-[1.1] sm:scale-[1.15] group-hover:scale-[1.22]'
                  : 'p-3 group-hover:scale-[1.1]'
              }`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              onError={() => setImgError(true)}
            />
          ) : (
            <div
              className="flex flex-col items-center justify-center text-ni-muted p-4 rounded-xl w-full h-full"
              style={{ backgroundColor: `${product.swatchHex || 'var(--rust)'}15` }}
            >
              <svg className="w-6 h-6 text-ni-rust mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
              <span className="text-xs font-semibold text-ni-primary">{product.name}</span>
            </div>
          )}

          {/* Quick Details Overlay Badge — trails up last (Follow Through) */}
          <div className="absolute bottom-2.5 right-2.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-[opacity,transform] duration-[250ms] delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none">
            <span className="text-xs font-medium bg-ni-surface/95 dark:bg-black/85 backdrop-blur-md text-ni-primary px-2.5 py-0.5 rounded-md border border-ni-border/30 shadow-sm">
              View Specs
            </span>
          </div>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-5 pt-2 flex flex-col flex-1">
        {/* Clean, Bold, Authoritative H2 */}
        <h2
          onClick={handleOpenSpecs}
          className="font-heading text-lg font-bold tracking-tight text-ni-primary group-hover:text-ni-rust transition-colors duration-200 leading-snug cursor-pointer"
        >
          {product.name}
        </h2>

        {/* Refined Tagline */}
        {product.tagline && (
          <p className="font-body text-xs text-ni-rust mt-0.5 line-clamp-1">
            {product.tagline}
          </p>
        )}

        {/* Quality Micro-Badge & Price */}
        <div className="flex items-center justify-between gap-2 my-3">
          <span className="inline-flex items-center gap-1.5 font-body text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 px-3 py-1 rounded-full">
            <svg className="w-3.5 h-3.5 fill-current text-emerald-600 dark:text-emerald-400" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>100% Pure</span>
          </span>

          {price && price > 0 && (
            <span className="font-mono text-xs font-bold text-ni-rust bg-ni-rust/10 border border-ni-rust/20 px-2.5 py-0.5 rounded-lg">
              ₹{price}/kg
            </span>
          )}
        </div>

        {/* 2-Line Clamped Description */}
        {showDescription && product.description && (
          <p className="font-body text-xs text-ni-secondary leading-relaxed line-clamp-2 mb-3">
            {product.description}
          </p>
        )}

        {/* Dual Balanced Action Footer */}
        <div className="mt-auto pt-3 border-t border-ni-border/20 flex items-center gap-2">
          {/* Secondary Action: Quick Specs */}
          <button
            type="button"
            onClick={handleOpenSpecs}
            className="flex-1 py-2 px-3 rounded-lg border border-ni-border/40 hover:border-ni-rust hover:text-ni-rust font-body text-xs font-semibold text-ni-secondary hover:bg-ni-rust/5 text-center flex items-center justify-center gap-1.5 cursor-pointer btn-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust"
            aria-label={`View full technical specs for ${product.name}`}
          >
            <span>Specs</span>
          </button>

          {/* Primary Action: Add to Cart — Arc Launch + Squash Pop + Exaggerated Burst */}
          <div className="relative flex-1">
            {justAddedKey > 0 && inBasket && (
              <span
                key={`btn-ring-${justAddedKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-lg ni-impact-ring border-2 border-emerald-500"
              />
            )}
            <button
              key={`add-btn-${justAddedKey}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                if (!inBasket) {
                  launchPowderArc(e.currentTarget, {
                    color: product.swatchHex || '#BC4B20',
                    label: product.name,
                  })
                  setJustAddedKey((k) => k + 1)
                }
                toggleBasket({
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  sku: product.sku,
                  category: product.category,
                })
              }}
              aria-label={inBasket ? `Remove ${product.name} from cart` : `Add ${product.name} to cart`}
              aria-pressed={inBasket}
              className={`w-full py-2 px-3 rounded-lg font-body text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer btn-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust ${
                inBasket
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-ni-rust text-white hover:bg-ni-rust-lt'
              } ${justAddedKey > 0 && inBasket ? 'ni-badge-pop' : ''}`}
            >
              {inBasket ? (
                <>
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>In Cart</span>
                </>
              ) : (
                <span>Add to Cart</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
