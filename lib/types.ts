export type Mode =
  | "eli10"
  | "summarize"
  | "translate"
  | "checklist"
  | "keyTerms"
  | "dyslexiaFriendly";

export type Language =
  | "English"
  | "Spanish"
  | "Japanese"
  | "French"
  | "Korean"
  | "Chinese";

export interface KeyTerm {
  term: string;
  meaning: string;
}

export interface SimplifyResult {
  title: string;
  simpleExplanation: string;
  summary: string;
  checklist: string[];
  keyTerms: KeyTerm[];
  translatedText: string;
  accessibilityNotes: string;
}

export interface SimplifyRequest {
  text: string;
  mode: Mode;
  language?: Language;
}

export interface SimplifyErrorResponse {
  error: string;
}

export const MODE_LABELS: Record<Mode, string> = {
  eli10: "Explain Like I'm 10",
  summarize: "Summarize",
  translate: "Translate",
  checklist: "Turn into Checklist",
  keyTerms: "Explain Key Terms",
  dyslexiaFriendly: "Dyslexia-Friendly Format",
};

export const LANGUAGES: Language[] = [
  "English",
  "Spanish",
  "Japanese",
  "French",
  "Korean",
  "Chinese",
];

export const MAX_TEXT_LENGTH = 6000;
