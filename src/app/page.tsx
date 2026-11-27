import Image from "next/image";
import Link from "next/link";
import { SAMPLES } from "@/lib/work-samples";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileQuickNav } from "@/components/MobileQuickNav";
import { ScrollFadeIn } from "@/components/ScrollFadeIn";
import { SpotTheError } from "@/components/SpotTheError";

// Plain-English line for each practice sample, written for a recruiter skimming the page.
const SHOWS: Record<string, string> = {
  "manual-expense-reports": "Checking staff receipts against policy and getting them reimbursed",
  "outgoing-payments-register": "Tracking every vendor payment by EFT, cheque and wire",
  "cash-receipts-application": "Matching customer payments to the right invoices",
  "ap-query-tracker": "Logging and resolving supplier and internal payment questions",
  "month-end-journal-entries": "Recording accruals, prepaids and depreciation at month end",
  "gl-account-reconciliations": "Proving each balance sheet account is correct",
  "tax-returns-tracker": "Keeping sales tax filings on schedule",
  "vendor-master-maintenance": "Setting up vendors and keeping their banking details safe",
  "ad-hoc-management-reports": "Turning the numbers into reports managers can act on",
};

const GLANCE = [
  { value: "8+", label: "years in accounting and administration" },
  { value: "7", label: "staff led as supervisor" },
  { value: "~4,000", label: "invoices a month, team volume" },
  { value: "5", label: "accounting systems used on the job" },
];

const STRENGTHS = [
  {
    title: "Accounts payable",
    text: "Three-way matching of purchase orders, receipts and invoices, vendor payments and cheque runs, at high volume.",
  },
  {
    title: "Reconciliations and AR",
    text: "Daily sales and revenue reconciliation, investigating discrepancies, and collection calls on overdue accounts.",
  },
  {
    title: "Reporting and audit",
    text: "Cash-flow statements, P&L summaries and forecasts for owners, plus supporting schedules for the annual audit.",
  },
];

const SKILLS = [
  { group: "Software", items: ["QuickBooks", "Xero", "SAP", "Microsoft Dynamics 365", "Excel", "Microsoft 365", "Google Workspace", "Asana"] },
  { group: "Accounting", items: ["Accounts payable", "Three-way matching", "Vendor payments", "Accounts receivable", "Bank and GL reconciliations", "Month-end entries", "Financial statements", "Audit schedules"] },
  { group: "Working style", items: ["Team supervision and training", "Accuracy at volume", "Clear vendor communication", "Cross-team coordination", "Confidentiality"] },
];

export default function Home() {
  return (
    <div className="home min-h-screen">
      <SiteHeader variant="home" />
      <MobileQuickNav />

      {/* Hero */}
      <section className="home-hero relative overflow-hidden">
        <div className="home-hero-pattern" aria-hidden />
        <div className="relative max-w-6xl mx-auto px-6 py-14 md:py-24 grid md:grid-cols-[1.35fr_1fr] gap-12 items-center">
          <div>
            <p className="home-kicker fade-up fade-up-1">Accounts Payable &amp; Accounting Professional</p>
            <h1 className="home-name mt-4 fade-up fade-up-2">
              Marzuk Haider <span className="home-name-accent">Chowdhury</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-700 max-w-xl leading-relaxed fade-up fade-up-3">
              I keep payables accurate, accounts reconciled and records audit-ready. 8+ years of hands-on accounting,
              including six as a supervisor.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Coquitlam, BC", "Open work permit", "Available now"].map((t) => (
                <span key={t} className="home-pill">{t}</span>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="/Marzuk-Haider-Chowdhury-Resume.pdf" target="_blank" rel="noopener noreferrer" className="home-btn home-btn-primary">
                Download resume
              </a>
              <a href="#featured" className="home-btn home-btn-secondary">
                See my work <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="home-photo">
              <Image src="/marzuk-grad.png" alt="Marzuk Haider Chowdhury" width={340} height={340} className="w-full h-full object-cover" priority />
              <span className="home-photo-badge"><span className="home-dot" /> Open to opportunities</span>
            </div>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section aria-label="At a glance" className="home-glance">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4">
          {GLANCE.map((g) => (
            <div key={g.label} className="home-glance-item">
              <div className="home-glance-value">{g.value}</div>
              <div className="home-glance-label">{g.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* What I can do */}
      <section id="about" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="home-eyebrow">What I bring</p>
          <h2 className="home-h2 mt-3">Three things I do well</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {STRENGTHS.map((s, i) => (
              <ScrollFadeIn key={s.title} delay={i * 80}>
                <div className="home-card h-full">
                  <span className="home-card-num">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{s.text}</p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
          <p className="mt-8 text-slate-600 max-w-3xl leading-relaxed">
            I worked for 8+ years at Hur Nusrat, one of Bangladesh&apos;s first e-commerce fashion retailers, moving from
            accounting assistant to supervisor. After moving to Canada in 2022 I kept that role going remotely in my evenings
            while working full time in customer service and sales, and since 2025 I have worked as a freelance bookkeeper.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-16 md:py-24 home-band">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1fr_2fr] gap-12">
          <div>
            <p className="home-eyebrow">Experience</p>
            <h2 className="home-h2 mt-3">Where I have worked</h2>
            <p className="mt-4 text-slate-600">Most recent first. The full story is in my resume.</p>
            <a href="/Marzuk-Haider-Chowdhury-Resume.pdf" target="_blank" rel="noopener noreferrer" className="home-btn home-btn-primary mt-6">
              Download resume
            </a>
            <div className="mt-10 home-card">
              <h3 className="font-bold text-slate-900">Education</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>International A Levels: Accounting A*, Economics B, Mathematics B (2021)</li>
                <li>Google Data Analytics Professional Certificate (2024)</li>
                <li>English, Bengali and Hindi</li>
              </ul>
            </div>
          </div>
          <ol className="home-timeline">
            {EXPERIENCE.map((job) => (
              <li key={job.title + job.period} className="home-timeline-item">
                <span className="home-timeline-dot" aria-hidden />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
                  <span className="home-period">{job.period}</span>
                </div>
                <p className="text-sm text-slate-500">{job.org} · {job.place}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-2"><span className="home-tick">✓</span><span>{pt}</span></li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Work */}
      <section id="featured" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="home-eyebrow">My work</p>
          <h2 className="home-h2 mt-3">Practice projects you can open</h2>
          <p className="mt-4 text-slate-600 max-w-3xl">
            These are practice projects I built to show how I work. The companies and numbers are illustrative, but every entry
            balances and every reconciliation ties.
          </p>

          <Link href="/work/full-cycle-close" className="home-feature mt-10 block">
            <div className="grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
              <div>
                <span className="home-feature-tag">Featured</span>
                <h3 className="mt-4 text-2xl md:text-3xl font-bold text-white">Full year of accounts, start to finish</h3>
                <p className="mt-3 text-slate-200 leading-relaxed">
                  28 journal entries posted to the ledger, a trial balance that balances, and a finished income statement and
                  balance sheet for a retail business.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--accent)]">Open the full statements →</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[["$276,675", "net income"], ["$1.4M", "total assets"], ["2.59", "current ratio"], ["28", "journal entries"]].map(([v, l]) => (
                  <div key={l} className="home-feature-stat">
                    <div className="text-xl font-bold text-white">{v}</div>
                    <div className="text-xs text-slate-300">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </Link>

          <div id="samples" className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 scroll-mt-24">
            {SAMPLES.map((s, i) => (
              <ScrollFadeIn key={s.slug} delay={i * 40}>
                <Link href={`/work/${s.slug}`} className="home-sample block h-full">
                  <span className="home-sample-tag">{s.function}</span>
                  <h3 className="mt-3 font-bold text-slate-900 leading-snug">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{SHOWS[s.slug] ?? s.subtitle}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-[var(--brand)]">Open →</span>
                </Link>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Try it */}
      <section id="demo" className="py-16 md:py-24 home-band">
        <div className="max-w-6xl mx-auto px-6">
          <p className="home-eyebrow">Try it</p>
          <h2 className="home-h2 mt-3">Spot the error before it gets paid</h2>
          <p className="mt-4 text-slate-600 max-w-3xl">
            Before any invoice is paid, it should match the purchase order and what was received. Each of these three invoices
            has one problem. Can you find it?
          </p>
          <div className="mt-8">
            <SpotTheError />
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="home-eyebrow">Skills</p>
          <h2 className="home-h2 mt-3">Tools and strengths</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {SKILLS.map((g) => (
              <div key={g.group} className="home-card">
                <h3 className="font-bold text-slate-900">{g.group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it} className="home-chip">{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Link href="/engineering" id="engineering" className="home-eng mt-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5eead4]">I also build software</p>
              <p className="mt-1 text-lg font-semibold text-white">WriteHumanly, a live AI product, plus Otto and Pyxi, two AI agents</p>
            </div>
            <span className="font-semibold text-[#5eead4]">See the engineering page →</span>
          </Link>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="home-contact py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="home-h2 text-white">Let&apos;s talk</h2>
          <p className="mt-4 text-slate-300 max-w-xl mx-auto">
            Looking for accounts payable, accounting and administrative roles in Metro Vancouver. Open work permit, no
            sponsorship needed.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="mailto:marzukchowdhury23@gmail.com" className="home-btn home-btn-gold">Email me</a>
            <a href="tel:+12368667081" className="home-btn home-btn-outline">+1 236 866 7081</a>
            <a href="https://www.linkedin.com/in/marzuk-chowdhury-741a951b7/" target="_blank" rel="noopener noreferrer" className="home-btn home-btn-outline">LinkedIn</a>
          </div>
        </div>
      </section>

      <footer className="home-footer py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Marzuk Haider Chowdhury · Coquitlam, BC</p>
          <p>Practice projects use illustrative companies and numbers.</p>
        </div>
      </footer>
    </div>
  );
}

const EXPERIENCE = [
  {
    title: "IT Systems and Support Coordinator",
    org: "Mystictech.IO",
    place: "Coquitlam, BC / Remote and on-site",
    period: "Jan 2025 - Present",
    points: [
      "Onboard users at client businesses in Microsoft 365, SharePoint and Teams: accounts, permissions and profiles",
      "Deploy and configure laptops, desktops and mobile devices with Microsoft Intune, and keep them patched",
      "Helpdesk support across several client businesses: hardware, software, VPN and Wi-Fi",
      "Explain technical problems in plain language and escalate complex cases with clear diagnostics",
    ],
  },
  {
    title: "Freelance Bookkeeper and Administrative Assistant",
    org: "Self-employed",
    place: "Coquitlam, BC / Remote",
    period: "2025 - Present",
    points: [
      "Bookkeeping for clients, including recording transactions and journal entries",
      "Reviewing clients' financial statements and records to prepare them for audit",
      "Administrative support and data entry, keeping client records accurate",
    ],
  },
  {
    title: "Administrative Accounting Supervisor",
    org: "Hur Nusrat",
    place: "Dhaka, Bangladesh / Remote from Coquitlam",
    period: "2019 - 2025",
    points: [
      "Led a team of 7 that processed close to 4,000 invoices a month",
      "Three-way matching, vendor payments and cheque runs for suppliers and logistics providers",
      "Reconciled daily sales records and made collection calls on overdue accounts",
      "Prepared cash-flow, P&L and forecast reports for ownership, and annual audit schedules",
      "Used QuickBooks, Xero, SAP, Microsoft Dynamics 365 and Excel",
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
    ],
  },
  {
    title: "Customer Service Representative",
    org: "Compass Group Canada",
    place: "Burnaby, BC",
    period: "2023 - 2024",
    points: ["200+ transactions a day with strong accuracy", "Cash handling and end-of-shift reconciliation"],
  },
  {
    title: "Sales Associate",
    org: "Go Sales",
    place: "Vancouver, BC",
    period: "2022 - 2023",
    points: ["Kept transaction and client records in CRM systems", "Trained new team members; top 5% of the sales team"],
  },
];
