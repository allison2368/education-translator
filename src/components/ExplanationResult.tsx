"use client";

import { motion } from "framer-motion";
import { BookOpen, Copy, Check, Lightbulb, Sparkles } from "lucide-react";
import { useState } from "react";

interface ExplanationResultProps {
  content: string;
  topic: string;
  onClear: () => void;
}

function renderMarkdown(content: string) {
  const sections = content.split(/(?=^## )/m).filter(Boolean);

  return sections.map((section, index) => {
    const lines = section.trim().split("\n");
    const heading = lines[0]?.replace(/^##\s*/, "") ?? "";
    const body = lines.slice(1).join("\n").trim();

    const icon =
      heading.toLowerCase().includes("analog") ? (
        <Lightbulb className="h-5 w-5 text-amber-500" />
      ) : heading.toLowerCase().includes("fun") ? (
        <Sparkles className="h-5 w-5 text-violet-500" />
      ) : (
        <BookOpen className="h-5 w-5 text-sky-500" />
      );

    return (
      <motion.section
        key={heading}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08, duration: 0.35 }}
        className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm"
      >
        <div className="mb-3 flex items-center gap-2">
          {icon}
          <h3 className="text-lg font-semibold text-slate-800">{heading}</h3>
        </div>
        <div className="prose-explanation whitespace-pre-wrap text-slate-600 leading-relaxed">
          {formatBody(body)}
        </div>
      </motion.section>
    );
  });
}

function formatBody(body: string) {
  return body.split("\n").map((line, i) => {
    const boldMatch = line.match(/^\*\*(.+?)\*\*\s*$/);
    if (boldMatch) {
      return (
        <p key={i} className="mt-3 font-semibold text-slate-800 first:mt-0">
          {boldMatch[1]}
        </p>
      );
    }
    if (/^\d+\.\s/.test(line)) {
      return (
        <p key={i} className="ml-1 pl-3 border-l-2 border-sky-200 my-2">
          {line}
        </p>
      );
    }
    if (line.trim() === "") return <br key={i} />;
    return <p key={i} className="my-1.5">{line}</p>;
  });
}

export default function ExplanationResult({
  content,
  topic,
  onClear,
}: ExplanationResultProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          Explaining:{" "}
          <span className="font-medium text-slate-700">&ldquo;{topic}&rdquo;</span>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-sky-300 hover:text-sky-700"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onClear}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300"
          >
            New topic
          </button>
        </div>
      </div>

      <div className="space-y-4">{renderMarkdown(content)}</div>
    </motion.div>
  );
}
