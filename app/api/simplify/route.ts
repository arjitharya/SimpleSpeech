import { NextResponse } from "next/server";
import OpenAI from "openai";
import { SYSTEM_PROMPT, buildUserPrompt } from "@/lib/prompts";
import { MAX_TEXT_LENGTH, Mode, SimplifyResult } from "@/lib/types";

const VALID_MODES: Mode[] = [
  "eli10",
  "summarize",
  "translate",
  "checklist",
  "keyTerms",
  "dyslexiaFriendly",
];

const EMPTY_RESULT: SimplifyResult = {
  title: "",
  simpleExplanation: "",
  summary: "",
  checklist: [],
  keyTerms: [],
  translatedText: "",
  accessibilityNotes: "",
};

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json(
      { error: "Request body must be a JSON object." },
      { status: 400 }
    );
  }

  const { text, mode, language } = body as Record<string, unknown>;

  if (typeof text !== "string" || text.trim().length === 0) {
    return NextResponse.json(
      { error: "Please paste some text before submitting." },
      { status: 400 }
    );
  }

  if (typeof mode !== "string" || !VALID_MODES.includes(mode as Mode)) {
    return NextResponse.json(
      { error: "Please choose a valid mode." },
      { status: 400 }
    );
  }

  if (text.length > MAX_TEXT_LENGTH) {
    return NextResponse.json(
      {
        error: `Text is too long. Please shorten it to ${MAX_TEXT_LENGTH} characters or fewer (currently ${text.length}).`,
      },
      { status: 400 }
    );
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      {
        error:
          "The server is missing an OpenAI API key. Set OPENAI_API_KEY in your environment.",
      },
      { status: 500 }
    );
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: buildUserPrompt(
            text,
            mode as Mode,
            typeof language === "string" ? language : undefined
          ),
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) {
      throw new Error("Empty response from AI model.");
    }

    const parsed = JSON.parse(raw) as Partial<SimplifyResult>;

    const result: SimplifyResult = {
      ...EMPTY_RESULT,
      ...parsed,
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : [],
      keyTerms: Array.isArray(parsed.keyTerms) ? parsed.keyTerms : [],
    };

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("SimplifyText API error:", err);
    return NextResponse.json(
      {
        error:
          "Something went wrong while generating your result. Please try again in a moment.",
      },
      { status: 502 }
    );
  }
}
