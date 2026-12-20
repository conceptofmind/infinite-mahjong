import type { GeneratedBoardLayout, TileCoord } from "@/templates/types";

export type ProceduralStyle = "random" | "fortress" | "pagodas" | "pyramid" | "bridges";

/**
 * Exact Infinite Mahjong v1.0.0 symmetrical procedural 3D board layout generator.
 * Supports both Standard (144) and Quick (72) tile counts.
 */
export function generateProceduralLayout(
  style: ProceduralStyle,
  targetCount: number,
  rng: () => number
): GeneratedBoardLayout {
  const chosenStyle: Exclude<ProceduralStyle, "random"> =
    style === "random"
      ? (["fortress", "pagodas", "pyramid", "bridges"] as const)[Math.floor(rng() * 4)]
      : style;

  const slots: TileCoord[] = [];
  const occupied = new Set<string>();
  const keyOf = (x: number, y: number, z: number) => `${x},${y},${z}`;

  const canPlace = (x: number, y: number, z: number): boolean => {
    if (occupied.has(keyOf(x, y, z))) return false;
    for (const s of slots) {
      if (s.z === z && Math.abs(s.x - x) < 2 && Math.abs(s.y - y) < 2) return false;
    }
    if (z > 0) {
      let support = 0;
      for (const s of slots) {
        if (s.z === z - 1 && Math.abs(s.x - x) < 2 && Math.abs(s.y - y) < 2) support++;
      }
      if (support === 0) return false;
    }
    return true;
  };

  const addSlot = (x: number, y: number, z: number): boolean => {
    if (slots.length >= targetCount) return false;
    if (!canPlace(x, y, z)) return false;
    slots.push({ x, y, z });
    occupied.add(keyOf(x, y, z));
    return true;
  };

  const centerX = 12;
  const addSym = (x: number, y: number, z: number): boolean => {
    const mx = centerX * 2 - x;
    if (x === mx) {
      if (slots.length + 1 <= targetCount && canPlace(x, y, z)) {
        addSlot(x, y, z);
        return true;
      }
      return false;
    }
    if (slots.length + 2 <= targetCount && canPlace(x, y, z) && canPlace(mx, y, z)) {
      addSlot(x, y, z);
      addSlot(mx, y, z);
      return true;
    }
    return false;
  };

  const yRows = targetCount === 144 ? [0, 2, 4, 6, 8, 10, 12] : [2, 4, 6, 8, 10];
  const xColsHalf = targetCount === 144 ? [2, 4, 6, 8, 10, 12] : [4, 6, 8, 10, 12];
  const candidates: Array<{ x: number; y: number; z: number; weight: number }> = [];

  for (let z = 0; z < 4; z++) {
    const inset = z * 2;
    for (const y of yRows) {
      for (const x of xColsHalf) {
        if (x < inset || y < inset || y > 12 - inset) continue;
        let weight = rng() * 0.45;
        const dx = Math.abs(x - centerX);
        const dy = Math.abs(y - 6);
        if (chosenStyle === "fortress") {
          weight += dx >= 4 || dy >= 4 ? 0.9 : 0.4;
          if (z >= 2 && dx <= 4 && dy <= 2) weight += 1.0;
        } else if (chosenStyle === "pagodas") {
          weight += Math.abs(dx - 6) <= 2 && dy <= 4 ? 1.2 : 0.25;
        } else if (chosenStyle === "pyramid") {
          weight += 1.4 - (dx * 0.1 + dy * 0.12);
        } else if (chosenStyle === "bridges") {
          weight += dy === 0 || dy === 4 || dx >= 6 ? 1.1 : 0.3;
        }
        candidates.push({ x, y, z, weight });
      }
    }
  }

  for (let z = 0; z < 4 && slots.length < targetCount; z++) {
    const layerCands = candidates.filter((c) => c.z === z).sort((a, b) => b.weight - a.weight);
    const layerCap =
      z === 0
        ? Math.floor(targetCount * 0.52)
        : z === 1
          ? Math.floor(targetCount * 0.8)
          : z === 2
            ? Math.floor(targetCount * 0.94)
            : targetCount;
    for (const c of layerCands) {
      if (slots.length >= layerCap) break;
      addSym(c.x, c.y, c.z);
    }
  }

  let guard = 0;
  while (slots.length < targetCount && guard < 600) {
    guard++;
    addSym(Math.floor(rng() * 7) * 2, Math.floor(rng() * 7) * 2, Math.floor(rng() * 4));
  }
  while (slots.length > targetCount) slots.pop();

  let minX = Infinity;
  let minY = Infinity;
  for (const s of slots) {
    if (s.x < minX) minX = s.x;
    if (s.y < minY) minY = s.y;
  }
  for (const s of slots) {
    s.x -= minX;
    s.y -= minY;
  }

  const pretty = chosenStyle.charAt(0).toUpperCase() + chosenStyle.slice(1);
  return { slots, styleName: pretty };
}
