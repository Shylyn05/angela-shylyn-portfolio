import { CheckCircle2, Compass, GraduationCap, MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { alignmentData, profileData } from "../data/portfolioData";

export default function AboutSection() {
  const { education } = profileData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-heading"
          eyebrow="About & Engineering Focus"
          title="Grounded in Backend & LLM Integration, Built to Grow"
          description={alignmentData.subheading}
        />

        {/* Top row: Summary + Education */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl p-6 sm:p-7 lg:col-span-7">
            <h3 className="font-display text-lg font-semibold text-slate-100">
              Engineering Background
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {profileData.summary}
            </p>
          </div>

          <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                    Education
                  </p>
                  <h3 className="font-display text-base font-semibold text-slate-100">
                    {education.degree}
                  </h3>
                </div>
              </div>

              <p className="text-sm font-medium text-slate-200">
                {education.college}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>{profileData.location}</span>
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-4">
              <div className="rounded-xl bg-slate-900/70 px-3.5 py-2.5">
                <span className="block font-mono text-[11px] uppercase text-slate-400">
                  Graduation
                </span>
                <span className="mt-0.5 block font-display text-lg font-semibold text-slate-100">
                  {education.graduationYear}
                </span>
              </div>
              <div className="rounded-xl bg-slate-900/70 px-3.5 py-2.5">
                <span className="block font-mono text-[11px] uppercase text-slate-400">
                  CGPA
                </span>
                <span className="mt-0.5 block font-display text-lg font-semibold text-cyan-300">
                  {education.cgpa}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row: Hands-On Experience vs Exploring Next */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6 sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  Hands-On Experience
                </h3>
              </div>
              <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                Built &amp; Implemented
              </span>
            </div>

            <div className="space-y-4">
              {alignmentData.handsOnExperience.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4"
                >
                  <h4 className="text-sm font-semibold text-slate-100">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {item.detail}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-700/80 bg-slate-950/70 px-2 py-0.5 font-mono text-[11px] text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Compass className="h-5 w-5 text-indigo-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  Exploring Next
                </h3>
              </div>
              <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
                Target Learning Areas
              </span>
            </div>

            <p className="mb-4 text-xs leading-relaxed text-slate-400 sm:text-sm">
              Technologies and architectures I am actively studying and eager to
              contribute to in an AI software engineering internship:
            </p>

            <div className="space-y-3.5">
              {alignmentData.exploringNext.map((item) => (
                <div
                  key={item.topic}
                  className="rounded-xl border border-indigo-500/15 bg-slate-900/50 p-4"
                >
                  <h4 className="text-sm font-semibold text-indigo-200">
                    {item.topic}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
