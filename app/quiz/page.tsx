'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import QuizQuestion from '@/components/QuizQuestion'
import ProgressBar from '@/components/ProgressBar'
import { QUESTIONS } from '@/lib/questions'

export default function QuizPage() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])

  const question = QUESTIONS[currentIndex]

  function handleAnswer(optionId: string) {
    const newAnswers = [...answers, optionId]
    setAnswers(newAnswers)

    if (currentIndex + 1 < QUESTIONS.length) {
      setCurrentIndex(currentIndex + 1)
    } else {
      // Quiz complete — save to sessionStorage and go to results
      sessionStorage.setItem('tc_answers', JSON.stringify(newAnswers))
      router.push('/results')
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16" style={{ background: 'var(--color-background)' }}>
      <div className="w-full max-w-xl">
        <ProgressBar
          current={currentIndex + 1}
          total={QUESTIONS.length}
          section={question.section}
        />
        <QuizQuestion
          key={currentIndex}
          question={question}
          onAnswer={handleAnswer}
        />
      </div>
    </main>
  )
}
