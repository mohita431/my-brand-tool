export type Archetype =
  | 'Hero'
  | 'Sage'
  | 'Outlaw'
  | 'Magician'
  | 'Ruler'
  | 'Creator'
  | 'Caregiver'
  | 'Explorer'
  | 'Innocent'
  | 'Everyman'
  | 'Jester'
  | 'Lover'

export type ArchetypeData = {
  name: Archetype
  tagline: string
  description: string
  primaryChannels: string[]
  secondaryChannels: string[]
}

export const ARCHETYPES: Record<Archetype, ArchetypeData> = {
  Hero: {
    name: 'Hero',
    tagline: 'You outwork everyone. Occasionally at the expense of your relationships.',
    description: 'Relentless executor, overcomer. You build in competitive markets and wear the scars proudly.',
    primaryChannels: ['Twitter/X', 'LinkedIn'],
    secondaryChannels: ['YouTube', 'Podcast'],
  },
  Sage: {
    name: 'Sage',
    tagline: 'You explain things until people feel slightly smarter — and slightly inferior.',
    description: 'Deep expert, thought leader. You build trust through clarity and knowledge others don\'t have.',
    primaryChannels: ['Substack', 'LinkedIn'],
    secondaryChannels: ['Podcast', 'YouTube'],
  },
  Outlaw: {
    name: 'Outlaw',
    tagline: 'You\'re not here to disrupt the industry. You\'re here to embarrass it.',
    description: 'Contrarian, category disruptor. You build challenger brands and your marketing makes incumbents uncomfortable.',
    primaryChannels: ['Twitter/X', 'TikTok'],
    secondaryChannels: ['Substack', 'LinkedIn'],
  },
  Magician: {
    name: 'Magician',
    tagline: 'You see things others can\'t. Whether that\'s vision or delusion is TBD.',
    description: 'Visionary, transformational. You make complex things feel like magic and shape how people think about the future.',
    primaryChannels: ['Twitter/X', 'LinkedIn'],
    secondaryChannels: ['Substack', 'Podcast'],
  },
  Ruler: {
    name: 'Ruler',
    tagline: 'You set the standard. Everyone else is just playing catch-up.',
    description: 'Authority builder, standard-setter. You build trust through expertise, consistency, and controlled messaging.',
    primaryChannels: ['LinkedIn', 'Substack'],
    secondaryChannels: ['Podcast', 'Twitter/X'],
  },
  Creator: {
    name: 'Creator',
    tagline: 'You care about craft so much it borders on a personality disorder.',
    description: 'Maker, builder, aesthetic-driven. Your product and your brand both look good — on purpose.',
    primaryChannels: ['Instagram', 'TikTok'],
    secondaryChannels: ['Substack', 'YouTube'],
  },
  Caregiver: {
    name: 'Caregiver',
    tagline: 'You\'re in your audience\'s corner. Sometimes more than they asked for.',
    description: 'Empathetic, community-first. You build loyalty through genuine care and showing up for your people.',
    primaryChannels: ['Instagram', 'LinkedIn'],
    secondaryChannels: ['Substack', 'TikTok'],
  },
  Explorer: {
    name: 'Explorer',
    tagline: 'You follow what\'s interesting. The business model is a work in progress.',
    description: 'Curious, independent, adventurous. You attract an audience by going places others haven\'t gone yet.',
    primaryChannels: ['Instagram', 'TikTok'],
    secondaryChannels: ['Substack', 'Twitter/X'],
  },
  Innocent: {
    name: 'Innocent',
    tagline: 'You believe the world can be better. It\'s either inspiring or exhausting depending on the day.',
    description: 'Optimistic, honest, values-led. Your brand wins because people trust you to tell them the truth.',
    primaryChannels: ['Instagram', 'TikTok'],
    secondaryChannels: ['Substack', 'LinkedIn'],
  },
  Everyman: {
    name: 'Everyman',
    tagline: 'You talk to people like they\'re smart. Revolutionary concept in this industry.',
    description: 'Relatable, no-BS, approachable. Your audience feels like you\'re one of them — because you are.',
    primaryChannels: ['Twitter/X', 'TikTok'],
    secondaryChannels: ['LinkedIn', 'YouTube'],
  },
  Jester: {
    name: 'Jester',
    tagline: 'You make people laugh, then make them buy. Sometimes in that order.',
    description: 'Witty, entertaining, bold. Your content stands out because everyone else in your space is terminally boring.',
    primaryChannels: ['TikTok', 'Twitter/X'],
    secondaryChannels: ['Instagram', 'YouTube'],
  },
  Lover: {
    name: 'Lover',
    tagline: 'You build for people who have taste. And you won\'t apologize for it.',
    description: 'Passionate, intimate, taste-driven. Your brand is an aesthetic universe people want to live inside.',
    primaryChannels: ['Instagram', 'Substack'],
    secondaryChannels: ['TikTok', 'Pinterest'],
  },
}
