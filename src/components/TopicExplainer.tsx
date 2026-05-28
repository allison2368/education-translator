"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, GraduationCap, ArrowRight } from "lucide-react";
import ExplanationResult from "@/components/ExplanationResult";
import { trackEvent } from "@/lib/analytics";

const EXAMPLE_TOPICS = [
  "How does photosynthesis work?",
  "What is gravity?",
  "How do computers store information?",
  "Why is the sky blue?",
];

export default function TopicExplainer() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [activeTopic, setActiveTopic] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleExplain = async (topicOverride?: string) => {
    const value = (topicOverride ?? topic).trim();
    if (!value) return;

    setIsLoading(true);
    setError("");
    setExplanation("");

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: value }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong");
      }

      setExplanation(data.content);
      setActiveTopic(value);
      trackEvent("explanation_generated", { topic_length: value.length });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to generate explanation";
      setError(message);
      trackEvent("explanation_error", { message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setExplanation("");
    setActiveTopic("");
    setTopic("");
    setError("");
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8">
      <AnimatePresence mode="wait">
        {!explanation ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-3xl border border-white/60 bg-white/80 p-6 sm:p-8 shadow-xl shadow-sky-100/50 backdrop-blur-md"
          >
            <label
              htmlFor="topic"
              className="block text-sm font-medium text-slate-600 mb-2"
            >
              What do you want to understand?
            </label>
            <textarea
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                  e.preventDefault();
                  handleExplain();
                }
              }}
              placeholder="Type any topic — science, history, tech, anything..."
              rows={4}
              maxLength={500}
              className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-slate-800 placeholder:text-slate-400 transition focus:border-sky-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
            <p className="mt-1 text-right text-xs text-slate-400">
              {topic.length}/500
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {EXAMPLE_TOPICS.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    setTopic(example);
                    handleExplain(example);
                  }}
                  disabled={isLoading}
                  className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 transition hover:bg-sky-100 disabled:opacity-50"
                >
                  {example}
                </button>
              ))}
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={() => handleExplain()}
              disabled={!topic.trim() || isLoading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-sky-200/60 transition hover:from-sky-600 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Making it simple...
                </>
              ) : (
                <>
                  <GraduationCap className="h-5 w-5" />
                  Explain like I&apos;m in 5th grade
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
            <p className="mt-2 text-center text-xs text-slate-400">
              Press ⌘/Ctrl + Enter to submit
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <ExplanationResult
              content={explanation}
              topic={activeTopic}
              onClear={handleClear}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
