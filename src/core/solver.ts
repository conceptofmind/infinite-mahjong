import type { PlacedTile, TileCoord, TileDef } from "@/templates/types";
import { shuffleArray } from "./prng";

type FreeCheckFn = (slot: TileCoord, activeSet: Iterable<TileCoord>) => boolean;

/**
 * Reverse-peel guaranteed-solvable deal generator.
 * Exact algorithm from Infinite Mahjong v1.0.0, supporting both pairs (2) and triplets (3).
 */
export function assignSolvableGroups(
  slots: TileCoord[],
  groups: TileDef[][],
  groupSize: 2 | 3,
  isFreeFn: FreeCheckFn,
  rng: () => number
): PlacedTile[] | null {
  const shuffledGroups = shuffleArray(groups.slice(), rng);
  const remaining = new Set(slots);
  const assigned: Array<{ slot: TileCoord; def: TileDef }> = [];

  while (remaining.size >= groupSize) {
    const free: TileCoord[] = [];
    for (const s of remaining) {
      if (isFreeFn(s, remaining)) free.push(s);
    }
    if (free.length < groupSize) return null;

    shuffleArray(free, rng);
    free.sort((a, b) => b.z - a.z + (rng() - 0.5) * 1.4);

    const group = shuffledGroups.pop();
    if (!group || group.length < groupSize) return null;

    for (let i = 0; i < groupSize; i++) {
      const slot = free[i];
      remaining.delete(slot);
      assigned.push({ slot, def: group[i] });
    }
  }

  if (remaining.size !== 0) return null;

  return assigned.map((item, idx) => ({
    id: idx,
    x: item.slot.x,
    y: item.slot.y,
    z: item.slot.z,
    def: item.def,
    removed: false,
  }));
}
