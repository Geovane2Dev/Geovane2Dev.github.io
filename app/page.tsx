import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowDown, ArrowUpRight, CodeXml, Cpu } from "lucide-react";
import { projects, skills } from "./projects";

export const dynamic = "force-static";
export const revalidate = 3600;

const link =
  "inline-flex items-center gap-2 text-sm font-medium underline decoration-line underline-offset-4 transition-colors hover:text-accent";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-20 sm:pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-28">
          <div>
            <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted sm:text-sm">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              Independent developer <span aria-hidden="true">/</span> Brazil
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              I build open-source tools, from{" "}
              <span className="text-accent">assembly to the browser.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              Systems and web developer focused on self-hosted software, privacy and
              software that is fast by default.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-80"
              >
                Explore my work <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/geovane2dd"
                className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                <CodeXml size={16} aria-hidden="true" />
                GitHub profile
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-visual relative min-h-80 rounded-2xl border border-line sm:min-h-96">
            <div className="hero-visual-grid absolute inset-0" aria-hidden="true" />
            <div className="relative flex min-h-80 flex-col justify-between p-6 sm:min-h-96 sm:p-8">
              <div className="flex items-start justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  Field notes <span aria-hidden="true">/</span> 2026
                </p>
                <span className="rounded-md border border-line bg-bg/70 p-2 text-accent">
                  <Cpu size={18} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
              <div className="py-10">
                <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  Software, close to the metal
                </p>
                <p className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Less noise.
                  <br />
                  More control.
                </p>
              </div>
              <dl className="divide-y divide-line border-y border-line">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                    Systems
                  </dt>
                  <dd className="text-sm font-medium">x86-64 / C / Linux</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                    Web
                  </dt>
                  <dd className="text-sm font-medium">TypeScript / React</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                    Principles
                  </dt>
                  <dd className="text-sm font-medium">Open / Private / Fast</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  01 <span aria-hidden="true">/</span> Selected work
                </p>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Built with intention.
                </h2>
              </div>
              <p className="max-w-md leading-relaxed text-muted">
                A selection of tools and projects, from native Linux software to
                thoughtful web applications.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <li
                  key={project.name}
                  className="group flex h-full flex-col rounded-xl border border-line bg-bg p-5 transition duration-200 hover:-translate-y-1 hover:border-accent/50 hover:bg-surface sm:p-6"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label={`${project.name} technologies`}
                  >
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-surface px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-5 border-t border-line pt-4">
                    <a href={project.repo} className={`${link} group-hover:decoration-accent`}>
                      Source <ArrowUpRight size={14} aria-hidden="true" />
                      <span className="sr-only"> for {project.name}</span>
                    </a>
                    {project.demo && (
                      <a href={project.demo} className={link}>
                        Live site <ArrowUpRight size={14} aria-hidden="true" />
                        <span className="sr-only"> for {project.name}</span>
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-line bg-surface">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                02 <span aria-hidden="true">/</span> About
              </p>
              <h2 className="max-w-sm text-3xl font-semibold tracking-tight sm:text-4xl">
                Curious about how things work.
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted">
                <p>
                  I am a developer from Brazil working across the stack, from bare-metal
                  x86-64 assembly to TypeScript and React.
                </p>
                <p>
                  I care about tools that leave users in control of their data, and I
                  treat performance, security and ease of maintenance as part of the
                  design rather than a later pass.
                </p>
                <p>Most of what I write is open source and meant to be self-hosted.</p>
              </div>
            </div>
            <div>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Areas I work in
              </h3>
              <dl className="grid gap-3 sm:grid-cols-2">
                {skills.map((skill) => (
                  <div
                    key={skill.area}
                    className="rounded-xl border border-line bg-bg p-5"
                  >
                    <dt className="font-semibold">{skill.area}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted">
                      {skill.items}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-20 sm:py-24 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                03 <span aria-hidden="true">/</span> Contact
              </p>
              <h2 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
                Let&apos;s make useful things.
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">
                The best way to reach me is through GitHub. Open an issue on any
                repository or send a message from my profile.
              </p>
            </div>
            <a
              href="https://github.com/geovane2dd"
              className="inline-flex w-fit items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-80"
            >
              <CodeXml size={16} aria-hidden="true" />
              github.com/geovane2dd
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
