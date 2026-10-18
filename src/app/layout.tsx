import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marzuk Haider Chowdhury | Accounting Portfolio",
  description:
    "Accounting work portfolio of Marzuk Haider Chowdhury. Accounts payable and accounting professional with 8+ years of experience, plus full-cycle accounting practice projects: journal entries, reconciliations, AP, AR and financial statements. Based in Coquitlam, BC.",
  keywords:
    "Marzuk Chowdhury, Accounting Portfolio, Accounts Payable, Accounting Professional, Bookkeeping, Financial Statements, Journal Entries, Trial Balance, Income Statement, Balance Sheet, AP, AR, Reconciliations, QuickBooks, SAP, Microsoft Dynamics 365, Xero",
  authors: [{ name: "Marzuk Haider Chowdhury" }],
  creator: "Marzuk Haider Chowdhury",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} antialiased bg-slate-50 text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
