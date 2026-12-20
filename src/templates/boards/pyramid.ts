import type { BoardTemplate } from "../types";
import { generateProceduralLayout } from "@/core/procedural";

const steppedPyramid: BoardTemplate = {
  id: "pyramid",
  name: "Stepped Pyramid",
  description: "Concentric terraced tiers peaking in the center.",
  order: 4,
  supportedSizes: [144, 72],
  generateLayout(targetCount, rng) {
    return generateProceduralLayout("pyramid", targetCount, rng);
  },
};

export default steppedPyramid;
