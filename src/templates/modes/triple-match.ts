import type { GameModeTemplate } from "../types";
import { isSlotUncovered } from "@/core/geometry";
import { buildTripletGroups } from "@/core/tiles";
import { assignSolvableGroups } from "@/core/solver";

const tripleMatchMode: GameModeTemplate = {
  id: "triple-match",
  name: "Triple-Tile Match",
  description: "Collect 3 matching uncovered tiles using the 7-slot holding tray.",
  order: 2,
  matchGroupSize: 3,
  defaultBoardId: "random",
  supportedSizes: [72, 144],
  trayCapacity: 7,
  isSelectable(tile, activeBoardTiles) {
    return isSlotUncovered(tile, activeBoardTiles);
  },
  canMatch(selected) {
    return (
      selected.length === 3 &&
      selected.every((t) => t.def.matchGroup === selected[0].def.matchGroup)
    );
  },
  buildGroups(targetCount, rng) {
    return buildTripletGroups(targetCount, rng);
  },
  assignSolvable(slots, groups, rng) {
    return assignSolvableGroups(slots, groups, 3, isSlotUncovered, rng);
  },
};

export default tripleMatchMode;
