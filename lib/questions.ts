import type { Archetype } from './archetypes'

export type AnswerOption = {
  id: string
  label: string
  weights: Partial<Record<Archetype, number>>
}

export type Question = {
  id: number
  section: string
  text: string
  options: AnswerOption[]
}

export const QUESTIONS: Question[] = [
  // SECTION 1: YOUR PRODUCT
  {
    id: 1,
    section: 'Your Product',
    text: "What's the most honest description of what you're building?",
    options: [
      { id: '1a', label: "A tool that makes something painful feel like magic — users don't need to understand how, it just works", weights: { Magician: 3 } },
      { id: '1b', label: 'A platform where people find each other, collaborate, or build community', weights: { Caregiver: 2, Lover: 1 } },
      { id: '1c', label: "Something that blows up how an industry currently operates. The existing players hate it.", weights: { Outlaw: 3 } },
      { id: '1d', label: 'Infrastructure, standards, or systems that others build on top of', weights: { Ruler: 2, Sage: 1 } },
      { id: '1e', label: 'A beautifully crafted product in a space that was previously ugly or ignored', weights: { Creator: 3 } },
      { id: '1f', label: "The obvious solution to a problem that somehow didn't exist yet — and you're still annoyed it took this long", weights: { Everyman: 2, Hero: 1 } },
    ],
  },
  {
    id: 2,
    section: 'Your Product',
    text: "Your product's primary value prop is:",
    options: [
      { id: '2a', label: 'It saves time or removes friction that was silently killing productivity', weights: { Magician: 2, Hero: 1 } },
      { id: '2b', label: "It gives people knowledge, clarity, or insight they couldn't easily access before", weights: { Sage: 3 } },
      { id: '2c', label: "It connects people — your product is better because of the community around it", weights: { Caregiver: 2, Lover: 1 } },
      { id: '2d', label: "It lets people make, express, or create something they couldn't before", weights: { Creator: 3 } },
      { id: '2e', label: "It's just more honest or fair than every alternative", weights: { Innocent: 2, Outlaw: 1 } },
      { id: '2f', label: "It's genuinely fun to use — people enjoy it, not just tolerate it", weights: { Jester: 3 } },
    ],
  },
  {
    id: 3,
    section: 'Your Product',
    text: 'Who is your primary ICP?',
    options: [
      { id: '3a', label: 'Enterprise teams or large organizations — you need champions and buy-in', weights: { Ruler: 3 } },
      { id: '3b', label: 'Technical builders — developers, engineers, data people', weights: { Sage: 2, Magician: 1 } },
      { id: '3c', label: 'Small businesses or independent operators who are doing everything themselves', weights: { Everyman: 3 } },
      { id: '3d', label: "Creators, artists, makers, solopreneurs — people building their own thing", weights: { Creator: 2, Explorer: 1 } },
      { id: '3e', label: 'Mission-driven orgs, nonprofits, communities — people optimizing for impact not just revenue', weights: { Caregiver: 3 } },
      { id: '3f', label: 'Consumers — regular people with a problem or a desire', weights: { Innocent: 2, Everyman: 1 } },
    ],
  },
  {
    id: 4,
    section: 'Your Product',
    text: 'What does your ICP care about most when they choose a product?',
    options: [
      { id: '4a', label: 'ROI, efficiency, and hard metrics — they need to justify it to someone', weights: { Hero: 2, Ruler: 1 } },
      { id: '4b', label: "Being part of something meaningful, not just a transaction", weights: { Caregiver: 2, Innocent: 1 } },
      { id: '4c', label: 'Status and quality — they want the best, and they want people to know it', weights: { Ruler: 2, Lover: 1 } },
      { id: '4d', label: "Discovery and learning — they're always trying to get smarter", weights: { Sage: 2, Explorer: 1 } },
      { id: '4e', label: 'Self-expression and identity — the product says something about who they are', weights: { Creator: 2, Lover: 1 } },
      { id: '4f', label: "Being respected, not talked down to — they're allergic to marketing speak", weights: { Outlaw: 2, Everyman: 1 } },
    ],
  },

  // SECTION 2: YOUR FOUNDING STORY
  {
    id: 5,
    section: 'Your Founding Story',
    text: 'Why did you actually start this company?',
    options: [
      { id: '5a', label: "I had the problem myself and got tired of waiting for someone else to fix it", weights: { Hero: 2, Everyman: 1 } },
      { id: '5b', label: "I could see something others couldn't — the gap between where things are and where they should be was obvious to me", weights: { Magician: 2, Sage: 1 } },
      { id: '5c', label: 'The existing solutions were genuinely bad and it made me angry', weights: { Outlaw: 3 } },
      { id: '5d', label: 'I wanted to help a specific group of people who were being underserved or overlooked', weights: { Caregiver: 3 } },
      { id: '5e', label: "I wanted to build something I'd be proud of — something with taste", weights: { Creator: 2, Ruler: 1 } },
      { id: '5f', label: 'Honestly? It seemed like a fun and interesting problem to go deep on', weights: { Jester: 2, Explorer: 1 } },
    ],
  },
  {
    id: 6,
    section: 'Your Founding Story',
    text: "What's your relationship with the status quo in your industry?",
    options: [
      { id: '6a', label: "I'm here to beat it at its own game — same rules, better execution", weights: { Hero: 3 } },
      { id: '6b', label: "I'm here to expose how broken it actually is", weights: { Outlaw: 2, Sage: 1 } },
      { id: '6c', label: "I'm here to make it irrelevant — not fight it, just replace it", weights: { Magician: 3 } },
      { id: '6d', label: "I'm building for the people the status quo ignores", weights: { Caregiver: 2, Everyman: 1 } },
      { id: '6e', label: "I don't think about it much — I'm just following what's interesting", weights: { Explorer: 2, Innocent: 1 } },
      { id: '6f', label: "I want to make it more fun. Why is everyone so serious?", weights: { Jester: 3 } },
    ],
  },

  // SECTION 3: YOUR COMMUNICATION STYLE
  {
    id: 7,
    section: 'Your Communication Style',
    text: 'When you post publicly, what are you usually doing?',
    options: [
      { id: '7a', label: "Sharing a hard-won lesson — something that cost you time or money to learn", weights: { Hero: 2, Everyman: 1 } },
      { id: '7b', label: "Breaking down a complex topic so clearly that people feel slightly smarter after", weights: { Sage: 3 } },
      { id: '7c', label: "Taking a position that most people in your space are too scared to take", weights: { Outlaw: 3 } },
      { id: '7d', label: 'Announcing something you built or shipped', weights: { Creator: 2, Magician: 1 } },
      { id: '7e', label: "Being honest about something the industry quietly ignores", weights: { Outlaw: 2, Everyman: 1 } },
      { id: '7f', label: 'Making people laugh, think sideways, or at least not scroll past', weights: { Jester: 3 } },
    ],
  },
  {
    id: 8,
    section: 'Your Communication Style',
    text: "Your natural communication style, if you're being honest:",
    options: [
      { id: '8a', label: "Direct, punchy, zero fat — you edit ruthlessly", weights: { Hero: 2, Outlaw: 1 } },
      { id: '8b', label: "Thorough, structured, well-sourced — you hate vague claims", weights: { Sage: 2, Ruler: 1 } },
      { id: '8c', label: "Warm, personal, story-driven — people say you make them feel something", weights: { Caregiver: 2, Lover: 1 } },
      { id: '8d', label: "Playful and unpredictable — people don't always know what they're going to get", weights: { Jester: 2, Explorer: 1 } },
      { id: '8e', label: "Visual and considered — the way it looks matters as much as what it says", weights: { Creator: 2, Lover: 1 } },
      { id: '8f', label: "Casual, like a text to a smart friend — no performance", weights: { Everyman: 3 } },
    ],
  },
  {
    id: 9,
    section: 'Your Communication Style',
    text: 'How do you feel about putting yourself out there publicly?',
    options: [
      { id: '9a', label: "It's table stakes. If you're not building in public you're leaving leverage on the table", weights: { Hero: 2, Ruler: 1 } },
      { id: '9b', label: "I prefer my work to speak for itself — I post when I have something worth saying", weights: { Sage: 2, Creator: 1 } },
      { id: '9c', label: 'I kind of enjoy it. The audience interaction is genuinely energizing', weights: { Jester: 2, Explorer: 1 } },
      { id: '9d', label: "I do it because the distribution requires it, not because I love it", weights: { Everyman: 2, Hero: 1 } },
      { id: '9e', label: "I love connecting with my community — that's the whole point", weights: { Caregiver: 2, Lover: 1 } },
      { id: '9f', label: "I'm still figuring out my voice, honestly", weights: { Innocent: 2, Explorer: 1 } },
    ],
  },

  // SECTION 4: YOUR VALUES
  {
    id: 10,
    section: 'Your Values',
    text: 'What word would your co-founder or closest colleague use to describe you?',
    options: [
      { id: '10a', label: 'Relentless', weights: { Hero: 3 } },
      { id: '10b', label: 'Brilliant', weights: { Sage: 2, Magician: 1 } },
      { id: '10c', label: 'Dangerous (in a good way)', weights: { Outlaw: 3 } },
      { id: '10d', label: 'Visionary', weights: { Magician: 2, Ruler: 1 } },
      { id: '10e', label: 'Empathetic', weights: { Caregiver: 2, Lover: 1 } },
      { id: '10f', label: 'Hilarious', weights: { Jester: 3 } },
      { id: '10g', label: 'Creative', weights: { Creator: 3 } },
      { id: '10h', label: 'Real', weights: { Innocent: 2, Everyman: 1 } },
    ],
  },
  {
    id: 11,
    section: 'Your Values',
    text: 'What do you want people to feel when they encounter your brand?',
    options: [
      { id: '11a', label: 'Motivated — like hard things are actually possible', weights: { Hero: 3 } },
      { id: '11b', label: 'Smarter — like they just got an unfair advantage', weights: { Sage: 3 } },
      { id: '11c', label: "Validated — like finally someone gets it and isn't pretending otherwise", weights: { Outlaw: 2, Everyman: 1 } },
      { id: '11d', label: "Transformed — like something shifted and they can't go back", weights: { Magician: 3 } },
      { id: '11e', label: "Cared for — like someone's actually in their corner", weights: { Caregiver: 3 } },
      { id: '11f', label: 'Delighted — like this was better than they expected', weights: { Jester: 2, Innocent: 1 } },
      { id: '11g', label: 'Inspired — like something beautiful or ambitious is within reach', weights: { Creator: 2, Lover: 1 } },
      { id: '11h', label: "In control — like they're finally running a tight ship", weights: { Ruler: 3 } },
    ],
  },
  {
    id: 12,
    section: 'Your Values',
    text: 'The thing you absolutely refuse to compromise on:',
    options: [
      { id: '12a', label: 'Quality — it has to be excellent, full stop', weights: { Creator: 2, Ruler: 1 } },
      { id: '12b', label: "Honesty — even when the truth is uncomfortable or bad for business", weights: { Sage: 2, Innocent: 1 } },
      { id: '12c', label: 'Momentum — ship it, learn, iterate. Perfection is a trap', weights: { Hero: 2, Everyman: 1 } },
      { id: '12d', label: 'Community — the people around the product matter as much as the product', weights: { Caregiver: 3 } },
      { id: '12e', label: "Vision — you're playing a long game and short-term pressure doesn't move you", weights: { Magician: 2, Ruler: 1 } },
      { id: '12f', label: "Fun — if it stops being enjoyable, something has gone wrong", weights: { Jester: 2, Explorer: 1 } },
    ],
  },

  // SECTION 5: YOUR WORKING STYLE
  {
    id: 13,
    section: 'Your Working Style',
    text: 'How do you actually operate day-to-day?',
    options: [
      { id: '13a', label: 'Sprinting. High output, high intensity. You thrive under pressure.', weights: { Hero: 3 } },
      { id: '13b', label: 'Deep work. Long uninterrupted blocks. Thinking clearly is the job.', weights: { Sage: 2, Magician: 1 } },
      { id: '13c', label: "Controlled chaos, honestly — but your instincts are usually right", weights: { Outlaw: 2, Explorer: 1 } },
      { id: '13d', label: "Systems and structure. If it's not documented it doesn't exist.", weights: { Ruler: 3 } },
      { id: '13e', label: "With the team. You do your best work when everyone's energy is high.", weights: { Caregiver: 2, Lover: 1 } },
      { id: '13f', label: "Wherever the most interesting problem is. Your focus follows curiosity.", weights: { Explorer: 2, Magician: 1 } },
    ],
  },
  {
    id: 14,
    section: 'Your Working Style',
    text: 'When something in your market shifts, your instinct is:',
    options: [
      { id: '14a', label: 'Attack — how do I get ahead of this before anyone else does?', weights: { Hero: 2, Ruler: 1 } },
      { id: '14b', label: "Analyze — what does this actually mean and what's being misread?", weights: { Sage: 3 } },
      { id: '14c', label: 'Disrupt — how do we use this to blow up the old model entirely?', weights: { Outlaw: 2, Magician: 1 } },
      { id: '14d', label: 'Adapt — stay close to your people and keep being useful', weights: { Caregiver: 2, Everyman: 1 } },
      { id: '14e', label: "Create — there's a new story to tell here. What does it look like?", weights: { Creator: 3 } },
      { id: '14f', label: "Explore — this opens new doors. Let's go see what's behind them.", weights: { Explorer: 3 } },
    ],
  },
  {
    id: 15,
    section: 'Your Working Style',
    text: 'Your ideal company culture, if you could design it from scratch:',
    options: [
      { id: '15a', label: 'High performance, elite standard, zero tolerance for mediocrity', weights: { Hero: 2, Ruler: 1 } },
      { id: '15b', label: 'Intellectual, curious, always questioning assumptions', weights: { Sage: 2, Explorer: 1 } },
      { id: '15c', label: 'Scrappy, unconventional, breaks rules that deserve to be broken', weights: { Outlaw: 2, Creator: 1 } },
      { id: '15d', label: 'Warm, collaborative, psychological safety is non-negotiable', weights: { Caregiver: 3 } },
      { id: '15e', label: "Creative, aesthetic-forward — the work should look as good as it functions", weights: { Creator: 2, Lover: 1 } },
      { id: '15f', label: "Fun, a little weird, doesn't take itself too seriously while still shipping", weights: { Jester: 3 } },
    ],
  },

  // SECTION 6: PERSONALITY
  {
    id: 16,
    section: 'Personality',
    text: 'Pick the founder you most relate to (not who you want to be — who you actually are):',
    options: [
      { id: '16a', label: 'Elon Musk — outsized bets, relentless execution and a messy public persona', weights: { Hero: 2, Outlaw: 1 } },
      { id: '16b', label: 'Naval Ravikant — leverage through clarity of thought, build once earn forever', weights: { Sage: 2, Magician: 1 } },
      { id: '16c', label: 'Oprah — empathy as a superpower, build a community that trusts you deeply', weights: { Caregiver: 2, Lover: 1 } },
      { id: '16d', label: 'Steve Jobs — vision plus taste plus control equals something no one else can copy', weights: { Creator: 2, Magician: 1 } },
      { id: '16e', label: 'Gary Vee — volume, honesty, no filter, hustle as content', weights: { Everyman: 2, Hero: 1 } },
      { id: '16f', label: 'Paul Graham — pattern recognition, contrarian truth-teller, quiet authority', weights: { Sage: 2, Outlaw: 1 } },
      { id: '16g', label: 'Virgil Abloh — culture-first, the space between industries, aesthetics as philosophy', weights: { Creator: 2, Explorer: 1 } },
    ],
  },
  {
    id: 17,
    section: 'Personality',
    text: 'The content you actually consume (not what you think you should):',
    options: [
      { id: '17a', label: 'Tactical playbooks and frameworks — you want the actual method', weights: { Sage: 2, Hero: 1 } },
      { id: '17b', label: 'Founder war stories — the messier and more honest the better', weights: { Hero: 2, Everyman: 1 } },
      { id: '17c', label: 'Contrarian essays that challenge what everyone else takes for granted', weights: { Outlaw: 2, Sage: 1 } },
      { id: '17d', label: 'Beautiful things — design, art, culture, things made with care', weights: { Creator: 2, Lover: 1 } },
      { id: '17e', label: 'Comedy, satire, things that make you think sideways', weights: { Jester: 2, Explorer: 1 } },
      { id: '17f', label: "Community discussions — what are actual people experiencing, not what pundits say", weights: { Caregiver: 2, Everyman: 1 } },
    ],
  },
  {
    id: 18,
    section: 'Personality',
    text: 'Complete the sentence: "I want my brand to be the kind that..."',
    options: [
      { id: '18a', label: 'People respect because it never backed down from a hard position', weights: { Hero: 2, Outlaw: 1 } },
      { id: '18b', label: "People trust because it told the truth even when it was inconvenient", weights: { Sage: 2, Innocent: 1 } },
      { id: '18c', label: "Changed how people thought about something — not just sold them something", weights: { Magician: 2, Sage: 1 } },
      { id: '18d', label: 'Made people feel seen — like it actually understood them', weights: { Caregiver: 2, Everyman: 1 } },
      { id: '18e', label: "Everyone quietly thinks is cooler than it has any right to be", weights: { Creator: 2, Jester: 1 } },
      { id: '18f', label: 'Built something that will still matter in 20 years', weights: { Ruler: 2, Magician: 1 } },
    ],
  },
]
