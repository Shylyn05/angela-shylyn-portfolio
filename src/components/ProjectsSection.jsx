import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Cpu,
  Github,
  Layers,
  Sparkles,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { featuredProject, secondaryProjects } from "../data/portfolioData";

export default function ProjectsSection() {
  const [showDeepDive, setShowDeepDive] = useState(true);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="projects-heading"
          eyebrow="Featured Projects"
          title="Selected Engineering Work"
          description="End-to-end applications spanning LLM API orchestration with FastAPI, machine learning classification benchmarks, and relational full-stack systems."
        />

        {/* Centerpiece Project: Preptor */}
        <article className="glass-panel relative overflow-hidden rounded-3xl border border-cyan-400/25 p-6 shadow-2xl shadow-cyan-950/20 sm:p-8 lg:p-10">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{featuredProject.badge}</span>
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                  {featuredProject.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {featuredProject.subtitle}
                </p>
              </div>

              <a
                href={featuredProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-slate-900/90 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 flex flex-wrap gap-2">
              {featuredProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Summary & Key Features */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Overview
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {featuredProject.summary}
                </p>

                {/* 5-phase flow mini visual */}
                <div className="mt-6 rounded-2xl border border-slate-800/90 bg-slate-950/60 p-4">
                  <p className="mb-3 flex items-center gap-2 font-mono text-xs text-slate-400">
                    <Layers className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>Five-Phase Adaptive Interview Flow</span>
                  </p>
                  <div className="space-y-2">
                    {featuredProject.deepDive.phases.map((phase) => (
                      <div
                        key={phase.step}
                        className="flex items-center gap-3 rounded-lg border border-slate-800/70 bg-slate-900/60 px-3 py-2"
                      >
                        <span className="font-mono text-xs font-semibold text-cyan-300">
                          {phase.step}
                        </span>
                        <span className="text-xs font-medium text-slate-200">
                          {phase.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Key Capabilities
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {featuredProject.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Toggleable Deep Dive Details */}
                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <button
                    type="button"
                    onClick={() => setShowDeepDive((prev) => !prev)}
                    aria-expanded={showDeepDive}
                    className="inline-flex items-center gap-2 font-mono text-xs font-medium text-indigo-300 transition-colors hover:text-indigo-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {showDeepDive
                        ? "Hide Architecture & Problem Breakdown"
                        : "Show Architecture & Problem Breakdown"}
                    </span>
                    {showDeepDive ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>

                  {showDeepDive && (
                    <div className="mt-4 space-y-4 rounded-2xl border border-slate-800/90 bg-slate-950/60 p-5">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <h5 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                            Problem
                          </h5>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                            {featuredProject.deepDive.problem}
                          </p>
                        </div>
                        <div>
                          <h5 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                            Solution
                          </h5>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                            {featuredProject.deepDive.solution}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-slate-800/80 pt-4">
                        <h5 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          Technology Choices
                        </h5>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {featuredProject.deepDive.technologyChoices.map((item) => (
                            <div
                              key={item.choice}
                              className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-3"
                            >
                              <p className="font-mono text-xs font-semibold text-cyan-300">
                                {item.choice}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                {item.reason}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Projects Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs font-medium text-indigo-300">
                    {project.category}
                  </span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-slate-50">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-400 sm:text-sm"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
