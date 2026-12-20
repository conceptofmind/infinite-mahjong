import type { BoardTemplate } from "../types";
import { generateProceduralLayout } from "@/core/procedural";

const twinPagodas: BoardTemplate = {
  id: "pagodas",
  name: "Twin Pagodas",
  description: "Mirrored twin towers rising side by side.",
  order: 3,
  supportedSizes: [144, 72],
  generateLayout(targetCount, rng) {
    return generateProceduralLayout("pagodas", targetCount, rng);
  },
};

export default twinPagodas;
