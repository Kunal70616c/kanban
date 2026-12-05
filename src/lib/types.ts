export type ColumnId = "open" | "in-progress" | "done";

export type Card = {
  id: string;
  title: string;
  description?: string;
  assignee?: string; // plain text, no user system
  createdAt: number;
};

export type Board = {
  version: 1;
  cards: Record<string, Card>;
  columns: Record<ColumnId, string[]>; // ordered card ids
};

export const COLUMNS: { id: ColumnId; title: string }[] = [
  { id: "open", title: "Open" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" },
];

export const emptyBoard = (): Board => ({
  version: 1,
  cards: {},
  columns: { open: [], "in-progress": [], done: [] },
});
