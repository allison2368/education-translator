import Header from "@/components/Header";
import TopicExplainer from "@/components/TopicExplainer";

export default function Home() {
  return (
    <main className="flex-1">
      <div className="relative min-h-screen overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden
        >
          <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="absolute top-1/3 right-0 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-amber-100/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-5xl px-4 py-12 sm:py-20">
          <Header />
          <div className="mt-12">
            <TopicExplainer />
          </div>
        </div>

        <footer className="border-t border-slate-200/60 bg-white/50 py-6 text-center text-sm text-slate-500">
          Built with OpenAI · Explanations for curious minds
        </footer>
      </div>
    </main>
  );
}
