interface AnswerOptionProps {
  id: "A" | "B" | "C" | "D";
  text: string;
  selected: boolean;
  onSelect: () => void;
}

export function AnswerOption({
  id,
  text,
  selected,
  onSelect,
}: AnswerOptionProps) {
  return (
    <button
      type="button"
      aria-label={`选择 ${id}：${text}`}
      onClick={onSelect}
      className={[
        "w-full border px-4 py-4 text-left transition-colors",
        selected
          ? "border-amber-500 bg-amber-500/10 text-zinc-50"
          : "border-zinc-800 bg-slate-900 text-zinc-200",
      ].join(" ")}
    >
      <span className="block text-xs uppercase tracking-[0.35em] text-zinc-400">
        {id}
      </span>
      <span className="mt-2 block text-sm leading-6">{text}</span>
    </button>
  );
}
