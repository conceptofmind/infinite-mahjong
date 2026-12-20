import type { GameModeTemplate } from "../types";
import { findShisenShoPath } from "@/core/geometry";
import { buildStandardPairs } from "@/core/tiles";
import { shuffleArray } from "@/core/prng";

const shisenShoMode: GameModeTemplate = {
  id: "shisen-sho",
  name: "Shisen-Sho Connect",
  description: "Flat 2D tile connect! Pair matches linked by up to two 90° turns.",
  order: 3,
  matchGroupSize: 2,
  defaultBoardId: "shisen-grid",
  supportedSizes: [72, 144],
  isSelectable() {
    return true;
  },
  canMatch(selected, activeBoardTiles) {
    if (selected.length !== 2) return false;
    return findShisenShoPath(selected[0], selected[1], activeBoardTiles) !== null;
  },
  getMatchPath(a, b, activeBoardTiles) {
    return findShisenShoPath(a, b, activeBoardTiles);
  },
  buildGroups(targetCount) {
    return buildStandardPairs(targetCount);
  },
  assignSolvable(slots, groups, rng) {
    const flat = groups.flat();
    let best = slots.map((s, idx) => ({
      id: idx,
      x: s.x,
      y: s.y,
      z: s.z,
      def: flat[idx % flat.length],
      removed: false,
    }));

    for (let attempt = 0; attempt < 10; attempt++) {
      const shuffled = shuffleArray(flat.slice(), rng);
      const candidate = slots.map((s, idx) => ({
        id: idx,
        x: s.x,
        y: s.y,
        z: s.z,
        def: shuffled[idx % shuffled.length],
        removed: false,
      }));
      let openings = 0;
      for (let i = 0; i < candidate.length; i++) {
        for (let j = i + 1; j < candidate.length; j++) {
          if (findShisenShoPath(candidate[i], candidate[j], candidate)) {
            openings++;
            if (openings >= 5) return candidate;
          }
        }
      }
      best = candidate;
    }
    return best;
  },
};

export default shisenShoMode;
