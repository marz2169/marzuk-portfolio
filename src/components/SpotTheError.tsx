"use client";

import { useMemo, useState } from "react";

type PoRow = { item: string; qty: number; price: number };
type RxRow = { item: string; qty: number };

type Scenario = {
  id: string;
  label: string;
  vendor: string;
  po: { no: string; rows: PoRow[] };
  receipt: { no: string; rows: RxRow[] };
  invoice: { no: string; rows: PoRow[]; gst: number };
  /** Invoice cells that count as finding the problem. */
  answer: string[];
  hint: string;
  finding: string;
  resolution: string[];
};

const GST_RATE = 0.05;

// Illustrative practice data. Vendors and figures are fictional.
const SCENARIOS: Scenario[] = [
  {
    id: "price",
    label: "Invoice 1",
    vendor: "Northline Textiles Ltd.",
    po: {
      no: "PO-41207",
      rows: [
        { item: "Cotton twill, 1.5 m roll", qty: 400, price: 12.5 },
        { item: "Polyester lining, 1.5 m roll", qty: 150, price: 8.0 },
      ],
    },
    receipt: {
      no: "GRN-8814",
      rows: [
        { item: "Cotton twill, 1.5 m roll", qty: 400 },
        { item: "Polyester lining, 1.5 m roll", qty: 150 },
      ],
    },
    invoice: {
      no: "NT-20931",
      rows: [
        { item: "Cotton twill, 1.5 m roll", qty: 400, price: 13.75 },
        { item: "Polyester lining, 1.5 m roll", qty: 150, price: 8.0 },
      ],
      gst: (400 * 13.75 + 150 * 8) * GST_RATE,
    },
    answer: ["r0-price", "r0-amount"],
    hint: "Quantities agree on all three documents. Compare what the vendor charged per unit.",
    finding:
      "Price variance: the invoice bills cotton twill at $13.75 per roll, but the approved PO price is $12.50. That is $500.00 over the PO before GST.",
    resolution: [
      "Hold the invoice; do not schedule it for payment yet.",
      "Email the vendor and the buyer with the PO and invoice side by side.",
      "Pay only once there is a credit memo for $525.00 (incl. GST) or an approved PO change from Purchasing.",
    ],
  },
  {
    id: "short",
    label: "Invoice 2",
    vendor: "Coastline Packaging Co.",
    po: {
      no: "PO-41233",
      rows: [
        { item: "Garment bags, clear", qty: 120, price: 2.4 },
        { item: "Shipping cartons, medium", qty: 300, price: 1.15 },
      ],
    },
    receipt: {
      no: "GRN-8830",
      rows: [
        { item: "Garment bags, clear", qty: 100 },
        { item: "Shipping cartons, medium", qty: 300 },
      ],
    },
    invoice: {
      no: "CP-7716",
      rows: [
        { item: "Garment bags, clear", qty: 120, price: 2.4 },
        { item: "Shipping cartons, medium", qty: 300, price: 1.15 },
      ],
      gst: (120 * 2.4 + 300 * 1.15) * GST_RATE,
    },
    answer: ["r0-qty", "r0-amount"],
    hint: "Prices match the PO. Check what the warehouse actually received.",
    finding:
      "Short shipment: the receiving report shows 100 garment bags arrived, but the invoice bills for the full 120 ordered. 20 bags ($48.00 before GST) have not been received.",
    resolution: [
      "Approve only what was received: 100 bags and 300 cartons.",
      "Ask the vendor for a credit note for the 20 bags, or confirm a backorder date.",
      "Pay the balance once the backorder arrives and the receipt is updated.",
    ],
  },
  {
    id: "gst",
    label: "Invoice 3",
    vendor: "Harbourview Print & Signs",
    po: {
      no: "PO-41260",
      rows: [
        { item: "Window decals, store front", qty: 6, price: 185.0 },
        { item: "In-store posters, A1", qty: 40, price: 22.5 },
      ],
    },
    receipt: {
      no: "GRN-8841",
      rows: [
        { item: "Window decals, store front", qty: 6 },
        { item: "In-store posters, A1", qty: 40 },
      ],
    },
    invoice: {
      no: "HV-3308",
      rows: [
        { item: "Window decals, store front", qty: 6, price: 185.0 },
        { item: "In-store posters, A1", qty: 40, price: 22.5 },
      ],
      gst: 146.25,
    },
    answer: ["gst"],
    hint: "Lines and quantities all match. Recalculate the tax.",
    finding:
      "GST error: 5% of the $2,010.00 subtotal is $100.50, but the invoice charges $146.25. Paying it as billed would also overstate the input tax credit claimed from CRA.",
    resolution: [
      "Return the invoice to the vendor and request a corrected copy with $100.50 GST.",
      "Check that the vendor's GST registration number is printed on the corrected invoice.",
      "Post and pay the corrected invoice so the ITC agrees to the tax actually charged.",
    ],
  },
];

const money = (n: number) =>
  n.toLocaleString("en-CA", { style: "currency", currency: "CAD", minimumFractionDigits: 2 });

export function SpotTheError() {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [wrong, setWrong] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const sc = SCENARIOS[idx];
  const isSolved = !!solved[sc.id] || revealed;
  const solvedCount = SCENARIOS.filter((s) => solved[s.id]).length;

  const subtotal = useMemo(() => sc.invoice.rows.reduce((t, r) => t + r.qty * r.price, 0), [sc]);
  const total = subtotal + sc.invoice.gst;

  function pick(cell: string) {
    if (isSolved) return;
    if (sc.answer.includes(cell)) {
      setSolved((s) => ({ ...s, [sc.id]: true }));
      setWrong(null);
    } else {
      setWrong(cell);
      window.setTimeout(() => setWrong((w) => (w === cell ? null : w)), 900);
    }
  }

  function go(next: number) {
    setIdx(next);
    setWrong(null);
    setShowHint(false);
    setRevealed(false);
  }

  const cellClass = (cell: string) => {
    const base =
      "tabular text-right px-2 py-1.5 rounded-md transition-colors outline-none focus-visible:ring-2 focus-visible:ring-indigo-600";
    if (isSolved && sc.answer.includes(cell)) return `${base} bg-rose-100 text-rose-800 font-semibold ring-1 ring-rose-300`;
    if (wrong === cell) return `${base} bg-amber-100 text-amber-900 animate-[shake_0.35s_ease-in-out]`;
    if (isSolved) return `${base} text-slate-700`;
    return `${base} text-slate-800 hover:bg-indigo-50 cursor-pointer`;
  };

  const Cell = ({ id, children }: { id: string; children: React.ReactNode }) =>
    isSolved ? (
      <span className={cellClass(id)}>{children}</span>
    ) : (
      <button type="button" onClick={() => pick(id)} className={cellClass(id)} aria-label={`Check ${id}`}>
        {children}
      </button>
    );

  return (
    <div className="kpi-card !p-0 overflow-hidden">
      {/* Scenario tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 bg-slate-50/70">
        <div className="flex gap-2" role="tablist" aria-label="Practice invoices">
          {SCENARIOS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              onClick={() => go(i)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition-colors ${
                i === idx
                  ? "bg-[var(--brand)] text-white border-[var(--brand)]"
                  : "bg-white text-slate-700 border-slate-200 hover:border-[var(--brand)]"
              }`}
            >
              {s.label}
              {solved[s.id] && <span className="ml-1.5" aria-label="solved">✓</span>}
            </button>
          ))}
        </div>
        <p className="text-xs font-semibold text-slate-500">
          Solved {solvedCount} of {SCENARIOS.length} &nbsp;·&nbsp; Practice data
        </p>
      </div>

      <div className="p-5 md:p-6">
        <p className="text-sm text-slate-600">
          Vendor: <span className="font-semibold text-slate-900">{sc.vendor}</span>. Compare the three documents,
          then <span className="font-semibold text-slate-900">click the figure on the invoice that should stop this payment</span>.
        </p>

        <div className="mt-5 grid lg:grid-cols-3 gap-4">
          {/* Purchase order */}
          <Doc title="Purchase Order" docNo={sc.po.no} tone="slate">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-slate-500">
                  <th className="text-left font-semibold pb-1">Item</th>
                  <th className="text-right font-semibold pb-1">Qty</th>
                  <th className="text-right font-semibold pb-1">Unit</th>
                </tr>
              </thead>
              <tbody>
                {sc.po.rows.map((r) => (
                  <tr key={r.item} className="border-t border-slate-100">
                    <td className="py-1.5 pr-2 text-slate-700">{r.item}</td>
                    <td className="py-1.5 text-right tabular">{r.qty}</td>
                    <td className="py-1.5 text-right tabular">{money(r.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Doc>

          {/* Goods receipt */}
          <Doc title="Goods Receipt" docNo={sc.receipt.no} tone="slate">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-slate-500">
                  <th className="text-left font-semibold pb-1">Item</th>
                  <th className="text-right font-semibold pb-1">Received</th>
                </tr>
              </thead>
              <tbody>
                {sc.receipt.rows.map((r) => (
                  <tr key={r.item} className="border-t border-slate-100">
                    <td className="py-1.5 pr-2 text-slate-700">{r.item}</td>
                    <td className="py-1.5 text-right tabular">{r.qty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Doc>

          {/* Vendor invoice (interactive) */}
          <Doc title="Vendor Invoice" docNo={sc.invoice.no} tone="brand">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-slate-500">
                  <th className="text-left font-semibold pb-1">Item</th>
                  <th className="text-right font-semibold pb-1">Qty</th>
                  <th className="text-right font-semibold pb-1">Unit</th>
                  <th className="text-right font-semibold pb-1">Amount</th>
                </tr>
              </thead>
              <tbody>
                {sc.invoice.rows.map((r, i) => (
                  <tr key={r.item} className="border-t border-slate-100">
                    <td className="py-1 pr-1 text-slate-700">{r.item}</td>
                    <td className="py-1 text-right"><Cell id={`r${i}-qty`}>{r.qty}</Cell></td>
                    <td className="py-1 text-right"><Cell id={`r${i}-price`}>{money(r.price)}</Cell></td>
                    <td className="py-1 text-right"><Cell id={`r${i}-amount`}>{money(r.qty * r.price)}</Cell></td>
                  </tr>
                ))}
                <tr className="border-t border-slate-200">
                  <td colSpan={3} className="pt-2 text-right text-xs text-slate-500">Subtotal</td>
                  <td className="pt-2 text-right"><Cell id="subtotal">{money(subtotal)}</Cell></td>
                </tr>
                <tr>
                  <td colSpan={3} className="text-right text-xs text-slate-500">GST (5%)</td>
                  <td className="text-right"><Cell id="gst">{money(sc.invoice.gst)}</Cell></td>
                </tr>
                <tr>
                  <td colSpan={3} className="text-right text-xs font-semibold text-slate-700">Total due</td>
                  <td className="text-right"><Cell id="total">{money(total)}</Cell></td>
                </tr>
              </tbody>
            </table>
          </Doc>
        </div>

        {/* Feedback */}
        <div className="mt-5 min-h-[3rem]" aria-live="polite">
          {!isSolved && wrong && (
            <p className="text-sm font-medium text-amber-800">Not that one. That figure agrees with the PO and the receipt.</p>
          )}
          {!isSolved && !wrong && (
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setShowHint(true)} className="btn-secondary text-sm">
                Need a hint?
              </button>
              <button type="button" onClick={() => setRevealed(true)} className="text-sm font-semibold text-slate-500 hover:text-[var(--brand)] underline underline-offset-4">
                Show me the answer
              </button>
              {showHint && <p className="text-sm text-slate-600 basis-full">{sc.hint}</p>}
            </div>
          )}
          {isSolved && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 md:p-5">
              <p className="text-sm font-semibold text-indigo-900">
                {solved[sc.id] ? "Found it. " : ""}
                {sc.finding}
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-indigo-800">How I would resolve it</p>
              <ol className="mt-2 space-y-1.5 text-sm text-slate-700 list-decimal pl-5">
                {sc.resolution.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ol>
              {idx < SCENARIOS.length - 1 ? (
                <button type="button" onClick={() => go(idx + 1)} className="btn-primary text-sm mt-4">
                  Next invoice <span aria-hidden>→</span>
                </button>
              ) : (
                <p className="mt-4 text-sm font-semibold text-slate-800">
                  That is the daily work of an AP desk: match, question, resolve, then pay.{" "}
                  <a href="#contact" className="brand-text underline underline-offset-4">Let&apos;s talk</a>.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Doc({
  title,
  docNo,
  tone,
  children,
}: {
  title: string;
  docNo: string;
  tone: "slate" | "brand";
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-xl border bg-white p-4 ${
        tone === "brand" ? "border-[var(--brand)] shadow-md ring-1 ring-indigo-100" : "border-slate-200"
      }`}
    >
      <div className="flex items-baseline justify-between mb-2">
        <p className={`text-xs font-bold uppercase tracking-[0.14em] ${tone === "brand" ? "brand-text" : "text-slate-500"}`}>
          {title}
        </p>
        <p className="text-[11px] font-semibold text-slate-400 tabular">{docNo}</p>
      </div>
      {children}
    </div>
  );
}
