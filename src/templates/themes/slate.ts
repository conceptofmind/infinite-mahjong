import type { TableThemeTemplate } from "../types";

const midnightSlate: TableThemeTemplate = {
  id: "slate",
  name: "Midnight Slate",
  description: "Deep evening sapphire felt for low-glare play.",
  order: 2,
  metaThemeColor: "#151c2c",
  tokens: {
    bgTop: "#151c2c",
    bgMid: "#1e2940",
    bgBot: "#0f1420",
    surface: "rgba(15, 21, 34, 0.82)",
    surfaceSolid: "#182236",
    border: "rgba(255, 255, 255, 0.14)",
    text: "#f5f2e8",
    textMuted: "rgba(245, 242, 232, 0.7)",
    accent: "#e4b94d",
    accentDark: "#b98b24",
    tileBack: "#2d5c8a",
    tileBackDark: "#1d3f61",
    tileSide: "#dfd5bc",
    tileFace: "#fcf8ee",
    tileFaceHi: "#fffdf7",
  },
};

export default midnightSlate;
