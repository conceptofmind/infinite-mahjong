import type { TableThemeTemplate } from "../types";

const rosewood: TableThemeTemplate = {
  id: "rosewood",
  name: "Rosewood",
  description: "Warm burgundy mahogany parlor table.",
  order: 3,
  metaThemeColor: "#3a171c",
  tokens: {
    bgTop: "#3a171c",
    bgMid: "#532128",
    bgBot: "#270e12",
    surface: "rgba(42, 14, 18, 0.82)",
    surfaceSolid: "#41181e",
    border: "rgba(255, 255, 255, 0.14)",
    text: "#f5f2e8",
    textMuted: "rgba(245, 242, 232, 0.7)",
    accent: "#e4b94d",
    accentDark: "#b98b24",
    tileBack: "#8f2d38",
    tileBackDark: "#631b23",
    tileSide: "#dfd5bc",
    tileFace: "#fcf8ee",
    tileFaceHi: "#fffdf7",
  },
};

export default rosewood;
