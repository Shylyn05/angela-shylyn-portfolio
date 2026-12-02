import { Briefcase, Calendar, MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { internships } from "../data/portfolioData";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="experience-heading"
          eyebrow="Experience"
          title="Internship Timeline"
          description="Practical software development internships building interactive web and mobile applications with React.js, Flutter, and Firebase."
        />

        <div className="relative space-y-8 pl-6 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-indigo-500/40 before:to-transparent sm:pl-10 sm:before:left-[15px]">
          {internships.map((item, idx) => (
            <article key={item.id} className="relative">
              {/* Timeline marker */}
              <span
                className={`absolute -left-6 top-6 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-10 sm:h-8 sm:w-8 ${
                  idx === 0
                    ? "border-cyan-400/60 bg-slate-950 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.25)]"
                    : "border-indigo-400/50 bg-slate-950 text-indigo-300"
                }`}
                aria-hidden="true"
              >
                <Briefcase className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>

              <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-50">
                      {item.role}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-cyan-300">
                      <span>{item.company}</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.location}
                      </span>
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/90 px-3 py-1 font-mono text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>{item.period}</span>
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
