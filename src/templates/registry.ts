import type {
  BoardTemplate,
  GameModeTemplate,
  TableThemeTemplate,
  TileArtTemplate,
} from "./types";

function loadModules<T extends { id: string; order?: number }>(
  glob: Record<string, { default: T }>
): Map<string, T> {
  const entries = Object.values(glob)
    .map((m) => m.default)
    .sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || a.id.localeCompare(b.id));

  const map = new Map<string, T>();
  for (const item of entries) {
    map.set(item.id, item);
  }
  return map;
}

export const boards = loadModules<BoardTemplate>(
  import.meta.glob("./boards/*.ts", { eager: true })
);

export const modes = loadModules<GameModeTemplate>(
  import.meta.glob("./modes/*.ts", { eager: true })
);

export const artPacks = loadModules<TileArtTemplate>(
  import.meta.glob("./art-packs/*/index.ts", { eager: true })
);

export const themes = loadModules<TableThemeTemplate>(
  import.meta.glob("./themes/*.ts", { eager: true })
);

export function getBoardsForMode(mode: GameModeTemplate): BoardTemplate[] {
  return Array.from(boards.values()).filter((board) => {
    if (board.compatibleModes && board.compatibleModes.length > 0) {
      return board.compatibleModes.includes(mode.id);
    }
    return board.supportedSizes.some((sz) => mode.supportedSizes.includes(sz));
  });
}

export function getDefaultMode(): GameModeTemplate {
  for (const mode of modes.values()) {
    if (mode.isDefault) return mode;
  }
  return modes.get("classic") ?? Array.from(modes.values())[0];
}

export function getDefaultArtPack(): TileArtTemplate {
  for (const pack of artPacks.values()) {
    if (pack.isDefault) return pack;
  }
  return artPacks.get("pom") ?? Array.from(artPacks.values())[0];
}

export function getDefaultTheme(): TableThemeTemplate {
  for (const theme of themes.values()) {
    if (theme.isDefault) return theme;
  }
  return themes.get("jade") ?? Array.from(themes.values())[0];
}
