import type { GameModeTemplate } from "../types";
import { isSlotFreeClassic } from "@/core/geometry";
import { buildStandardPairs } from "@/core/tiles";
import { assignSolvableGroups } from "@/core/solver";

const classicMode: GameModeTemplate = {
  id: "classic",
  name: "Classic Solitaire",
  description: "Match uncovered pairs with a free left or right edge.",
  order: 1,
  isDefault: true,
  matchGroupSize: 2,
  defaultBoardId: "random",
  supportedSizes: [144, 72],
  isSelectable(tile, activeBoardTiles) {
    return isSlotFreeClassic(tile, activeBoardTiles);
  },
  canMatch(selected) {
    return (
      selected.length === 2 &&
      selected[0].id !== selected[1].id &&
      selected[0].def.matchGroup === selected[1].def.matchGroup
    );
  },
  buildGroups(targetCount) {
    return buildStandardPairs(targetCount);
  },
  assignSolvable(slots, groups, rng) {
    return assignSolvableGroups(slots, groups, 2, isSlotFreeClassic, rng);
  },
};

export default classicMode;
