export function ProgressBar({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const width = `${(current / total) * 100}%`;

  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.08)]">
      <div
        className="h-full rounded-full bg-[linear-gradient(90deg,var(--gold),#f1d8a8)] transition-all duration-300"
        style={{ width }}
      />
    </div>
  );
}
