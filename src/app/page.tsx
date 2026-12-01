import { SITE } from "@/lib/constants";

/*
 * The only page that is built while DRAFT_MODE is on. Everything else lives in
 * `src/app/_draft/` (a Next private folder, so it is not routed) and comes back
 * by moving those directories up one level.
 *
 * No phone number, no quote form, no links to routes that no longer exist —
 * the page states the situation and gives one writable contact: email.
 */
export default function Page() {
  return (
    <section className="flex-1 flex items-center justify-center px-6 py-24">
      <div className="max-w-xl text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-brand-500">{SITE.domain}</p>
        <h1 className="mt-5 text-3xl sm:text-4xl font-bold text-white">
          This site isn&apos;t live yet.
        </h1>
        <p className="mt-6 text-jtc-slate leading-relaxed">
          {SITE.name} isn&apos;t operating at the moment, so there is nothing here to quote,
          book or buy. The site is switched off on purpose and will come back up when it
          has something real to offer.
        </p>
        <p className="mt-8 text-jtc-slate">
          Questions in the meantime:{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="font-semibold text-brand-500 hover:text-white transition-colors"
          >
            {SITE.email}
          </a>
        </p>
      </div>
    </section>
  );
}
