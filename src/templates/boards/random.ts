import type { BoardTemplate } from "../types";
import { generateProceduralLayout } from "@/core/procedural";

const infiniteRandom: BoardTemplate = {
  id: "random",
  name: "Infinite Random",
  description: "Infinite procedural variations across all 4 classic architectures.",
  order: 1,
  supportedSizes: [144, 72],
  generateLayout(targetCount, rng) {
    return generateProceduralLayout("random", targetCount, rng);
  },
};

export default infiniteRandom;
