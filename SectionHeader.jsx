export default function SectionHeader({ eyebrow, title, description, id }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
