import type { TableThemeTemplate } from "../types";

const softLinen: TableThemeTemplate = {
  id: "linen",
  name: "Soft Linen",
  description: "Bright warm-linen daylight surface.",
  order: 4,
  isLight: true,
  metaThemeColor: "#d9d0be",
  tokens: {
    bgTop: "#d9d0be",
    bgMid: "#e6dfd1",
    bgBot: "#c8beaa",
    surface: "rgba(255, 252, 245, 0.88)",
    surfaceSolid: "#f6f1e6",
    border: "rgba(45, 38, 28, 0.14)",
    text: "#231f1a",
    textMuted: "rgba(35, 31, 26, 0.65)",
    accent: "#b57c16",
    accentDark: "#8e5f0d",
    tileBack: "#1f7c58",
    tileBackDark: "#145a3f",
    tileSide: "#dfd5bc",
    tileFace: "#fcf8ee",
    tileFaceHi: "#fffdf7",
  },
};

export default softLinen;
