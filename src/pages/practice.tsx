import { useCallback, useEffect, useState } from "react"
import { Download04Icon } from "@hugeicons/core-free-icons"
import { useSearchParams } from "react-router"
import { Icon } from "@/components/icon"
import { People } from "@/components/people"
import { MessageView } from "@/components/message-view"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { VerdictButtons, VerdictResult } from "@/components/verdict"
import { LEVEL_INFO, TOPIC_INFO } from "@/data/topics"
import { buildRound, judge, LEVELS, POINTS, readBest, saveBest, summarise, TOPICS, type Answer, type Level, type Message, type Topic, type Verdict } from "@/lib/game"
import { cn } from "@/lib/utils"

const DOT = { easy: "bg-teal", medium: "bg-amber", hard: "bg-orange" }
const option = (on: boolean) => cn("press rounded-lg border bg-card p-4 text-left hover:border-foreground", on && "border-teal bg-teal text-ink")

export default function Practice() {
  const [params, setParams] = useSearchParams()
  const raw = params.get("topic") as Topic | null
  const topic = raw && TOPICS.includes(raw) ? raw : null
  const [level, setLevel] = useState<Level>("easy")
  const [round, setRound] = useState<Message[]>([])
  const [answers, setAnswers] = useState<Answer[]>([])
  const [at, setAt] = useState(0)
  const [record, setRecord] = useState(false)

  const playing = at < round.length
  const answer = answers[at]
  const start = () => { setRound(buildRound(level, topic)); setAnswers([]); setAt(0); setRecord(false); window.scrollTo(0, 0) }
  const reset = () => { setRound([]); setAnswers([]); setAt(0) }

  const choose = useCallback((v: Verdict) => {
    if (playing && !answer) setAnswers([...answers, judge(round[at], v)])
  }, [playing, answer, answers, round, at])

  const next = useCallback(() => {
    if (!answer) return
    if (at + 1 === round.length) setRecord(saveBest(summarise(answers, level).score))
    setAt(at + 1)
    window.scrollTo(0, 0)
  }, [answer, answers, at, level, round.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key.toLowerCase()
      if (k === "p" || k === "1") choose("phishing")
      if (k === "s" || k === "2") choose("safe")
      if (k === "n") next()
    }
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [choose, next])

  if (!round.length) return (
    <div className="wrap grid items-start gap-10 py-12 lg:grid-cols-[1fr_30%]">
    <div>
      <h1 className="text-4xl md:text-5xl">Set up your round</h1>
      <h2 className="mt-10 mb-4 text-xl">Topic</h2>
      <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        <button type="button" aria-pressed={!topic} className={option(!topic)} onClick={() => setParams({})}>
          <span className="font-semibold">Everything</span><span className="block text-sm opacity-80">Ten messages, all topics mixed.</span>
        </button>
        {TOPICS.map((t) => (
          <button key={t} type="button" aria-pressed={topic === t} className={option(topic === t)} onClick={() => setParams({ topic: t })}>
            <span className="flex items-center gap-2 font-semibold"><Icon icon={TOPIC_INFO[t].icon} />{TOPIC_INFO[t].label}</span>
            <span className="block text-sm opacity-80">A five-message drill.</span>
          </button>
        ))}
      </div>
      <h2 className="mt-10 mb-4 text-xl">Level</h2>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {LEVELS.map((l) => (
          <button key={l} type="button" aria-pressed={level === l} className={option(level === l)} onClick={() => setLevel(l)}>
            <span className="flex items-center gap-2 font-semibold"><span className={cn("size-3 rounded-full border border-ink", DOT[l])} />{LEVEL_INFO[l].label}</span>
            <span className="block text-sm opacity-80">{LEVEL_INFO[l].blurb} {POINTS[l]} points each.</span>
          </button>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-5">
        <Button size="lg" onClick={start}>Start</Button>
        {readBest() > 0 && <p className="text-muted-foreground">Best score: {readBest()}</p>}
      </div>
    </div>
      <div className="hidden h-[30rem] items-end justify-center rounded-xl bg-peach px-6 pt-8 lg:sticky lg:top-28 lg:flex"><People n={3} className="h-full" /></div>
    </div>
  )

  if (playing) return (
    <div className="wrap py-8">
      <div className="mb-6 flex items-center gap-4">
        <p className="shrink-0 font-semibold tabular-nums">{at + 1} of {round.length}</p>
        <div className="flex flex-1 gap-1" aria-hidden="true">
          {round.map((m, i) => <span key={m.id} className={cn("h-2 flex-1 rounded-sm bg-muted", i === at && "bg-foreground", answers[i] && (answers[i].correct ? "bg-safe" : "bg-danger"))} />)}
        </div>
        <Button variant="ghost" onClick={reset}>Exit</Button>
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7"><MessageView key={round[at].id} message={round[at]} revealed={!!answer} /></div>
        <div className="sticky bottom-0 bg-background pb-4 lg:top-28 lg:bottom-auto lg:col-span-5">
          {answer
            ? <VerdictResult answer={answer}><Button size="lg" className="w-full" onClick={next}>{at + 1 === round.length ? "See results" : "Next message"}</Button></VerdictResult>
            : <><h1 className="mb-4 hidden text-3xl lg:block">Would you trust this?</h1><VerdictButtons onAnswer={choose} /><p className="mt-3 hidden text-sm text-muted-foreground lg:block">Keyboard: P for phishing, S for safe, N for next.</p></>}
        </div>
      </div>
    </div>
  )

  const s = summarise(answers, level)
  const download = () => {
    const data = { date: new Date().toISOString(), topic: topic ?? "all", level, ...s, answers: answers.map((a) => ({ id: a.message.id, verdict: a.verdict, correct: a.correct })) }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }))
    Object.assign(document.createElement("a"), { href: url, download: "phishfree-result.json" }).click()
    URL.revokeObjectURL(url)
  }
  return (
    <div className="wrap py-12">
      <div className="mb-8 flex h-56 items-end justify-center rounded-xl bg-teal px-6 pt-5"><People n={4} className="h-full" /></div>
      <h1 className="text-4xl md:text-6xl">{s.correct} of {s.total} right</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        {s.score} points{record ? ", a new best" : ""}. {s.missed ? `${s.missed} phishing got past you.` : "No phishing got past you."} {s.falseAlarms ? `${s.falseAlarms} real flagged as fake.` : ""}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button size="lg" onClick={start}>Play again</Button>
        <Button size="lg" variant="outline" onClick={reset}>Change round</Button>
        <Button size="lg" variant="ghost" onClick={download}><Icon icon={Download04Icon} />Download results</Button>
      </div>
      <h2 className="mt-14 mb-3 text-2xl">Review your answers</h2>
      <Accordion type="multiple" className="border-t">
        {answers.map((a) => (
          <AccordionItem key={a.message.id} value={a.message.id}>
            <AccordionTrigger className="text-base">
              <span className="flex gap-4"><span className={cn("w-14 shrink-0 font-bold", a.correct ? "text-safe" : "text-danger")}>{a.correct ? "Right" : "Wrong"}</span>{a.message.subject ?? a.message.name}</span>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 text-base"><p>{a.message.why}</p><MessageView message={a.message} revealed /></AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
