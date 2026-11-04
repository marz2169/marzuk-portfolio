import { notFound } from "next/navigation";
import { SAMPLES } from "@/lib/work-samples";
import { SiteHeader } from "@/components/SiteHeader";
import { WorkSampleSection } from "@/components/WorkSampleSection";

export function generateStaticParams() {
  return SAMPLES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SAMPLES.find((x) => x.slug === slug);
  return s
    ? { title: `${s.title} | Marzuk Haider Chowdhury`, description: `${s.subtitle}. A practice project from Marzuk Haider Chowdhury's accounting portfolio.` }
    : {};
}

export default async function SamplePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SAMPLES.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <div className="home min-h-screen">
      <SiteHeader variant="detail" backHref="/#samples" pageTitle={s.title} navLinks={[]} />
      <div className="max-w-6xl mx-auto px-6 pt-10">
        <p className="text-sm text-slate-500">
          Practice project. The company and numbers are illustrative, but the work follows real accounting steps.
        </p>
      </div>
      <WorkSampleSection slug={s.slug} fn={s.function} title={s.title} subtitle={s.subtitle} />
    </div>
  );
}
