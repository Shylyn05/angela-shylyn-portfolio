import { Github, Linkedin, Mail } from "lucide-react";
import { profileData } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#050811] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-slate-200">
            {profileData.name}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            &copy; {year} Angela Shylyn P. Built with React.js, Tailwind CSS &amp;
            Vite.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-400">
          <a
            href={`mailto:${profileData.links.email}`}
            aria-label="Email Angela Shylyn"
            className="inline-flex items-center gap-1.5 rounded-md p-1.5 transition-colors hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Email</span>
          </a>
          <a
            href={profileData.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-1.5 rounded-md p-1.5 transition-colors hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href={profileData.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-1.5 rounded-md p-1.5 transition-colors hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <a
            href={profileData.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md px-2 py-1 font-mono transition-colors hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            LeetCode
          </a>
          <a
            href={profileData.links.codechef}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md px-2 py-1 font-mono transition-colors hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            CodeChef
          </a>
        </div>
      </div>
    </footer>
  );
}
