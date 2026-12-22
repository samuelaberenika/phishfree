import raw from "@/data/messages.json"

export const TOPICS = ["corporate", "bank", "social", "academic", "delivery", "government", "mobile"] as const
export const LEVELS = ["easy", "medium", "hard"] as const
export type Topic = (typeof TOPICS)[number]
export type Level = (typeof LEVELS)[number]
export type Verdict = "phishing" | "safe"

export interface Message {
  id: string
  topic: Topic
  level: Level
  channel: "email" | "sms" | "whatsapp"
  name: string
  from: string
  subject: string | null
  body: string
  phish: boolean
  why: string
  /** [text to highlight, glossary or good-sign id] */
  flags: [string, string][]
}

export interface Answer {
  message: Message
  verdict: Verdict
  correct: boolean
}

export const MESSAGES = raw as unknown as Message[]
export const POINTS: Record<Level, number> = { easy: 10, medium: 25, hard: 50 }

const MIXED_ROUND = 10

export function shuffle<T>(items: T[], random = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Ten mixed messages (6 phishing, 4 safe), or every message for one topic at that level. */
export function buildRound(level: Level, topic: Topic | null, random = Math.random): Message[] {
  const pool = MESSAGES.filter((m) => m.level === level && (!topic || m.topic === topic))
  if (topic) return shuffle(pool, random)
  const phish = shuffle(pool.filter((m) => m.phish), random).slice(0, 6)
  const safe = shuffle(pool.filter((m) => !m.phish), random).slice(0, MIXED_ROUND - phish.length)
  return shuffle([...phish, ...safe], random)
}

export const judge = (message: Message, verdict: Verdict): Answer => ({
  message,
  verdict,
  correct: (verdict === "phishing") === message.phish,
})

export function summarise(answers: Answer[], level: Level) {
  const correct = answers.filter((a) => a.correct).length
  return {
    correct,
    total: answers.length,
    score: correct * POINTS[level],
    accuracy: answers.length ? Math.round((correct / answers.length) * 100) : 0,
    missed: answers.filter((a) => !a.correct && a.message.phish).length,
    falseAlarms: answers.filter((a) => !a.correct && !a.message.phish).length,
  }
}

// Same key as version 1, so existing players keep their best score.
const BEST_KEY = "phishfree_highscore"

export function readBest(): number {
  try {
    const n = parseInt(localStorage.getItem(BEST_KEY) ?? "", 10)
    return Number.isFinite(n) && n > 0 ? n : 0
  } catch {
    return 0
  }
}

export function saveBest(score: number): boolean {
  if (score <= readBest()) return false
  try {
    localStorage.setItem(BEST_KEY, String(score))
  } catch {
    // Storage can be blocked. The round still counts, it just isn't remembered.
  }
  return true
}
