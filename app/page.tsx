import Link from "next/link";

import { examplePrivacyTypes, formatPrivacyType } from "./privacy-content";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#f1f5f9,_#ffffff_45%,_#f8fafc)] px-6 py-16 text-slate-950">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <section className="rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.35)] backdrop-blur md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            Privacy Pages
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
            Dynamic privacy pages routed directly by type.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Each slug renders its own privacy page at the root level, such as
            ` /octaprize ` or ` /cosy-green `.
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {examplePrivacyTypes.map((type) => (
            <Link
              key={type}
              href={`/${type}`}
              className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white transition-transform duration-200 hover:-translate-y-1"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                /{type}
              </p>
              <h2 className="mt-4 text-2xl font-semibold">
                {formatPrivacyType(type)}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Opens the branded privacy policy view for this route type.
              </p>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
