import Link from "next/link";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { WRITEHUMANLY_POINTS, COLLAB_PROJECTS } from "@/components/EngineeringSection";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-eng" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-eng-mono" });

export const metadata = {
  title: "Engineering | Marzuk Haider Chowdhury",
  description:
    "Applied AI engineer. WriteHumanly, a production LLM SaaS built solo, Otto, an open-source browser agent with guardrails and an eval suite, Pyxi, a desktop AI companion, SolomindLM, an AI research platform, and the RaidWorthy clip engine.",
  openGraph: {
    type: "website",
    siteName: "Marzuk Haider Chowdhury | Engineering",
    title: "Marzuk Haider Chowdhury | Applied AI Engineer",
    description:
      "WriteHumanly, a production LLM SaaS I built solo with fact checks, ground-truth evals and QLoRA fine-tuning, plus Otto, an open-source browser agent with guardrails and an eval suite.",
    url: "https://marzuk-portfolio.vercel.app/engineering",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marzuk Haider Chowdhury | Applied AI Engineer",
    description: "WriteHumanly, a production LLM SaaS built solo: multi-model pipeline, fact checks, evals and fine-tuning.",
  },
};

const STATS = [
  { value: "1,265", label: "commits in six months" },
  { value: "~62K", label: "lines of TypeScript" },
  { value: "290+", label: "regression tests" },
  { value: "47-61%", label: "scorer agreement I uncovered" },
  { value: "65.6→20.6%", label: "detector score after QLoRA" },
  { value: "94-97%", label: "of cost traced to one vendor" },
];

const PIPELINE = [
  { step: "01", name: "Generate", note: "N candidates across several models" },
  { step: "02", name: "Fact gate", note: "reject any changed number, name or amount" },
  { step: "03", name: "Rank", note: "cheap local scoring" },
  { step: "04", name: "Verify", note: "one real detector call" },
  { step: "05", name: "Repair", note: "fix only the flagged sentences" },
  { step: "06", name: "Ship", note: "or fall back to a verified result" },
];

const OTTO_LOOP = [
  { step: "01", name: "Plan", note: "break the goal into steps" },
  { step: "02", name: "Observe", note: "index the page and mark every element" },
  { step: "03", name: "Decide", note: "one model call picks the next actions" },
  { step: "04", name: "Act", note: "guardrails, approvals, fallback clicks" },
  { step: "05", name: "Replan", note: "when stuck or looping" },
  { step: "06", name: "Finish", note: "results, replay and a cost report" },
];

const OTTO_POINTS = [
  "Screen-aware browser agent that does real multi-step web tasks and narrates each step as it works",
  "LangGraph state machine (plan, observe, decide, act, replan) driving a real Playwright browser",
  "Sees each page two ways: a DOM index with stable element ids and a matching set-of-marks screenshot",
  "Guardrails enforced in code: domain allowlists at the network layer, no typing into password or card fields, approval before submit, send or pay",
  "Hard budgets on steps, tokens, dollars and time, with a full replayable trajectory and screenshots for every step",
  "Eval suite of 7 deterministic tasks, including a prompt-injection trap, that tracks false-success rate; 39 offline tests",
];

const PYXI_POINTS = [
  "A little firefly beside your cursor that sees the screen (screenshot plus the Windows accessibility tree), talks by voice and points at what you need",
  "3D explanations: the model writes a typed scene spec, never code, and a React Three Fiber renderer brings it to life over the real interface",
  "Hands when you allow it: after an Allow card it drives your real mouse and keyboard, and stops the moment you move the mouse or press Esc",
  "Named agent teammates with handoffs: Scout drives a real browser through Otto, Quill writes, Sketch builds 3D scenes",
  "Bookings that stop at the till: it fills the form, asks before the final click, and never pays; Ghost Walkthroughs replay any browser job as a tutorial",
  "105 offline backend tests and 20 renderer tests, plus 16 everyday requests replayed through the real model",
];

const SOLOMIND_POINTS = [
  "Wrote the prompts behind the Studio features that turn research into reports, flashcards, quizzes, mind maps, infographics and podcast-style audio overviews",
  "Tuned the LLM outputs and the generation pipeline for structure and quality",
  "Worked on source ingestion for PDFs, images, audio and web pages, so uploaded material becomes content the AI can search and cite",
  "Worked on the RAG chat: streaming answers with citations, @mentions of specific sources, multi-step deep research and literature reviews",
  "Chat can pull in external web, academic and news search, and takes voice input",
];

const RAIDWORTHY_POINTS = [
  "Turns a 4 to 5 hour stream VOD into ranked, ready-to-post 9:16 Shorts with titles and captions",
  "Finds moments from loudness, reaction words, speech rate and chat-replay spikes, then Gemini picks the winners and writes hooks",
  "AI reframe: detects the facecam for a split layout, and on IRL streams learns the streamer's face and follows it with smooth pans",
  "Word-by-word animated captions, an AI narrator with ducked stream audio, and dubbing into 10 languages",
  "Long-form AI Producer cuts 2 to 4 minute story videos with jump cuts, chapters and a generated thumbnail",
  "A Gemini safety check reviews every clip for violence, spoilers, copyrighted music and brand safety before approval",
];

const STACK = ["TypeScript", "Node.js", "Next.js", "Convex", "Stripe", "Python", "Playwright", "LangGraph", "RAG", "FFmpeg", "faster-whisper", "Electron", "React Three Fiber", "PyTorch", "Hugging Face PEFT / TRL", "QLoRA", "Vitest", "OpenAI", "Gemini", "Claude Code"];

export default function EngineeringPage() {
  return (
    <div className={`eng ${grotesk.variable} ${mono.variable}`}>
      <div className="eng-grid" aria-hidden />
      <div className="eng-glow" aria-hidden />

      <header className="relative z-10 max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="eng-mono text-xs tracking-[0.2em] text-slate-400 hover:text-white">← ACCOUNTING PORTFOLIO</Link>
        <nav className="flex gap-5 eng-mono text-xs tracking-[0.2em]">
          <a href="#projects" className="text-slate-400 hover:text-white">PROJECTS</a>
          <a href="https://github.com/marzukchowdhury" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white">GITHUB</a>
          <a href="#contact" className="text-slate-400 hover:text-white">CONTACT</a>
        </nav>
      </header>

      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 text-center">
        <p className="eng-mono text-xs md:text-sm tracking-[0.3em] text-[#5eead4]">MARZUK HAIDER CHOWDHURY · APPLIED AI ENGINEER</p>
        <h1 className="eng-title mt-6">
          THE MODEL PROPOSES.<br />
          <span className="eng-title-accent">THE CODE DECIDES.</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-slate-300 text-base md:text-lg">
          I build LLM products people can trust: multi-model pipelines with deterministic checks, evaluations that decide what
          ships, and the full SaaS around them.
        </p>
        <p className="mt-2 eng-mono text-xs text-[#fde68a]">Coquitlam, BC · open work permit · open to roles across Canada</p>
        <div className="mt-10 flex flex-wrap justify-center gap-5">
          <a href="#projects" className="eng-btn eng-btn-primary">VIEW PROJECTS</a>
          <a href="/Marzuk-Haider-Chowdhury-AI-Engineer-Resume.pdf" target="_blank" rel="noopener noreferrer" className="eng-btn eng-btn-secondary">DOWNLOAD RESUME</a>
        </div>
      </section>

      <section className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {STATS.map((s) => (
            <div key={s.label} className="bg-[#0d0d14]/90 p-6">
              <div className="eng-stat">{s.value}</div>
              <div className="eng-mono mt-1 text-[11px] tracking-[0.15em] uppercase text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="relative z-10 max-w-6xl mx-auto px-6 pt-24">
        <p className="eng-mono text-xs tracking-[0.3em] text-[#5eead4]">{"// FEATURED BUILD"}</p>
        <div className="mt-4 eng-card p-6 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="eng-h2">WriteHumanly</h2>
            <span className="eng-mono text-[11px] tracking-[0.2em] text-[#fde68a]">FOUNDER AND AI ENGINEER · 2026 TO PRESENT</span>
          </div>
          <p className="mt-3 max-w-3xl text-slate-300">
            A live, paid LLM SaaS that rewrites AI-generated drafts so they read naturally, without changing the facts. I built
            the product, backend, billing and the LLM system myself.
          </p>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-6 gap-3">
            {PIPELINE.map((p) => (
              <div key={p.step} className="eng-step">
                <div className="eng-mono text-[10px] text-[#5eead4]">{p.step}</div>
                <div className="mt-1 font-bold text-white">{p.name}</div>
                <div className="mt-1 text-xs text-slate-400 leading-snug">{p.note}</div>
              </div>
            ))}
          </div>

          <ul className="mt-8 grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-300">
            {WRITEHUMANLY_POINTS.map((pt) => (
              <li key={pt} className="flex gap-3"><span className="text-[#5eead4]">▹</span><span>{pt}</span></li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="https://www.write-humanly.com" target="_blank" rel="noopener noreferrer" className="eng-btn eng-btn-primary eng-btn-sm">VISIT WRITE-HUMANLY.COM</a>
            <a href="https://github.com/marzukchowdhury/writehumanly-ai" target="_blank" rel="noopener noreferrer" className="eng-btn eng-btn-ghost eng-btn-sm">VIEW THE CODE</a>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-10">
        <div className="eng-card p-6 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="eng-h2">Otto</h2>
            <span className="eng-mono text-[11px] tracking-[0.2em] text-[#fde68a]">OPEN-SOURCE BROWSER AGENT · 2026</span>
          </div>
          <p className="mt-3 max-w-3xl text-slate-300">
            A friendly browser agent: you give it a goal, and it plans, opens a real browser, navigates, reads and fills forms
            while telling you what it is doing. It always asks before anything irreversible.
          </p>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-6 gap-3">
            {OTTO_LOOP.map((p) => (
              <div key={p.step} className="eng-step">
                <div className="eng-mono text-[10px] text-[#5eead4]">{p.step}</div>
                <div className="mt-1 font-bold text-white">{p.name}</div>
                <div className="mt-1 text-xs text-slate-400 leading-snug">{p.note}</div>
              </div>
            ))}
          </div>

          <ul className="mt-8 grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-300">
            {OTTO_POINTS.map((pt) => (
              <li key={pt} className="flex gap-3"><span className="text-[#5eead4]">▹</span><span>{pt}</span></li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Python", "Playwright", "LangGraph", "Claude", "GPT-4o", "Local models", "FastAPI", "SQLite"].map((t) => (
              <span key={t} className="eng-chip">{t}</span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="https://github.com/marzukchowdhury/otto" target="_blank" rel="noopener noreferrer" className="eng-btn eng-btn-primary eng-btn-sm">VIEW OTTO ON GITHUB</a>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-10">
        <div className="eng-card p-6 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="eng-h2">Pyxi</h2>
            <span className="eng-mono text-[11px] tracking-[0.2em] text-[#fde68a]">DESKTOP AI COMPANION · 2026</span>
          </div>
          <p className="mt-3 max-w-3xl text-slate-300">
            A little firefly on your desktop that sees your screen, talks with you, points at things, does the clicking when
            you let it, and explains in 3D. When you ask for real browser work, it hands the job to Otto behind the scenes.
          </p>

          <div className="mt-6 eng-step inline-flex flex-wrap items-center gap-3 text-sm">
            <span className="font-bold text-white">Pyxi</span>
            <span className="eng-mono text-xs text-slate-400">the product</span>
            <span className="text-[#5eead4]">→ delegates browser work to →</span>
            <span className="font-bold text-white">Otto</span>
            <span className="eng-mono text-xs text-slate-400">the engine</span>
          </div>

          <ul className="mt-8 grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-300">
            {PYXI_POINTS.map((pt) => (
              <li key={pt} className="flex gap-3"><span className="text-[#5eead4]">▹</span><span>{pt}</span></li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Electron", "React Three Fiber", "TypeScript", "Python", "LangGraph", "FastAPI", "faster-whisper", "Kokoro TTS", "Claude or Ollama"].map((t) => (
              <span key={t} className="eng-chip">{t}</span>
            ))}
          </div>

          <p className="mt-6 text-xs text-slate-500">
            Windows first. Overlay structure builds on Clicky by Farza (MIT). Verified live on Claude Haiku 5.5 through
            OpenRouter. Ships as a one-click Windows installer with a free beta that needs no API key.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <a href="https://heypyxi.com" target="_blank" rel="noopener noreferrer" className="eng-btn eng-btn-primary eng-btn-sm">VISIT PYXI</a>
            <a href="https://github.com/marzukchowdhury/Pyxi" target="_blank" rel="noopener noreferrer" className="eng-btn eng-btn-ghost eng-btn-sm">VIEW THE CODE</a>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-10">
        <div className="eng-card p-6 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="eng-h2">SolomindLM</h2>
            <span className="eng-mono text-[11px] tracking-[0.2em] text-[#fde68a]">OPEN-SOURCE AI RESEARCH PLATFORM · WITH SAMIN TISAR · 2025 TO PRESENT</span>
          </div>
          <p className="mt-3 max-w-3xl text-slate-300">
            An AI research workspace: collect sources, chat with them with citations, and turn them into reports, study
            material and audio. Built with Samin Tisar. My work was on the prompts, LLM outputs, ingestion and chat.
          </p>

          <ul className="mt-8 grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-300">
            {SOLOMIND_POINTS.map((pt) => (
              <li key={pt} className="flex gap-3"><span className="text-[#5eead4]">▹</span><span>{pt}</span></li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {["RAG", "Prompt engineering", "TypeScript", "React", "Convex", "Expo", "Playwright"].map((t) => (
              <span key={t} className="eng-chip">{t}</span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="https://www.solomindlm.com" target="_blank" rel="noopener noreferrer" className="eng-btn eng-btn-primary eng-btn-sm">VISIT SOLOMINDLM</a>
            <a href="https://github.com/samintisar/SolomindLM" target="_blank" rel="noopener noreferrer" className="eng-btn eng-btn-ghost eng-btn-sm">VIEW THE CODE</a>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-10">
        <div className="eng-card p-6 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="eng-h2">RaidWorthy Clip Engine</h2>
            <span className="eng-mono text-[11px] tracking-[0.2em] text-[#fde68a]">AI VIDEO PIPELINE · 2026</span>
          </div>
          <p className="mt-3 max-w-3xl text-slate-300">
            A local AI video pipeline for RaidWorthy, a streamer-clipping brand I co-run. It finds the best moments in long
            streams and edits them into captioned vertical Shorts, with a browser-based studio to review, edit and approve.
          </p>

          <ul className="mt-8 grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-300">
            {RAIDWORTHY_POINTS.map((pt) => (
              <li key={pt} className="flex gap-3"><span className="text-[#5eead4]">▹</span><span>{pt}</span></li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Python", "FFmpeg", "faster-whisper", "Gemini", "Computer vision", "Local GPU"].map((t) => (
              <span key={t} className="eng-chip">{t}</span>
            ))}
          </div>

          <p className="mt-6 text-xs text-slate-500">
            Runs entirely on a local GPU (NVIDIA, AMD or CPU-only), with an editor that re-renders a clip in about 30 seconds
            and exports to Premiere Pro and DaVinci Resolve. Private repository.
          </p>
        </div>
      </section>

      {COLLAB_PROJECTS.length > 0 && (
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-20">
        <p className="eng-mono text-xs tracking-[0.3em] text-[#5eead4]">{"// MORE PROJECTS"}</p>
        <div className="mt-6 grid md:grid-cols-3 gap-5">
          {COLLAB_PROJECTS.map((p) => (
            <div key={p.title} className="eng-card p-6 flex flex-col">
              <div className="eng-mono text-[11px] text-[#fde68a]">{p.period}</div>
              <h3 className="mt-2 text-xl font-bold text-white">{p.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-300 flex-1">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2"><span className="text-[#5eead4]">▹</span><span>{pt}</span></li>
                ))}
              </ul>
              <p className="mt-4 eng-mono text-[11px] text-slate-400">{p.tools}</p>
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="mt-4 eng-mono text-xs tracking-[0.15em] text-[#5eead4] hover:text-white">VIEW REPOSITORY →</a>
            </div>
          ))}
        </div>
      </section>
      )}

      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-20">
        <p className="eng-mono text-xs tracking-[0.3em] text-[#5eead4]">{"// STACK"}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {STACK.map((t) => (
            <span key={t} className="eng-chip">{t}</span>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm text-slate-400">
          Before engineering, I spent 8+ years running finance operations, leading a team that processed close to 4,000 invoices
          a month. That is why my systems are built accuracy-first, with every number traceable.
        </p>
      </section>

      <section id="contact" className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="eng-title text-[clamp(2rem,6vw,4rem)]">LET&apos;S BUILD SOMETHING <span className="eng-title-accent">TRUSTWORTHY.</span></h2>
        <div className="mt-10 flex flex-wrap justify-center gap-5">
          <a href="mailto:marzukchowdhury23@gmail.com" className="eng-btn eng-btn-primary">EMAIL ME</a>
          <a href="https://www.linkedin.com/in/marzuk-chowdhury-741a951b7" target="_blank" rel="noopener noreferrer" className="eng-btn eng-btn-secondary">LINKEDIN</a>
          <a href="https://github.com/marzukchowdhury" target="_blank" rel="noopener noreferrer" className="eng-btn eng-btn-ghost">GITHUB</a>
        </div>
        <p className="mt-12 eng-mono text-[11px] tracking-[0.2em] text-slate-500">
          <Link href="/" className="hover:text-white">← BACK TO THE ACCOUNTING PORTFOLIO</Link>
        </p>
      </section>
    </div>
  );
}
