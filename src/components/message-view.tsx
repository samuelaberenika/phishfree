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

export function MessageView({ message, revealed = false }: { message: Message; revealed?: boolean }) {
  const { label, icon } = CHANNEL[message.channel]
  const same = message.name === message.from
  const [open, setOpen] = useState(false)
  const url = message.body.match(/\[\[.+?\|(.+?)\]\]/)?.[1]
  const showUrl = open || revealed
  return (
    <article className="overflow-hidden rounded-xl border bg-card" aria-label={`${label} from ${message.name}`}>
      <header className="flex flex-wrap items-center gap-3.5 border-b px-5 py-4 sm:flex-nowrap sm:px-6">
        <span className="grid size-10 shrink-0 place-items-center rounded-md bg-amber text-ink"><Icon icon={icon} /></span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{mark(message.name, message, revealed && same)}</p>
          {!same && <p className="font-mono text-sm break-all">{mark(message.from, message, revealed)}</p>}
        </div>
        {url && (
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={showUrl} disabled={revealed}
            className="press flex min-h-11 shrink-0 items-center gap-2 rounded-md bg-teal px-3.5 text-[15px] font-semibold text-ink enabled:hover:bg-[#00d4b5]">
            <Icon icon={Link01Icon} className="size-4.5" />{revealed ? "Link shown" : open ? "Hide link" : "Check link"}
          </button>
        )}
      </header>
      {url && showUrl && (
        <p className="reveal border-b bg-muted px-5 py-3 text-sm sm:px-6">
          The link goes to <span className="font-mono break-all">{mark(url, message, revealed)}</span>
        </p>
      )}
      <div className="px-5 py-5 sm:px-6">
        {message.subject && <h3 className="mb-3 text-lg">{message.subject}</h3>}
        <div className={cn("max-w-[62ch] text-[15.5px] leading-relaxed break-words whitespace-pre-line", message.channel !== "email" && "w-fit max-w-[44ch] rounded-xl rounded-tl-none bg-muted px-4 py-3")}>
          {message.body.split(/(\[\[.+?\]\])/g).map((part, i) => {
            const link = part.match(/^\[\[(.+?)\|(.+?)\]\]$/)
            return link
              ? <span key={i} className="my-1 inline-block rounded-md bg-foreground px-4 py-2 font-semibold text-background">{link[1]}</span>
              : <Fragment key={i}>{mark(part, message, revealed)}</Fragment>
          })}
        </div>
      </div>
    </article>
  )
}
