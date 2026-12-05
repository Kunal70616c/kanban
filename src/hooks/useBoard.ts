"use client";
import { useCallback, useEffect, useState } from "react";
import { Board, Card, ColumnId, emptyBoard } from "@/lib/types";
import { loadBoard, saveBoard } from "@/lib/storage";

export function useBoard() {
  const [board, setBoard] = useState<Board>(emptyBoard);
  const [ready, setReady] = useState(false);

  // Load after mount (localStorage doesn't exist during the static build)
  useEffect(() => {
    setBoard(loadBoard() ?? emptyBoard());
    setReady(true);
    navigator.storage?.persist?.(); // ask the browser not to evict our data
  }, []);

  useEffect(() => {
    if (ready) saveBoard(board);
  }, [board, ready]);

  const addCard = useCallback((column: ColumnId, title: string) => {
    const t = title.trim();
    if (!t) return;
    const card: Card = { id: crypto.randomUUID(), title: t, createdAt: Date.now() };
    setBoard((b) => ({
      ...b,
      cards: { ...b.cards, [card.id]: card },
      columns: { ...b.columns, [column]: [...b.columns[column], card.id] },
    }));
  }, []);

  const updateCard = useCallback((id: string, patch: Partial<Omit<Card, "id" | "createdAt">>) => {
    setBoard((b) => ({ ...b, cards: { ...b.cards, [id]: { ...b.cards[id], ...patch } } }));
  }, []);

  const deleteCard = useCallback((id: string) => {
    setBoard((b) => {
      const { [id]: _removed, ...cards } = b.cards;
      const columns = Object.fromEntries(
        Object.entries(b.columns).map(([k, ids]) => [k, ids.filter((x) => x !== id)])
      ) as Board["columns"];
      return { ...b, cards, columns };
    });
  }, []);

  // index = position in the target column after the card is removed from its old spot
  const moveCard = useCallback((id: string, to: ColumnId, index: number) => {
    setBoard((b) => {
      const columns = Object.fromEntries(
        Object.entries(b.columns).map(([k, ids]) => [k, ids.filter((x) => x !== id)])
      ) as Board["columns"];
      const target = [...columns[to]];
      target.splice(index, 0, id);
      return { ...b, columns: { ...columns, [to]: target } };
    });
  }, []);

  const replaceBoard = useCallback((b: Board) => setBoard(b), []);

  return { board, ready, addCard, updateCard, deleteCard, moveCard, replaceBoard };
}
