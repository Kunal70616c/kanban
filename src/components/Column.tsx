"use client";
import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { Card, ColumnId } from "@/lib/types";
import { SortableCard } from "./SortableCard";

type Props = {
  id: ColumnId;
  title: string;
  cards: Card[];
  onAdd: (column: ColumnId, title: string) => void;
  onUpdate: (id: string, patch: Partial<Pick<Card, "title" | "description" | "assignee">>) => void;
  onDelete: (id: string) => void;
};

export function Column({ id, title, cards, onAdd, onUpdate, onDelete }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const [adding, setAdding] = useState(false);
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    onAdd(id, text);
    setText(""); // stay open so you can add several in a row
  };

  return (
    <section
      className={`flex flex-col rounded-2xl border bg-white/[0.015] p-3 transition-colors ${
        isOver ? "border-white/25" : "border-white/[0.07]"
      }`}
    >
      <header className="mb-3 flex items-center justify-between px-1">
        <h2 className="text-xs font-medium uppercase tracking-widest text-white/50">{title}</h2>
        <span className="text-xs tabular-nums text-white/30">{cards.length}</span>
      </header>

      <div ref={setNodeRef} className="flex min-h-24 flex-1 flex-col gap-2">
        <SortableContext items={cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          {cards.map((card) => (
            <SortableCard key={card.id} card={card} onUpdate={onUpdate} onDelete={onDelete} />
          ))}
        </SortableContext>
      </div>

      {adding ? (
        <input
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
            if (e.key === "Escape") {
              setAdding(false);
              setText("");
            }
          }}
          onBlur={() => {
            if (!text.trim()) setAdding(false);
          }}
          placeholder="Card title, then Enter"
          className="mt-2 w-full rounded-lg border border-white/20 bg-black/30 px-3 py-2 text-sm outline-none placeholder:text-white/25"
        />
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="mt-2 flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm text-white/40 transition-colors hover:bg-white/5 hover:text-white"
        >
          <Plus size={14} /> Add card
        </button>
      )}
    </section>
  );
}
