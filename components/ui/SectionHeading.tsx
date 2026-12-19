import React from 'react'

interface SectionHeadingProps {
  tag?: string
  heading: string
  sub?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({
  tag,
  heading,
  sub,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      {tag && (
        <p className="font-body text-xs font-semibold text-ni-rust tracking-[0.06em] uppercase mb-3">
          {tag}
        </p>
      )}
      <h2 className="font-fraunces text-section font-semibold tracking-[-0.025em] leading-[1.1] text-ni-primary">
        {heading}
      </h2>
      {sub && (
        <p
          className={`font-body text-sm sm:text-base text-ni-secondary mt-4 max-w-2xl${align === 'center' ? ' mx-auto' : ''} leading-relaxed`}
        >
          {sub}
        </p>
      )}
    </div>
  )
}