"use client";

import { useMemo, useState } from "react";
import ModeSelector from "@/components/ModeSelector";
import LanguageSelector from "@/components/LanguageSelector";
import OutputCard from "@/components/OutputCard";
import { SAMPLE_TEXTS } from "@/lib/samples";
import {
  Language,
  MAX_TEXT_LENGTH,
  Mode,
  SimplifyResult,
} from "@/lib/types";

export default function Home() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<Mode>("eli10");
  const [language, setLanguage] = useState<Language>("Spanish");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SimplifyResult | null>(null);

  const charCount = text.length;
  const isOverLimit = charCount > MAX_TEXT_LENGTH;
  const counterClass = isOverLimit
    ? "text-red-600"
    : charCount > MAX_TEXT_LENGTH * 0.9
    ? "text-amber-600"
    : "text-slate-500";

  const handleSample = (key: keyof typeof SAMPLE_TEXTS) => {
    setText(SAMPLE_TEXTS[key].text);
    setError(null);
    setResult(null);
  };

  const handleSubmit = async () => {
    setError(null);

    if (text.trim().length === 0) {
      setError("Please paste some text before simplifying.");
      return;
    }

    if (text.length > MAX_TEXT_LENGTH) {
      setError(
        `Your text is too long (${text.length} characters). Please shorten it to ${MAX_TEXT_LENGTH} characters or fewer.`
      );
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/simplify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, mode, language }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Something went wrong. Please try again.");
        return;
      }

      setResult(data as SimplifyResult);
    } catch {
      setError(
        "Couldn't reach the server. Check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const resultSections = useMemo(() => {
    if (!result) return [];

    const sections: {
      key: string;
      title: string;
      speechText: string;
      copyText: string;
      body: React.ReactNode;
    }[] = [];

    if (result.translatedText?.trim()) {
      sections.push({
        key: "translation",
        title: "Translation",
        speechText: result.translatedText,
        copyText: result.translatedText,
        body: <p className="whitespace-pre-line">{result.translatedText}</p>,
      });
    }

    if (result.simpleExplanation?.trim()) {
      sections.push({
        key: "simpleExplanation",
        title: "Simple Explanation",
        speechText: result.simpleExplanation,
        copyText: result.simpleExplanation,
        body: (
          <p className="whitespace-pre-line">{result.simpleExplanation}</p>
        ),
      });
    }

    if (result.summary?.trim()) {
      sections.push({
        key: "summary",
        title: "Summary",
        speechText: result.summary,
        copyText: result.summary,
        body: <p className="whitespace-pre-line">{result.summary}</p>,
      });
    }

    if (result.checklist?.length > 0) {
      sections.push({
        key: "checklist",
        title: "Checklist",
        speechText: result.checklist.join(". "),
        copyText: result.checklist.map((item) => `- ${item}`).join("\n"),
        body: (
          <ul className="list-disc space-y-1.5 pl-5">
            {result.checklist.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        ),
      });
    }

    if (result.keyTerms?.length > 0) {
      sections.push({
        key: "keyTerms",
        title: "Key Terms",
        speechText: result.keyTerms
          .map((kt) => `${kt.term}: ${kt.meaning}`)
          .join(". "),
        copyText: result.keyTerms
          .map((kt) => `${kt.term}: ${kt.meaning}`)
          .join("\n"),
        body: (
          <dl className="space-y-3">
            {result.keyTerms.map((kt, i) => (
              <div key={i}>
                <dt className="font-semibold text-slate-900">{kt.term}</dt>
                <dd className="text-slate-700">{kt.meaning}</dd>
              </div>
            ))}
          </dl>
        ),
      });
    }

    if (result.accessibilityNotes?.trim()) {
      sections.push({
        key: "accessibilityNotes",
        title: "Accessibility Notes",
        speechText: result.accessibilityNotes,
        copyText: result.accessibilityNotes,
        body: (
          <p className="whitespace-pre-line">{result.accessibilityNotes}</p>
        ),
      });
    }

    return sections;
  }, [result]);

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-16 px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            </svg>
          </div>
          <span className="text-lg font-bold text-slate-900">
            SimpleSpeak AI
          </span>
        </div>
        <a
          href="#tool"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          Try it now
        </a>
      </header>

      <section className="text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Understand difficult text instantly.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
          SimpleSpeak AI turns confusing text into clear explanations,
          summaries, translations, checklists, and read-aloud support.
        </p>
      </section>

      <section
        id="tool"
        className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-5">
            <div>
              <label
                htmlFor="input-text"
                className="mb-2 block text-sm font-semibold text-slate-800"
              >
                Paste your confusing text
              </label>
              <textarea
                id="input-text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste a school notice, medical instruction, legal paragraph, job posting, or anything else that's hard to understand..."
                rows={10}
                className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              />
              <div className="mt-1.5 flex items-center justify-between text-xs">
                <span className={counterClass}>
                  {charCount} / {MAX_TEXT_LENGTH} characters
                </span>
                {isOverLimit && (
                  <span className="font-medium text-red-600">
                    Text is too long
                  </span>
                )}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-slate-800">
                Try an example
              </p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(SAMPLE_TEXTS).map(([key, sample]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() =>
                      handleSample(key as keyof typeof SAMPLE_TEXTS)
                    }
                    className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-brand-300 hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <ModeSelector value={mode} onChange={setMode} />

            {mode === "translate" && (
              <LanguageSelector value={language} onChange={setLanguage} />
            )}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              {loading ? (
                <>
                  <svg
                    className="h-5 w-5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4Z"
                    />
                  </svg>
                  Simplifying...
                </>
              ) : (
                "Simplify Text"
              )}
            </button>

            <div aria-live="polite" className="min-h-[1.5rem]">
              {loading && (
                <p className="text-sm text-slate-500">
                  SimpleSpeak AI is reading your text and generating a clear
                  version now.
                </p>
              )}
            </div>

            <div aria-live="assertive">
              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {result && resultSections.length > 0 && (
        <section aria-labelledby="results-heading" className="flex flex-col gap-5">
          <h2
            id="results-heading"
            className="text-2xl font-bold text-slate-900"
          >
            {result.title || "Your simplified result"}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {resultSections.map((section) => (
              <OutputCard
                key={section.key}
                title={section.title}
                speechText={section.speechText}
                copyText={section.copyText}
              >
                {section.body}
              </OutputCard>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-3xl bg-brand-50 p-6 sm:p-10">
        <h2 className="text-2xl font-bold text-slate-900">
          Why this matters
        </h2>
        <p className="mt-3 max-w-3xl text-slate-700">
          Many people are blocked from information because important text is
          written in complex, technical, or unfamiliar language. SimpleSpeak
          AI helps make school notices, medical instructions, legal text, job
          posts, and government information easier to understand.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600 sm:p-6">
        <p>
          <span className="font-semibold text-slate-800">Disclaimer: </span>
          SimpleSpeak AI helps explain and simplify text. It does not replace
          professional medical, legal, financial, or official advice.
        </p>
      </section>

      <footer className="text-center text-sm text-slate-500">
        Built for CTRL-V Hackathon: Build. Innovate. Access.
      </footer>
    </main>
  );
}
