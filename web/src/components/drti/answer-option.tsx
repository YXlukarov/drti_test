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
        "w-full border px-5 py-5 text-left",
        selected
          ? "option-hit border-[color:var(--gold)] bg-[linear-gradient(180deg,rgba(124,22,39,0.34),rgba(21,17,24,0.92))] text-zinc-50 shadow-[0_18px_40px_rgba(124,22,39,0.18)]"
          : "border-[color:var(--line)] bg-[rgba(12,16,25,0.86)] text-zinc-100 hover:border-[color:var(--gold)]/60 hover:bg-[rgba(18,22,33,0.94)]",
      ].join(" ")}
    >
      <span className="ritual-display block text-sm tracking-[0.42em] text-[color:var(--gold-bright)]/75">
        {id}
      </span>
      <span className="mt-3 block text-base leading-8 sm:text-lg">{text}</span>
    </button>
  );
}
