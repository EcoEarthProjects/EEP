import type { TreeCategory, TreeSpecies } from "../data/trees";

export function filterTrees(
  trees: readonly TreeSpecies[],
  category: TreeCategory,
): TreeSpecies[] {
  if (category === "all") return [...trees];
  return trees.filter((tree) => tree.category === category);
}

export function distributeIntoColumns<T>(
  items: readonly T[],
  columnCount: number,
): T[][] {
  const safeCols = Math.max(1, Math.floor(columnCount));
  const columns: T[][] = Array.from({ length: safeCols }, () => []);
  items.forEach((item, index) => {
    columns[index % safeCols].push(item);
  });
  return columns;
}

export function toggleTreeExpanded(
  expandedIds: ReadonlySet<string>,
  id: string,
): Set<string> {
  const next = new Set(expandedIds);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

export function areAllTreesExpanded(
  visibleTrees: readonly TreeSpecies[],
  expandedIds: ReadonlySet<string>,
): boolean {
  return (
    visibleTrees.length > 0 &&
    visibleTrees.every((tree) => expandedIds.has(tree.id))
  );
}

export function expandAllVisibleTrees(
  visibleTrees: readonly TreeSpecies[],
  expandedIds: ReadonlySet<string>,
): Set<string> {
  const next = new Set(expandedIds);
  for (const tree of visibleTrees) {
    next.add(tree.id);
  }
  return next;
}

export function minimizeAllVisibleTrees(
  visibleTrees: readonly TreeSpecies[],
  expandedIds: ReadonlySet<string>,
): Set<string> {
  const next = new Set(expandedIds);
  for (const tree of visibleTrees) {
    next.delete(tree.id);
  }
  return next;
}

export function toggleAllVisibleTrees(
  visibleTrees: readonly TreeSpecies[],
  expandedIds: ReadonlySet<string>,
): Set<string> {
  return areAllTreesExpanded(visibleTrees, expandedIds)
    ? minimizeAllVisibleTrees(visibleTrees, expandedIds)
    : expandAllVisibleTrees(visibleTrees, expandedIds);
}
