import type { ReactNode } from "react"
import { Alert02Icon, FishingHookIcon, Shield01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { Link } from "react-router"
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"
import { flagLabel, termById } from "@/data/glossary"
import type { Answer, Verdict } from "@/lib/game"
import { cn } from "@/lib/utils"

export function VerdictButtons({ onAnswer }: { onAnswer: (v: Verdict) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Button variant="outline" size="lg" className="border-danger text-danger hover:bg-danger-soft hover:text-danger" onClick={() => onAnswer("phishing")}><Icon icon={FishingHookIcon} />Phishing</Button>
      <Button variant="outline" size="lg" className="border-safe text-safe hover:bg-safe-soft hover:text-safe" onClick={() => onAnswer("safe")}><Icon icon={Shield01Icon} />Safe</Button>
    </div>
  )
}

export function VerdictResult({ answer, children }: { answer: Answer; children?: ReactNode }) {
  const { correct, message } = answer
  return (
    <section aria-live="polite" className="reveal overflow-hidden rounded-xl border bg-card">
      <p className={cn("flex items-center gap-2.5 px-5 py-3.5 text-lg font-bold", correct ? "bg-safe-soft text-safe" : "bg-danger-soft text-danger")}>
        <Icon icon={correct ? Tick02Icon : Alert02Icon} />
        {correct ? "Right" : "Not this time"}, it's {message.phish ? "phishing" : "safe"}
      </p>
      <div className="space-y-5 p-5">
        <p className="text-[15.5px]">{message.why}</p>
        <ul className="space-y-2.5">
          {message.flags.map(([quote, id]) => (
            <li key={quote + id}>
              {termById.has(id)
                ? <Link to={`/guide#${id}`} target="_blank" className="font-semibold underline decoration-border decoration-2 underline-offset-4 hover:decoration-foreground">{flagLabel(id)}</Link>
                : <span className="font-semibold">{flagLabel(id)}</span>}
              <span className="block font-mono text-[13px] break-all text-muted-foreground">{quote}</span>
            </li>
          ))}
        </ul>
        {children}
      </div>
    </section>
  )
}
