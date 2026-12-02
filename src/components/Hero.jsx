import { useState } from "react";
import {
  ArrowRight,
  Cpu,
  Database,
  Github,
  Layers,
  Mail,
  Server,
  Sparkles,
} from "lucide-react";
import { featuredProject, profileData } from "../data/portfolioData";

export default function Hero() {
  const [activeTab, setActiveTab] = useState("architecture");
  const [activePhase, setActivePhase] = useState(0);

  const phases = featuredProject.deepDive.phases;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-800/70 pb-20 pt-14 sm:pb-24 sm:pt-20"
    >
      {/* Restrained ambient glow */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/12 via-indigo-500/12 to-violet-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column: Intro & CTAs */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
            <span
              className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse-subtle"
              aria-hidden="true"
            />
            <span>{profileData.availabilityBadge}</span>
          </div>

          <p className="font-mono text-sm font-medium text-indigo-300">
            {profileData.name} · B.Tech IT &apos;27
          </p>

          <h1
            id="hero-heading"
            className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
          >
            Building{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
              Intelligent Applications
            </span>{" "}
            with AI &amp; Code.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profileData.subheadline}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/15 transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profileData.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/40 px-5 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-indigo-400/50 hover:text-indigo-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Verified metadata strip */}
          <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Core AI Stack
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-200">
                Python · FastAPI · Gemini API
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Academic Standing
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-200">
                CGPA {profileData.education.cgpa}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Focus Areas
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-200">
                LLM Apps · REST APIs · ML
              </dd>
            </div>
          </dl>
        </div>

        {/* Right column: Interactive AI Engineering Blueprint */}
        <div className="lg:col-span-5">
          <div className="glass-panel overflow-hidden rounded-2xl shadow-2xl shadow-slate-950/60">
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/70 px-4 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              </div>

              <div
                role="tablist"
                aria-label="Engineering blueprint views"
                className="flex rounded-lg border border-slate-800 bg-slate-900/90 p-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "architecture"}
                  onClick={() => setActiveTab("architecture")}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    activeTab === "architecture"
                      ? "bg-cyan-500/15 text-cyan-300"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  preptor_flow
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "profile"}
                  onClick={() => setActiveTab("profile")}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    activeTab === "profile"
                      ? "bg-indigo-500/15 text-indigo-300"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  stack.py
                </button>
              </div>
            </div>

            {/* Panel Body */}
            {activeTab === "architecture" ? (
              <div className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400">
                    System Architecture · Preptor
                  </span>
                  <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                    5-Phase Pipeline
                  </span>
                </div>

                {/* Interactive Pipeline Nodes */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-800/90 bg-slate-900/70 px-3.5 py-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-300">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-100">
                        React.js + Recharts Client
                      </p>
                      <p className="truncate font-mono text-[11px] text-slate-400">
                        Adaptive UI &amp; session analytics view
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-cyan-500/25 bg-slate-900/80 px-3.5 py-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
                      <Server className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-100">
                        Python + FastAPI REST Service
                      </p>
                      <p className="truncate font-mono text-[11px] text-slate-400">
                        Phase orchestration &amp; API endpoints
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-indigo-500/25 bg-slate-900/80 px-3.5 py-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-100">
                        Google Gemini API
                      </p>
                      <p className="truncate font-mono text-[11px] text-slate-400">
                        Contextual question generation
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-800/90 bg-slate-900/70 px-3.5 py-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-300">
                      <Database className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-100">
                        Firebase Persistence
                      </p>
                      <p className="truncate font-mono text-[11px] text-slate-400">
                        Session history &amp; interview reports
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phase selector */}
                <div className="mt-4 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-slate-400">
                      Active Stage Preview
                    </span>
                    <span className="font-mono text-[11px] text-cyan-300">
                      {phases[activePhase].label} / 05
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {phases.map((phase, idx) => (
                      <button
                        key={phase.step}
                        type="button"
                        onClick={() => setActivePhase(idx)}
                        className={`rounded-md py-1.5 font-mono text-[11px] font-medium transition-colors ${
                          activePhase === idx
                            ? "bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/40"
                            : "bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                        }`}
                      >
                        {phase.step}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2.5 flex items-center gap-2 text-xs text-slate-200">
                    <Cpu className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>{phases[activePhase].title}</span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-5">
                <pre className="overflow-x-auto font-mono text-xs leading-6 text-slate-300">
                  <code>
                    <span className="text-indigo-400">engineer</span> = &#123;{"\n"}
                    {"  "}<span className="text-cyan-300">&quot;name&quot;</span>: <span className="text-emerald-300">&quot;Angela Shylyn P&quot;</span>,{"\n"}
                    {"  "}<span className="text-cyan-300">&quot;degree&quot;</span>: <span className="text-emerald-300">&quot;B.Tech IT (2027)&quot;</span>,{"\n"}
                    {"  "}<span className="text-cyan-300">&quot;cgpa&quot;</span>: <span className="text-amber-300">8.54</span>,{"\n"}
                    {"  "}<span className="text-cyan-300">&quot;built_with&quot;</span>: [{"\n"}
                    {"    "}<span className="text-emerald-300">&quot;Python&quot;</span>, <span className="text-emerald-300">&quot;FastAPI&quot;</span>,{"\n"}
                    {"    "}<span className="text-emerald-300">&quot;Google Gemini API&quot;</span>,{"\n"}
                    {"    "}<span className="text-emerald-300">&quot;React.js&quot;</span>, <span className="text-emerald-300">&quot;SQL&quot;</span>, <span className="text-emerald-300">&quot;Scikit-learn&quot;</span>{"\n"}
                    {"  "}],{"\n"}
                    {"  "}<span className="text-cyan-300">&quot;exploring_next&quot;</span>: [{"\n"}
                    {"    "}<span className="text-emerald-300">&quot;LLM Agents &amp; Tool Use&quot;</span>,{"\n"}
                    {"    "}<span className="text-emerald-300">&quot;RAG &amp; Semantic Search&quot;</span>,{"\n"}
                    {"    "}<span className="text-emerald-300">&quot;Retrieval Ranking &amp; Evals&quot;</span>{"\n"}
                    {"  "}]{"\n"}
                    &#125;
                  </code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
