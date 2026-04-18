import { CATEGORY_EMOJI, CATEGORY_LABEL, type Category } from "@/types/festival";

const TONE: Record<Category, string> = {
  food: "bg-amber-50 text-amber-700 border-amber-200",
  culture: "bg-violet-50 text-violet-700 border-violet-200",
  nature: "bg-emerald-50 text-emerald-700 border-emerald-200",
  tradition: "bg-rose-50 text-rose-700 border-rose-200",
  music: "bg-sky-50 text-sky-700 border-sky-200",
  etc: "bg-slate-50 text-slate-700 border-slate-200",
};

export function CategoryTag({
  category,
  size = "sm",
}: {
  category: Category;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border ${TONE[category]} ${
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      }`}
    >
      <span>{CATEGORY_EMOJI[category]}</span>
      <span>{CATEGORY_LABEL[category]}</span>
    </span>
  );
}
