import type { BoardTemplate } from "../types";
import { generateProceduralLayout } from "@/core/procedural";

const fortress: BoardTemplate = {
  id: "fortress",
  name: "Symmetrical Fortress",
  description: "Outer ramparts framing an elevated central keep.",
  order: 2,
  supportedSizes: [144, 72],
  generateLayout(targetCount, rng) {
    return generateProceduralLayout("fortress", targetCount, rng);
  },
};

export default fortress;
