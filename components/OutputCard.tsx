"use client";

import CopyButton from "./CopyButton";
import ReadAloudButton from "./ReadAloudButton";

interface OutputCardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  speechText: string;
  copyText: string;
}

export default function OutputCard({
  title,
  icon,
  children,
  speechText,
  copyText,
}: OutputCardProps) {
  return (
    <section
      aria-labelledby={`card-${title}`}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3
          id={`card-${title}`}
          className="flex items-center gap-2 text-base font-semibold text-slate-900"
        >
          {icon}
          {title}
        </h3>
        <div className="flex flex-shrink-0 items-center gap-2">
          <ReadAloudButton text={speechText} />
          <CopyButton text={copyText} />
        </div>
      </div>
      <div className="text-sm leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}
