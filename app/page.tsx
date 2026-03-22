import Link from 'next/link'

const ARCHETYPE_LIST = [
  'The Hero', 'The Sage', 'The Outlaw', 'The Magician',
  'The Ruler', 'The Creator', 'The Caregiver', 'The Explorer',
  'The Innocent', 'The Everyman', 'The Jester', 'The Lover',
]

const WHAT_YOU_GET = [
  'Your brand archetype + the reasoning behind it',
  'A tone of voice guide (with specific dos and don\'ts)',
  'Real brands and founders you should be studying',
  'Your best distribution channels and why they fit you',
]

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: 'var(--color-background)' }}>

      {/* Nav */}
      <nav className="px-6 py-5 flex items-center justify-between max-w-5xl mx-auto w-full">
        <span className="text-sm font-semibold tracking-tight" style={{ color: 'var(--color-foreground)' }}>
          typecast
        </span>
        <Link
          href="/quiz"
          className="text-sm font-medium px-4 py-2 rounded-lg border transition-all duration-200"
          style={{ borderColor: 'var(--color-border)', color: 'var(--color-foreground)' }}
        >
          Take the quiz
        </Link>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="max-w-2xl mx-auto">
          <div
            className="inline-block text-xs font-medium tracking-widest uppercase px-3 py-1 rounded-full mb-8"
            style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}
          >
            Free tool for founders
          </div>

          <h1
            className="text-5xl sm:text-6xl font-bold tracking-tight leading-tight mb-6"
            style={{ color: 'var(--color-foreground)' }}
          >
            Find out which brand archetype you are.
          </h1>

          <p className="text-lg mb-4" style={{ color: 'var(--color-muted)' }}>
            Because "authentic storytelling" is not a strategy.
          </p>

          <p className="text-base mb-12 max-w-lg mx-auto" style={{ color: 'var(--color-muted)' }}>
            18 questions. Your product, your ICP, your personality — all factored in.
            You'll get a Jungian brand archetype, a reasoning, a tone of voice guide,
            and a distribution strategy that actually fits who you are.
          </p>

          <Link
            href="/quiz"
            className="inline-block px-8 py-4 rounded-lg text-base font-semibold transition-all duration-200 hover:opacity-90"
            style={{ background: 'var(--color-foreground)', color: 'var(--color-background)' }}
          >
            Start the quiz →
          </Link>

          <p className="mt-4 text-xs" style={{ color: 'var(--color-muted)' }}>
            Takes about 4 minutes. No login required.
          </p>
        </div>
      </section>

      {/* What you get */}
      <section className="px-6 py-20 border-t" style={{ borderColor: 'var(--color-border)' }}>
        <div className="max-w-2xl mx-auto">
          <h2
            className="text-xs font-medium tracking-widest uppercase mb-10 text-center"
            style={{ color: 'var(--color-accent)' }}
          >
            What you walk away with
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHAT_YOU_GET.map((item, i) => (
              <div
                key={i}
                className="rounded-lg p-5 border"
                style={{ borderColor: 'var(--color-border)', background: 'white' }}
              >
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Archetypes list */}
      <section className="px-6 py-20 border-t" style={{ borderColor: 'var(--color-border)' }}>
        <div className="max-w-2xl mx-auto">
          <h2
            className="text-xs font-medium tracking-widest uppercase mb-10 text-center"
            style={{ color: 'var(--color-accent)' }}
          >
            12 archetypes. One of them is you.
          </h2>
          <div className="flex flex-wrap gap-2 justify-center">
            {ARCHETYPE_LIST.map((a) => (
              <span
                key={a}
                className="text-sm px-4 py-2 rounded-full border"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-muted)', background: 'white' }}
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-20 border-t text-center" style={{ borderColor: 'var(--color-border)' }}>
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight mb-4" style={{ color: 'var(--color-foreground)' }}>
            Stop guessing. Start with who you actually are.
          </h2>
          <p className="text-base mb-8" style={{ color: 'var(--color-muted)' }}>
            Most founder personal branding advice is just recycled LinkedIn advice with your name swapped in. This isn't that.
          </p>
          <Link
            href="/quiz"
            className="inline-block px-8 py-4 rounded-lg text-base font-semibold transition-all duration-200 hover:opacity-90"
            style={{ background: 'var(--color-foreground)', color: 'var(--color-background)' }}
          >
            Find my archetype →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-6 border-t text-center" style={{ borderColor: 'var(--color-border)' }}>
        <p className="text-xs" style={{ color: 'var(--color-muted)' }}>
          typecast — built for founders who are tired of branding advice that sounds like a fortune cookie
        </p>
      </footer>

    </main>
  )
}
