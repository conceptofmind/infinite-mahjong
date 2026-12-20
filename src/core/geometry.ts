import type { PlacedTile, Point2D, TileCoord } from "@/templates/types";

interface PathNode {
  x: number;
  y: number;
  dir: number;
  turns: number;
  parent: PathNode | null;
}

export function slotsOverlap(a: TileCoord, b: TileCoord): boolean {
  return Math.abs(a.x - b.x) < 2 && Math.abs(a.y - b.y) < 2;
}

/** Classic Mahjong Solitaire free-tile check (matches v1.0.0) */
export function isSlotFreeClassic(slot: TileCoord, activeList: Iterable<TileCoord>): boolean {
  let leftBlocked = false;
  let rightBlocked = false;

  for (const other of activeList) {
    if (other === slot) continue;
    if (other.z > slot.z && slotsOverlap(slot, other)) return false;
    if (other.z === slot.z && Math.abs(other.y - slot.y) < 2) {
      if (other.x === slot.x - 2) leftBlocked = true;
      if (other.x === slot.x + 2) rightBlocked = true;
      if (leftBlocked && rightBlocked) return false;
    }
  }
  return !(leftBlocked && rightBlocked);
}

/** Top-uncovered rule for Triple-Tile Match */
export function isSlotUncovered(slot: TileCoord, activeList: Iterable<TileCoord>): boolean {
  for (const other of activeList) {
    if (other === slot) continue;
    if (other.z > slot.z && slotsOverlap(slot, other)) return false;
  }
  return true;
}

/**
 * Shisen-Sho 2-turn orthogonal pathfinder.
 * Returns waypoints in half-tile center coordinates (x + 1, y + 1) when reachable in <= 2 turns.
 */
export function findShisenShoPath(
  a: PlacedTile,
  b: PlacedTile,
  activeTiles: PlacedTile[]
): Point2D[] | null {
  if (a.id === b.id || a.def.matchGroup !== b.def.matchGroup) return null;

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  const occupied = new Set<string>();

  for (const t of activeTiles) {
    const gx = Math.round(t.x / 2);
    const gy = Math.round(t.y / 2);
    if (gx < minX) minX = gx;
    if (gx > maxX) maxX = gx;
    if (gy < minY) minY = gy;
    if (gy > maxY) maxY = gy;
    if (t.id !== a.id && t.id !== b.id) {
      occupied.add(`${gx},${gy}`);
    }
  }

  minX -= 1;
  maxX += 1;
  minY -= 1;
  maxY += 1;

  const startX = Math.round(a.x / 2);
  const startY = Math.round(a.y / 2);
  const endX = Math.round(b.x / 2);
  const endY = Math.round(b.y / 2);

  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ] as const;

  const queue: PathNode[] = [{ x: startX, y: startY, dir: -1, turns: 0, parent: null }];
  const visited = new Map<string, number>();

  while (queue.length > 0) {
    const cur = queue.shift()!;
    for (let d = 0; d < 4; d++) {
      const nextTurns = cur.dir === -1 || cur.dir === d ? cur.turns : cur.turns + 1;
      if (nextTurns > 2) continue;

      let nx = cur.x + dirs[d][0];
      let ny = cur.y + dirs[d][1];

      while (nx >= minX && nx <= maxX && ny >= minY && ny <= maxY) {
        if (nx === endX && ny === endY) {
          return reconstructCorners({ x: nx, y: ny, dir: d, turns: nextTurns, parent: cur });
        }
        if (occupied.has(`${nx},${ny}`)) break;

        const key = `${nx},${ny},${d}`;
        const prev = visited.get(key);
        if (prev === undefined || nextTurns < prev) {
          visited.set(key, nextTurns);
          queue.push({ x: nx, y: ny, dir: d, turns: nextTurns, parent: cur });
        }

        nx += dirs[d][0];
        ny += dirs[d][1];
      }
    }
  }

  return null;
}

function reconstructCorners(node: PathNode): Point2D[] {
  const raw: Point2D[] = [];
  let cur: PathNode | null = node;
  while (cur) {
    raw.push({ x: cur.x * 2 + 1, y: cur.y * 2 + 1 });
    cur = cur.parent;
  }
  raw.reverse();

  const simplified: Point2D[] = [];
  for (const pt of raw) {
    if (simplified.length >= 2) {
      const p1 = simplified[simplified.length - 2];
      const p2 = simplified[simplified.length - 1];
      if ((p1.x === p2.x && p2.x === pt.x) || (p1.y === p2.y && p2.y === pt.y)) {
        simplified[simplified.length - 1] = pt;
        continue;
      }
    }
    simplified.push(pt);
  }
  return simplified;
}
