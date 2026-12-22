import { BankIcon, Building03Icon, DeliveryTruck01Icon, JusticeScale01Icon, Message01Icon, Mortarboard02Icon, UserMultiple02Icon } from "@hugeicons/core-free-icons"
import type { Level, Topic } from "@/lib/game"

export const TOPIC_INFO: Record<Topic, { label: string; blurb: string; icon: typeof BankIcon; tell: string }> = {
  corporate: { label: "Work", blurb: "Fake IT desks, invoice swaps and a boss who can't take calls.", icon: Building03Icon, tell: "it-support@c0mpany-helpdesk.com" },
  bank: { label: "Banking", blurb: "Frozen cards, surprise payments and the safe account trick.", icon: BankIcon, tell: "santander.co.uk.account-notice.com" },
  social: { label: "Social media", blurb: "Deletion threats, fake badges and paid collabs that aren't.", icon: UserMultiple02Icon, tell: "inst4gram-verify.com" },
  academic: { label: "University", blurb: "Portals, bursaries and a professor writing from Gmail.", icon: Mortarboard02Icon, tell: "education-grant-uk.com" },
  delivery: { label: "Parcels and shopping", blurb: "Small fees, missed drivers and surprise receipts.", icon: DeliveryTruck01Icon, tell: "dhl.com.duty-payments.net" },
  government: { label: "Government", blurb: "Tax refunds, vehicle fines and visa threats.", icon: JusticeScale01Icon, tell: "hmrc-tax-rebate.org" },
  mobile: { label: "Texts and WhatsApp", blurb: "No subject line, no sender domain and far less to go on.", icon: Message01Icon, tell: "Hi mum its me, this is my new number" },
}

export const LEVEL_INFO: Record<Level, { label: string; blurb: string }> = {
  easy: { label: "Easy", blurb: "Loud clues. Start here if this is new." },
  medium: { label: "Medium", blurb: "Clean writing. Check the address." },
  hard: { label: "Hard", blurb: "The sender may look perfect. Check every link." },
}
