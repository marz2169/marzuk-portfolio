import Image from "next/image";
import Link from "next/link";
import { SAMPLES, COMPANY_LABEL } from "@/lib/work-samples";
import { RedactedCompany } from "@/components/RedactedCompany";
import { WorkSampleSection } from "@/components/WorkSampleSection";
import { ToolsUsed } from "@/components/ToolsUsed";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileQuickNav } from "@/components/MobileQuickNav";
import { ScrollFadeIn } from "@/components/ScrollFadeIn";
import { SpotTheError } from "@/components/SpotTheError";

export default function Home() {
  const uniqueCompanies = Array.from(new Set(SAMPLES.map((s) => s.company)));

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader variant="home" />
      <MobileQuickNav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200">
        <div
          className="absolute inset-0 opacity-[0.4] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(199, 154, 58, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 60%, rgba(11, 61, 89, 0.06) 0%, transparent 50%)",
          }}
          aria-hidden
        />
        <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/3 w-96 h-96 rounded-full bg-gradient-to-br from-amber-200/20 to-transparent blur-3xl pointer-events-none" aria-hidden />
        <div className="relative max-w-6xl mx-auto px-6 py-12 md:py-20 lg:py-24 grid md:grid-cols-[1.4fr_1fr] gap-10 lg:gap-14 items-start">
          <div>
            <p className="section-eyebrow mb-3 fade-up fade-up-1">Accounting Work Portfolio &nbsp;/&nbsp; 2026</p>
            <h1 className="display-heading text-5xl md:text-6xl text-slate-900 fade-up fade-up-2">
              Marzuk Haider Chowdhury
            </h1>
            <h2 className="mt-3 text-xl md:text-2xl text-slate-600 font-medium fade-up fade-up-3">
              Accounts Payable &amp; Accounting Professional &nbsp;<span className="text-slate-300">·</span>&nbsp; Coquitlam, BC
            </h2>
            <p className="mt-6 text-base md:text-lg text-slate-700 max-w-2xl leading-relaxed">
              Accounting professional with 8+ years of hands-on accounts
              payable, reconciliation and bookkeeping experience, including six
              years as an Administrative Accounting Supervisor leading a team of
              7 that processed close to 4,000 invoices a month, and freelance
              bookkeeping since 2025. This portfolio adds full-cycle practice
              projects covering financial statements, AP and AR, month-end
              journal entries, GL reconciliations and indirect tax, prepared in
              Excel, QuickBooks, Xero, SAP and Microsoft Dynamics 365.
            </p>
            <div className="mt-5">
              <ToolsUsed tools={["Excel", "QuickBooks", "Xero", "SAP", "Microsoft Dynamics 365", "Microsoft 365"]} />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/work/full-cycle-close" className="btn-primary">
                View Full-Cycle Statements
                <span aria-hidden>→</span>
              </Link>
              <a href="#samples" className="btn-secondary">
                Browse 9 Work Samples
              </a>
              <a href="/Marzuk-Haider-Chowdhury-Resume.pdf" className="btn-secondary" target="_blank" rel="noopener noreferrer">
                Download Resume (PDF)
              </a>
            </div>
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
              <StatCard
                label="Work Samples"
                value="9"
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                }
              />
              <StatCard
                label="Function Areas"
                value="8"
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                }
              />
              <StatCard
                label="Case Studies"
                value={uniqueCompanies.length.toString()}
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                }
              />
              <StatCard
                label="Period"
                value="FY22-24"
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                }
              />
            </dl>
          </div>

          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-amber-200/40 via-sky-200/40 to-emerald-200/40 blur-2xl" aria-hidden />
              <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden ring-4 ring-white shadow-xl outline outline-1 outline-slate-200/70">
                <Image
                  src="/marzuk-grad.png"
                  alt="Marzuk Haider Chowdhury"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
            <div className="mt-5 w-56 md:w-64 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Open to Opportunities
              </span>
              <p className="mt-3 text-sm text-slate-700 leading-snug">
                Open work permit, no sponsorship needed. Available to start immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Start here: 60-second summary for recruiters */}
      <section aria-label="Summary for recruiters" className="relative -mt-px bg-[var(--brand)] text-white">
        <div className="max-w-6xl mx-auto px-6 py-8 md:py-10 grid md:grid-cols-[1.3fr_1fr] gap-8 items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-100/90">Start here &nbsp;·&nbsp; 60 seconds</p>
            <ul className="mt-4 space-y-2.5 text-base md:text-lg leading-snug">
              <li className="flex gap-3"><span className="text-amber-300 font-bold">01</span><span><strong>8+ years in accounting and administration</strong>, including six as a supervisor leading a team of 7 that processed <strong>close to 4,000 invoices a month</strong>.</span></li>
              <li className="flex gap-3"><span className="text-amber-300 font-bold">02</span><span>Hands-on with <strong>QuickBooks, Xero, SAP, Microsoft Dynamics 365</strong> and Excel.</span></li>
              <li className="flex gap-3"><span className="text-amber-300 font-bold">03</span><span><strong>Available now</strong> in Metro Vancouver. Open work permit, no sponsorship needed.</span></li>
            </ul>
          </div>
          <div className="flex flex-wrap md:flex-col gap-3 md:items-stretch">
            <a href="/Marzuk-Haider-Chowdhury-Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[var(--brand)] font-semibold px-5 py-3 shadow-sm hover:bg-teal-50 transition-colors">Download resume (PDF)</a>
            <a href="mailto:marzukchowdhury23@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 text-white font-semibold px-5 py-3 hover:bg-white/10 transition-colors">Email me</a>
            <a href="#demo" className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300/60 text-amber-100 font-semibold px-5 py-3 hover:bg-white/10 transition-colors">Try the 60-second AP challenge <span aria-hidden>→</span></a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-50/40 to-transparent pointer-events-none" aria-hidden />
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 relative">
          <div>
            <p className="section-eyebrow">About</p>
            <h3 className="display-heading mt-3 text-3xl md:text-4xl text-slate-900">Background &amp; Focus</h3>
          </div>
          <div className="md:col-span-2 space-y-5 text-slate-700 leading-relaxed">
            <p>
              I have spent <strong className="text-slate-900">8+ years in accounting and administration</strong>.
              I joined Hur Nusrat, one of Bangladesh&apos;s first e-commerce
              fashion retailers, in 2016 as an Administrative Accounting
              Assistant, working full time while completing my studies part
              time, and was promoted to Administrative Accounting Supervisor in
              2019. I led a team of 7 that processed close to 4,000 invoices a
              month: three-way matching, vendor payments and cheque runs,
              reconciling daily sales and revenue records, collection calls on
              overdue accounts, cash-flow and P&amp;L reports for ownership, and
              the annual audit. After moving to Canada in 2022 I kept the role
              going remotely in my evenings, during Dhaka business hours, while
              working full time in customer service and sales. Since 2025 I have
              worked as a freelance bookkeeper.
            </p>
            <p>
              The work on this site is a set of <strong className="text-slate-900">full-cycle accounting practice projects</strong> I
              built to show that craft in detail. Each one models a realistic
              business scenario (a fashion retailer, a foodservice operator and a
              direct-sales business). The numbers are illustrative, but every
              entry balances, every reconciliation ties and every statement
              follows Canadian accounting conventions.
            </p>
            <p>
              I am looking for accounts payable, accounting and administrative
              roles in Metro Vancouver, and I am open to relocating within
              Canada.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 pt-4">
              <div className="kpi-card">
                <p className="text-xs uppercase tracking-wider text-slate-500">FY22 Net Income (practice)</p>
                <p className="mt-1 text-xl font-semibold brand-text tabular">$276,675</p>
              </div>
              <div className="kpi-card">
                <p className="text-xs uppercase tracking-wider text-slate-500">FY22 ROE (practice)</p>
                <p className="mt-1 text-xl font-semibold brand-text tabular">33.5%</p>
              </div>
              <div className="kpi-card">
                <p className="text-xs uppercase tracking-wider text-slate-500">Mar 2024 Payments (practice)</p>
                <p className="mt-1 text-xl font-semibold brand-text tabular">$165,748</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-16 md:py-20 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div>
            <p className="section-eyebrow">Experience</p>
            <h3 className="display-heading mt-3 text-3xl md:text-4xl text-slate-900">Where I have worked</h3>
            <p className="mt-3 text-slate-600">
              Real roles, most recent first. Full details are in my resume.
            </p>
            <a href="/Marzuk-Haider-Chowdhury-Resume.pdf" className="btn-primary text-sm mt-5 inline-flex" target="_blank" rel="noopener noreferrer">
              Download Resume (PDF)
            </a>
          </div>
          <div className="md:col-span-2 space-y-4">
            {EXPERIENCE.map((job) => (
              <div key={job.title + job.period} className="kpi-card">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-base font-bold text-slate-900">{job.title}</h4>
                  <span className="text-xs font-semibold text-slate-500 tabular">{job.period}</span>
                </div>
                <p className="text-sm text-slate-600">{job.org} &nbsp;·&nbsp; {job.place}</p>
                {job.about && <p className="mt-1 text-xs italic text-slate-500">{job.about}</p>}
                <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="text-amber-600 mt-0.5">▸</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="kpi-card">
              <h4 className="text-base font-bold text-slate-900">Education &amp; Certification</h4>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                <li className="flex gap-2"><span className="text-amber-600 mt-0.5">▸</span><span>Pearson Edexcel International A Levels: Accounting A*, Economics B, Mathematics B (2021)</span></li>
                <li className="flex gap-2"><span className="text-amber-600 mt-0.5">▸</span><span>Google Data Analytics Professional Certificate, Coursera (2024)</span></li>
                <li className="flex gap-2"><span className="text-amber-600 mt-0.5">▸</span><span>Languages: English (fluent), Bengali (native), Hindi (fluent)</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering */}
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
              <h4 className="text-2xl font-bold">WriteHumanly</h4>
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

      {/* Interactive AP demo */}
      <section id="demo" className="py-16 md:py-20 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-8 max-w-3xl">
            <p className="section-eyebrow">Try It</p>
            <h3 className="display-heading mt-3 text-3xl md:text-4xl text-slate-900">Spot the error before it gets paid</h3>
            <p className="mt-3 text-slate-600">
              Every day an AP desk matches the purchase order, the goods receipt and the
              vendor invoice before money goes out. Here are three practice invoices with
              one problem each. Find it, then see how I would resolve it.
            </p>
          </div>
          <SpotTheError />
        </div>
      </section>

      {/* Featured Work: Full Cycle */}
      <section id="featured" className="py-16 md:py-20 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <p className="section-eyebrow">Featured Work</p>
              <h3 className="display-heading mt-3 text-3xl md:text-4xl text-slate-900">
                Full-Cycle Close, FY22
              </h3>
              <div className="mt-3 flex items-center gap-3 flex-wrap">
                <RedactedCompany company="fashion-house" />
              </div>
              <p className="mt-3 text-slate-600 max-w-3xl">
                A complete set of financial statements prepared end-to-end: 28
                journal entries posted across 19 ledger accounts, a balanced trial
                balance, and a tied income statement and balance sheet with four
                key ratios calculated on the closing position.
              </p>
            </div>
            <Link href="/work/full-cycle-close" className="btn-primary text-sm">
              Open full case study →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURED_STATEMENTS.map((s, i) => (
              <ScrollFadeIn key={s.id} delay={i * 60}>
              <Link
                href={`/work/full-cycle-close#${s.id}`}
                className="statement-card p-6 block"
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Statement {s.number}
                  </span>
                  <span className="balance-pill">In Balance</span>
                </div>
                <h4 className="mt-3 text-lg font-bold text-slate-900">{s.name}</h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.summary}</p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                  <span className="text-slate-500">{s.metric.label}</span>
                  <span className="font-semibold brand-text tabular">{s.metric.value}</span>
                </div>
              </Link>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Work Samples Grid */}
      <section id="samples" className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-10 max-w-3xl">
            <p className="section-eyebrow">Work Samples</p>
            <h3 className="display-heading mt-3 text-3xl md:text-4xl text-slate-900">
              Nine pieces of operational accounting work
            </h3>
            <p className="mt-3 text-slate-600">
              Each card links to a detailed walkthrough below, and seven of the
              nine include the source workbook to download. Every sample is an
              illustrative practice project modelled on a real-world business
              scenario.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SAMPLES.map((s, i) => (
              <ScrollFadeIn key={s.slug} delay={i * 40}>
              <a
                href={`#${s.slug}`}
                className="statement-card p-5 block"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded uppercase tracking-wider">
                    {s.function}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {s.period}
                  </span>
                </div>
                <h4 className="text-base font-bold text-slate-900 leading-snug">
                  {s.title}
                </h4>
                <p className="mt-1 text-xs text-slate-500">{s.subtitle}</p>
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-500">{COMPANY_LABEL[s.company]}</p>
                  <p className="mt-2 text-xs">
                    <span className="text-slate-500">{s.metrics[0].label}: </span>
                    <span className="font-semibold brand-text tabular">{s.metrics[0].value}</span>
                  </p>
                </div>
              </a>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Work Sample Sections */}
      <div className="bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-4">
          <p className="section-eyebrow">Walkthroughs</p>
          <h3 className="display-heading mt-3 text-3xl md:text-4xl text-slate-900">Sample details</h3>
          <p className="mt-2 text-slate-600 max-w-3xl">
            Each section below shows the case-study scenario, the function
            area, key figures, the data prepared and the process I followed.
            Where a workbook is available, download it from the sample.
          </p>
        </div>
        {SAMPLES.map((s) => (
          <WorkSampleSection
            key={s.slug}
            slug={s.slug}
            fn={s.function}
            title={s.title}
            subtitle={s.subtitle}
          />
        ))}
      </div>

      {/* Skills */}
      <section id="skills" className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div>
            <p className="section-eyebrow">Skills</p>
            <h3 className="display-heading mt-3 text-3xl md:text-4xl text-slate-900">Tools &amp; Techniques</h3>
            <p className="mt-3 text-slate-600">
              The skills I rely on for full-cycle close, AP and AR processing,
              reconciliation and reporting work.
            </p>
          </div>
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-5">
            <SkillBlock
              title="Full-Cycle Accounting"
              items={[
                "General journal entries",
                "Ledger posting and T-accounts",
                "Trial balance preparation",
                "Adjusting and closing entries",
                "Income statement and balance sheet",
              ]}
            />
            <SkillBlock
              title="AP, AR &amp; Cash"
              items={[
                "Three-way match (PO, receipt, invoice)",
                "EFT, cheque, wire and online payments",
                "FX revaluation on USD payments",
                "Cash receipts application to sub-ledger",
                "Manual expense report processing",
              ]}
            />
            <SkillBlock
              title="Close &amp; Reconciliation"
              items={[
                "Month-end accruals and deferrals",
                "Depreciation and amortization",
                "Bank and GL reconciliations",
                "AP and AR sub-ledger tie-out",
                "Variance investigation and clearing",
              ]}
            />
            <SkillBlock
              title="Tax &amp; Reporting"
              items={[
                "GST/HST, QST, PST and NRT filing practice",
                "Sales tax sub-ledger reconciliation",
                "Working capital and liquidity ratios",
                "Gross margin and profitability analysis",
                "Audit-ready supporting schedules",
              ]}
            />
            <SkillBlock
              title="Accounting Software"
              items={[
                "QuickBooks (bookkeeping and ledgers)",
                "Xero (AP, AR, bank reconciliation)",
                "SAP",
                "Microsoft Dynamics 365",
                "Microsoft Excel (formulas, pivot tables, reconciliations)",
              ]}
            />
            <SkillBlock
              title="Productivity &amp; Collaboration"
              items={[
                "Microsoft 365 (Excel, Word, Outlook, PowerPoint, Teams)",
                "Google Workspace",
                "Asana",
                "CRM systems (client and transaction records)",
                "SQL and Python (Google Data Analytics coursework)",
              ]}
            />
            <SkillBlock
              title="Soft Skills"
              items={[
                "Staff supervision, training and work review",
                "Coordination across accounting, production and customer service",
                "Discrepancy investigation and resolution",
                "Vendor and customer correspondence",
                "Accuracy at volume (200+ transactions a day)",
              ]}
            />
          </div>
        </div>
      </section>


      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-sky-50/60 to-amber-50/40 pointer-events-none" aria-hidden />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <p className="section-eyebrow">Contact</p>
          <h3 className="display-heading mt-3 text-3xl md:text-5xl text-slate-900">
            Available for accounting opportunities
          </h3>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Happy to walk through any of these workbooks, talk about my
            accounts payable and reconciliation experience, or sit a short
            Excel exercise. Open work permit, no sponsorship needed.
          </p>
          <div className="mt-10 grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <ContactCard
              icon={<span className="text-2xl">📧</span>}
              label="Email"
              value="marzukchowdhury23@gmail.com"
              href="mailto:marzukchowdhury23@gmail.com"
            />
            <ContactCard
              icon={<span className="text-2xl">📱</span>}
              label="Phone"
              value="+1 236 866 7081"
              href="tel:+12368667081"
            />
            <ContactCard
              icon={<LinkedInLogo />}
              label="LinkedIn"
              value="linkedin.com/in/marzuk-chowdhury-741a951b7"
              href="https://www.linkedin.com/in/marzuk-chowdhury-741a951b7/"
            />
          </div>
        </div>
      </section>

      <footer className="relative bg-slate-950 text-slate-300 py-12 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 50%, rgba(199, 154, 58, 0.18) 0%, transparent 40%), radial-gradient(circle at 85% 50%, rgba(30, 96, 145, 0.25) 0%, transparent 40%)",
          }}
          aria-hidden
        />
        <div className="relative max-w-6xl mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--brand)] to-[var(--brand-2)] text-white font-bold text-sm shadow-md ring-1 ring-white/10">
              MC
            </span>
            <div>
              <p className="text-sm font-bold text-white">Marzuk Haider Chowdhury</p>
              <p className="text-xs text-slate-400 uppercase tracking-[0.14em] font-semibold mt-0.5">
                Accounting Portfolio &nbsp;·&nbsp; Coquitlam, BC
              </p>
            </div>
          </div>
          <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p>
              &copy; {new Date().getFullYear()} Marzuk Haider Chowdhury.
              Illustrative practice projects prepared to demonstrate
              full-cycle accounting skills.
            </p>
            <p>Built with Next.js. Deployed on Vercel.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const EXPERIENCE = [
  {
    title: "Freelance Bookkeeper and Administrative Assistant",
    org: "Self-employed",
    place: "Coquitlam, BC / Remote",
    period: "2025 - Present",
    points: [
      "Bookkeeping for clients, including recording transactions and preparing journal entries",
      "Reviewing clients' financial statements and supporting records to prepare them for audit",
      "Building websites and AI-assisted tools and workflows for small-business clients",
      "Administrative support and data entry, keeping client records accurate and up to date",
    ],
  },
  {
    title: "Administrative Accounting Supervisor",
    org: "Hur Nusrat",
    place: "Dhaka, Bangladesh / Remote from Coquitlam, BC",
    period: "2019 - 2025",
    about: "One of Bangladesh's first e-commerce fashion retailers (founded 2013), selling sarees, panjabis, kameez and traditional dress; 11 to 55 staff.",
    points: [
      "Led a team of 7 office assistants, data-entry clerks and bookkeeping staff that processed close to 4,000 invoices a month",
      "Oversaw accounts payable: three-way matching of purchase orders, receipts and invoices, vendor payments and cheque runs for suppliers, weavers, tailors and logistics providers",
      "Reconciled daily sales and revenue records, made collection calls on overdue accounts, and kept ledgers accurate in QuickBooks and Excel",
      "Continued the role remotely from Coquitlam after 2022, working evenings during Dhaka business hours",
      "Prepared cash-flow statements, P&L summaries and revenue forecasts for ownership, and schedules for the annual audit",
      "Used QuickBooks, Xero, SAP, Microsoft Dynamics 365 and Excel for accounting and operational records",
    ],
  },
  {
    title: "Administrative Accounting Assistant",
    org: "Hur Nusrat",
    place: "Dhaka, Bangladesh",
    period: "2016 - 2019",
    points: [
      "Processed bank deposits, customer receipts, supplier payments and invoices",
      "Investigated payment discrepancies and supported routine reconciliations",
      "Maintained sales, inventory and accounting records for reporting and stock planning",
    ],
  },
  {
    title: "Customer Service Representative",
    org: "Compass Group Canada",
    place: "Burnaby, BC",
    period: "2023 - 2024",
    points: [
      "Processed 200+ transactions a day with strong accuracy during high-volume periods",
      "Cash handling and end-of-shift reconciliation",
    ],
  },
  {
    title: "Sales Associate",
    org: "Go Sales",
    place: "Vancouver, BC",
    period: "2022 - 2023",
    points: [
      "Maintained transaction and client records in CRM systems",
      "Onboarded and trained new team members; ranked in the top 5% of the sales team",
    ],
  },
];

const WRITEHUMANLY_POINTS = [
  "1,265 commits and about 62K lines of TypeScript in six months, shipping to production most days",
  "Multi-model pipeline (OpenAI, Gemini, Gemma, Cerebras, Together) with a deterministic fact-integrity gate",
  "Closed-loop agent: generate, score, then repair only the flagged sentences, with safe fallbacks",
  "Ground-truth evals found the in-house scorer agreed only 47-61% of the time; 290+ regression tests guard releases",
  "QLoRA fine-tune of Qwen3-4B on one 8 GB GPU cut the detector AI-score from 65.6% to 20.6%",
  "Found one vendor was 94-97% of serving cost and restructured the pipeline around a single call",
];

const COLLAB_PROJECTS = [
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

const FEATURED_STATEMENTS = [
  {
    id: "journal",
    number: "01",
    name: "General Journal",
    summary:
      "Chronological record of 28 business transactions for the year, each captured as a balanced debit and credit entry with a descriptive narrative.",
    metric: { label: "Total Posted", value: "$6,281,325" },
  },
  {
    id: "t-accounts",
    number: "02",
    name: "T-Accounts (Ledger)",
    summary:
      "Each journal entry posted into its individual account so closing balances can be carried into the trial balance.",
    metric: { label: "Accounts", value: "19" },
  },
  {
    id: "trial-balance",
    number: "03",
    name: "Trial Balance",
    summary:
      "Listing of every account balance to confirm total debits equal total credits before financial statements are produced.",
    metric: { label: "Debits = Credits", value: "$3,019,225" },
  },
  {
    id: "income-statement",
    number: "04",
    name: "Income Statement",
    summary:
      "Revenue by channel, cost of goods sold and operating expenses leading to operating income, pre-tax profit and net income.",
    metric: { label: "Net Income", value: "$276,675" },
  },
  {
    id: "balance-sheet",
    number: "05",
    name: "Balance Sheet",
    summary:
      "Assets, liabilities and shareholders’ equity at year-end, with current ratio, debt-to-equity, working capital and ROE.",
    metric: { label: "Total Assets", value: "$1,400,900" },
  },
];

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="group kpi-card relative overflow-hidden">
      <div className="flex items-start justify-between">
        <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
          {label}
        </dt>
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-teal-50 text-teal-700 group-hover:bg-teal-100 transition-colors">
          {icon}
        </span>
      </div>
      <dd className="mt-2 text-2xl font-semibold display-font brand-text tabular leading-none">
        {value}
      </dd>
    </div>
  );
}

function SkillBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="kpi-card">
      <h4 className="text-base font-bold text-slate-900" dangerouslySetInnerHTML={{ __html: title }} />
      <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-amber-600 mt-0.5">▸</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group relative bg-white border border-slate-200 rounded-2xl p-5 text-left hover:border-[var(--brand)] hover:shadow-lg hover:-translate-y-1 transition-all duration-200 block"
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-50 group-hover:bg-[var(--brand)]/10 transition-colors">
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
            {label}
          </p>
          <p className="mt-0.5 text-sm font-semibold brand-text break-all">
            {value}
          </p>
        </div>
      </div>
    </a>
  );
}

function LinkedInLogo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="#0A66C2"
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.78 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
