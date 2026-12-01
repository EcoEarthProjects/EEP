import test from "node:test";
import assert from "node:assert/strict";
import { PROTECTED_TREES } from "../data/trees";
import {
  areAllTreesExpanded,
  distributeIntoColumns,
  expandAllVisibleTrees,
  filterTrees,
  minimizeAllVisibleTrees,
  toggleAllVisibleTrees,
  toggleTreeExpanded,
} from "./treeDeck";

test("PROTECTED_TREES contains exactly the 12 unique uploaded species", () => {
  assert.equal(PROTECTED_TREES.length, 12);

  const ids = new Set(PROTECTED_TREES.map((t) => t.id));
  const images = new Set(PROTECTED_TREES.map((t) => t.image));
  assert.equal(ids.size, 12);
  assert.equal(images.size, 12);

  for (const tree of PROTECTED_TREES) {
    assert.ok(tree.image.startsWith("/assets/aistudio/"));
    assert.ok(tree.commonName.trim().length > 0);
    assert.ok(tree.botanicalName.trim().length > 0);
    assert.ok(tree.summary.trim().length > 40);
  }
});

test("filterTrees returns all 12 or cleanly narrows by category", () => {
  const all = filterTrees(PROTECTED_TREES, "all");
  const threatened = filterTrees(PROTECTED_TREES, "threatened");
  const heritage = filterTrees(PROTECTED_TREES, "heritage");

  assert.equal(all.length, 12);
  assert.ok(threatened.length > 0);
  assert.ok(heritage.length > 0);
  assert.equal(threatened.length + heritage.length, 12);
});

test("distributeIntoColumns preserves round-robin reading order across 1, 2, and 3 columns", () => {
  const single = distributeIntoColumns(PROTECTED_TREES, 1);
  assert.equal(single.length, 1);
  assert.equal(single[0].length, 12);

  const twoCols = distributeIntoColumns(PROTECTED_TREES, 2);
  assert.equal(twoCols.length, 2);
  assert.equal(twoCols[0][0].number, "01");
  assert.equal(twoCols[1][0].number, "02");

  const threeCols = distributeIntoColumns(PROTECTED_TREES, 3);
  assert.equal(threeCols.length, 3);
  assert.deepEqual(
    threeCols.map((col) => col.map((t) => t.number)),
    [
      ["01", "04", "07", "10"],
      ["02", "05", "08", "11"],
      ["03", "06", "09", "12"],
    ],
  );
});

test("toggle helpers minimize and maximize individual and visible trees", () => {
  const initial = new Set(PROTECTED_TREES.map((t) => t.id));
  assert.equal(areAllTreesExpanded(PROTECTED_TREES, initial), true);

  const afterMinOne = toggleTreeExpanded(initial, "black-stinkwood");
  assert.equal(afterMinOne.has("black-stinkwood"), false);
  assert.equal(afterMinOne.size, 11);
  assert.equal(areAllTreesExpanded(PROTECTED_TREES, afterMinOne), false);

  const afterMinRemaining = minimizeAllVisibleTrees(PROTECTED_TREES, afterMinOne);
  assert.equal(afterMinRemaining.size, 0);

  const afterExpandAll = expandAllVisibleTrees(PROTECTED_TREES, afterMinRemaining);
  assert.equal(afterExpandAll.size, 12);
  assert.equal(areAllTreesExpanded(PROTECTED_TREES, afterExpandAll), true);

  const afterToggleAll = toggleAllVisibleTrees(PROTECTED_TREES, afterExpandAll);
  assert.equal(afterToggleAll.size, 0);
});
