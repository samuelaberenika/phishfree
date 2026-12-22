import { useState } from "react"
import { FingerPrintIcon, KeyGeneratorFobIcon, KeyRoundIcon, LockPasswordIcon, SmartPhone01Icon, SmsCodeIcon } from "@hugeicons/core-free-icons"
import { Icon } from "@/components/icon"
import { cn } from "@/lib/utils"

type Mark = "Stops it" | "Helps" | "Doesn't stop it" | "Not affected"
const ATTACKS = ["Reused or guessed password", "SIM swap", "Fake login page", "Approval spam", "Stolen session"]
const [Y, H, N, X]: Mark[] = ["Stops it", "Helps", "Doesn't stop it", "Not affected"]

const METHODS: { name: string; icon: typeof FingerPrintIcon; how: string; advice: string; marks: Mark[] }[] = [
  { name: "Password only", icon: LockPasswordIcon, how: "You type something you know. Anyone else who learns it can do the same.", advice: "Use a different one for each site and add a second step.", marks: [N, X, N, X, N] },
  { name: "Text message code", icon: SmsCodeIcon, how: "After your password, the site texts you a one-time code.", advice: "Far better than no second step. Upgrade when the site offers something stronger.", marks: [Y, N, N, X, N] },
  { name: "Authenticator app", icon: KeyGeneratorFobIcon, how: "Your phone and the site share a secret. The app turns it into a new code every 30 seconds.", advice: "A good default. Save the recovery codes when you set it up.", marks: [Y, Y, N, X, N] },
  { name: "Approval with a number", icon: SmartPhone01Icon, how: "Your phone asks if it's you, and you type the number shown on the sign-in screen.", advice: "If a prompt appears and you're not signing in, tap no and change your password.", marks: [Y, Y, N, H, N] },
  { name: "Passkey", icon: FingerPrintIcon, how: "Your device holds a private key for that one site. Your face, fingerprint or PIN unlocks it, and the key is never shown to you or the site.", advice: "Pick this whenever it's offered. There is nothing to type, so there is nothing to trick out of you.", marks: [Y, Y, Y, Y, N] },
  { name: "Security key", icon: KeyRoundIcon, how: "The same idea as a passkey, kept on a small physical key that you plug in or tap.", advice: "Best for admin and high-risk accounts. Register two in case you lose one.", marks: [Y, Y, Y, Y, N] },
]
const TODO = ["Turn on two-factor for your main email", "Add a passkey to your Google, Apple or Microsoft account", "Move your bank and social accounts off reused passwords", "Save your recovery codes somewhere safe", "Remove old devices from your account settings"]
const KEY = "phishfree_checklist"
const tone = (m: Mark) => (m === Y ? "text-safe" : m === N ? "text-danger" : "text-muted-foreground")

function loadDone(): number[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); return Array.isArray(v) ? v : [] } catch { return [] }
}

export default function SignIn() {
  const [active, setActive] = useState(4)
  const [done, setDone] = useState(loadDone)
  const m = METHODS[active]
  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i]
    setDone(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* ticks last for this visit */ }
  }
  return (
    <div className="wrap py-12 md:py-16">
      <h1 className="max-w-[16ch] text-4xl md:text-6xl">Pick a safer way to sign in</h1>
      <p className="mt-4 max-w-[58ch] text-lg text-muted-foreground">Any second step beats a password alone. Some stop much more than others.</p>

      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-2 lg:col-span-4 lg:grid-cols-1">
          {METHODS.map((x, i) => (
            <button key={x.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={cn("press flex min-h-14 items-center gap-3 rounded-lg border bg-card px-4 py-2 text-left font-semibold hover:border-foreground", i === active && "border-foreground bg-foreground text-background")}>
              <Icon icon={x.icon} className="size-6 shrink-0" />{x.name}
            </button>
          ))}
        </div>
        <section className="rounded-xl border bg-card p-6 lg:col-span-8 lg:p-9" aria-live="polite">
          <h2 className="text-3xl">{m.name}</h2>
          <p className="mt-4 max-w-[60ch] text-lg">{m.how}</p>
          <p className="mt-3 max-w-[60ch] text-muted-foreground">{m.advice}</p>
          <dl className="mt-7 border-t">
            {ATTACKS.map((a, i) => <div key={a} className="flex justify-between gap-4 border-b py-3.5"><dt>{a}</dt><dd className={cn("text-right font-semibold", tone(m.marks[i]))}>{m.marks[i]}</dd></div>)}
          </dl>
        </section>
      </div>
      <p className="mt-4 max-w-[75ch] text-sm text-muted-foreground">No sign-in method stops malware stealing a session you've already opened. The NCSC recommends passkeys wherever they're available: <a className="underline underline-offset-4" href="https://www.ncsc.gov.uk/passkeys">read its passkey guide</a>.</p>

      <section className="mt-16 max-w-3xl">
        <h2 className="text-3xl">Do these five today</h2>
        <ul className="mt-6 border-t">
          {TODO.map((t, i) => (
            <li key={t} className="border-b">
              <label className="flex min-h-14 cursor-pointer items-center gap-4 py-2 text-lg">
                <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} className="size-6 shrink-0 accent-[var(--foreground)]" />
                <span className={cn(done.includes(i) && "text-muted-foreground line-through")}>{t}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
