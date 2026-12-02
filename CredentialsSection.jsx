import { ArrowUpRight, Award, BadgeCheck, Code, Trophy } from "lucide-react";
import SectionHeader from "./SectionHeader";
import {
  achievements,
  certifications,
  competitiveProgramming,
} from "../data/portfolioData";

export default function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="credentials-heading"
          eyebrow="Achievements & Certifications"
          title="Hackathons, Competitive Coding & Credentials"
          description="Problem-solving consistency across competitive programming platforms alongside hackathon recognition and cloud/AI certifications."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Hackathons + Competitive Programming */}
          <div className="space-y-6 lg:col-span-7">
            {/* Hackathons */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <Trophy className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  Hackathon Recognition
                </h3>
              </div>

              <div className="space-y-3">
                {achievements.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-900/50 p-4"
                  >
                    <div>
                      <h4 className="text-sm font-semibold text-slate-100">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                        {item.detail}
                      </p>
                    </div>
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/80"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Competitive Programming */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <Code className="h-5 w-5 text-indigo-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  Competitive Programming &amp; DSA
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {competitiveProgramming.map((cp) => {
                  const content = (
                    <div className="flex h-full items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 p-4 transition-colors hover:border-cyan-400/40">
                      <div>
                        <p className="font-mono text-xs text-slate-400">
                          {cp.platform}
                        </p>
                        <p className="mt-0.5 font-display text-lg font-bold text-slate-100">
                          {cp.rating}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {cp.detail}
                        </p>
                      </div>
                      {cp.url && (
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-cyan-400"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );

                  return cp.url ? (
                    <a
                      key={cp.platform}
                      href={cp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${cp.platform} profile — ${cp.rating}`}
                      className="block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={cp.platform}>{content}</div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
            <div>
              <div className="mb-5 flex items-center gap-2.5">
                <BadgeCheck className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  Certifications
                </h3>
              </div>

              <div className="space-y-3.5">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4"
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                        {cert.issuer}
                      </span>
                      <span className="rounded-md border border-slate-700/80 bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                        {cert.tag}
                      </span>
                    </div>
                    <h4 className="text-sm font-medium leading-snug text-slate-100">
                      {cert.title}
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
