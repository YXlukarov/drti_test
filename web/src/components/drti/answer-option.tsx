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
        "w-full min-h-[4.9rem] rounded-[1.25rem] border px-5 py-3.5 text-left option-card",
        selected
          ? "option-hit border-[color:var(--gold-bright)] bg-[linear-gradient(180deg,rgba(124,22,39,0.34),rgba(21,17,24,0.92))] text-zinc-50 shadow-[0_18px_40px_rgba(124,22,39,0.18)]"
          : "border-[color:var(--line)] bg-[rgba(12,16,25,0.86)] text-zinc-100 hover:border-[color:var(--gold)]/60 hover:bg-[rgba(18,22,33,0.94)]",
      ].join(" ")}
    >
      <span className="flex items-start gap-3.5">
        <span className="ritual-display w-8 shrink-0 pt-0.5 text-[0.96rem] font-semibold tracking-[0.34em] text-[color:var(--gold-bright)]/80">
          {id}
        </span>
        <span className="flex-1 text-[1.04rem] leading-7 font-medium text-zinc-50 sm:text-[1.1rem]">
          {text}
        </span>
      </span>
    </button>
  );
}
