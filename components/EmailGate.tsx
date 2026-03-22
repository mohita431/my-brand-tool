'use client'

import { useState } from 'react'

type Props = {
  onSubmit: (email: string) => void
  loading: boolean
}

export default function EmailGate({ onSubmit, loading }: Props) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.includes('@')) {
      setError('That doesn\'t look like an email.')
      return
    }
    setError('')
    onSubmit(email)
  }

  return (
    <div className="w-full max-w-md mx-auto text-center">
      <div className="mb-2 text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--color-accent)' }}>
        Almost there
      </div>
      <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--color-foreground)' }}>
        Where should we send your results?
      </h2>
      <p className="text-sm mb-8" style={{ color: 'var(--color-muted)' }}>
        No spam. Just your archetype, your reasoning, and a strategy that actually fits you.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          disabled={loading}
          className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all"
          style={{
            borderColor: error ? '#E07070' : 'var(--color-border)',
            background: 'white',
            color: 'var(--color-foreground)',
          }}
          autoFocus
        />
        {error && <p className="text-xs text-left" style={{ color: '#E07070' }}>{error}</p>}
        <button
          type="submit"
          disabled={loading || !email}
          className="w-full py-3 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-50"
          style={{
            background: 'var(--color-foreground)',
            color: 'var(--color-background)',
          }}
        >
          {loading ? 'Thinking...' : 'See my archetype →'}
        </button>
      </form>
    </div>
  )
}
