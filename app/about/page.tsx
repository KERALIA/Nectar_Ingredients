import Button from '../../components/ui/Button'
import RevealSection from '../../components/ui/RevealSection'
import Image from 'next/image'
import Link from 'next/link'
import CertificatesSection from '@/components/products/CertificatesSection'

export const metadata = {
  title: 'About Our Story | Nectar Ingredients',
  description: 'Discover the story behind Nectar Ingredients: our single-ingredient dehydration facility in Surendranagar, Gujarat, producing pure food powders for commercial food brands.',
  alternates: {
    canonical: 'https://nectaringredients.vercel.app/about',
  },
}

const DEHYDRATION_STEPS = [
  {
    num: '01',
    title: 'Raw Farm Sourcing',
    desc: 'Direct sourcing of fresh onions, garlic, ginger, and vegetables from local farms in Gujarat. No intermediaries or reconstituted produce.',
  },
  {
    num: '02',
    title: 'Triple-Stage Washing',
    desc: 'Automated high-pressure wash and hygienic slicing to prepare whole ingredients for uniform drying without chemical treatments.',
  },
  {
    num: '03',
    title: 'Low-Temp Dehydration',
    desc: 'Controlled airflow drying that preserves natural essential oils, vibrant natural colors, aroma, and original nutritional profiles.',
  },
  {
    num: '04',
    title: 'Precision Milling & Mesh',
    desc: 'Stainless steel pulverization into fine 80 to 100 mesh powders, sifted and packed immediately in moisture-barrier commercial bags.',
  },
]

function PillarIcon({ idx }: { idx: number }) {
  if (idx === 0) {
    return (
      <svg className="w-6 h-6 text-ni-rust" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    )
  }
  if (idx === 1) {
    return (
      <svg className="w-6 h-6 text-ni-rust" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  }
  return (
    <svg className="w-6 h-6 text-ni-rust" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  )
}

const QUALITY_PILLARS = [
  {
    title: '100% Single-Ingredient',
    desc: 'Zero carriers, zero anti-caking agents, zero artificial colors or preservatives. Pure raw food transformed into powder.',
  },
  {
    title: 'Full Batch Traceability',
    desc: 'Every bag bears a unique batch ID linked to raw farm origin, drying run parameters, and lab moisture test reports.',
  },
  {
    title: 'Direct Manufacturing',
    desc: 'Produced, lab-tested, and shipped directly from our plant in Surendranagar, Gujarat. Full accountability guaranteed.',
  },
]

export default function AboutPage() {
  /* ponytail: Core plant story and capabilities. Expand with interactive QA equipment specifications table when lab portal launches. */
  return (
    <div className="pt-24 bg-ni-bg min-h-screen">

      {/* ── Hero & Facility Story Section ── */}
      <section className="relative border-b border-ni-border/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Column: Text */}
          <RevealSection y={24}>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.06em] text-ni-rust mb-5">
              Established 2021 · Surendranagar, Gujarat
            </p>

            <h1 className="font-fraunces text-display font-semibold tracking-[-0.025em] text-ni-primary leading-[1.08]">
              Whole produce, dried with care for food brands.
            </h1>

            <div className="mt-6 space-y-4 font-body text-base text-ni-secondary leading-relaxed">
              <p>
                <strong className="text-ni-primary font-semibold">Nectar Ingredients</strong> started with a straightforward idea: food manufacturers, spice blenders, and commercial kitchens should be able to buy clean, single-ingredient powders straight from the plant. As a direct <Link href="/" className="text-ni-rust hover:underline font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ni-rust">food ingredients supplier</Link>, we bridge farm-fresh Gujarat produce and industrial processing lines.
              </p>
              <p>
                From our facility in Surendranagar, Gujarat, we turn fresh harvests into clean-label dehydrated powders. Every batch begins with whole produce, never concentrates or pastes, so the color and aroma stay true.
              </p>
              <p>
                If a run misses our moisture or mesh checks, it stays off the dispatch truck. That habit has kept food teams across India coming back lot after lot.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="md" href="/contact" className="rounded-full px-6 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust">
                Work With Us
              </Button>
              <Button variant="outline" size="md" href="/products" className="rounded-full px-6 border-ni-border/70 text-ni-primary hover:border-ni-rust focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust">
                Browse Products
              </Button>
            </div>
          </RevealSection>

          {/* Right Column: Facility Media Container */}
          <RevealSection delay={0.1} y={28} className="relative w-full overflow-hidden rounded-3xl border border-ni-border/60 group">
            <div className="relative w-full" style={{ aspectRatio: '4/3' }}>
              <Image
                src="/Images/Facility_Photo.jpg"
                alt="Nectar Ingredients modern dehydration and manufacturing facility in Surendranagar, Gujarat"
                fill
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-transform duration-300 delay-75 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1">
                <div className="px-4 py-2.5 rounded-2xl border border-white/15 bg-black/65 text-white backdrop-blur-sm">
                  <p className="font-body text-xs font-semibold">Dehydration Facility</p>
                  <p className="font-body text-[11px] text-white/80">Surendranagar, Gujarat, India</p>
                </div>

                <span className="px-3.5 py-1.5 rounded-full text-xs font-medium text-amber-200 border border-amber-200/30 bg-black/65 backdrop-blur-sm">
                  FSSAI Certified Unit
                </span>
              </div>
            </div>
          </RevealSection>

        </div>
      </section>

      {/* ── Dehydration Process Matrix ── */}
      <section className="py-16 sm:py-24 border-b border-ni-border/50 bg-ni-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.06em] text-ni-rust mb-2">
              Processing Workflow
            </p>
            <h2 className="font-fraunces text-section font-semibold tracking-[-0.025em] text-ni-primary">
              How we turn raw harvest into fine powder
            </h2>
            <p className="font-body text-ni-secondary text-sm sm:text-base mt-2">
              A 4-step workflow built to protect natural volatile oils and aroma.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEHYDRATION_STEPS.map((step, i) => (
              <RevealSection key={step.num} delay={i * 0.06} y={22}>
                <div className="h-full p-6 rounded-2xl bg-ni-bg border border-ni-border/60 group hover:border-ni-rust/45 hover:-translate-y-1 hover:shadow-card transition-[border-color,transform,box-shadow] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <span className="font-body font-semibold text-xs text-ni-rust block mb-3 tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="font-fraunces text-lg font-semibold text-ni-primary mb-2 group-hover:text-ni-rust transition-colors">
                    {step.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-ni-secondary leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quality Pillars Section ── */}
      <section className="py-16 sm:py-24 border-b border-ni-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.06em] text-ni-rust mb-2">
              Quality Standards
            </p>
            <h2 className="font-fraunces text-section font-semibold tracking-[-0.025em] text-ni-primary">
              Three rules every batch follows
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {QUALITY_PILLARS.map((pillar, idx) => (
              <RevealSection key={pillar.title} delay={idx * 0.07} y={24}>
                <div className="h-full p-7 rounded-2xl bg-ni-surface border border-ni-border/60 group hover:border-ni-rust/45 hover:-translate-y-1 hover:shadow-card transition-[border-color,transform,box-shadow] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <div className="w-10 h-10 rounded-xl bg-ni-rust/10 flex items-center justify-center mb-4 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-6">
                    <PillarIcon idx={idx} />
                  </div>
                  <h3 className="font-fraunces text-xl font-semibold text-ni-primary mb-2 group-hover:text-ni-rust transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-sm text-ni-secondary leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Official Certificates of Analysis & Lab Reports Hub ── */}
      <CertificatesSection />

      {/* ── Facility Credential Stats ── */}
      <section className="py-16 sm:py-20 border-b border-ni-border/50 bg-ni-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { value: '40+', label: 'Single-ingredient powders' },
              { value: '1 kg', label: 'Minimum order trial pack' },
              { value: '25 kg', label: 'Commercial bag capacity' },
              { value: '100%', label: 'Natural & single origin' },
            ].map((stat, i) => (
              <RevealSection key={stat.label} delay={i * 0.05} y={18}>
                <div className="p-6 rounded-2xl bg-ni-bg border border-ni-border/60 text-center hover:border-ni-rust/45 hover:-translate-y-1 transition-[border-color,transform,box-shadow] duration-[250ms] hover:shadow-card">
                  <p className="font-fraunces text-3xl sm:text-4xl font-semibold text-ni-primary tabular-nums">{stat.value}</p>
                  <p className="font-body text-xs text-ni-secondary mt-1.5">{stat.label}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom Call To Action ── */}
      <section className="py-16 sm:py-24 bg-ni-bg">
        <RevealSection className="max-w-3xl mx-auto px-4 text-center" y={24}>
          <h2 className="font-fraunces text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ni-primary">
            Ready to source clean-label powders?
          </h2>
          <p className="font-body text-ni-secondary text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Order 1 kg trial samples to test in your kitchen or ask for commercial pricing on bulk runs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="primary" size="md" href="/contact" className="rounded-full px-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust">
              Order Trial Pack
            </Button>
            <Button variant="outline" size="md" href="/products" className="rounded-full px-7 border-ni-border/70 text-ni-primary hover:border-ni-rust focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ni-rust">
              Explore 40 Products
            </Button>
          </div>
        </RevealSection>
      </section>

    </div>
  )
}
