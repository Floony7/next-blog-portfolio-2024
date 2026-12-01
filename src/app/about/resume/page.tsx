import type { Metadata } from "next";
import Link from "next/link";
import { earlierRoles, education, engineeringRoles, skillGroups } from "./resume-data";

export const metadata: Metadata = {
  title: "Résumé | Fred Lunjevich",
  description:
    "Fred Lunjevich’s experience as a senior frontend engineer working with React, TypeScript, Next.js and headless ecommerce.",
};

export default function ResumePage() {
  return (
    <article className="site-width mb-16 mt-10 sm:mt-14">
      <Link
        href="/about"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--clr-teal-accent)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <span aria-hidden="true">←</span> Back to About
      </Link>

      <header className="glass-panel relative mt-5 overflow-hidden rounded-[1.75rem] px-5 py-8 sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--clr-teal-accent)] via-[var(--clr-sky-accent)] to-[var(--clr-pink-accent)]"
        />
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--clr-teal-accent)]">
          Résumé
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Fred Lunjevich
        </h1>
        <p className="mt-3 text-lg font-semibold text-[var(--clr-teal-accent)] sm:text-2xl">
          Senior Frontend Engineer
        </p>
        <p className="mt-5 max-w-[65ch] leading-relaxed text-[var(--clr-muted)] sm:text-lg">
          I build React, TypeScript and Next.js products, with commercial
          experience leading headless ecommerce delivery, integrating CMS
          platforms and APIs, and improving production performance. I&apos;m
          extending that experience into full-stack product engineering by
          building SaaS tools with Node.js and PostgreSQL.
        </p>

        <dl className="mt-8 grid gap-5 border-t border-[var(--clr-border)] pt-6 sm:grid-cols-2">
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-sm leading-relaxed text-[var(--clr-muted)]">
              Revenue increase after a headless B2B ecommerce launch
            </dt>
            <dd className="text-3xl font-bold tracking-tight sm:text-4xl">21.5%</dd>
          </div>
          <div className="flex flex-col-reverse gap-1 sm:border-l sm:border-[var(--clr-border)] sm:pl-6">
            <dt className="text-sm leading-relaxed text-[var(--clr-muted)]">
              Additional funding the StretchSense product helped secure
            </dt>
            <dd className="text-3xl font-bold tracking-tight sm:text-4xl">US$7.6M</dd>
          </div>
        </dl>
      </header>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,0.47fr)]">
        <div className="space-y-10">
          <section aria-labelledby="engineering-experience">
            <h2 id="engineering-experience" className="text-2xl font-bold tracking-tight sm:text-3xl">
              Engineering experience
            </h2>
            <ol className="mt-5 space-y-4" role="list">
              {engineeringRoles.map(({ title, company, dates, highlights }) => (
                <li key={company} className="glass-panel rounded-[1.5rem] p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div>
                      <h3 className="text-xl font-bold">{title}</h3>
                      <p className="mt-1 font-semibold text-[var(--clr-teal-accent)]">{company}</p>
                    </div>
                    <p className="font-mono text-sm text-[var(--clr-muted)]">{dates}</p>
                  </div>
                  <ul className="mt-5 list-disc space-y-2.5 pl-5 leading-relaxed text-[var(--clr-muted)] marker:text-[var(--clr-teal-accent)]">
                    {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="earlier-experience">
            <h2 id="earlier-experience" className="text-2xl font-bold tracking-tight sm:text-3xl">
              Earlier experience
            </h2>
            <ol className="mt-5 divide-y divide-[var(--clr-border)] border-y border-[var(--clr-border)]" role="list">
              {earlierRoles.map(({ title, company, dates, summary }) => (
                <li key={title} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-bold">{title}</h3>
                    <p className="font-mono text-sm text-[var(--clr-muted)]">{dates}</p>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[var(--clr-teal-accent)]">{company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--clr-muted)]">{summary}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <section aria-labelledby="skills" className="glass-panel rounded-[1.5rem] p-5 sm:p-6">
            <h2 id="skills" className="text-2xl font-bold tracking-tight">Skills</h2>
            {skillGroups.map(({ title, skills }) => (
              <div key={title} className="mt-5">
                <h3 className="text-sm font-bold">{title}</h3>
                <ul className="mt-2 flex flex-wrap gap-2" role="list">
                  {skills.map((skill) => <li key={skill} className="soft-tag">{skill}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section aria-labelledby="education" className="glass-panel rounded-[1.5rem] p-5 sm:p-6">
            <h2 id="education" className="text-2xl font-bold tracking-tight">Education</h2>
            <ul className="mt-1 divide-y divide-[var(--clr-border)]" role="list">
              {education.map(({ qualification, institution, dates }) => (
                <li key={qualification} className="py-4 last:pb-0">
                  <h3 className="text-sm font-bold leading-relaxed">{qualification}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--clr-muted)]">{institution}</p>
                  <p className="mt-2 font-mono text-sm text-[var(--clr-muted)]">{dates}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
