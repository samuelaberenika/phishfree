import { useEffect } from "react"
import { MotionConfig } from "motion/react"
import { Link, Route, Routes, useLocation } from "react-router"
import { SiteFooter, SiteHeader } from "@/components/site-chrome"
import { Button } from "@/components/ui/button"
import Guide from "@/pages/guide"
import Home from "@/pages/home"
import Practice from "@/pages/practice"
import SignIn from "@/pages/sign-in"

const TITLES: Record<string, string> = {
  "/": "PhishFree: practise spotting scam messages",
  "/practice": "Practice | PhishFree",
  "/guide": "Field guide | PhishFree",
  "/sign-in": "Safer sign-in | PhishFree",
}

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = TITLES[pathname] ?? "Page not found | PhishFree"
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="*" element={
            <div className="wrap py-28">
              <h1 className="mb-8 text-5xl">This page doesn't exist</h1>
              <Button asChild size="lg"><Link to="/">Go to the home page</Link></Button>
            </div>
          } />
        </Routes>
      </main>
      <SiteFooter />
    </MotionConfig>
  )
}
