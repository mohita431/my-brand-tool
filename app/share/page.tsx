'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function ShareCard() {
  const params = useSearchParams()
  const archetype = params.get('a') ?? 'The Creator'
  const oneliner = params.get('ol') ?? ''

  const tweetText = encodeURIComponent(
    `I just found out I'm The ${archetype} archetype.\n\n"${oneliner}"\n\nFind yours →`
  )
  const pageUrl = encodeURIComponent(typeof window !== 'undefined' ? window.location.origin : '')
  const tweetUrl = `https://twitter.com/intent/tweet?text=${tweetText}&url=${pageUrl}`
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16" style={{ background: 'var(--color-background)' }}>
      <div className="w-full max-w-sm">

        {/* The card */}
        <div
          className="w-full rounded-2xl p-8 mb-8 border"
          style={{
            borderColor: 'var(--color-accent)',
            background: 'white',
          }}
        >
          <div className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--color-accent)' }}>
            Typecast
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-4" style={{ color: 'var(--color-foreground)' }}>
            The {archetype}
          </h1>
          {oneliner && (
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>
              "{oneliner}"
            </p>
          )}
        </div>

        {/* Share buttons */}
        <div className="flex flex-col gap-3">
          <a
            href={tweetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-lg text-sm font-semibold text-center transition-all duration-200"
            style={{ background: 'var(--color-foreground)', color: 'var(--color-background)' }}
          >
            Share on Twitter/X
          </a>
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-lg text-sm font-semibold text-center border transition-all duration-200"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-foreground)' }}
          >
            Share on LinkedIn
          </a>
          <a
            href="/"
            className="w-full py-3 rounded-lg text-sm text-center transition-all duration-200"
            style={{ color: 'var(--color-muted)' }}
          >
            typecast — find your brand archetype
          </a>
        </div>
      </div>
    </main>
  )
}

export default function SharePage() {
  return (
    <Suspense>
      <ShareCard />
    </Suspense>
  )
}
