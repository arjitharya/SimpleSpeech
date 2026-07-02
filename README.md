# SimpleSpeak AI

SimpleSpeak AI turns difficult text into accessible, easy-to-understand formats: simple explanations, summaries, checklists, translations, key terms, and read-aloud output.

Built for the **CTRL-V Hackathon: Build. Innovate. Access.**

## Features

- Paste any confusing text (school notices, medical instructions, legal paragraphs, job postings, etc.)
- Choose a mode: Explain Like I'm 10, Summarize, Translate, Turn into Checklist, Explain Key Terms, or Dyslexia-Friendly Format
- Translate mode supports English, Spanish, Japanese, French, Korean, and Chinese
- Read results aloud with the browser's SpeechSynthesis API
- Copy any result card to your clipboard
- Built-in example texts to try the app instantly

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Static export (no server) that calls Groq's free OpenAI-compatible API directly from the browser, in `lib/groq.ts`
- Browser SpeechSynthesis API and Clipboard API

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up your Groq API key

This app uses [Groq](https://console.groq.com/keys) for free, fast LLM inference (Llama 3.3 70B), via an OpenAI-compatible endpoint.

Copy the example env file and add your own key:

```bash
cp .env.local.example .env.local
```

Then open `.env.local` and set:

```
NEXT_PUBLIC_GROQ_API_KEY=gsk_...your real key...
```

You can create a free API key at [console.groq.com/keys](https://console.groq.com/keys) (no payment info required).

**Security note:** this app is a static site (no server), built for easy deployment on GitHub Pages. That means `NEXT_PUBLIC_GROQ_API_KEY` is compiled directly into the client-side JavaScript bundle and is visible to anyone who inspects the page — the `NEXT_PUBLIC_` prefix is what tells Next.js to expose it to the browser. This is fine for a hackathon demo with a free-tier key (worst case: someone else uses your free quota), but don't reuse a paid/production key here. `.env.local` itself is gitignored, so the key won't be committed to source, but it will still end up in the deployed bundle.

### 3. Run the app locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

- Paste some text, or click one of the example buttons (School Notice, Medical Instruction, Job Posting) to fill the text area with demo content.
- Choose a mode. If you choose **Translate**, a language dropdown will appear.
- Click **Simplify Text** and wait for the result cards to appear.
- Each result card has a **Copy** button and a **Read Aloud** button.

### Other scripts

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint     # lint the project
```

## Deploying (get a public link via GitHub Pages)

This app is a static export, built to be hosted for free on GitHub Pages.

1. Push this repo to GitHub (if it isn't already).
2. In the repo, go to **Settings → Secrets and variables → Actions → New repository secret**, and add:
   - Name: `NEXT_PUBLIC_GROQ_API_KEY`
   - Value: your Groq key from [console.groq.com/keys](https://console.groq.com/keys)
3. Go to **Settings → Pages**, and under "Build and deployment", set **Source** to **GitHub Actions**.
4. Push to `main` (or run the workflow manually from the **Actions** tab). The included [.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds the static site and deploys it.
5. Once the workflow finishes, your live URL will be `https://<your-username>.github.io/SimpleSpeech/` (also shown under **Settings → Pages** and in the workflow run summary).

Since this is a static site, your Groq key ships inside the public JS bundle (see the security note above) — only use a free-tier key here, never a paid/production one.

## Project structure

```
app/
  globals.css
  layout.tsx
  page.tsx                 # main client-side UI
components/
  ModeSelector.tsx
  LanguageSelector.tsx
  OutputCard.tsx
  CopyButton.tsx
  ReadAloudButton.tsx
lib/
  groq.ts                   # calls Groq's OpenAI-compatible API directly from the browser
  prompts.ts               # system + per-mode prompt instructions sent to the model
  samples.ts                # example text used by the demo buttons
  types.ts                  # shared TypeScript types
.github/workflows/deploy.yml  # builds the static export and deploys it to GitHub Pages
```

## Customizing

- **AI prompt behavior**: edit `lib/prompts.ts`.
- **API/response schema/model**: edit `lib/groq.ts`.
- **Page copy (hero, "Why this matters", disclaimer, footer)**: edit `app/page.tsx`.
- **Example/demo texts**: edit `lib/samples.ts`.
- **Modes or supported languages**: edit `lib/types.ts` (and add matching prompt instructions in `lib/prompts.ts`).
- **Colors/styling**: edit `tailwind.config.ts` and `app/globals.css`.

## Disclaimer

SimpleSpeak AI helps explain and simplify text. It does not replace professional medical, legal, financial, or official advice.
