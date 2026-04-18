import type { Metadata } from "next";

import { getPrivacyPageContent } from "../privacy-content";

type PrivacyPageProps = {
  params: Promise<{ type: string }>;
};

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { type } = await params;
  const content = getPrivacyPageContent(type);

  return {
    title: `${content.brandName} Privacy Policy`,
    description: `Privacy policy for ${content.brandName}.`,
  };
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { type } = await params;
  const content = getPrivacyPageContent(type);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 md:px-10 md:py-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-[0_30px_120px_-40px_rgba(15,23,42,0.9)] backdrop-blur">
          <div className="border-b border-white/10 px-6 py-4 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/80 md:px-8">
            /{content.type}
          </div>
          <div className="px-6 py-8 md:px-8 md:py-10">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
              Privacy Policy
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">
              {content.brandName}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
              {content.intro}
            </p>

            <div className="mt-8 grid gap-4 text-sm text-slate-300 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  Route Type
                </p>
                <p className="mt-2 text-base font-medium text-white">{content.type}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  Last Updated
                </p>
                <p className="mt-2 text-base font-medium text-white">{content.updatedAt}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  Contact
                </p>
                <a
                  href={`mailto:${content.contactEmail}`}
                  className="mt-2 block text-base font-medium text-emerald-300 transition-colors hover:text-emerald-200"
                >
                  {content.contactEmail}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-5">
          {content.sections.map((section) => (
            <article
              key={section.title}
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 md:p-8"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                {section.title}
              </h2>
              <div className="mt-5 grid gap-3 text-sm leading-7 text-slate-300 md:text-base">
                {section.items.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
