import type { BoardTemplate, TileCoord } from "../types";

const shisenGrid: BoardTemplate = {
  id: "shisen-grid",
  name: "Shisen Courtyard",
  description: "Flat single-layer grid for 2-turn Shisen-Sho path matching.",
  order: 6,
  supportedSizes: [72, 144],
  compatibleModes: ["shisen-sho"],
  generateLayout(targetCount) {
    const cols = targetCount === 144 ? 16 : 12;
    const rows = targetCount === 144 ? 9 : 6;
    const slots: TileCoord[] = [];
    for (let gx = 0; gx < cols; gx++) {
      for (let gy = 0; gy < rows; gy++) {
        slots.push({ x: gx * 2, y: gy * 2, z: 0 });
      }
    }
    return { slots, styleName: "Shisen Grid" };
  },
};

export default shisenGrid;
