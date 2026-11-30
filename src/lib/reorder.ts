export type SortableItem = { id: string; sortOrder: number };

/**
 * Given a list already ordered by sortOrder ascending (optionally pre-filtered to a
 * single grouping scope, e.g. one attorney tier), returns the {id, sortOrder} pair to
 * swap so that `id` moves one place up or down — or null if it's already at that end.
 */
export function computeReorderSwap(
  items: SortableItem[],
  id: string,
  direction: "up" | "down",
): [SortableItem, SortableItem] | null {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const neighborIndex = direction === "up" ? index - 1 : index + 1;
  if (neighborIndex < 0 || neighborIndex >= items.length) return null;

  const current = items[index];
  const neighbor = items[neighborIndex];
  return [
    { id: current.id, sortOrder: neighbor.sortOrder },
    { id: neighbor.id, sortOrder: current.sortOrder },
  ];
}
