import type { TableThemeTemplate } from "../types";

const imperialJade: TableThemeTemplate = {
  id: "jade",
  name: "Imperial Jade",
  description: "Classic emerald felt with warm brushed-gold trim.",
  order: 1,
  isDefault: true,
  metaThemeColor: "#0f3d2e",
  tokens: {
    bgTop: "#0c3528",
    bgMid: "#124d3a",
    bgBot: "#09261d",
    surface: "rgba(8, 28, 21, 0.78)",
    surfaceSolid: "#103226",
    border: "rgba(255, 255, 255, 0.14)",
    text: "#f5f2e8",
    textMuted: "rgba(245, 242, 232, 0.7)",
    accent: "#e4b94d",
    accentDark: "#b98b24",
    tileBack: "#137a54",
    tileBackDark: "#0c583c",
    tileSide: "#dfd5bc",
    tileFace: "#fcf8ee",
    tileFaceHi: "#fffdf7",
  },
};

export default imperialJade;
