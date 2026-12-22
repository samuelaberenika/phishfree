import { useState } from "react"
import { Link } from "react-router"
import { Icon } from "@/components/icon"
import { People } from "@/components/people"
import { MessageView } from "@/components/message-view"
import { SlidingHighlight } from "@/components/sliding-highlight"
import { Button } from "@/components/ui/button"
import { VerdictButtons, VerdictResult } from "@/components/verdict"
import { TERMS, termById } from "@/data/glossary"
import { TOPIC_INFO } from "@/data/topics"
import { judge, MESSAGES, TOPICS, type Answer } from "@/lib/game"
import { cn } from "@/lib/utils"

const DEMO = ["bank-m-4", "deliv-h-2", "deliv-h-3"].map((id) => MESSAGES.find((m) => m.id === id)!)
const FEATURED = ["passkey", "2fa", "authenticator-app", "quishing", "sim-swap", "push-fatigue", "clickfix", "aitm"]
const FILL = ["bg-teal", "bg-peach", "bg-amber", "bg-cream", "bg-orange", "bg-teal", "bg-amber"]
const SPAN = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4"]

const REPORT = [
  ["Suspicious email", "Forward it to", "report@phishing.gov.uk"],
  ["Suspicious text", "Forward it to", "7726"],
  ["Call from your bank", "Hang up, then dial", "159"],
  ["Lost money", "Report Fraud on", "0300 123 2040"],
]

function TryOne() {
  const [i, setI] = useState(0)
  const [answer, setAnswer] = useState<Answer | null>(null)
  const message = DEMO[i % DEMO.length]
  return (
    <div className="space-y-4">
      <MessageView key={message.id} message={message} revealed={!!answer} />
      {answer
        ? <VerdictResult answer={answer}><Button variant="outline" onClick={() => { setAnswer(null); setI(i + 1) }}>Try another</Button></VerdictResult>
        : <VerdictButtons onAnswer={(v) => setAnswer(judge(message, v))} />}
    </div>
  )
}

export default function Home() {
  const [termId, setTermId] = useState(FEATURED[0])
  const term = termById.get(termId)!
  return (
    <>
      <section className="wrap grid items-start gap-10 py-12 lg:grid-cols-12 lg:py-20">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <h1 className="text-[clamp(2.75rem,6vw,4.5rem)]">Spot the hook before you bite</h1>
          <p className="mt-6 max-w-[46ch] text-lg text-muted-foreground">Decide if a message is real or phishing, then see the exact words that gave it away. {MESSAGES.length} emails, texts and chats to practise on.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/practice">Start a round</Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/guide">Learn the terms</Link></Button>
          </div>
          <div className="mt-10 flex h-72 items-end justify-center rounded-xl bg-peach px-6 pt-6"><People n={1} className="h-full" /></div>
        </div>
        <div className="lg:col-span-7"><TryOne /></div>
      </section>

      <section className="wrap py-16">
        <h2 className="max-w-[18ch] text-4xl md:text-5xl">Practise what lands in your inbox</h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {TOPICS.map((t, i) => {
            const { label, blurb, icon, tell } = TOPIC_INFO[t]
            return (
              <Link key={t} to={`/practice?topic=${t}`} className={cn("press flex min-h-48 flex-col rounded-xl p-6 text-ink hover:brightness-105", SPAN[i], FILL[i])}>
                <h3 className="flex items-center gap-2.5 text-xl"><Icon icon={icon} className="size-6" />{label}</h3>
                <p className="mt-2 max-w-[44ch]">{blurb}</p>
                <p className="mt-auto pt-6 font-mono text-sm break-all"><span className="inline-block rounded-md bg-ink px-3 py-1.5 text-cream">{tell}</span></p>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="mt-10 bg-teal py-20 text-ink">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-5xl">Learn the words attackers use</h2>
            <p className="mt-5 max-w-[42ch] text-lg">{TERMS.length} terms in plain English, from passkeys to push fatigue. Pick one.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {FEATURED.map((id) => (
                <button key={id} type="button" aria-pressed={id === termId} onClick={() => setTermId(id)} className={cn("relative isolate min-h-11 rounded-md border border-ink/50 px-3.5 text-[15px] font-medium", id === termId && "text-cream")}>
                  {id === termId && <SlidingHighlight id="term" className="bg-ink" />}
                  {termById.get(id)!.term}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-background p-7 text-foreground lg:col-span-7 lg:p-10" aria-live="polite">
            <h3 className="text-3xl">{term.term}</h3>
            <p className="mt-4 text-xl">{term.short}</p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              <div><dt className="text-sm text-muted-foreground">Example</dt><dd className="mt-1">{term.example}</dd></div>
              <div><dt className="text-sm text-muted-foreground">What to do</dt><dd className="mt-1 font-medium">{term.act}</dd></div>
            </dl>
            <Button asChild variant="outline" className="mt-8"><Link to="/guide">Open the field guide</Link></Button>
          </div>
        </div>
      </section>

      <section className="wrap grid items-center gap-8 py-20 md:grid-cols-[auto_1fr_auto]">
        <div className="flex h-64 w-full items-end justify-center rounded-xl bg-amber px-6 pt-5 md:w-96"><People n={2} className="h-full" /></div>
        <div>
          <h2 className="text-3xl md:text-4xl">A passkey won't work on a fake site</h2>
          <p className="mt-3 max-w-[58ch] text-lg text-muted-foreground">Codes can be tricked out of you. Compare six ways to sign in and see which attacks each one stops.</p>
        </div>
        <Button asChild size="lg"><Link to="/sign-in">Compare sign-ins</Link></Button>
      </section>

      <section className="wrap pb-20">
        <h2 className="text-3xl md:text-4xl">Got a real one? Report it</h2>
        <dl className="mt-8 grid gap-x-10 border-t sm:grid-cols-2">
          {REPORT.map(([what, how, where]) => (
            <div key={what} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b py-5">
              <dt className="font-semibold">{what}</dt>
              <dd className="text-muted-foreground">{how} <strong className="text-foreground">{where}</strong></dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted-foreground">UK contacts. Report Fraud covers England, Wales and Northern Ireland. In Scotland, call Police Scotland on 101.</p>
      </section>
    </>
  )
}
