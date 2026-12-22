// Adapted from "Animated Background" by ibelick (motion-primitives, MIT), also listed on 21st.dev.
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

/** One highlight that slides between siblings. The parent needs `relative isolate`. */
export function SlidingHighlight({ id, className }: { id: string; className?: string }) {
  return <motion.span layoutId={id} className={cn("absolute inset-0 -z-10 rounded-md bg-muted", className)} transition={{ type: "spring", duration: 0.35, bounce: 0 }} />
}
