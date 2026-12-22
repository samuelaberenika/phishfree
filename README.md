<p align="center">
  <img src="docs/logo.png" width="112" alt="PhishFree logo: a crossed-out fish">
</p>

<h1 align="center">PhishFree</h1>

<p align="center">
  <strong>Spot the hook before you bite.</strong><br>
  Practise on realistic scam messages, then see the exact words that gave them away.
</p>

<p align="center">
  <a href="https://phishfree-delta.vercel.app"><strong>Open the site</strong></a>
  <img src="https://img.shields.io/github/actions/workflow/status/samuelaberenika/phishfree/ci.yml?branch=main&label=CI" alt="CI status">
  <img src="https://img.shields.io/badge/messages-105-1e1e1b?logoSize=auto" alt="105 practice messages">
  <img src="https://img.shields.io/badge/terms-57-1e1e1b?logoSize=auto" alt="57 guide terms">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_19-1e1e1b?logo=react&logoColor=edeade" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-1e1e1b?logo=typescript&logoColor=edeade" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-1e1e1b?logo=tailwindcss&logoColor=edeade" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/shadcn%2Fui-1e1e1b?logo=shadcnui&logoColor=edeade" alt="shadcn/ui">
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/home-dark.png">
  <img src="docs/screenshots/home.png" alt="PhishFree home page with a message to judge">
</picture>

## What you can do

| | |
|---|---|
| <img src="docs/screenshots/round.png" width="460" alt="A practice round"> | **Judge a message.** 105 emails, texts and WhatsApp chats across seven topics and three levels. Use "Check link" to see where a button really goes. |
| <img src="docs/screenshots/clues.png" width="460" alt="Clues highlighted in a message"> | **See the clues.** After you answer, the giveaways are highlighted and explained in plain English. |
| <img src="docs/screenshots/guide.png" width="460" alt="The field guide"> | **Learn the terms.** Search the field guide, take the term quiz, or paste an address to find out who owns it. |
| <img src="docs/screenshots/sign-in.png" width="460" alt="Sign-in methods compared"> | **Sign in more safely.** Compare passwords, text codes, authenticator apps, passkeys and security keys against five attacks. |

<details>
<summary><strong>Results page and mobile</strong></summary>
<br>
<img src="docs/screenshots/results.png" width="70%" alt="Results page"> <img src="docs/screenshots/mobile.png" width="26%" alt="A round on a phone">
</details>

## What's inside

- **105 messages** across seven topics and three levels, from obvious ones to ones that only give themselves away in the details.
- **57 terms** in the field guide, with a quiz and a lookup that finds the domain inside an address.
- **A link checker** that shows where a button really goes, so a familiar brand name proves nothing.
- **A sign-in comparison** that tests passwords, text codes, authenticator apps, passkeys and security keys against five attacks.

## Run it

```bash
git clone https://github.com/samuelaberenika/phishfree.git
cd phishfree
npm install
npm run dev
```

`npm test` checks the messages, scoring and address reader. `npm run build` writes the site to `dist/`.

**Docker:**

```bash
docker build -t phishfree .
docker run -p 8080:80 phishfree
```

The site is then on <http://localhost:8080>.

**CI:** the GitHub Actions workflow runs the type check, the tests, the production build and a Docker build on every push and pull request.

## How it's organised

```text
src/
  data/messages.json   every message, its answer and its clues
  data/glossary.ts     field guide terms
  lib/game.ts          rounds and scoring
  lib/address.ts       finds the domain inside an address
  pages/               home, practice, guide, sign-in
  components/          message view, verdict, shadcn/ui parts
```

**Add a message:** add an entry to `src/data/messages.json`. Write links as `[[label|address]]`. Each clue in `flags` pairs exact text from the message with a glossary id, and the tests fail if either doesn't exist.

## Privacy

There is no account, server or tracking. Your best score, theme and checklist stay in your browser.

## Credits

- Components from [shadcn/ui](https://ui.shadcn.com), icons from [Hugeicons](https://hugeicons.com)
- Sliding highlight adapted from [Motion Primitives](https://motion-primitives.com), also listed on [21st.dev](https://21st.dev)
- People illustrations from [Humaaans](https://www.humaaans.com) by Pablo Stanley, CC0
- Logo made with [LogoFast](https://logofa.st) from a [Lucide](https://lucide.dev) icon
- Archivo and JetBrains Mono, both under the Open Font License
- Reporting and passkey advice from the [NCSC](https://www.ncsc.gov.uk) and [GOV.UK](https://www.gov.uk/report-suspicious-emails-websites-phishing)

Built by [Samuel Aberenika](https://github.com/samuelaberenika), University of Plymouth. It began as a COMP1004 project in plain HTML, CSS and JavaScript. Every message is a training example, and the brands named have no link to this project.
