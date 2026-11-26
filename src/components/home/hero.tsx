import Image from "next/image";
import Link from "next/link";
import {
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import GlassPanel from "./glass-panel";

const technologyLogos = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "NestJS", Icon: SiNestjs },
];

export const Hero = () => {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24">
      <article className="site-width grid gap-12 lg:grid-cols-[minmax(0,0.96fr)_minmax(320px,0.82fr)] lg:items-center">
        <div className="flex flex-col gap-7">
          <p className="flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-[var(--clr-muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--clr-pink-accent)]" />
            Senior frontend engineer
          </p>

          <div className="space-y-5">
            <h1 className="max-w-5xl text-balance text-3xl font-semibold leading-[1.02] tracking-normal sm:text-5xl lg:text-6xl">
              <span className="gradient-text">Crafting Exceptional</span>
              <span className="gradient-text-reverse">
                {" "}
                Digital Experiences.
              </span>
            </h1>
            <p className="max-w-2xl text-xl leading-relaxed text-[var(--clr-muted)] sm:text-2xl">
              I solve complex frontend problems with React, TypeScript and
              Next.js, making applications faster, more accessible and
              frictionless.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/portfolio"
              className="rounded-full bg-[var(--clr-teal-accent)] px-5 py-3 font-semibold text-slate-950 no-underline transition hover:bg-[var(--clr-sky-accent)]"
            >
              View selected work
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-[var(--clr-border)] bg-[var(--clr-surface)] px-5 py-3 font-semibold text-[var(--clr-text)] no-underline transition hover:border-[var(--clr-sky-accent)] hover:text-[var(--clr-sky-accent)]"
            >
              About Fred
            </Link>
          </div>

          <ul
            role="list"
            aria-label="Technologies"
            className="flex justify-around list-none mx-auto lg:mx-0 gap-4 p-0 text-[var(--clr-muted)] sm:gap-5"
          >
            {technologyLogos.map(({ name, Icon }) => (
              <li key={name} title={name}>
                <Icon
                  aria-hidden="true"
                  className="h-10 w-10 sm:h-11 sm:w-11"
                />
                <span className="sr-only">{name}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="relative min-h-[430px]" aria-label="Portfolio visual">
          {/* <div className="absolute inset-x-4 top-4 h-[380px] rounded-[42%_58%_54%_46%/44%_41%_59%_56%] border border-[var(--clr-border)] bg-[linear-gradient(140deg,var(--clr-glow-teal),transparent_38%),radial-gradient(circle_at_70%_22%,var(--clr-glow-sky),transparent_34%),radial-gradient(circle_at_62%_78%,var(--clr-glow-pink),transparent_36%),var(--clr-surface)]" /> */}
          <div className="relative mx-auto mt-12 w-[min(88%,360px)] rotate-[-2deg] rounded-[38%_62%_45%_55%/48%_40%_60%_52%] border border-[var(--clr-border)] bg-[var(--clr-surface)] p-3 shadow-2xl shadow-slate-950/20">
            <Image
              className="aspect-square w-full rounded-[36%_64%_42%_58%/52%_44%_56%_48%] object-cover"
              src="/images/fred.png"
              alt="Fred Lunjevich"
              width={420}
              height={420}
              priority={true}
            />
          </div>
          <GlassPanel />
        </aside>
      </article>
    </section>
  );
};
