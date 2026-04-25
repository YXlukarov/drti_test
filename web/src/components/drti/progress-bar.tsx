export function ProgressBar({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const width = `${(current / total) * 100}%`;

  return (
    <div className="h-1 w-full overflow-hidden bg-zinc-800">
      <div className="h-full bg-amber-500 transition-all" style={{ width }} />
    </div>
  );
}
