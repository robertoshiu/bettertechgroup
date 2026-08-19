interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  desc?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  desc,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold leading-tight">{title}</h2>
      {desc && <p className="mt-4 leading-relaxed text-muted">{desc}</p>}
    </div>
  );
}
