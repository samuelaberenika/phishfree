import { useMemo, useState } from "react"
import { SlidingHighlight } from "@/components/sliding-highlight"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GROUPS, TERMS, type Term, type TermGroup } from "@/data/glossary"
import { readAddress } from "@/lib/address"
import { shuffle } from "@/lib/game"
import { cn } from "@/lib/utils"

const FILTERS = [["all", "All terms"], ...Object.entries(GROUPS)] as [TermGroup | "all", string][]
const EXAMPLES = ["https://santander.co.uk.account-notice.com/block", "https://www.gov.uk/vehicle-tax", "https://google.com@evil.example/login"]

function AddressReader() {
  const [url, setUrl] = useState(EXAMPLES[0])
  const parts = readAddress(url)
  return (
    <section className="rounded-xl border bg-card p-6 lg:p-8">
      <h2 className="text-2xl">Who owns this address?</h2>
      <p className="mt-2 text-muted-foreground">Paste a link to find the part somebody had to register. Nothing is opened or sent.</p>
      <Input aria-label="Web or email address" value={url} onChange={(e) => setUrl(e.target.value)} className="mt-5 h-12 font-mono" spellCheck={false} />
      <p className="mt-5 min-h-14 font-mono text-lg break-all text-muted-foreground" aria-live="polite">
        {parts ? <>{parts.before}<strong className="border-b-4 border-foreground text-foreground">{parts.domain}</strong>{parts.after}</> : "Type a full address, such as example.co.uk"}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.map((e, i) => <Button key={e} variant="outline" onClick={() => setUrl(e)}>{["Subdomain trick", "Real site", "@ trick"][i]}</Button>)}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">Works for common endings. Unusual ones may show too little.</p>
    </section>
  )
}

const question = () => {
  const [answer, ...rest] = shuffle(TERMS)
  const others = rest.filter((t) => t.group === answer.group).slice(0, 3)
  return { answer, options: shuffle([answer, ...others]) }
}

function TermQuiz() {
  const [q, setQ] = useState(question)
  const [pick, setPick] = useState<Term | null>(null)
  const [score, setScore] = useState({ right: 0, asked: 0 })
  const choose = (t: Term) => { setPick(t); setScore({ right: score.right + Number(t === q.answer), asked: score.asked + 1 }) }
  return (
    <section className="flex flex-col rounded-xl bg-amber p-6 text-ink lg:p-8">
      <h2 className="text-2xl">Name that term</h2>
      <p className="mt-4 min-h-20 text-lg">{q.answer.short}</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {q.options.map((t) => (
          <button key={t.id} type="button" disabled={!!pick} onClick={() => choose(t)}
            className={cn("press min-h-12 rounded-md border border-ink/50 px-4 text-left font-medium enabled:hover:bg-ink enabled:hover:text-cream", pick && t !== q.answer && t !== pick && "opacity-50", pick && t === q.answer && "border-safe-soft bg-safe-soft text-safe", pick === t && t !== q.answer && "border-danger-soft bg-danger-soft text-danger")}>
            {t.term}{pick && t === q.answer && " (correct)"}
          </button>
        ))}
      </div>
      <div className="mt-auto flex min-h-16 items-end justify-between gap-4 pt-5">
        <p className="tabular-nums" aria-live="polite">{score.right} of {score.asked} right</p>
        {pick && <Button variant="secondary" onClick={() => { setQ(question()); setPick(null) }}>Next term</Button>}
      </div>
    </section>
  )
}

export default function Guide() {
  const [group, setGroup] = useState<TermGroup | "all">("all")
  const [query, setQuery] = useState("")
  const found = useMemo(() => {
    const q = query.trim().toLowerCase()
    return TERMS.filter((t) => (group === "all" || t.group === group) && [t.term, t.short, t.example].join(" ").toLowerCase().includes(q))
  }, [group, query])
  return (
    <div className="wrap py-12 md:py-16">
      <h1 className="text-4xl md:text-6xl">Field guide</h1>
      <p className="mt-4 max-w-[56ch] text-lg text-muted-foreground">{TERMS.length} security terms in plain English: what attackers do, what protects you and how it works.</p>
      <div className="mt-10 grid gap-4 lg:grid-cols-2"><AddressReader /><TermQuiz /></div>

      <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1">
          {FILTERS.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={group === id} onClick={() => setGroup(id)} className={cn("relative isolate min-h-11 rounded-md px-3.5 text-[15px] font-medium", group === id && "text-ink")}>
              {group === id && <SlidingHighlight id="filter" className="bg-teal" />}{label}
            </button>
          ))}
        </div>
        <Input type="search" aria-label="Search terms" placeholder="Try passkey or QR" value={query} onChange={(e) => setQuery(e.target.value)} className="h-11 md:w-72" />
      </div>
      {found.length === 0 && <p className="mt-10 text-lg">No terms match "{query}".</p>}
      <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {found.map((t) => (
          <article key={t.id} id={t.id} className="flex flex-col rounded-xl border bg-card p-6 target:border-foreground target:ring-2 target:ring-foreground">
            <h3 className="flex items-center gap-2.5 text-xl"><span className={cn("size-3 shrink-0 rounded-full", { attack: "bg-orange", defence: "bg-teal", tech: "bg-amber" }[t.group])} />{t.term}</h3>
            <p className="mt-2">{t.short}</p>
            <p className="mt-3 text-[15px] text-muted-foreground">Example: {t.example}</p>
            <p className="mt-auto pt-4 text-[15px] font-semibold">{t.act}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
