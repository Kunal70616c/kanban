"use client";
import { useRef, useState } from "react";
import { QuoteBlock } from "./QuoteBlock";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  UniqueIdentifier,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Download, Upload } from "lucide-react";
import { useBoard } from "@/hooks/useBoard";
import { exportBoard, parseBoardFile } from "@/lib/storage";
import { COLUMNS, ColumnId } from "@/lib/types";
import { Column } from "./Column";
import { CardView } from "./CardView";

export default function Board() {
  const { board, ready, addCard, updateCard, deleteCard, moveCard, replaceBoard } = useBoard();
  const [activeId, setActiveId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const findColumn = (id: UniqueIdentifier): ColumnId | undefined => {
    const s = String(id);
    if (s in board.columns) return s as ColumnId;
    return COLUMNS.find((c) => board.columns[c.id].includes(s))?.id;
  };

  const onDragStart = (e: DragStartEvent) => setActiveId(String(e.active.id));

  // Move across columns live while dragging
  const onDragOver = ({ active, over }: DragOverEvent) => {
    if (!over) return;
    const from = findColumn(active.id);
    const to = findColumn(over.id);
    if (!from || !to || from === to) return;
    const ids = board.columns[to];
    const overIndex = String(over.id) in board.columns ? ids.length : ids.indexOf(String(over.id));
    moveCard(String(active.id), to, overIndex < 0 ? ids.length : overIndex);
  };

  // Reorder within a column on drop
  const onDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null);
    if (!over || active.id === over.id) return;
    const col = findColumn(active.id);
    if (!col || col !== findColumn(over.id) || String(over.id) in board.columns) return;
    moveCard(String(active.id), col, board.columns[col].indexOf(String(over.id)));
  };

  const onImport = async (file?: File) => {
    if (!file) return;
    try {
      const imported = await parseBoardFile(file);
      if (window.confirm("Replace the current board with this file?")) replaceBoard(imported);
    } catch {
      window.alert("That doesn't look like a valid kanban export.");
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  if (!ready) return null;

  const activeCard = activeId ? board.cards[activeId] : null;

  return (
    <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-4 py-12 sm:px-8">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Kanban</h1>
        <QuoteBlock />
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <div className="grid w-full grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {COLUMNS.map((col) => (
            <Column
              key={col.id}
              id={col.id}
              title={col.title}
              cards={board.columns[col.id].map((id) => board.cards[id])}
              onAdd={addCard}
              onUpdate={updateCard}
              onDelete={deleteCard}
            />
          ))}
        </div>
        <DragOverlay>
          {activeCard ? (
            <div className="rotate-1 shadow-2xl shadow-black/60">
              <CardView card={activeCard} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <div className="mt-10 flex flex-col items-center gap-3 text-xs">
        <div className="flex gap-2">
          <button
            onClick={() => exportBoard(board)}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-white/60 transition-colors hover:border-white/25 hover:text-white"
          >
            <Download size={13} /> Export
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-white/60 transition-colors hover:border-white/25 hover:text-white"
          >
            <Upload size={13} /> Import
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => onImport(e.target.files?.[0])}
          />
        </div>
        <p className="text-white/25">Saved in this browser only. Use Export to back up.</p>
      </div>
    </main>
  );
}
