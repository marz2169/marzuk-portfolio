import { SiteHeader } from "@/components/SiteHeader";
import { EngineeringSection } from "@/components/EngineeringSection";

export const metadata = {
  title: "Engineering | Marzuk Haider Chowdhury",
  description:
    "WriteHumanly, a production LLM SaaS built solo (multi-model pipeline, fact-integrity checks, ground-truth evals, QLoRA fine-tuning), plus machine learning projects.",
};

export default function EngineeringPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader variant="detail" backHref="/" pageTitle="Engineering" navLinks={[]} />
      <EngineeringSection />
    </div>
  );
}
