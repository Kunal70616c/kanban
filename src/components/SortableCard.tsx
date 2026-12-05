"use client";
import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card } from "@/lib/types";
import { CardView } from "./CardView";

type Props = {
  card: Card;
  onUpdate: (id: string, patch: Partial<Pick<Card, "title" | "description" | "assignee">>) => void;
  onDelete: (id: string) => void;
};

const input =
  "w-full rounded-md border border-white/10 bg-black/30 px-2 py-1.5 text-sm outline-none placeholder:text-white/25 focus:border-white/30";

export function SortableCard({ card, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(card.title);
  const [description, setDescription] = useState(card.description ?? "");
  const [assignee, setAssignee] = useState(card.assignee ?? "");

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
    disabled: editing,
  });

  const style = { transform: CSS.Transform.toString(transform), transition };

  const startEdit = () => {
    setTitle(card.title);
    setDescription(card.description ?? "");
    setAssignee(card.assignee ?? "");
    setEditing(true);
  };

  const save = () => {
    const t = title.trim();
    if (!t) return;
    onUpdate(card.id, {
      title: t,
      description: description.trim() || undefined,
      assignee: assignee.trim() || undefined,
    });
    setEditing(false);
  };

  if (editing) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="space-y-2 rounded-xl border border-white/20 bg-white/[0.04] p-3"
        onKeyDown={(e) => e.key === "Escape" && setEditing(false)}
      >
        <input
          autoFocus
          className={input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && save()}
          placeholder="Title"
        />
        <textarea
          className={`${input} resize-none`}
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
        />
        <input
          className={input}
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          placeholder="Assignee (optional)"
        />
        <div className="flex justify-end gap-2 pt-1 text-xs">
          <button onClick={() => setEditing(false)} className="rounded-md px-2.5 py-1 text-white/50 hover:text-white">
            Cancel
          </button>
          <button onClick={save} className="rounded-md bg-white px-2.5 py-1 font-medium text-black hover:bg-white/90">
            Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`touch-none ${isDragging ? "opacity-30" : ""}`}
    >
      <CardView card={card} onEdit={startEdit} onDelete={() => onDelete(card.id)} />
    </div>
  );
}
