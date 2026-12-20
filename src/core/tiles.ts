import type { TileDef } from "@/templates/types";
import { shuffleArray } from "./prng";

export const WAN_CHARS = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

export const WINDS = [
  { id: "wind-E", char: "東", label: "E", color: "#0f766e", accent: "#ccfbf1", tilt: -4 },
  { id: "wind-S", char: "南", label: "S", color: "#e11d48", accent: "#ffe4e6", tilt: 4 },
  { id: "wind-W", char: "西", label: "W", color: "#4338ca", accent: "#e0e7ff", tilt: -3 },
  { id: "wind-N", char: "北", label: "N", color: "#b45309", accent: "#fef3c7", tilt: 3 },
] as const;

export const DRAGONS = [
  { id: "dragon-R", char: "中", label: "R", color: "#c41e3a" },
  { id: "dragon-G", char: "發", label: "G", color: "#157a48" },
  { id: "dragon-W", char: "白", label: "W", color: "#1d4ed8" },
] as const;

export const FLOWERS = [
  { id: "flower-1", char: "梅", label: "F1", color: "#c2185b", hat: "plum", bandana: "#db2777", accent: "#fbcfe8" },
  { id: "flower-2", char: "蘭", label: "F2", color: "#7b1fa2", hat: "orchid", bandana: "#7e22ce", accent: "#e9d5ff" },
  { id: "flower-3", char: "菊", label: "F3", color: "#d97706", hat: "chrys", bandana: "#d97706", accent: "#fef3c7" },
  { id: "flower-4", char: "竹", label: "F4", color: "#15803d", hat: "leaf", bandana: "#15803d", accent: "#dcfce7" },
] as const;

export const SEASONS = [
  { id: "season-1", char: "春", label: "S1", color: "#15803d", bandana: "#ec4899", accent: "#fce7f3", hat: "plum", shades: false, snow: false },
  { id: "season-2", char: "夏", label: "S2", color: "#dc2626", bandana: "#0284c7", accent: "#fde047", hat: "", shades: true, snow: false },
  { id: "season-3", char: "秋", label: "S3", color: "#c2410c", bandana: "#ea580c", accent: "#ffedd5", hat: "maple", shades: false, snow: false },
  { id: "season-4", char: "冬", label: "S4", color: "#0369a1", bandana: "#d61f33", accent: "#ffffff", hat: "", shades: false, snow: true },
] as const;

/** Exact v1.0.0 standard 144-tile (72 pairs) or Quick 72-tile (36 pairs) builder */
export function buildStandardPairs(count: number): TileDef[][] {
  const pairs: TileDef[][] = [];

  for (let v = 1; v <= 9; v++) {
    const def: TileDef = { key: `dot-${v}`, matchGroup: `dot-${v}`, suit: "dot", val: v, corner: `${v}` };
    pairs.push([def, def], [def, def]);
  }
  for (let v = 1; v <= 9; v++) {
    const def: TileDef = { key: `bam-${v}`, matchGroup: `bam-${v}`, suit: "bam", val: v, corner: `${v}` };
    pairs.push([def, def], [def, def]);
  }
  for (let v = 1; v <= 9; v++) {
    const def: TileDef = { key: `wan-${v}`, matchGroup: `wan-${v}`, suit: "wan", val: v, corner: `${v}` };
    pairs.push([def, def], [def, def]);
  }
  for (const w of WINDS) {
    const def: TileDef = {
      key: w.id,
      matchGroup: w.id,
      suit: "wind",
      char: w.char,
      corner: w.label,
      color: w.color,
      accent: w.accent,
      tilt: w.tilt,
    };
    pairs.push([def, def], [def, def]);
  }
  for (const d of DRAGONS) {
    const def: TileDef = {
      key: d.id,
      matchGroup: d.id,
      suit: "dragon",
      char: d.char,
      color: d.color,
      corner: d.label,
    };
    pairs.push([def, def], [def, def]);
  }
  pairs.push(
    [
      { key: FLOWERS[0].id, matchGroup: "flower", suit: "flower", ...FLOWERS[0], corner: FLOWERS[0].label },
      { key: FLOWERS[1].id, matchGroup: "flower", suit: "flower", ...FLOWERS[1], corner: FLOWERS[1].label },
    ],
    [
      { key: FLOWERS[2].id, matchGroup: "flower", suit: "flower", ...FLOWERS[2], corner: FLOWERS[2].label },
      { key: FLOWERS[3].id, matchGroup: "flower", suit: "flower", ...FLOWERS[3], corner: FLOWERS[3].label },
    ]
  );
  pairs.push(
    [
      { key: SEASONS[0].id, matchGroup: "season", suit: "season", ...SEASONS[0], corner: SEASONS[0].label },
      { key: SEASONS[1].id, matchGroup: "season", suit: "season", ...SEASONS[1], corner: SEASONS[1].label },
    ],
    [
      { key: SEASONS[2].id, matchGroup: "season", suit: "season", ...SEASONS[2], corner: SEASONS[2].label },
      { key: SEASONS[3].id, matchGroup: "season", suit: "season", ...SEASONS[3], corner: SEASONS[3].label },
    ]
  );

  if (count === 72) return pairs.filter((_, idx) => idx % 2 === 0);
  return pairs;
}

/** Triplet builder for Triple-Tile Match (slotCount must be divisible by 3; 72 or 144) */
export function buildTripletGroups(count: number, rng: () => number): TileDef[][] {
  const pool: TileDef[] = [];
  for (let v = 1; v <= 9; v++) {
    pool.push({ key: `dot-${v}`, matchGroup: `dot-${v}`, suit: "dot", val: v, corner: `${v}` });
    pool.push({ key: `bam-${v}`, matchGroup: `bam-${v}`, suit: "bam", val: v, corner: `${v}` });
    pool.push({ key: `wan-${v}`, matchGroup: `wan-${v}`, suit: "wan", val: v, corner: `${v}` });
  }
  for (const w of WINDS) {
    pool.push({
      key: w.id,
      matchGroup: w.id,
      suit: "wind",
      char: w.char,
      corner: w.label,
      color: w.color,
      accent: w.accent,
      tilt: w.tilt,
    });
  }
  for (const d of DRAGONS) {
    pool.push({
      key: d.id,
      matchGroup: d.id,
      suit: "dragon",
      char: d.char,
      color: d.color,
      corner: d.label,
    });
  }

  shuffleArray(pool, rng);
  const tripletCount = Math.floor(count / 3);
  const distinct = Math.min(pool.length, Math.max(12, Math.min(24, Math.ceil(tripletCount * 0.6))));
  const chosen = pool.slice(0, distinct);

  const groups: TileDef[][] = [];
  for (let i = 0; i < tripletCount; i++) {
    const def = chosen[i % chosen.length];
    groups.push([def, def, def]);
  }
  return groups;
}
