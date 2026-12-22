import { Fragment, useState, type ReactNode } from "react"
import { Link01Icon, Mail01Icon, Message01Icon, SmartPhone01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "@/components/icon"
import type { Message } from "@/lib/game"
import { cn } from "@/lib/utils"

const CHANNEL = {
  email: { label: "Email", icon: Mail01Icon },
  sms: { label: "Text message", icon: SmartPhone01Icon },
  whatsapp: { label: "WhatsApp", icon: Message01Icon },
}

/** Highlight every flagged quote. Longest first, so nested quotes don't split each other. */
function mark(text: string, m: Message, on: boolean): ReactNode {
  if (!on) return text
  const quotes = m.flags.map(([q]) => q).sort((a, b) => b.length - a.length).map((q) => q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  return text.split(new RegExp(`(${quotes.join("|")})`, "g")).map((part, i) =>
    i % 2 ? <mark key={i} className={cn("clue", m.phish ? "clue-bad" : "clue-good")}>{part}</mark> : <Fragment key={i}>{part}</Fragment>,
  )
}

function InspectableLink({ label, url, message, revealed }: { label: string; url: string; message: Message; revealed: boolean }) {
  const [open, setOpen] = useState(false)
  const show = open || revealed
  return (
    <span className="my-1 inline-flex max-w-full flex-col items-start align-top">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={show}
        className="press inline-flex min-h-11 items-center gap-2 rounded-md border border-input bg-background px-3.5 text-left font-semibold hover:bg-muted">
        {label}
        <span className="flex items-center gap-1 border-l pl-2 text-[13px] font-medium text-muted-foreground"><Icon icon={Link01Icon} className="size-4" />{show ? "Goes to" : "Check link"}</span>
      </button>
      {show && <span className="reveal mt-1.5 max-w-full font-mono text-sm break-all">{mark(url, message, revealed)}</span>}
    </span>
  )
}

export function MessageView({ message, revealed = false }: { message: Message; revealed?: boolean }) {
  const { label, icon } = CHANNEL[message.channel]
  const same = message.name === message.from
  return (
    <article className="overflow-hidden rounded-xl border bg-card" aria-label={`${label} from ${message.name}`}>
      <header className="flex items-start gap-3.5 border-b px-5 py-4 sm:px-6">
        <span className="grid size-10 shrink-0 place-items-center rounded-md bg-muted"><Icon icon={icon} /></span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap justify-between gap-x-4">
            <span className="font-semibold">{mark(message.name, message, revealed && same)}</span>
            <span className="text-sm text-muted-foreground">{label}</span>
          </p>
          {!same && <p className="font-mono text-sm break-all">{mark(message.from, message, revealed)}</p>}
        </div>
      </header>
      <div className="px-5 py-5 sm:px-6">
        {message.subject && <h3 className="mb-3 text-lg">{message.subject}</h3>}
        <div className={cn("max-w-[62ch] text-[15.5px] leading-relaxed break-words whitespace-pre-line", message.channel !== "email" && "w-fit max-w-[44ch] rounded-xl rounded-tl-none bg-muted px-4 py-3")}>
          {message.body.split(/(\[\[.+?\]\])/g).map((part, i) => {
            const link = part.match(/^\[\[(.+?)\|(.+?)\]\]$/)
            return link
              ? <InspectableLink key={i} label={link[1]} url={link[2]} message={message} revealed={revealed} />
              : <Fragment key={i}>{mark(part, message, revealed)}</Fragment>
          })}
        </div>
      </div>
    </article>
  )
}
