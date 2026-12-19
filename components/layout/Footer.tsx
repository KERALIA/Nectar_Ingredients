import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const COMPANY_LINKS = [
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Request Sample', href: '/contact' },
]

export default function Footer() {
  /* ponytail: Core footer navigation. Extend to dynamic multi-language switcher when regional exports expand. */
  return (
    <footer className="bg-[#FDFCF8] dark:bg-[#222222] border-t border-ni-border/50 relative overflow-hidden" aria-label="Site footer">
      {/* Row 1 — columns */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Column 1 — Brand */}
        <div>
          <Link
            href="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust focus-visible:ring-offset-2 focus-visible:ring-offset-ni-bg inline-flex items-baseline gap-1.5"
          >
            <span className="font-fraunces font-semibold text-ni-primary text-2xl tracking-tight">
              Nectar
            </span>
            <span className="text-ni-rust font-fraunces italic text-xl">·</span>
            <span className="font-body text-sm font-medium text-ni-secondary">
              Ingredients
            </span>
          </Link>
          <p className="font-body text-sm text-ni-secondary mt-3 max-w-xs leading-relaxed">
            Pure dehydrated powders from Surendranagar, Gujarat, India. Single-ingredient, batch-tested, direct from facility.
          </p>
          <a
            href="mailto:nectaringredients@gmail.com"
            className="font-body text-sm text-ni-rust hover:text-ni-rust-lt transition-colors mt-3 inline-block ni-link-underline"
          >
            nectaringredients@gmail.com
          </a>
          <a
            href="tel:+919879838281"
            className="font-body text-sm text-ni-secondary hover:text-ni-rust transition-colors mt-1 block w-fit ni-link-underline"
          >
            +91 98798 38281
          </a>
        </div>

        {/* Column 2 — Company links */}
        <div>
          <p className="font-body text-xs font-medium text-ni-primary mb-3">
            Company
          </p>
          <div className="space-y-1">
            {COMPANY_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block w-fit font-body text-sm text-ni-secondary hover:text-ni-primary hover:translate-x-1 py-1 transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ni-link-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3 — Quality Standards & Categories */}
        <div>
          <p className="font-body text-xs font-medium text-ni-primary mb-3">
            Quality &amp; Standards
          </p>
          <div className="space-y-2 mb-6 text-xs text-ni-secondary">
            <div>FSSAI Quality Compliant</div>
            <div>ISO 22000 Principles</div>
            <div>100% Single-Ingredient Powders</div>
            <div>Batch-Specific Lab Tested CoAs</div>
          </div>

          <p className="font-body text-xs font-medium text-ni-primary mb-2">
            Catalog Categories
          </p>
          <div className="flex flex-wrap gap-2 text-xs text-ni-secondary">
            <Link href="/products" className="hover:text-ni-rust transition-colors ni-link-underline">
              Vegetable Powders
            </Link>
            <span className="text-ni-border/80">/</span>
            <Link href="/products" className="hover:text-ni-rust transition-colors ni-link-underline">
              Fruit Powders
            </Link>
            <span className="text-ni-border/80">/</span>
            <Link href="/products" className="hover:text-ni-rust transition-colors ni-link-underline">
              Spice Powders
            </Link>
            <span className="text-ni-border/80">/</span>
            <Link href="/products" className="hover:text-ni-rust transition-colors ni-link-underline">
              Dairy Bases
            </Link>
          </div>
        </div>
      </div>

      {/* Row 2 — bottom copyright bar */}
      <div className="border-t border-ni-border/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-ni-muted">
            © {new Date().getFullYear()} Nectar Ingredients Pvt. Ltd.
          </p>
          <div className="flex gap-4 text-xs font-body text-ni-muted">
            <Link href="/privacy" className="hover:text-ni-rust transition-colors ni-link-underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ni-rust">
              Privacy Policy
            </Link>
            <span className="text-ni-border/80">/</span>
            <Link href="/terms" className="hover:text-ni-rust transition-colors ni-link-underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ni-rust">
              Terms of Service
            </Link>
          </div>
          <p className="font-body text-xs text-ni-muted">
            Surendranagar, Gujarat, India. All rights reserved.
          </p>
        </div>
      </div>

      {/* Row 3 — Original illustrated Gujarat farm-to-powder footer artwork (Real-ESRGAN 4× / 5K WebP) */}
      <div className="relative w-full overflow-hidden select-none pointer-events-none" aria-hidden="true">
        {/* Seamless top edge fade into footer background */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FDFCF8] to-transparent dark:from-[#222222] dark:to-transparent z-10" />

        {/* Light Mode Illustration (8K UHD) */}
        <Image
          src="/Images/footer-farm-light.webp"
          alt=""
          width={7680}
          height={2417}
          sizes="100vw"
          unoptimized
          className="w-full h-auto block dark:hidden object-cover object-bottom"
        />

        {/* Dark Mode Illustration (8K UHD) */}
        <Image
          src="/Images/footer-farm-dark.webp"
          alt=""
          width={7680}
          height={2766}
          sizes="100vw"
          unoptimized
          className="w-full h-auto hidden dark:block object-cover object-bottom"
        />
      </div>
    </footer>
  )
}
