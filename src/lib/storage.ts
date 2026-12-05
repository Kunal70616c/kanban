import { Board, COLUMNS } from "./types";

const KEY = "kanban:v1";

function isBoard(x: any): x is Board {
  if (!x || x.version !== 1 || typeof x.cards !== "object" || !x.columns) return false;
  return COLUMNS.every(
    ({ id }) =>
      Array.isArray(x.columns[id]) &&
      x.columns[id].every((cid: unknown) => typeof cid === "string" && cid in x.cards)
  );
}

export function loadBoard(): Board | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return isBoard(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveBoard(board: Board) {
  try {
    localStorage.setItem(KEY, JSON.stringify(board));
  } catch {
    // storage full or blocked (e.g. private mode); fail silently for now
  }
}

export function exportBoard(board: Board) {
  const blob = new Blob([JSON.stringify(board, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `kanban-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export async function parseBoardFile(file: File): Promise<Board> {
  const parsed = JSON.parse(await file.text());
  if (!isBoard(parsed)) throw new Error("Not a valid kanban export");
  return parsed;
}
