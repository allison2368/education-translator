import { GraduationCap } from "lucide-react";

export default function Header() {
  return (
    <header className="text-center space-y-4">
      <div className="inline-flex items-center justify-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-sm font-medium text-sky-700 shadow-sm border border-sky-100">
        <GraduationCap className="h-4 w-4" />
        AI-powered learning
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
        Explain It Like
        <span className="block bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
          I&apos;m in 5th Grade
        </span>
      </h1>
      <p className="max-w-xl mx-auto text-lg text-slate-600 leading-relaxed">
        Type any topic and get a simple breakdown with real-world analogies —
        explained the way a great teacher would for a curious 10-year-old.
      </p>
    </header>
  );
}
