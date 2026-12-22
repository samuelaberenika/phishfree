import { useState } from "react"
import { Github01Icon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons"
import { Link, NavLink, useLocation } from "react-router"
import { Icon } from "@/components/icon"
import { LogoMark } from "@/components/logo"
import { SlidingHighlight } from "@/components/sliding-highlight"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const NAV = [["/practice", "Practice"], ["/guide", "Field guide"], ["/sign-in", "Safer sign-in"]]

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))
  const toggle = () => {
    document.documentElement.classList.toggle("dark", !dark)
    try { localStorage.setItem("phishfree_theme", dark ? "light" : "dark") } catch { /* applies to this visit only */ }
    setDark(!dark)
  }
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label={dark ? "Use light theme" : "Use dark theme"}>
      <Icon icon={dark ? Sun03Icon : Moon02Icon} />
    </Button>
  )
}

export function SiteHeader() {
  const { pathname } = useLocation()
  const [hover, setHover] = useState<string | null>(null)
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="wrap flex flex-wrap items-center gap-x-4 sm:flex-nowrap">
        <Link to="/" className="flex h-16 items-center gap-2.5 text-lg font-bold tracking-tight"><LogoMark />PhishFree</Link>
        <nav aria-label="Main" onMouseLeave={() => setHover(null)} className="order-last -mx-3 flex w-[calc(100%+1.5rem)] pb-2 sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:pb-0">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} onMouseEnter={() => setHover(to)}
              className={({ isActive }) => cn("relative isolate flex h-11 items-center rounded-md px-3 text-[15px]", isActive ? "font-semibold" : "text-muted-foreground hover:text-foreground")}>
              {(hover ?? pathname) === to && <SlidingHighlight id="nav" />}
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto sm:ml-0"><ThemeToggle /></div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="wrap flex flex-col gap-4 py-10 text-[15px] text-muted-foreground md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p>Built by Samuel Aberenika, University of Plymouth. Your scores stay in this browser.</p>
          <p className="mt-1 text-sm">Every message is a training example. Brand names belong to their owners, who have no link to this project.</p>
        </div>
        <a href="https://github.com/samuelaberenika/phishfree" className="flex min-h-11 items-center gap-2 font-medium text-foreground underline-offset-4 hover:underline"><Icon icon={Github01Icon} />Source on GitHub</a>
      </div>
    </footer>
  )
}
