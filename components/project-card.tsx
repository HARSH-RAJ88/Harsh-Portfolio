"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  name: string;
  tag: string;
  description: string;
  outcomes: string[];
  tech: string[];
  github?: string;
  demo?: string;
  demoLabel?: string;
  period?: string;
  featured?: boolean;
  spotlight?: boolean;
  flow?: string[];
  metrics?: Array<{ label: string; value: string }>;
  codeSnippet?: string;
};

export function ProjectCard({
  name,
  tag,
  description,
  outcomes,
  tech,
  github,
  demo,
  demoLabel,
  period,
  featured = false,
  spotlight = false,
  flow,
  metrics,
  codeSnippet
}: ProjectCardProps) {
  const primaryCta = demo
    ? { href: demo, label: demoLabel ?? "Live Demo", icon: "external" as const }
    : github
      ? { href: github, label: "View Repository", icon: "github" as const }
      : null;
  const secondaryGithubCta = demo && github ? github : null;

  return (
    <TiltCard className="group h-full">
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={cn(
          "glass-card relative h-full overflow-hidden",
          featured
            ? "border-indigo-400/30 bg-gradient-to-br from-slate-950 via-indigo-950/60 to-slate-950 p-7 shadow-[0_24px_70px_-28px_rgba(108,99,255,0.75)] lg:p-10"
            : spotlight
              ? "border-[#7c8dff]/20 bg-gradient-to-br from-[#18274a] via-card to-card p-7 shadow-[0_24px_70px_-38px_rgba(59,75,255,0.45)]"
              : "p-6"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100",
            featured
              ? "bg-gradient-to-br from-indigo-500/15 via-sky-500/5 to-violet-500/15"
              : spotlight
                ? "bg-gradient-to-br from-indigo-500/12 via-sky-500/6 to-transparent"
                : "bg-gradient-to-br from-indigo-500/10 via-sky-500/5 to-violet-500/10"
          )}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl opacity-0 transition duration-300 group-hover:opacity-100" />
        <div
          className={cn(
            "pointer-events-none absolute -bottom-28 -left-24 h-56 w-56 rounded-full blur-3xl opacity-0 transition duration-300 group-hover:opacity-100",
            featured ? "bg-[#6C63FF]/35" : spotlight ? "bg-indigo-400/25" : "bg-sky-500/25"
          )}
        />

        <div className="relative z-10 flex h-full flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <p
                className={cn(
                  "inline-flex w-fit rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
                  featured
                    ? "border-indigo-300/25 bg-indigo-950/70 text-indigo-100"
                    : spotlight
                      ? "border-[#7c8dff]/20 bg-[#22345d]/60 text-[#d8e0ff]"
                      : "border-border bg-background text-muted-foreground"
                )}
              >
                {tag}
              </p>
              <h3
                className={cn(
                  "font-semibold",
                  featured
                    ? "text-3xl text-slate-100 md:text-4xl"
                    : spotlight
                      ? "text-[1.85rem] text-foreground"
                      : "text-2xl text-foreground"
                )}
              >
                {name}
              </h3>
              <p
                className={cn(
                  "leading-relaxed",
                  featured ? "text-sm text-slate-300 md:text-base" : "text-sm text-muted-foreground md:text-base"
                )}
              >
                {description}
              </p>
            </div>
            {period ? (
              <span
                className={cn(
                  "rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
                  featured
                    ? "border-indigo-300/25 bg-indigo-950/60 text-indigo-100"
                    : spotlight
                      ? "border-[#7c8dff]/20 bg-[#22345d]/60 text-[#d8e0ff]"
                      : "border-border bg-background text-muted-foreground"
                )}
              >
                {period}
              </span>
            ) : null}
          </div>

          {featured ? (
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-6">
                <ul className="space-y-2.5">
                  {outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-sm text-slate-300 md:text-[0.95rem]">
                      <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#6C63FF]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                {metrics?.length ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {metrics.map((metric) => (
                      <div key={metric.label} className="rounded-xl border border-indigo-300/20 bg-indigo-900/20 p-4">
                        <p className="text-xl font-semibold text-indigo-200">{metric.value}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-300/80">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="space-y-5">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-indigo-300/25 bg-indigo-950/70 px-3 py-1 text-xs font-medium text-indigo-100"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {flow?.length ? (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">Commerce Flow</p>
                    <div className="rounded-xl border border-indigo-300/20 bg-slate-950/60 p-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {flow.map((step, index) => (
                          <div key={step} className="flex items-center gap-2">
                            <span className="rounded-md border border-indigo-300/20 bg-indigo-950/60 px-2.5 py-1 text-xs font-medium text-slate-200">
                              {step}
                            </span>
                            {index < flow.length - 1 ? <span className="text-xs text-indigo-300/80">-&gt;</span> : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}

                {codeSnippet ? (
                  <div className="rounded-xl border border-indigo-300/20 bg-black/35 p-3">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">Single SDK Call</p>
                    <pre className="overflow-x-auto rounded-md bg-slate-950/80 p-3 text-xs text-sky-200">
                      <code>{codeSnippet}</code>
                    </pre>
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col gap-6">
              <div
                className={cn(
                  "rounded-2xl border p-4",
                  spotlight ? "border-[#7c8dff]/16 bg-[#203158]/45" : "border-border bg-background"
                )}
              >
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Project Highlights
                </p>
                <ul className="space-y-2.5">
                  {outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span
                        className={cn(
                          "mt-[7px] h-1.5 w-1.5 rounded-full",
                          spotlight ? "bg-[#90a2ff]" : "bg-primary"
                        )}
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {tech.map((item) => (
                    <span
                      key={item}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium",
                        spotlight
                          ? "border-[#7c8dff]/18 bg-[#22345d]/55 text-[#e4e9ff]"
                          : "border-border bg-muted text-muted-foreground"
                      )}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {primaryCta || secondaryGithubCta ? (
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
              {primaryCta ? (
                <a
                  href={primaryCta.href}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition",
                    featured
                      ? "bg-[#6C63FF] text-white hover:bg-[#7870ff]"
                      : spotlight
                        ? "bg-[#dbe2ff] text-[#13213f] hover:bg-[#eef2ff]"
                        : "border border-border bg-card text-foreground hover:border-primary hover:text-primary"
                  )}
                >
                  {primaryCta.icon === "github" ? <Github size={16} /> : null}
                  {primaryCta.label}
                  {primaryCta.icon === "external" ? <ArrowUpRight size={16} /> : null}
                </a>
              ) : null}

              {secondaryGithubCta ? (
                <a
                  href={secondaryGithubCta}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-semibold transition",
                    featured
                      ? "border-indigo-300/30 bg-indigo-950/45 text-indigo-100 hover:border-indigo-300/55"
                      : spotlight
                        ? "border-[#7c8dff]/18 bg-[#22345d]/55 text-[#e4e9ff] hover:border-[#7c8dff]/35"
                        : "border-border bg-card text-foreground hover:text-primary"
                  )}
                >
                  <Github size={16} />
                  GitHub
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </motion.article>
    </TiltCard>
  );
}
