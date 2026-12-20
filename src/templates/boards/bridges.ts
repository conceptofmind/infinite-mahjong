import type { BoardTemplate } from "../types";
import { generateProceduralLayout } from "@/core/procedural";

const courtyardBridges: BoardTemplate = {
  id: "bridges",
  name: "Courtyard Bridges",
  description: "Elevated walkways spanning across an open courtyard.",
  order: 5,
  supportedSizes: [144, 72],
  generateLayout(targetCount, rng) {
    return generateProceduralLayout("bridges", targetCount, rng);
  },
};

export default courtyardBridges;
