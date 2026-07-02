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
- OpenAI Node SDK (used server-side only, in `app/api/simplify/route.ts`)
- Browser SpeechSynthesis API and Clipboard API

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up your OpenAI API key

Copy the example env file and add your own key:

```bash
cp .env.local.example .env.local
```

Then open `.env.local` and set:

```
OPENAI_API_KEY=sk-...your real key...
```

You can create an API key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys). The key is only ever read on the server inside `app/api/simplify/route.ts` — it is never exposed to the browser. `.env.local` is gitignored, so your key won't be committed.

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

## Project structure

```
app/
  api/simplify/route.ts   # POST endpoint that calls OpenAI and returns structured JSON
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
  prompts.ts               # system + per-mode prompt instructions sent to OpenAI
  samples.ts                # example text used by the demo buttons
  types.ts                  # shared TypeScript types
```

## Customizing

- **AI prompt behavior**: edit `lib/prompts.ts`.
- **API/response schema/model**: edit `app/api/simplify/route.ts`.
- **Page copy (hero, "Why this matters", disclaimer, footer)**: edit `app/page.tsx`.
- **Example/demo texts**: edit `lib/samples.ts`.
- **Modes or supported languages**: edit `lib/types.ts` (and add matching prompt instructions in `lib/prompts.ts`).
- **Colors/styling**: edit `tailwind.config.ts` and `app/globals.css`.

## Disclaimer

SimpleSpeak AI helps explain and simplify text. It does not replace professional medical, legal, financial, or official advice.
