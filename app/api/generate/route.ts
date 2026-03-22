import Groq from 'groq-sdk'
import { NextRequest, NextResponse } from 'next/server'
import { scoreAnswers } from '@/lib/scoring'
import { QUESTIONS } from '@/lib/questions'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const { answers, email } = await req.json()

    if (!Array.isArray(answers) || answers.length !== 18) {
      return NextResponse.json({ error: 'Invalid answers' }, { status: 400 })
    }

    // Score answers to determine archetype
    const { primary, secondary, scores } = scoreAnswers(answers)

    // Build a readable summary of answers for the prompt
    const answerSummary = answers.map((answerId: string, i: number) => {
      const question = QUESTIONS[i]
      const option = question?.options.find((o) => o.id === answerId)
      return `Q${i + 1} (${question?.section}): "${question?.text}" → "${option?.label ?? answerId}"`
    }).join('\n')

    const secondaryNote = secondary
      ? `Their secondary archetype is ${secondary} (close second). Weave this in subtly.`
      : ''

    const prompt = `You are a brand strategist for early-stage founders. Based on the quiz answers below, write a personalized brand archetype report.

PRIMARY ARCHETYPE: ${primary}
${secondaryNote}

QUIZ ANSWERS:
${answerSummary}

ARCHETYPE SCORES (for context):
${Object.entries(scores).sort(([,a],[,b]) => b-a).map(([k,v]) => `${k}: ${v}`).join(', ')}

Write a report that:
- References SPECIFIC answers from the quiz — don't be generic
- Has dry, confident Bay Area tech tone — no corporate fluff, no "embark on your journey"
- Is practical and actionable, not horoscope-vague

Return ONLY valid JSON (no markdown, no code blocks) in this exact structure:
{
  "archetype": "${primary}",
  "oneliner": "One sharp, slightly sarcastic sentence that captures this founder's brand personality. Max 15 words.",
  "reasoning": [
    "Paragraph 1: What their answers reveal about their brand identity — reference 2-3 specific answers",
    "Paragraph 2: How this maps to the ${primary} archetype and what makes their version of it distinct",
    "Paragraph 3: The opportunity — what this archetype unlocks for their specific product + ICP"
  ],
  "toneGuide": [
    { "principle": "Principle name (3-4 words)", "do": "Specific thing to do in their writing/content", "dont": "Specific thing to avoid" },
    { "principle": "Principle name (3-4 words)", "do": "...", "dont": "..." },
    { "principle": "Principle name (3-4 words)", "do": "...", "dont": "..." },
    { "principle": "Principle name (3-4 words)", "do": "...", "dont": "..." }
  ],
  "exampleBrands": [
    { "name": "Brand or founder name", "why": "One sentence on why they're a good model for this specific founder" },
    { "name": "Brand or founder name", "why": "..." },
    { "name": "Surprising/non-obvious pick", "why": "..." }
  ],
  "distribution": [
    { "channel": "Channel name", "priority": "primary", "rationale": "Why this channel fits their archetype AND their specific ICP" },
    { "channel": "Channel name", "priority": "primary", "rationale": "..." },
    { "channel": "Channel name", "priority": "secondary", "rationale": "..." },
    { "channel": "Channel name", "priority": "secondary", "rationale": "..." }
  ]
}`

    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    })
    const raw = (response.choices[0].message.content ?? '').replace(/```json\n?|\n?```/g, '').trim()
    const result = JSON.parse(raw)

    // Log to Sheet.best (fire and forget — don't block the response)
    if (process.env.SHEET_BEST_URL) {
      fetch(process.env.SHEET_BEST_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          archetype: primary,
          secondary: secondary ?? '',
          timestamp: new Date().toISOString(),
        }),
      }).catch(() => {}) // silently ignore Sheet.best errors
    }

    return NextResponse.json({ ...result, scores })
  } catch (err) {
    console.error('Generate error:', err)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
