import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SimpleSpeak AI — Understand difficult text instantly",
  description:
    "SimpleSpeak AI turns confusing text into clear explanations, summaries, translations, checklists, and read-aloud support.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
