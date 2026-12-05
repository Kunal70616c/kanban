import { Pencil, Trash2, User } from "lucide-react";
import { Card } from "@/lib/types";

type Props = {
  card: Card;
  onEdit?: () => void;
  onDelete?: () => void;
};

export function CardView({ card, onEdit, onDelete }: Props) {
  return (
    <div className="group rounded-xl border border-white/10 bg-white/[0.04] p-4 text-[15px] backdrop-blur-sm transition-colors hover:border-white/20">
      <div className="flex items-start justify-between gap-3">
        <p className="break-words font-medium leading-snug">{card.title}</p>
        {(onEdit || onDelete) && (
          <div className="flex shrink-0 gap-1 transition-opacity focus-within:opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
            {onEdit && (
              <button
                onClick={onEdit}
                aria-label="Edit card"
                className="rounded p-1.5 text-white/40 hover:bg-white/10 hover:text-white"
              >
                <Pencil size={15} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                aria-label="Delete card"
                className="rounded p-1.5 text-white/40 hover:bg-white/10 hover:text-red-400"
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
        )}
      </div>
      {card.description && (
        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-white/50">
          {card.description}
        </p>
      )}
      {card.assignee && (
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-xs text-white/60">
          <User size={11} />
          {card.assignee}
        </span>
      )}
    </div>
  );
}
