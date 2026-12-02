import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  ServerCog,
  Wrench,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { skillCategories } from "../data/portfolioData";

const iconMap = {
  languages: Code2,
  "ai-gen-ai": BrainCircuit,
  backend: ServerCog,
  frontend: Layout,
  databases: Database,
  "tools-cs": Wrench,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="skills-heading"
          eyebrow="Technical Stack"
          title="Skills & Engineering Foundations"
          description="Practical tools across AI integration, Python backend services, full-stack interfaces, and relational/NoSQL databases. Highlighted pills reflect my primary stack."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.id] || Code2;
            const isCyan = category.accent === "cyan";

            return (
              <div
                key={category.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                      isCyan
                        ? "border-cyan-400/25 bg-cyan-500/10 text-cyan-300"
                        : "border-indigo-400/25 bg-indigo-500/10 text-indigo-300"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-100">
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors ${
                        skill.priority
                          ? isCyan
                            ? "border-cyan-400/35 bg-cyan-500/10 text-cyan-200"
                            : "border-indigo-400/35 bg-indigo-500/10 text-indigo-200"
                          : "border-slate-800 bg-slate-900/70 text-slate-300"
                      }`}
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
