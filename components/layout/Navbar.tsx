'use client'

import React, { useState, useEffect, useRef, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { useSearch } from '../../context/SearchContext'
import { useSampleBasket } from '../../context/SampleBasketContext'
import { createClient } from '@/lib/supabase/client'
import { User } from '@supabase/supabase-js'
import { products } from '../../lib/data'
import { Product } from '../../types'
import { EASE, SPRING, NI_CART_LAND_EVENT } from '../../lib/motion'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { searchTerm, setSearchTerm, isSearchOpen, setIsSearchOpen } = useSearch()
  const { totalItems } = useSampleBasket()
  const inputRef = useRef<HTMLInputElement>(null)
  const mobileInputRef = useRef<HTMLInputElement>(null)
  const desktopSearchContainerRef = useRef<HTMLDivElement>(null)
  const mobileSearchContainerRef = useRef<HTMLDivElement>(null)
  const navLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const [navPill, setNavPill] = useState<{ left: number; width: number; ready: boolean; animated: boolean }>({
    left: 0,
    width: 0,
    ready: false,
    animated: false,
  })
  const [user, setUser] = useState<User | null>(null)
  const [mounted, setMounted] = useState(false)
  const [cartImpactKey, setCartImpactKey] = useState(0)
  const [impactColor, setImpactColor] = useState('#BC4B20')
  const supabase = createClient()

  // Keep the desktop active pill strictly horizontal inside <nav> (immune to page scroll resets)
  useEffect(() => {
    const updatePill = (animated: boolean) => {
      const el = navLinkRefs.current[pathname]
      if (!el) {
        setNavPill((prev) => ({ ...prev, ready: false }))
        return
      }
      setNavPill((prev) => ({
        left: el.offsetLeft,
        width: el.offsetWidth,
        ready: true,
        animated: prev.ready && animated,
      }))
    }
    updatePill(true)
    const onResize = () => updatePill(false)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [pathname])

  // Listen for curved powder arc landing impact (Squash & Stretch + Exaggerated Feedback)
  useEffect(() => {
    const onImpact = (e: Event) => {
      const detail = (e as CustomEvent<{ color?: string }>).detail
      setImpactColor(detail?.color || '#BC4B20')
      setCartImpactKey((k) => k + 1)
    }
    window.addEventListener(NI_CART_LAND_EVENT, onImpact)
    return () => window.removeEventListener(NI_CART_LAND_EVENT, onImpact)
  }, [])

  useEffect(() => {
    setMounted(true)
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    fetchUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [supabase])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Keyboard shortcut (⌘K or Ctrl+K) for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [setIsSearchOpen])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isSearchOpen])

  // Dismiss desktop search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (
        desktopSearchContainerRef.current &&
        !desktopSearchContainerRef.current.contains(e.target as Node)
      ) {
        // Keep search open only if user is actively clicking inside it
        if (!searchTerm) {
          setIsSearchOpen(false)
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [searchTerm, setIsSearchOpen])

  const matchingProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return []
    return products.filter((p) =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.sku.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      (p.usageApplications && p.usageApplications.some(app => app.toLowerCase().includes(query)))
    )
  }, [searchTerm])

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
  }

  const handleSelectProduct = (product: Product) => {
    setIsSearchOpen(false)
    setMobileOpen(false)
    setSearchTerm('')

    if (pathname === '/products') {
      window.history.pushState(null, '', `#${product.slug}`)
      window.dispatchEvent(new Event('hashchange'))
      setTimeout(() => {
        const el = document.getElementById(product.slug) || document.getElementById(`product-${product.slug}`)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      }, 100)
    } else {
      router.push(`/products#${product.slug}`)
    }
  }

  const handleViewAllResults = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!searchTerm.trim()) return
    const query = searchTerm
    setIsSearchOpen(false)
    setMobileOpen(false)
    router.push(`/products?search=${encodeURIComponent(query)}`)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 ${
          scrolled ? 'py-2' : 'py-3 sm:py-4'
        }`}
        style={{
          paddingLeft: 'max(0.75rem, env(safe-area-inset-left))',
          paddingRight: 'max(0.75rem, env(safe-area-inset-right))',
        }}
      >
        <div
          className={`max-w-7xl mx-auto rounded-full backdrop-blur-xl border transition-[background-color,border-color,box-shadow,padding] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] ${
            scrolled
              ? 'bg-[#FDFCF8]/95 dark:bg-[#1A1A1A]/90 border-[#E2DDD5]/90 dark:border-white/10 shadow-[0_8px_32px_rgba(26,26,26,0.10)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] py-2 px-4 sm:px-6'
              : 'bg-[#FDFCF8]/85 dark:bg-[#1A1A1A]/85 border-[#E2DDD5]/80 dark:border-white/10 shadow-[0_6px_24px_rgba(26,26,26,0.08)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.35)] py-2.5 px-4 sm:px-6'
          }`}
        >
          <div className="flex items-center justify-between h-11 relative">

            {/* Official Nectar Logo Image + Brand Mark */}
            <Link
              href="/"
              className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust focus-visible:ring-offset-2 rounded-full flex-shrink-0"
              aria-label="Nectar Ingredients Home"
            >
              <div className="relative w-8 h-8 flex-shrink-0 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-6 group-active:scale-95">
                <Image
                  src="/Nectar_Logo.png"
                  alt="Nectar Ingredients Official Logo"
                  width={32}
                  height={32}
                  className="object-contain w-8 h-8"
                  priority
                />
              </div>

              <div className="flex flex-col justify-center">
                <div className="flex items-baseline gap-1 font-heading text-lg font-extrabold tracking-tight leading-none">
                  <span className="text-neutral-900 dark:text-white">Nectar</span>
                  <span className="text-ni-rust font-black inline-block transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:scale-125">.</span>
                  <span className="font-semibold text-neutral-800 dark:text-neutral-200 text-base">Ingredients</span>
                </div>
                <span className="hidden sm:block font-body text-[9px] font-medium text-ni-rust dark:text-orange-400 mt-0.5">
                  Pure dehydrated powders
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links — Direct horizontal pill slide strictly inside <nav> */}
            <nav className="relative hidden md:flex items-center gap-1 bg-neutral-100/90 dark:bg-neutral-800/90 px-2 py-1 rounded-full border border-neutral-200/80 dark:border-neutral-700 shadow-inner">
              {navPill.ready && (
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ x: navPill.left, width: navPill.width }}
                  transition={navPill.animated ? SPRING.pill : { duration: 0 }}
                  className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-ni-rust shadow-sm"
                />
              )}
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    ref={(el) => {
                      navLinkRefs.current[link.href] = el
                    }}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative z-10 font-body text-xs font-semibold px-4 py-1.5 transition-colors duration-150 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust active:scale-95 ${
                      isActive
                        ? 'text-white font-bold'
                        : 'text-neutral-700 dark:text-neutral-200 hover:text-ni-rust dark:hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            {/* Right Action Bar (Search Icon + Expandable Input, Sample Basket, Theme Toggle & CTA) */}
            <div className="hidden md:flex items-center gap-3">

              {/* OG Search Bar & Expandable Input with Live Dropdown */}
              <div ref={desktopSearchContainerRef} className="relative flex items-center">
                <motion.button
                  type="button"
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  whileHover={{ scale: 1.08, rotate: isSearchOpen ? 10 : -8 }}
                  whileTap={{ scaleX: 1.08, scaleY: 0.88, rotate: -18 }}
                  transition={SPRING.snappy}
                  className="p-2 text-neutral-700 dark:text-neutral-200 hover:text-ni-rust dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust cursor-pointer"
                  aria-label="Toggle search bar"
                  title="Search powders"
                >
                  <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </motion.button>

                {/* Inline Expandable Search Bar — Pose to Pose + Slow In, Slow Out */}
                <AnimatePresence initial={false}>
                  {isSearchOpen && (
                    <motion.form
                      key="desktop-search-form"
                      onSubmit={handleViewAllResults}
                      initial={{ opacity: 0, scaleX: 0.72, x: 10 }}
                      animate={{ opacity: 1, scaleX: 1, x: 0 }}
                      exit={{ opacity: 0, scaleX: 0.75, x: 8 }}
                      transition={{ duration: 0.24, ease: EASE.editorial }}
                      style={{ transformOrigin: 'right center' }}
                      className="flex items-center w-48 sm:w-60 ml-1"
                    >
                      <div className="relative w-full">
                        <input
                          ref={inputRef}
                          type="text"
                          autoComplete="off"
                          spellCheck={false}
                          value={searchTerm}
                          onChange={(e) => handleSearchChange(e.target.value)}
                          placeholder="Search 40 powders..."
                          className="w-full bg-neutral-100 dark:bg-ni-surface2 border border-neutral-300 dark:border-white/15 rounded-full text-xs px-3.5 py-1.5 pr-7 text-neutral-900 dark:text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-ni-rust"
                        />
                        {searchTerm && (
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.8 }}
                            onClick={() => setSearchTerm('')}
                            aria-label="Clear search text"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900 dark:hover:text-white text-xs font-bold p-0.5 transition-colors cursor-pointer"
                          >
                            ✕
                          </motion.button>
                        )}
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Desktop Live Product Card Dropdown List — Pose to Pose */}
                <AnimatePresence>
                  {isSearchOpen && searchTerm.trim().length > 0 && (
                    <motion.div
                      key="desktop-search-dropdown"
                      initial={{ opacity: 0, y: -10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: EASE.editorial }}
                      style={{ transformOrigin: 'top right' }}
                      className="absolute top-full right-0 mt-3 w-80 sm:w-96 bg-white dark:bg-ni-surface border border-neutral-200 dark:border-white/15 rounded-2xl shadow-xl overflow-hidden z-[100] flex flex-col"
                      role="listbox"
                    >
                    {/* Header */}
                    <div className="px-4 py-3 bg-neutral-50 dark:bg-white/[0.04] border-b border-neutral-200/60 dark:border-white/10 flex items-center justify-between">
                      <span className="font-body text-xs font-medium text-neutral-600 dark:text-neutral-300">
                        Matching ingredients ({matchingProducts.length})
                      </span>
                      <span className="text-[11px] text-ni-rust font-medium">
                        Click to select
                      </span>
                    </div>

                    {/* Scrollable list of small cards */}
                    <div
                      data-lenis-prevent="true"
                      className="max-h-72 overflow-y-auto p-2 space-y-1.5 overscroll-contain lenis-prevent"
                      style={{ touchAction: 'pan-y' }}
                    >
                      {matchingProducts.length > 0 ? (
                        matchingProducts.slice(0, 8).map((product) => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => handleSelectProduct(product)}
                            className="w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors duration-150 hover:bg-ni-rust/10 dark:hover:bg-white/[0.08] group cursor-pointer border border-transparent hover:border-ni-rust/20"
                          >
                            <div className="relative w-11 h-11 flex-shrink-0 rounded-lg bg-neutral-100 dark:bg-white/5 border border-neutral-200/60 dark:border-white/10 p-1 flex items-center justify-center overflow-hidden">
                              <Image
                                src={product.imageSrc || '/Images/Tomato_Powder.webp'}
                                alt={product.name}
                                width={40}
                                height={40}
                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 mb-0.5">
                                <span className="font-heading text-xs sm:text-sm font-bold text-neutral-900 dark:text-white truncate group-hover:text-ni-rust transition-colors">
                                  {product.name}
                                </span>
                                <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded cat-badge-${product.category} flex-shrink-0`}>
                                  {product.category}
                                </span>
                              </div>
                              <p className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                                {product.mesh || 'Standard Mesh'} · {product.sku}
                              </p>
                            </div>
                          </button>
                        ))
                      ) : (
                        <div className="py-6 px-4 text-center">
                          <p className="text-xs text-neutral-500 font-body">No matching powders found.</p>
                          <button
                            type="button"
                            onClick={() => handleViewAllResults()}
                            className="mt-2 text-xs font-semibold text-ni-rust hover:underline"
                          >
                            Browse all 40 powders in catalog
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Footer view all link */}
                    {matchingProducts.length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleViewAllResults()}
                        className="w-full py-2.5 px-4 text-center font-body text-xs font-semibold text-ni-rust hover:bg-ni-rust/10 border-t border-neutral-200/60 dark:border-white/10 transition-colors cursor-pointer"
                      >
                        View all {matchingProducts.length} results
                      </button>
                    )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Single Unified Cart CTA — Arc Target + Squash Landing + Exaggerated Impact Ring */}
              <div className="relative">
                {cartImpactKey > 0 && (
                  <span
                    key={`nav-ring-${cartImpactKey}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full ni-impact-ring border-2"
                    style={{ borderColor: impactColor }}
                  />
                )}
                <button
                  key={`nav-cart-btn-${cartImpactKey}`}
                  type="button"
                  data-cart-target="navbar"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new CustomEvent('open-sample-basket'))
                    }
                  }}
                  className={`inline-flex items-center justify-center gap-2 font-heading text-xs font-semibold px-4 py-2 rounded-full bg-ni-rust text-white shadow-sm hover:bg-ni-rust-lt hover:shadow-md transition-[background-color,box-shadow] duration-150 whitespace-nowrap cursor-pointer btn-press motion-safe:hover:-translate-y-0.5 ${
                    cartImpactKey > 0 ? 'ni-squash-land' : ''
                  }`}
                  title={mounted && totalItems > 0 ? `View Cart (${totalItems} items)` : 'View Cart'}
                >
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="8" cy="21" r="1" fill="currentColor"/>
                    <circle cx="19" cy="21" r="1" fill="currentColor"/>
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                  </svg>
                  <span>Cart</span>
                  {mounted && totalItems > 0 && (
                    <span
                      key={`nav-count-${totalItems}-${cartImpactKey}`}
                      className="w-5 h-5 rounded-full bg-white text-ni-rust text-[10px] font-bold flex items-center justify-center shadow-xs tabular-nums ni-badge-pop"
                    >
                      {totalItems}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Mobile Actions & Hamburger */}
            <div className="md:hidden flex items-center gap-2">
              <div className="relative">
                {cartImpactKey > 0 && (
                  <span
                    key={`mob-ring-${cartImpactKey}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full ni-impact-ring border-2"
                    style={{ borderColor: impactColor }}
                  />
                )}
                <button
                  key={`mob-cart-btn-${cartImpactKey}`}
                  type="button"
                  data-cart-target="navbar"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new CustomEvent('open-sample-basket'))
                    }
                  }}
                  className={`flex items-center justify-center min-w-[36px] h-9 px-2 rounded-full bg-ni-rust/10 text-ni-rust border border-ni-rust/30 cursor-pointer btn-press ${
                    cartImpactKey > 0 ? 'ni-squash-land' : ''
                  }`}
                  title="Open Cart"
                  aria-label={mounted && totalItems > 0 ? `Cart (${totalItems} items)` : 'Cart'}
                >
                  <svg className="w-4 h-4 text-ni-rust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="8" cy="21" r="1" fill="currentColor"/>
                    <circle cx="19" cy="21" r="1" fill="currentColor"/>
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                  </svg>
                  {mounted && totalItems > 0 && (
                    <span
                      key={`mob-count-${totalItems}-${cartImpactKey}`}
                      className="ml-1 text-xs font-black tabular-nums ni-badge-pop inline-block"
                    >
                      {totalItems}
                    </span>
                  )}
                </button>
              </div>

              <ThemeToggle />

              <motion.button
                type="button"
                whileTap={{ scaleX: 1.08, scaleY: 0.88 }}
                transition={{ duration: 0.1, ease: EASE.snappy }}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="p-2 text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              >
                <motion.svg
                  animate={{ rotate: mobileOpen ? 90 : 0 }}
                  transition={SPRING.follow}
                  className="w-6 h-6 stroke-current"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  {mobileOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </motion.svg>
              </motion.button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay Drawer — Pose to Pose + Follow Through */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu-drawer"
            id="mobile-menu"
            initial={{ opacity: 0, y: -18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.26, ease: EASE.editorial }}
            style={{ transformOrigin: 'top center' }}
            className="md:hidden fixed inset-x-0 top-[72px] z-40 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-2xl border-b border-neutral-200 dark:border-neutral-800 p-6 shadow-2xl"
          >
        <div className="max-w-md mx-auto space-y-5">
          {/* Mobile Search Input & Dropdown */}
          <div ref={mobileSearchContainerRef} className="relative">
            <form onSubmit={handleViewAllResults}>
              <div className="relative w-full">
                <input
                  ref={mobileInputRef}
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search 40 powders..."
                  className="w-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-full px-4 py-3 pr-10 font-body text-sm text-neutral-900 dark:text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-ni-rust"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear search text"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900 dark:hover:text-white text-sm font-bold p-1"
                  >
                    ✕
                  </button>
                )}
              </div>
            </form>

            {/* Mobile Live Matching Product Cards */}
            {searchTerm.trim().length > 0 && (
              <div
                className="mt-2 w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xl overflow-hidden z-50 flex flex-col"
              >
                <div className="px-3.5 py-2 bg-neutral-50 dark:bg-white/[0.04] border-b border-neutral-200/60 dark:border-white/10 flex items-center justify-between">
                  <span className="font-body text-xs text-neutral-500 font-medium">
                    Matches ({matchingProducts.length})
                  </span>
                  <span className="text-xs text-ni-rust font-medium">Tap to view</span>
                </div>

                <div
                  data-lenis-prevent="true"
                  className="max-h-60 overflow-y-auto p-1.5 space-y-1 lenis-prevent"
                  style={{ touchAction: 'pan-y' }}
                >
                  {matchingProducts.length > 0 ? (
                    matchingProducts.slice(0, 6).map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => handleSelectProduct(product)}
                        className="w-full flex items-center gap-2.5 p-2 rounded-xl text-left hover:bg-ni-rust/10 dark:hover:bg-white/[0.08] active:bg-ni-rust/15"
                      >
                        <div className="w-9 h-9 flex-shrink-0 rounded-lg bg-neutral-100 dark:bg-white/5 border border-neutral-200/60 dark:border-white/10 p-0.5 flex items-center justify-center">
                          <Image
                            src={product.imageSrc || '/Images/Tomato_Powder.webp'}
                            alt={product.name}
                            width={32}
                            height={32}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="font-heading text-xs font-bold text-neutral-900 dark:text-white truncate">
                            {product.name}
                          </p>
                          <p className="font-mono text-[10px] text-neutral-500 truncate">
                            {product.category} · {product.sku}
                          </p>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="py-4 text-center">
                      <p className="text-xs text-neutral-500 font-body">No matching powders.</p>
                    </div>
                  )}
                </div>

                {matchingProducts.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleViewAllResults()}
                    className="w-full py-2 px-3 text-center font-body text-xs font-medium text-ni-rust bg-neutral-50/50 dark:bg-white/[0.02] border-t border-neutral-200/60 dark:border-white/10"
                  >
                    View on Products page
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Navigation Links — Staggered Follow Through */}
          <nav className="flex flex-col space-y-2">
            {NAV_LINKS.map((link, idx) => {
              const isActive = pathname === link.href
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: 0.04 + idx * 0.035, ease: EASE.editorial }}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center justify-between px-5 py-3 rounded-xl font-body text-sm font-semibold transition-colors btn-press ${
                      isActive
                        ? 'bg-ni-rust text-white shadow-sm'
                        : 'text-neutral-900 dark:text-white bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                </motion.div>
              )
            })}
          </nav>

          {/* Mobile CTA */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('open-sample-basket'))
              }
            }}
            className="w-full inline-flex items-center justify-center gap-2 font-body text-xs font-bold py-3.5 rounded-xl bg-ni-rust text-white shadow-sm text-center cursor-pointer btn-press"
          >
            <span>View Cart &amp; Inquiry</span>
            {mounted && totalItems > 0 && <span>({totalItems})</span>}
          </button>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}