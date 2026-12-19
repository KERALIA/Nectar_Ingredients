'use client'

import React from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { EASE, SPRING } from '../../lib/motion'

interface ProductSearchBarProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  sortMode: 'default' | 'alpha' | 'featured'
  onSortChange: (mode: 'default' | 'alpha' | 'featured') => void
  totalResults: number
}

export default function ProductSearchBar({
  searchTerm,
  onSearchChange,
  sortMode,
  onSortChange,
  totalResults,
}: ProductSearchBarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
      {/* Search Input Box — Secondary Action magnifying glass reacts on focus */}
      <div className="group/search relative flex-1 max-w-xl">
        <span
          className="absolute left-4 top-1/2 -translate-y-1/2 text-ni-muted group-focus-within/search:text-ni-rust group-focus-within/search:scale-110 transition-[color,transform] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none"
          aria-hidden="true"
        >
          <svg className="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, category, or application (e.g. Onion, Bakery, Soups)..."
          className="w-full bg-ni-surface border border-ni-border/30 pl-11 pr-10 py-2.5 font-body text-xs sm:text-sm text-ni-primary placeholder:text-ni-muted outline-none focus:border-ni-rust focus:ring-1 focus:ring-ni-rust transition-colors duration-150 rounded-xl shadow-sm"
          aria-label="Search products"
        />
        <AnimatePresence>
          {searchTerm && (
            <motion.button
              key="search-clear"
              type="button"
              initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
              whileTap={{ scale: 0.8 }}
              transition={SPRING.snappy}
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ni-muted hover:text-ni-primary text-xs w-6 h-6 rounded-full bg-ni-surface2 flex items-center justify-center transition-colors cursor-pointer"
              title="Clear search"
            >
              ✕
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Sort Buttons (Shared layoutId Pill) & Animated Results Counter */}
      <div className="flex items-center justify-between sm:justify-end gap-3">
        <div className="flex items-center gap-1 p-1 rounded-2xl bg-ni-surface2/30 dark:bg-white/[0.03] border border-ni-border/20 dark:border-white/5">
          {([
            { value: 'default', label: 'Default' },
            { value: 'alpha', label: 'A to Z' },
            { value: 'featured', label: 'Featured' },
          ] as const).map((opt) => {
            const isActive = sortMode === opt.value
            return (
              <motion.button
                key={opt.value}
                type="button"
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.08, ease: EASE.snappy }}
                onClick={() => onSortChange(opt.value)}
                aria-pressed={isActive}
                className={`relative font-body text-xs px-3 py-1 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust cursor-pointer ${
                  isActive
                    ? 'text-ni-primary font-semibold'
                    : 'text-ni-muted hover:text-ni-primary font-medium'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="catalog-sort-pill"
                    transition={SPRING.pill}
                    className="absolute inset-0 rounded-lg bg-ni-surface shadow-sm border border-ni-border/30"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </motion.button>
            )
          })}
        </div>

        <motion.span
          key={totalResults}
          initial={{ scale: 0.88, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={SPRING.bounce}
          className="font-mono text-xs font-bold text-ni-muted bg-ni-surface2/60 dark:bg-white/5 px-3 py-1.5 rounded-xl border border-ni-border/10 whitespace-nowrap tabular-nums"
        >
          {totalResults} {totalResults === 1 ? 'Powder' : 'Powders'}
        </motion.span>
      </div>
    </div>
  )
}
