export type TermGroup = "attack" | "defence" | "tech"

export interface Term {
  id: string
  term: string
  group: TermGroup
  short: string
  example: string
  act: string
}

const t = (id: string, term: string, group: TermGroup, short: string, example: string, act: string): Term => ({
  id, term, group, short, example, act,
})

export const GROUPS: Record<TermGroup, string> = {
  attack: "Attacker playbook",
  defence: "Your defences",
  tech: "How it works",
}

export const TERMS: Term[] = [
  // Attacker playbook
  t("phishing", "Phishing", "attack", "A message that pretends to be someone you trust so you hand over a password, money or access.", "\"Your account is locked. Sign in here.\"", "Don't use the link. Open the site or app yourself."),
  t("spear-phishing", "Spear phishing", "attack", "Phishing written for one person, using real details about them.", "An email that names your course, your tutor and last week's deadline.", "Treat correct details as public knowledge, not as proof."),
  t("whaling", "Whaling", "attack", "Spear phishing aimed at senior people who can approve payments or see sensitive files.", "A fake legal notice sent only to the finance director.", "Senior staff need the same checks as everyone else."),
  t("bec", "Business email compromise", "attack", "Someone poses as a boss or supplier to redirect a real payment. Also called CEO fraud or invoice fraud.", "\"Our bank details have changed. Please use these from now on.\"", "Call a number you already hold before changing any payee."),
  t("smishing", "Smishing", "attack", "Phishing by text message.", "\"Your parcel has a £2.99 unpaid fee.\"", "Forward the text to 7726, then delete it."),
  t("vishing", "Vishing", "attack", "Phishing by phone call. The caller often claims to be your bank or the police.", "\"I'm calling from the fraud team, please stay on the line.\"", "Hang up. Call back on a number you find yourself, or dial 159 for your bank."),
  t("quishing", "Quishing", "attack", "Phishing with a QR code, which hides the address until you scan it.", "A sticker placed over the real code on a parking machine.", "Read the address before opening it. Use the official app instead."),
  t("pretexting", "Pretexting", "attack", "A made-up story that explains why you must break a normal rule.", "\"I'm in a meeting and can't talk, just get this done.\"", "Ask what the story is stopping you from checking."),
  t("urgency", "False urgency", "attack", "A deadline or threat that pushes you to act before you think.", "\"You have 2 hours before permanent deletion.\"", "Slow down. A real problem will still be there in ten minutes."),
  t("generic-greeting", "Generic greeting", "attack", "A message that doesn't know your name because it went to thousands of people.", "\"Dear Valued Customer\"", "A small clue only. Targeted scams do use your name."),
  t("typosquatting", "Typosquatting", "attack", "Registering a domain that is one slip away from the real one.", "paypa1.com, haliifax.co.uk", "Read the domain letter by letter, or use a saved bookmark."),
  t("lookalike-domain", "Lookalike domain", "attack", "A domain that adds sensible words to a brand name.", "lloyds-bank-alert.com", "Words like \"secure\" and \"support\" prove nothing. Check the exact domain."),
  t("subdomain-trick", "Subdomain trick", "attack", "Putting the real brand at the start of an address that belongs to someone else.", "santander.co.uk.account-notice.com", "Read from the right. The owner is the part just before the first single slash."),
  t("homograph", "Lookalike letters", "attack", "Swapping in characters that look the same. Experts call it a homograph attack.", "EVRl with a small L, or a Cyrillic \"а\" in apple.com", "A password manager won't fill in on the wrong site, whatever it looks like."),
  t("link-masking", "Link masking", "attack", "Link text that says one thing and goes somewhere else.", "A button marked \"Review document\" that opens an unknown site.", "Hover on a computer, or press and hold on a phone, to see where it goes."),
  t("spoofing", "Spoofing", "attack", "Faking the sender name, address or phone number.", "A scam text that lands in the same thread as your real bank texts.", "A familiar sender is not proof. Judge what the message asks for."),
  t("credential-harvesting", "Credential harvesting", "attack", "Collecting logins or personal details through a fake form.", "A copy of a sign-in page that sends your password to a criminal.", "Only sign in on pages you opened yourself."),
  t("otp-theft", "Code theft", "attack", "Talking you into sharing a one-time code.", "\"I sent my code to your phone by accident, can you forward it?\"", "A code sent to you is only for you. Never read it out."),
  t("malicious-attachment", "Malicious attachment", "attack", "A file that runs harmful code or leads to a fake login.", "Invoice.zip with the password written in the email.", "If you weren't expecting it, ask the sender another way."),
  t("advance-fee", "Advance fee", "attack", "A small payment or effort now for a big reward that never arrives.", "\"Pay £3 shipping to receive your free phone.\"", "If you have to pay to get paid, stop."),
  t("safe-account", "Safe account scam", "attack", "A fake bank or police officer tells you to move money to keep it safe.", "\"Move your balance to this new account today.\"", "Banks never ask for this. Hang up and call 159."),
  t("identity-theft", "Identity theft", "attack", "Using your personal details to open accounts or borrow money as you.", "A loan you never took out, using your name and date of birth.", "Share as little as you can, and check your credit report."),
  t("sim-swap", "SIM swap", "attack", "Tricking your phone network into moving your number to the attacker's SIM.", "Your phone suddenly loses signal and your texts go to someone else.", "Use an authenticator app or passkey instead of text codes."),
  t("push-fatigue", "MFA fatigue", "attack", "Sending approval prompts over and over until you tap yes.", "Twelve sign-in requests at 2am.", "Tap no and change your password. Someone already has it."),
  t("aitm", "Adversary in the middle", "attack", "A fake site that passes your login to the real one and copies the result, including your code.", "You enter a six digit code, it works, and the attacker is signed in too.", "Passkeys block this, because they won't work on the wrong site."),
  t("session-hijacking", "Session hijacking", "attack", "Stealing the cookie that keeps you signed in, so no password is needed.", "An attacker opens your email without ever seeing a login page.", "Sign out of all devices if you think a computer is infected."),
  t("infostealer", "Infostealer", "attack", "Malware that quietly copies saved passwords, cookies and wallets.", "A cracked game or \"sponsor brief\" that does nothing when opened.", "Don't run files from strangers. Reset passwords from a clean device."),
  t("credential-stuffing", "Credential stuffing", "attack", "Trying passwords leaked from one site on lots of others.", "A shopping site leak opens your email because you reused the password.", "Use a different password for every account."),
  t("clickfix", "ClickFix", "attack", "A fake error or \"prove you're human\" page that has you paste a command into your computer.", "\"Press Windows + R, then Ctrl + V, then Enter.\"", "No real website needs this. Close the page."),
  t("consent-phishing", "Consent phishing", "attack", "Asking you to approve an app's access to your account instead of stealing your password.", "\"PDF Viewer wants to read and send your email.\"", "Read the permissions. Remove apps you don't recognise."),
  t("deepfake", "Deepfake", "attack", "AI-made audio or video that copies a real person.", "A voice note that sounds like your brother asking for cash.", "Agree a family code word and call back on the usual number."),
  t("malware", "Malware", "attack", "Any software built to do harm. Viruses, spyware and ransomware are all types.", "A \"free converter\" that installs something extra.", "Install from official stores and keep updates on."),
  t("ransomware", "Ransomware", "attack", "Malware that locks your files and demands payment to unlock them.", "Every document renamed, with a note asking for Bitcoin.", "Keep a backup that isn't always plugged in."),

  // Your defences
  t("2fa", "Two-factor authentication", "defence", "A second check after your password. You'll also see 2FA, MFA or two-step verification.", "Password first, then a code from your phone.", "Turn it on for email first. Your inbox can reset everything else."),
  t("sms-code", "Text message code", "defence", "A one-time code sent by text. Better than nothing, but it can be phished or lost to a SIM swap.", "\"482 913 is your sign-in code.\"", "Use it if it's the only option, and upgrade when you can."),
  t("authenticator-app", "Authenticator app", "defence", "An app that makes a new code every 30 seconds on your own device, with no signal needed.", "Google Authenticator, Microsoft Authenticator or 2FAS.", "Safer than text codes. You can still be tricked into typing one on a fake site."),
  t("number-matching", "Number matching", "defence", "A sign-in prompt that makes you type the number shown on screen, not just tap yes.", "\"Enter 47 to approve this sign-in.\"", "If you didn't start the sign-in, there is no number to enter. Tap no."),
  t("passkey", "Passkey", "defence", "A sign-in that replaces your password. Your device proves it's you with a face, fingerprint or PIN.", "Signing in to Google with Face ID and no password.", "Choose it wherever it's offered. It won't work on a fake site."),
  t("security-key", "Security key", "defence", "A small physical key you plug in or tap to sign in.", "A YubiKey on your keyring.", "Best for high-risk accounts. Buy two and keep one somewhere safe."),
  t("password-manager", "Password manager", "defence", "An app that creates and remembers a different password for every site.", "Bitwarden, 1Password, or the one in your phone or browser.", "If it won't fill in, check the address. You may be on a fake site."),
  t("three-words", "Three random words", "defence", "A strong password you can remember, made from three unrelated words.", "A mix like otter, ladder and Tuesday.", "Use it for the few passwords you must type, such as your email."),
  t("recovery-codes", "Recovery codes", "defence", "One-time backup codes for when you lose your phone.", "Ten codes shown once, when you turn on 2FA.", "Print them or save them in your password manager."),
  t("biometrics", "Biometrics", "defence", "Unlocking with your face or fingerprint. With passkeys, the scan stays on your device.", "Touch ID on a laptop.", "Keep a strong device PIN too, because it's the fallback."),
  t("second-channel", "Second channel check", "defence", "Confirming a request a different way from how it reached you.", "An email asks for money, so you phone the person.", "Use a number you already had, never one from the message."),
  t("updates", "Software updates", "defence", "Fixes for security holes that attackers already know about.", "\"Restart to update\" on your phone.", "Turn on automatic updates."),
  t("backup", "Backup", "defence", "A spare copy of your files kept somewhere else.", "An external drive you unplug afterwards.", "Test that you can restore from it."),

  // How it works
  t("domain", "Domain", "tech", "The part of an address that somebody owns, such as plymouth.ac.uk.", "In https://www.gov.uk/tax the domain is gov.uk.", "This is the part that tells you who you're dealing with."),
  t("subdomain", "Subdomain", "tech", "Anything in front of the domain. The owner can write whatever they like there.", "\"mail\" in mail.google.com", "Ignore it when you decide who owns a site."),
  t("https", "HTTPS padlock", "tech", "Shows the connection is encrypted. It doesn't show that the site is honest.", "Most phishing sites use HTTPS too.", "Check the domain, not the padlock."),
  t("url-shortener", "Short link", "tech", "A service that hides a long address behind a short one.", "bit.ly/3xYz", "Use a link preview tool, or go to the site yourself."),
  t("email-auth", "SPF, DKIM and DMARC", "tech", "Three checks that help mail services spot forged senders.", "A failed check often sends mail to junk.", "Look in junk with suspicion. A pass doesn't make a message safe."),
  t("encryption", "Encryption", "tech", "Scrambling data so only someone with the key can read it.", "WhatsApp messages between two phones.", "Turn on a passcode so your phone's storage is protected."),
  t("hashing", "Hashing", "tech", "Turning a password into a fingerprint that can't easily be reversed.", "A good site stores the hash, never your password.", "If a site can email you your old password, leave it."),
  t("session-cookie", "Session cookie", "tech", "A small file that keeps you signed in between visits.", "Opening your inbox without a login.", "Sign out on shared computers."),
  t("vpn", "VPN", "tech", "A private tunnel between your device and another network.", "Reaching university files from home.", "It hides traffic on public Wi-Fi. It doesn't stop phishing."),
  t("data-breach", "Data breach", "tech", "When information a company holds is stolen or exposed.", "Your email turns up in a leaked customer list.", "Check haveibeenpwned.com and change that password."),
  t("zero-day", "Zero-day", "tech", "A security hole that is attacked before a fix exists.", "An emergency phone update marked \"actively exploited\".", "Install urgent updates the same day."),
]

export const termById = new Map(TERMS.map((x) => [x.id, x]))

/** What makes a genuine message look genuine. Used to annotate safe messages. */
export const GOOD_SIGNS: Record<string, string> = {
  "own-domain": "The real domain",
  "no-link": "Sends you to the app or site, not a link",
  "no-ask": "Asks for nothing private",
  "no-rush": "No pressure to act",
  "second-route": "Gives you another way to check",
  "known-detail": "Matches something you already know",
  "sim-swap-warning": "A warning worth acting on",
}

export const flagLabel = (id: string) => termById.get(id)?.term ?? GOOD_SIGNS[id] ?? id
