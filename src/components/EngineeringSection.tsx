// Engineering projects: WriteHumanly (own product) and ML projects built with Samin Tisar.
// Used on the home page (#engineering) and on its own page at /engineering.

export const WRITEHUMANLY_POINTS = [
  "1,265 commits and about 62K lines of TypeScript in six months, shipping to production most days",
  "Multi-model pipeline (OpenAI, Gemini, Gemma, Cerebras, Together) with a deterministic fact-integrity gate",
  "Closed-loop agent: generate, score, then repair only the flagged sentences, with safe fallbacks",
  "Ground-truth evals found the in-house scorer agreed only 47-61% of the time; 290+ regression tests guard releases",
  "QLoRA fine-tune of Qwen3-4B on one 8 GB GPU cut the detector AI-score from 65.6% to 20.6%",
  "Found one vendor was 94-97% of serving cost and restructured the pipeline around a single call",
];

export const COLLAB_PROJECTS = [
  {
    title: "Disaster Tweet Classification",
    period: "May - Dec 2025",
    points: [
      "Hybrid NLP model combining DistilBERT embeddings with engineered text features",
      "Features such as word counts, hashtags, VADER sentiment and location",
      "Over 84% F1-score after fine-tuning and regularization",
    ],
    tools: "Python · PyTorch · DistilBERT · NLP",
    repo: "https://github.com/samintisar/disaster-tweet-classification",
  },
  {
    title: "Quant Portfolio Optimization",
    period: "Aug - Dec 2025",
    points: [
      "Mean-Variance, CVaR and Black-Litterman optimization across 19 stocks with realistic constraints",
      "Random Forest and XGBoost signals from 41+ technical indicators, 63.6% directional accuracy",
      "Walk-forward backtesting with 7.5 bps transaction costs and a FastAPI service",
    ],
    tools: "Python · CVXPY · XGBoost · FastAPI",
    repo: "https://github.com/samintisar/quant-portfolio-system",
  },
  {
    title: "Hospitality Revenue Dashboard",
    period: "May - Jun 2024",
    points: [
      "Interactive Power BI dashboard for hotel revenue, RevPAR, ADR, realization and occupancy",
      "Three months of simulated booking records modelled in MySQL",
      "City-level views of revenue drivers and booking trends",
    ],
    tools: "Power BI · MySQL · Data visualization",
    repo: "https://github.com/samintisar/Hospitality_Domain_Analysis_Dashboard",
  },
];

export function EngineeringSection() {
  return (
  <section id="engineering" className="py-16 md:py-20 border-t border-slate-200">
    <div className="max-w-6xl mx-auto px-6">
      <div className="max-w-3xl">
        <p className="section-eyebrow">Engineering</p>
        <h3 className="display-heading mt-3 text-3xl md:text-4xl text-slate-900">AI and data projects</h3>
        <p className="mt-3 text-slate-600">
          WriteHumanly is my own product, built and run solo. The machine learning projects below are
          collaborations with my friend Samin Tisar, where I worked on the ML pipelines and automation.
        </p>
      </div>

      <div className="mt-8 rounded-2xl bg-[var(--brand)] text-white p-6 md:p-8 shadow-sm">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h4 className="text-2xl font-bold" style={{ color: "#ffffff" }}>WriteHumanly</h4>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-100/90">Founder and AI Engineer · 2026 to present</span>
        </div>
        <p className="mt-2 text-teal-50 max-w-3xl">
          A live, paid LLM SaaS that rewrites AI-generated drafts so they read naturally, without changing the facts.
          I built the product, backend, billing and the LLM system myself.
        </p>
        <ul className="mt-4 grid md:grid-cols-2 gap-x-8 gap-y-2 text-sm text-teal-50">
          {WRITEHUMANLY_POINTS.map((pt) => (
            <li key={pt} className="flex gap-2"><span className="text-amber-300 mt-0.5">▸</span><span>{pt}</span></li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {["TypeScript", "Next.js", "Convex", "Stripe", "Python", "PyTorch", "QLoRA", "Vitest"].map((t) => (
            <span key={t} className="text-xs font-semibold rounded-full border border-white/30 px-3 py-1">{t}</span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://www.write-humanly.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-xl bg-white text-[var(--brand)] font-semibold px-5 py-2.5 hover:bg-teal-50 transition-colors">Visit write-humanly.com</a>
          <a href="https://github.com/marzukchowdhury/writehumanly-ai" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-xl border border-white/40 text-white font-semibold px-5 py-2.5 hover:bg-white/10 transition-colors">View the code on GitHub</a>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {COLLAB_PROJECTS.map((p) => (
          <div key={p.title} className="kpi-card flex flex-col">
            <div className="flex items-baseline justify-between gap-2">
              <h4 className="text-base font-bold text-slate-900">{p.title}</h4>
              <span className="text-xs font-semibold text-slate-500 tabular whitespace-nowrap">{p.period}</span>
            </div>
            <p className="mt-1 text-xs italic text-slate-500">Built with Samin Tisar</p>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700 flex-1">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-2"><span className="text-amber-600 mt-0.5">▸</span><span>{pt}</span></li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">{p.tools}</p>
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="mt-3 text-sm font-semibold text-[var(--brand)] hover:underline">View repository →</a>
          </div>
        ))}
      </div>
    </div>
  </section>
  );
}
