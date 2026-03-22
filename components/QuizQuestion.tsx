'use client'

import { useState } from 'react'
import type { Question } from '@/lib/questions'

type Props = {
  question: Question
  onAnswer: (optionId: string) => void
}

export default function QuizQuestion({ question, onAnswer }: Props) {
  const [selected, setSelected] = useState<string | null>(null)

  function handleSelect(id: string) {
    if (selected) return // prevent double-tap
    setSelected(id)
    setTimeout(() => onAnswer(id), 320)
  }

  return (
    <div className="w-full animate-in fade-in duration-300">
      <h2 className="text-xl font-semibold leading-snug mb-8" style={{ color: 'var(--color-foreground)' }}>
        {question.text}
      </h2>
      <div className="flex flex-col gap-3">
        {question.options.map((option) => {
          const isSelected = selected === option.id
          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={!!selected}
              className="text-left w-full px-5 py-4 rounded-lg border text-sm leading-relaxed transition-all duration-200 cursor-pointer disabled:cursor-default"
              style={{
                borderColor: isSelected ? 'var(--color-accent)' : 'var(--color-border)',
                background: isSelected ? 'var(--color-accent)' : 'white',
                color: isSelected ? 'white' : 'var(--color-foreground)',
                transform: isSelected ? 'scale(1.01)' : 'scale(1)',
              }}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
