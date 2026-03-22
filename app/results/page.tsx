'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import EmailGate from '@/components/EmailGate'

type ToneItem = { principle: string; do: string; dont: string }
type BrandExample = { name: string; why: string }
type DistributionItem = { channel: string; priority: 'primary' | 'secondary'; rationale: string }

type Result = {
  archetype: string
  oneliner: string
  reasoning: string[]
  toneGuide: ToneItem[]
  exampleBrands: BrandExample[]
  distribution: DistributionItem[]
}

export default function ResultsPage() {
  const router = useRouter()
  const [showGate, setShowGate] = useState(true)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState('')
  const [answers, setAnswers] = useState<string[]>([])

  useEffect(() => {
    const stored = sessionStorage.getItem('tc_answers')
    if (!stored) {
      router.push('/quiz')
      return
    }
    setAnswers(JSON.parse(stored))
  }, [router])

  async function handleEmailSubmit(email: string) {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers, email }),
      })
      if (!res.ok) throw new Error('API error')
      const data = await res.json()
      setResult(data)
      setShowGate(false)
      sessionStorage.setItem('tc_result', JSON.stringify(data))
    } catch {
      setError('Something went wrong. Try again?')
    } finally {
      setLoading(false)
    }
  }

  function buildShareUrl() {
    if (!result) return '/'
    const params = new URLSearchParams({
      a: result.archetype,
      ol: result.oneliner,
    })
    return `/share?${params.toString()}`
  }

  if (showGate) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16" style={{ background: 'var(--color-background)' }}>
        <EmailGate onSubmit={handleEmailSubmit} loading={loading} />
        {loading && (
          <p className="mt-6 text-sm" style={{ color: 'var(--color-muted)' }}>
            Running your answers through 12 archetypes. This takes ~10 seconds.
          </p>
        )}
        {error && (
          <p className="mt-4 text-sm" style={{ color: '#E07070' }}>{error}</p>
        )}
      </main>
    )
  }

  if (!result) return null

  const primaryChannels = result.distribution.filter(d => d.priority === 'primary')
  const secondaryChannels = result.distribution.filter(d => d.priority === 'secondary')

  return (
    <main className="min-h-screen px-6 py-20" style={{ background: 'var(--color-background)' }}>
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <div className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--color-accent)' }}>
            Your archetype
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-4" style={{ color: 'var(--color-foreground)' }}>
            The {result.archetype}
          </h1>
          <p className="text-lg" style={{ color: 'var(--color-muted)' }}>
            {result.oneliner}
          </p>
        </div>

        {/* Reasoning */}
        <section className="mb-16">
          <h2 className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--color-accent)' }}>
            Why you got this
          </h2>
          <div className="flex flex-col gap-5">
            {result.reasoning.map((para, i) => (
              <p key={i} className="text-base leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* Tone of Voice */}
        <section className="mb-16">
          <h2 className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--color-accent)' }}>
            Your tone of voice
          </h2>
          <div className="flex flex-col gap-4">
            {result.toneGuide.map((item, i) => (
              <div key={i} className="rounded-lg p-5 border" style={{ borderColor: 'var(--color-border)', background: 'white' }}>
                <p className="text-sm font-semibold mb-3" style={{ color: 'var(--color-foreground)' }}>
                  {item.principle}
                </p>
                <div className="flex flex-col gap-2">
                  <p className="text-sm" style={{ color: 'var(--color-foreground)' }}>
                    <span className="font-medium" style={{ color: '#5A9E6F' }}>Do: </span>
                    {item.do}
                  </p>
                  <p className="text-sm" style={{ color: 'var(--color-foreground)' }}>
                    <span className="font-medium" style={{ color: '#E07070' }}>Don't: </span>
                    {item.dont}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Example Brands */}
        <section className="mb-16">
          <h2 className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--color-accent)' }}>
            Brands to study
          </h2>
          <div className="flex flex-col gap-4">
            {result.exampleBrands.map((brand, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}
                >
                  {i + 1}
                </div>
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: 'var(--color-foreground)' }}>
                    {brand.name}
                  </p>
                  <p className="text-sm" style={{ color: 'var(--color-muted)' }}>
                    {brand.why}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Distribution Strategy */}
        <section className="mb-16">
          <h2 className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--color-accent)' }}>
            Where to build your audience
          </h2>
          {primaryChannels.length > 0 && (
            <div className="mb-6">
              <p className="text-xs font-medium mb-3" style={{ color: 'var(--color-muted)' }}>Primary channels</p>
              <div className="flex flex-col gap-3">
                {primaryChannels.map((item, i) => (
                  <div key={i} className="rounded-lg p-4 border" style={{ borderColor: 'var(--color-accent)', background: 'white' }}>
                    <p className="text-sm font-semibold mb-1" style={{ color: 'var(--color-foreground)' }}>
                      {item.channel}
                    </p>
                    <p className="text-sm" style={{ color: 'var(--color-muted)' }}>
                      {item.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {secondaryChannels.length > 0 && (
            <div>
              <p className="text-xs font-medium mb-3" style={{ color: 'var(--color-muted)' }}>Also worth exploring</p>
              <div className="flex flex-col gap-3">
                {secondaryChannels.map((item, i) => (
                  <div key={i} className="rounded-lg p-4 border" style={{ borderColor: 'var(--color-border)', background: 'white' }}>
                    <p className="text-sm font-semibold mb-1" style={{ color: 'var(--color-foreground)' }}>
                      {item.channel}
                    </p>
                    <p className="text-sm" style={{ color: 'var(--color-muted)' }}>
                      {item.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Share CTA */}
        <div className="border-t pt-10 flex flex-col sm:flex-row gap-4 items-start" style={{ borderColor: 'var(--color-border)' }}>
          <a
            href={buildShareUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{ background: 'var(--color-foreground)', color: 'var(--color-background)' }}
          >
            Share your archetype →
          </a>
          <a
            href="/quiz"
            className="px-6 py-3 rounded-lg text-sm font-medium border transition-all duration-200"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-muted)' }}
          >
            Retake the quiz
          </a>
        </div>

      </div>
    </main>
  )
}
