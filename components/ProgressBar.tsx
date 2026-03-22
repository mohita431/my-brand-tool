'use client'

type Props = {
  current: number
  total: number
  section: string
}

export default function ProgressBar({ current, total, section }: Props) {
  const pct = Math.round((current / total) * 100)

  return (
    <div className="w-full mb-10">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--color-muted)' }}>
          {section}
        </span>
        <span className="text-xs" style={{ color: 'var(--color-muted)' }}>
          {current} / {total}
        </span>
      </div>
      <div className="w-full h-[2px] rounded-full" style={{ background: 'var(--color-border)' }}>
        <div
          className="h-[2px] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%`, background: 'var(--color-accent)' }}
        />
      </div>
    </div>
  )
}
