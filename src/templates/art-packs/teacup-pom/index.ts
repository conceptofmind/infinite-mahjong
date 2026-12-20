import type { TileArtTemplate, TileDef } from "../../types";
import { WAN_CHARS } from "@/core/tiles";
import { BAM_CONFIGS, DOT_LAYOUTS, renderBambooStick } from "../shared-layouts";

interface PomFaceOpts {
  cx?: number;
  cy?: number;
  scale?: number;
  bandana?: string;
  snowflakes?: boolean;
  tongue?: boolean;
  wink?: boolean;
  shades?: boolean;
  tilt?: number;
  hat?: string;
  accent?: string;
  showBandana?: boolean;
  showTail?: boolean;
}

function pomFaceSvg(opts: PomFaceOpts = {}): string {
  const {
    cx = 30,
    cy = 43,
    scale = 1.0,
    bandana = "#d61f33",
    snowflakes = true,
    tongue = true,
    wink = false,
    shades = false,
    tilt = 0,
    hat = "",
    accent = "#ffffff",
    showBandana = true,
    showTail = true,
  } = opts;

  const tailSvg = showTail
    ? `<path d="M-7 -17 C-8 -24, 1 -26, 4 -20 C6 -17, 2 -15, -2 -16 Z" fill="#fbf3e4" stroke="#d9c3a5" stroke-width="0.8"/>`
    : "";

  let hatSvg = "";
  if (hat === "plum") {
    hatSvg = `<g transform="translate(12.5,-14.5)">
      <circle cx="0" cy="-3.2" r="2.8" fill="#f472b6"/><circle cx="3" cy="-1" r="2.8" fill="#f472b6"/>
      <circle cx="1.9" cy="2.6" r="2.8" fill="#f472b6"/><circle cx="-1.9" cy="2.6" r="2.8" fill="#f472b6"/>
      <circle cx="-3" cy="-1" r="2.8" fill="#f472b6"/><circle cx="0" cy="0" r="2" fill="#fde047"/>
    </g>`;
  } else if (hat === "orchid") {
    hatSvg = `<g transform="translate(0,-17.5)">
      <ellipse cx="-5.5" cy="0" rx="5.5" ry="3.3" fill="#a855f7" transform="rotate(-16 -5.5 0)"/>
      <ellipse cx="5.5" cy="0" rx="5.5" ry="3.3" fill="#a855f7" transform="rotate(16 5.5 0)"/>
      <circle cx="0" cy="0.4" r="2.6" fill="#f3e8ff"/>
    </g>`;
  } else if (hat === "chrys") {
    hatSvg = `<g transform="translate(0,-17.5)">
      <circle cx="-7.5" cy="2" r="3.1" fill="#f59e0b"/><circle cx="0" cy="-1" r="3.8" fill="#fbbf24"/>
      <circle cx="7.5" cy="2" r="3.1" fill="#f59e0b"/><circle cx="-7.5" cy="2" r="1.2" fill="#fffbeb"/>
      <circle cx="0" cy="-1" r="1.5" fill="#b45309"/><circle cx="7.5" cy="2" r="1.2" fill="#fffbeb"/>
    </g>`;
  } else if (hat === "leaf") {
    hatSvg = `<g transform="translate(0,-17.5)">
      <path d="M0 3 Q-8 -6 -10 -1 Q-5 3 0 3Z" fill="#22c55e"/>
      <path d="M0 3 Q8 -6 10 -1 Q5 3 0 3Z" fill="#16a34a"/>
      <line x1="0" y1="3" x2="0" y2="-3" stroke="#15803d" stroke-width="1.2" stroke-linecap="round"/>
    </g>`;
  } else if (hat === "maple") {
    hatSvg = `<g transform="translate(12.5,-14.5) rotate(18)">
      <path d="M0 -5.8 L1.9 -1.8 L5.8 -2.8 L2.8 0.9 L4.8 4 L0 2.3 L-4.8 4 L-2.8 0.9 L-5.8 -2.8 L-1.9 -1.8 Z" fill="#ea580c"/>
    </g>`;
  }

  let eyesSvg = "";
  if (shades) {
    eyesSvg = `
      <rect x="-12.8" y="-4.4" width="10.8" height="6.8" rx="3" fill="#18181b" stroke="#f59e0b" stroke-width="1.2"/>
      <rect x="2" y="-4.4" width="10.8" height="6.8" rx="3" fill="#18181b" stroke="#f59e0b" stroke-width="1.2"/>
      <line x1="-2" y1="-1.4" x2="2" y2="-1.4" stroke="#f59e0b" stroke-width="1.3"/>
      <line x1="-10.2" y1="-2.4" x2="-6.8" y2="-2.4" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.72"/>
      <line x1="4.6" y1="-2.4" x2="8" y2="-2.4" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.72"/>`;
  } else if (wink) {
    eyesSvg = `
      <circle cx="-7" cy="-1.2" r="3.1" fill="#19110d"/>
      <circle cx="-8.1" cy="-2.3" r="1.15" fill="#ffffff"/>
      <circle cx="-6.1" cy="-0.3" r="0.45" fill="#ffffff"/>
      <path d="M4 -1.2 Q7 -4.4 10 -1.2" fill="none" stroke="#19110d" stroke-width="2" stroke-linecap="round"/>`;
  } else {
    eyesSvg = `
      <circle cx="-7" cy="-1.2" r="3.1" fill="#19110d"/>
      <circle cx="-8.1" cy="-2.3" r="1.15" fill="#ffffff"/>
      <circle cx="-6.1" cy="-0.3" r="0.45" fill="#ffffff"/>
      <circle cx="7" cy="-1.2" r="3.1" fill="#19110d"/>
      <circle cx="5.9" cy="-2.3" r="1.15" fill="#ffffff"/>
      <circle cx="7.9" cy="-0.3" r="0.45" fill="#ffffff"/>`;
  }

  const tongueSvg = tongue
    ? `<path d="M-2.2 6.1 C-2.4 10.6, 2.4 10.6, 2.2 6.1 Z" fill="#f4729b" stroke="#d94d78" stroke-width="0.5"/>
       <line x1="0" y1="6.3" x2="0" y2="8.8" stroke="#d94d78" stroke-width="0.55" stroke-linecap="round"/>`
    : "";

  let bandanaSvg = "";
  if (showBandana) {
    const pat = snowflakes
      ? `<g stroke="${accent}" stroke-width="0.9" stroke-linecap="round" opacity="0.94">
           <path d="M0 16.2 L0 21.4 M-2.6 18.8 L2.6 18.8 M-1.8 17 L1.8 20.6 M1.8 17 L-1.8 20.6"/>
           <path d="M-7.2 13.4 L-7.2 16.4 M-8.7 14.9 L-5.7 14.9"/>
           <path d="M7.2 13.4 L7.2 16.4 M5.7 14.9 L8.7 14.9"/>
         </g>
         <circle cx="-3.8" cy="17.8" r="0.75" fill="${accent}" opacity="0.88"/>
         <circle cx="3.8" cy="17.8" r="0.75" fill="${accent}" opacity="0.88"/>`
      : `<circle cx="0" cy="18.2" r="1.35" fill="${accent}" opacity="0.88"/>
         <circle cx="-5.8" cy="14.8" r="1.05" fill="${accent}" opacity="0.88"/>
         <circle cx="5.8" cy="14.8" r="1.05" fill="${accent}" opacity="0.88"/>`;

    bandanaSvg = `
      <path d="M-13.2 11.4 Q0 15.2 13.2 11.4 L0 26.2 Z" fill="${bandana}" stroke="#7f1d1d" stroke-opacity="0.4" stroke-width="0.7" stroke-linejoin="round"/>
      ${pat}`;
  }

  return `
    <g transform="translate(${cx},${cy}) scale(${scale}) rotate(${tilt})">
      ${tailSvg}
      <ellipse cx="-12.2" cy="-12.2" rx="6" ry="7.2" transform="rotate(-24 -12.2 -12.2)" fill="url(#pomEarGrad)" stroke="#c79563" stroke-width="0.8"/>
      <ellipse cx="-11.3" cy="-10.8" rx="3.1" ry="4.1" transform="rotate(-24 -11.3 -10.8)" fill="#f9ead4"/>
      <ellipse cx="12.2" cy="-12.2" rx="6" ry="7.2" transform="rotate(24 12.2 -12.2)" fill="url(#pomEarGrad)" stroke="#c79563" stroke-width="0.8"/>
      <ellipse cx="11.3" cy="-10.8" rx="3.1" ry="4.1" transform="rotate(24 11.3 -10.8)" fill="#f9ead4"/>
      <path d="M-16.8 -1.5 C-18.8 -9.5, -11.2 -17.2, 0 -16.8 C11.2 -17.2, 18.8 -9.5, 16.8 -1.5 C19.2 4.5, 14.5 14.5, 0 14.8 C-14.5 14.5, -19.2 4.5, -16.8 -1.5 Z"
            fill="url(#pomFurGrad)" stroke="#d2bc9d" stroke-width="0.95"/>
      <ellipse cx="0" cy="-3.5" rx="10.5" ry="6.8" fill="url(#pomBridgeGrad)"/>
      <ellipse cx="-9.5" cy="4.4" rx="4" ry="2.4" fill="#f7b7ae" opacity="0.34"/>
      <ellipse cx="9.5" cy="4.4" rx="4" ry="2.4" fill="#f7b7ae" opacity="0.34"/>
      <ellipse cx="0" cy="4.2" rx="6.6" ry="5" fill="#fffdf9"/>
      ${eyesSvg}
      <ellipse cx="0" cy="2.1" rx="2.55" ry="1.85" fill="#231814"/>
      <ellipse cx="-0.7" cy="1.5" rx="0.8" ry="0.45" fill="#827067"/>
      <path d="M-4.5 4.8 Q0 9.6 4.5 4.8 Q0 6.8 -4.5 4.8 Z" fill="#2a1918"/>
      <path d="M-5.1 4.4 Q-2.2 6.7 0 4.6 Q2.2 6.7 5.1 4.4" fill="none" stroke="#231814" stroke-width="1.1" stroke-linecap="round"/>
      ${tongueSvg}
      ${bandanaSvg}
      ${hatSvg}
    </g>`;
}

function pomMiniDotSvg(x: number, y: number, r: number, color: string): string {
  const s = (r / 8.0).toFixed(2);
  return `
    <g transform="translate(${x},${y})">
      <circle cx="0" cy="0" r="${r}" fill="${color}"/>
      <circle cx="0" cy="0" r="${(r * 0.84).toFixed(2)}" fill="#fffaf0"/>
      <g transform="scale(${s})">
        <ellipse cx="-4.3" cy="-4.2" rx="2.2" ry="2.6" transform="rotate(-22 -4.3 -4.2)" fill="#dfa870"/>
        <ellipse cx="4.3" cy="-4.2" rx="2.2" ry="2.6" transform="rotate(22 4.3 -4.2)" fill="#dfa870"/>
        <circle cx="0" cy="0.4" r="5.3" fill="#fffaf0" stroke="#e2cca8" stroke-width="0.5"/>
        <circle cx="-2.1" cy="-0.3" r="1.05" fill="#1a120e"/>
        <circle cx="2.1" cy="-0.3" r="1.05" fill="#1a120e"/>
        <circle cx="-2.4" cy="-0.7" r="0.35" fill="#ffffff"/>
        <circle cx="1.8" cy="-0.7" r="0.35" fill="#ffffff"/>
        <ellipse cx="0" cy="0.9" rx="0.9" ry="0.65" fill="#231814"/>
        <path d="M-1 2.2 Q0 3.7 1 2.2 Z" fill="#f4729b"/>
      </g>
    </g>`;
}

function pomCornerCharmSvg(x = 48.5, y = 11.5): string {
  return `
    <g transform="translate(${x},${y}) scale(0.28)">
      <ellipse cx="-11" cy="-11" rx="6" ry="7" transform="rotate(-24 -11 -11)" fill="#dfa870"/>
      <ellipse cx="11" cy="-11" rx="6" ry="7" transform="rotate(24 11 -11)" fill="#dfa870"/>
      <circle cx="0" cy="0" r="15" fill="#fffaf0" stroke="#c8ae8a" stroke-width="1.8"/>
      <circle cx="-6" cy="-1" r="2.8" fill="#19110d"/>
      <circle cx="6" cy="-1" r="2.8" fill="#19110d"/>
      <ellipse cx="0" cy="2" rx="2.4" ry="1.8" fill="#231814"/>
      <path d="M-2.2 5.2 Q0 9.5 2.2 5.2 Z" fill="#f4729b"/>
    </g>`;
}

const cache = new Map<string, string>();

const teacupPomArt: TileArtTemplate = {
  id: "pom",
  name: "Teacup Pom (Default)",
  description: "Custom-illustrated Teacup Pomeranian tiles across all 144 tiles.",
  order: 1,
  isDefault: true,
  sharedDefsSvg: `
    <radialGradient id="pomFurGrad" cx="50%" cy="42%" r="58%">
      <stop offset="0%" stop-color="#fffdf8"/>
      <stop offset="72%" stop-color="#fff6e6"/>
      <stop offset="100%" stop-color="#f2e0c4"/>
    </radialGradient>
    <radialGradient id="pomBridgeGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#dfae79" stop-opacity="0.62"/>
      <stop offset="65%" stop-color="#e8c396" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#fffaf0" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="pomEarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#d59457"/>
      <stop offset="55%" stop-color="#e6b885"/>
      <stop offset="100%" stop-color="#f8e8cf"/>
    </linearGradient>
  `,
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
      if (def.val === 1) {
        inner = `
          <circle cx="30" cy="43" r="23.5" fill="#fef3c7" stroke="#c41e3a" stroke-width="1.8" stroke-dasharray="3 2"/>
          ${pomFaceSvg({ cx: 30, cy: 42, scale: 0.86, bandana: "#d61f33", snowflakes: true, tilt: -5 })}
        `;
      } else {
        inner = DOT_LAYOUTS[def.val].map(([x, y, r, c]) => pomMiniDotSvg(x, y, r, c)).join("");
      }
    } else if (def.suit === "bam" && def.val) {
      if (def.val === 1) {
        inner = `
          <g opacity="0.88">
            <path d="M10 68 Q12 46 15 24" stroke="#15803d" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <ellipse cx="9" cy="36" rx="4.5" ry="1.8" fill="#22c55e" transform="rotate(-32 9 36)"/>
            <ellipse cx="17" cy="28" rx="4.5" ry="1.8" fill="#16a34a" transform="rotate(24 17 28)"/>
            <path d="M51 68 Q49 48 46 26" stroke="#15803d" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <ellipse cx="52" cy="39" rx="4.5" ry="1.8" fill="#22c55e" transform="rotate(28 52 39)"/>
          </g>
          <ellipse cx="30" cy="54" rx="13" ry="11" fill="url(#pomFurGrad)" stroke="#d2bc9d" stroke-width="0.9"/>
          <rect x="20.5" y="56" width="6.5" height="14" rx="3.2" fill="#fffaf0" stroke="#d2bc9d" stroke-width="0.8"/>
          <ellipse cx="23.8" cy="68.5" rx="3.5" ry="2.2" fill="#e8c396"/>
          <rect x="33" y="56" width="6.5" height="14" rx="3.2" fill="#fffaf0" stroke="#d2bc9d" stroke-width="0.8"/>
          <ellipse cx="36.2" cy="68.5" rx="3.5" ry="2.2" fill="#e8c396"/>
          ${pomFaceSvg({ cx: 30, cy: 35, scale: 0.84, bandana: "#d61f33", snowflakes: true, tilt: -5 })}
        `;
      } else {
        inner =
          BAM_CONFIGS[def.val].map(([x, y, h, c]) => renderBambooStick(x, y, h, c)).join("") +
          pomCornerCharmSvg();
      }
    } else if (def.suit === "wan" && def.val) {
      inner = `
        <text x="30" y="30" text-anchor="middle" font-size="18" font-weight="800" fill="#182026">${WAN_CHARS[def.val]}</text>
        <text x="30" y="49" text-anchor="middle" font-size="19" font-weight="900" fill="#c41e3a">萬</text>
        ${pomFaceSvg({ cx: 30, cy: 65, scale: 0.62, showBandana: false, showTail: false })}
        <ellipse cx="18.5" cy="73.5" rx="3.1" ry="2.1" fill="#f0d3ae" stroke="#cfa97e" stroke-width="0.6"/>
        <ellipse cx="41.5" cy="73.5" rx="3.1" ry="2.1" fill="#f0d3ae" stroke="#cfa97e" stroke-width="0.6"/>
      `;
    } else if (def.suit === "wind") {
      inner = `
        <text x="48" y="14.5" text-anchor="middle" font-size="11.5" font-weight="900" fill="${def.color}">${def.char}</text>
        ${pomFaceSvg({
          cx: 30,
          cy: 44,
          scale: 0.94,
          bandana: def.color,
          snowflakes: false,
          accent: def.accent,
          tilt: def.tilt,
        })}
      `;
    } else if (def.suit === "dragon") {
      if (def.key === "dragon-W") {
        inner = `
          <rect x="7" y="13" width="46" height="58" rx="5" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
          <rect x="10.5" y="16.5" width="39" height="51" rx="3" fill="none" stroke="#93c5fd" stroke-width="1" stroke-dasharray="3 2"/>
          ${pomFaceSvg({ cx: 30, cy: 35, scale: 0.72, showBandana: false, showTail: true, tilt: -3 })}
          <ellipse cx="21.5" cy="46.5" rx="3.2" ry="2.2" fill="#f7e3c8" stroke="#d2bc9d" stroke-width="0.7"/>
          <ellipse cx="38.5" cy="46.5" rx="3.2" ry="2.2" fill="#f7e3c8" stroke="#d2bc9d" stroke-width="0.7"/>
          <path d="M43 49 C49 49, 49 59, 41.5 59" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M16 47 L44 47 C43.5 60, 38 64.5, 30 64.5 C22 64.5, 16.5 60, 16 47 Z" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
          <path d="M18.5 53 Q30 56 41.5 53" fill="none" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="2.5 2"/>
          <ellipse cx="30" cy="65.5" rx="15" ry="2.2" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
        `;
      } else if (def.key === "dragon-R") {
        inner = `
          <text x="48" y="14.5" text-anchor="middle" font-size="11.5" font-weight="900" fill="#c41e3a">中</text>
          ${pomFaceSvg({ cx: 30, cy: 44, scale: 0.96, bandana: "#d61f33", snowflakes: true, tilt: -5 })}
        `;
      } else if (def.key === "dragon-G") {
        inner = `
          <text x="48" y="14.5" text-anchor="middle" font-size="11.5" font-weight="900" fill="#157a48">發</text>
          ${pomFaceSvg({
            cx: 30,
            cy: 44,
            scale: 0.96,
            bandana: "#15803d",
            snowflakes: false,
            wink: true,
            accent: "#fde047",
            tilt: 4,
          })}
        `;
      }
    } else if (def.suit === "flower") {
      inner = `
        <text x="48" y="14.5" text-anchor="middle" font-size="11" font-weight="900" fill="${def.color}">${def.char}</text>
        ${pomFaceSvg({
          cx: 30,
          cy: 45,
          scale: 0.9,
          bandana: def.bandana,
          snowflakes: false,
          hat: def.hat,
          accent: def.accent,
          tilt: -3,
        })}
      `;
    } else if (def.suit === "season") {
      const snowSparkles = def.snow
        ? `<g stroke="#38bdf8" stroke-width="1" opacity="0.85"><path d="M10 26 L10 32 M7 29 L13 29"/><path d="M50 58 L50 64 M47 61 L53 61"/></g>`
        : "";
      inner = `
        <text x="48" y="14.5" text-anchor="middle" font-size="11" font-weight="900" fill="${def.color}">${def.char}</text>
        ${snowSparkles}
        ${pomFaceSvg({
          cx: 30,
          cy: 44,
          scale: 0.92,
          bandana: def.bandana,
          snowflakes: def.snow,
          shades: def.shades,
          hat: def.hat,
          accent: def.accent,
          tilt: def.snow ? -5 : 3,
        })}
      `;
    }

    const cornerY = def.key === "dragon-W" ? "10.5" : "13";
    const cornerSize = def.key === "dragon-W" ? "8.5" : "9.5";
    const svg = `
      <svg viewBox="0 0 60 78" xmlns="http://www.w3.org/2000/svg">
        <text x="6.5" y="${cornerY}" font-size="${cornerSize}" font-weight="800" fill="${cornerColor}">${def.corner}</text>
        ${inner}
      </svg>
    `;
    cache.set(def.key, svg);
    return svg;
  },
};

export default teacupPomArt;
