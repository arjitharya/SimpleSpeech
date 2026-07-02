import { SYSTEM_PROMPT, buildUserPrompt } from "./prompts";
import { Language, Mode, SimplifyResult } from "./types";

const EMPTY_RESULT: SimplifyResult = {
  title: "",
  simpleExplanation: "",
  summary: "",
  checklist: [],
  keyTerms: [],
  translatedText: "",
  accessibilityNotes: "",
};

export async function simplifyText(
  text: string,
  mode: Mode,
  language?: Language
): Promise<SimplifyResult> {
  const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;

  if (!apiKey) {
    throw new Error(
      "Missing Groq API key. Set NEXT_PUBLIC_GROQ_API_KEY when building the site."
    );
  }

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(text, mode, language) },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Groq request failed with status ${res.status}`);
  }

  const completion = await res.json();
  const raw = completion.choices?.[0]?.message?.content;

  if (!raw) {
    throw new Error("Empty response from AI model.");
  }

  const parsed = JSON.parse(raw) as Partial<SimplifyResult>;

  return {
    ...EMPTY_RESULT,
    ...parsed,
    checklist: Array.isArray(parsed.checklist) ? parsed.checklist : [],
    keyTerms: Array.isArray(parsed.keyTerms) ? parsed.keyTerms : [],
  };
}
