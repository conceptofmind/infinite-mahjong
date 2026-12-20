import type { TileArtTemplate, TileDef } from "../../types";
import { WAN_CHARS } from "@/core/tiles";
import { BAM_CONFIGS, DOT_LAYOUTS, renderBambooStick } from "../shared-layouts";

const cache = new Map<string, string>();

const classicArt: TileArtTemplate = {
  id: "classic",
  name: "Classic Traditional",
  description: "Crisp ivory tiles with traditional Dots, Bamboo, Characters, Winds, and Dragons.",
  order: 2,
  renderTileSvg(def: TileDef): string {
    const cached = cache.get(def.key);
    if (cached) return cached;

    let inner = "";
    const cornerColor =
      def.suit === "wan"
        ? "#b91c1c"
        : def.suit === "bam"
          ? "#157a48"
          : def.suit === "dot"
            ? "#1d4ed8"
            : def.color || "#1f2937";

    if (def.suit === "dot" && def.val) {
      inner = DOT_LAYOUTS[def.val]
        .map(
          ([x, y, r, c]) => `
            <circle cx="${x}" cy="${y}" r="${r}" fill="${c}" />
            <circle cx="${x}" cy="${y}" r="${(r * 0.58).toFixed(1)}" fill="none" stroke="#fcf8ee" stroke-width="1.3" />
            <circle cx="${x}" cy="${y}" r="${(r * 0.22).toFixed(1)}" fill="#fcf8ee" />
          `
        )
        .join("");
    } else if (def.suit === "bam" && def.val) {
      if (def.val === 1) {
        inner = `
          <ellipse cx="30" cy="48" rx="11" ry="14" fill="#157a48"/>
          <path d="M19 52 Q30 68 41 52 Q30 58 19 52Z" fill="#0e5a34"/>
          <circle cx="30" cy="29" r="7.5" fill="#157a48"/>
          <path d="M36 27 L44 29 L36 32 Z" fill="#d97706"/>
          <circle cx="32" cy="27.5" r="1.6" fill="#fff"/>
          <path d="M23 44 Q30 39 37 44 Q30 54 23 44Z" fill="#c41e3a"/>
          <path d="M27 61 L24 68 M33 61 L36 68" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
        `;
      } else {
        inner = BAM_CONFIGS[def.val].map(([x, y, h, c]) => renderBambooStick(x, y, h, c)).join("");
      }
    } else if (def.suit === "wan" && def.val) {
      inner = `
        <text x="30" y="34" text-anchor="middle" font-size="22" font-weight="800" fill="#182026">${WAN_CHARS[def.val]}</text>
        <text x="30" y="62" text-anchor="middle" font-size="25" font-weight="800" fill="#c41e3a">萬</text>
      `;
    } else if (def.suit === "wind") {
      inner = `<text x="30" y="53" text-anchor="middle" font-size="34" font-weight="800" fill="#182026">${def.char}</text>`;
    } else if (def.suit === "dragon") {
      if (def.key === "dragon-W") {
        inner = `
          <rect x="13" y="16" width="34" height="48" rx="4" fill="none" stroke="#1d4ed8" stroke-width="3.2"/>
          <rect x="18" y="21" width="24" height="38" rx="2" fill="none" stroke="#1d4ed8" stroke-width="1.2" stroke-dasharray="3 2"/>
        `;
      } else {
        inner = `<text x="30" y="53" text-anchor="middle" font-size="35" font-weight="900" fill="${def.color}">${def.char}</text>`;
      }
    } else if (def.suit === "flower") {
      inner = `
        <circle cx="30" cy="43" r="19" fill="#f472b6" fill-opacity="0.14" stroke="${def.color}" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="30" y="52" text-anchor="middle" font-size="27" font-weight="800" fill="${def.color}">${def.char}</text>
      `;
    } else if (def.suit === "season") {
      inner = `
        <circle cx="30" cy="43" r="19" fill="#38bdf8" fill-opacity="0.14" stroke="${def.color}" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="30" y="52" text-anchor="middle" font-size="27" font-weight="800" fill="${def.color}">${def.char}</text>
      `;
    }

    const svg = `
      <svg viewBox="0 0 60 78" xmlns="http://www.w3.org/2000/svg">
        <text x="6.5" y="13" font-size="9.5" font-weight="800" fill="${cornerColor}">${def.corner}</text>
        ${inner}
      </svg>
    `;
    cache.set(def.key, svg);
    return svg;
  },
};

export default classicArt;
