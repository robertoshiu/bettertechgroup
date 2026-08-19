interface StatBlockProps {
  value: string;
  label: string;
  sub?: string;
}

export default function StatBlock({ value, label, sub }: StatBlockProps) {
  return (
    <div>
      <p className="text-wafer font-latin text-4xl font-bold tabular">
        {value}
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
      {sub && <p className="mt-1 text-xs text-muted/70">{sub}</p>}
    </div>
  );
}
