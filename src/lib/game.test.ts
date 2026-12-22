import { describe, expect, it } from "vitest"
import { GOOD_SIGNS, TERMS, termById } from "@/data/glossary"
import { readAddress } from "./address"
import { buildRound, judge, LEVELS, MESSAGES, summarise, TOPICS } from "./game"

describe("messages", () => {
  it("have unique ids", () => {
    expect(new Set(MESSAGES.map((m) => m.id)).size).toBe(MESSAGES.length)
  })

  it("only flag text that is really there, with a label that exists", () => {
    for (const m of MESSAGES) {
      const text = [m.name, m.from, m.subject, m.body].join(" ")
      expect(m.flags.length, m.id).toBeGreaterThan(0)
      for (const [quote, id] of m.flags) {
        expect(text, m.id).toContain(quote)
        expect(m.phish ? termById.has(id) : id in GOOD_SIGNS, `${m.id}: ${id}`).toBe(true)
      }
    }
  })

  it("fill every topic and level with both kinds", () => {
    for (const topic of TOPICS)
      for (const level of LEVELS) {
        const round = buildRound(level, topic)
        expect(round.length).toBeGreaterThanOrEqual(5)
        expect(round.every((m) => m.topic === topic && m.level === level)).toBe(true)
        expect(new Set(round.map((m) => m.phish)).size).toBe(2)
      }
  })
})

describe("rounds", () => {
  it("mix six phishing and four safe messages with no repeats", () => {
    for (const level of LEVELS) {
      const round = buildRound(level, null)
      expect(round.length).toBe(10)
      expect(new Set(round.map((m) => m.id)).size).toBe(10)
      expect(round.filter((m) => m.phish).length).toBe(6)
    }
  })

  it("score correct answers only and separate the two kinds of mistake", () => {
    const phish = MESSAGES.find((m) => m.phish)!
    const safe = MESSAGES.find((m) => !m.phish)!
    const s = summarise([judge(phish, "phishing"), judge(phish, "safe"), judge(safe, "phishing"), judge(safe, "safe")], "medium")
    expect(s).toEqual({ correct: 2, total: 4, score: 50, accuracy: 50, missed: 1, falseAlarms: 1 })
  })
})

describe("glossary", () => {
  it("has unique ids", () => expect(termById.size).toBe(TERMS.length))
})

describe("readAddress", () => {
  it.each([
    ["https://santander.co.uk.account-notice.com/block", "account-notice.com"],
    ["https://www.tax.service.gov.uk.signin-hmrc.com/account", "signin-hmrc.com"],
    ["https://www.gov.uk/vehicle-tax", "gov.uk"],
    ["library@plymouth.ac.uk", "plymouth.ac.uk"],
    ["https://google.com@evil.example/login", "evil.example"],
    ["online.barclays.co.uk", "barclays.co.uk"],
    ["https://docusign-secure-review.pages.dev/d", "docusign-secure-review.pages.dev"],
  ])("%s belongs to %s", (url, owner) => {
    const parts = readAddress(url)!
    expect(parts.domain).toBe(owner)
    expect(parts.before + parts.domain + parts.after).toBe(url)
  })
  it("rejects text that isn't an address", () => expect(readAddress("hello there")).toBeNull())
})
