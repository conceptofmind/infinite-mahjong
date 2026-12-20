export type Suit =
  | "dot"
  | "bam"
  | "wan"
  | "wind"
  | "dragon"
  | "flower"
  | "season";

export interface TileCoord {
  /** Half-tile grid unit X (a tile occupies [x, x + 2)) */
  x: number;
  /** Half-tile grid unit Y (a tile occupies [y, y + 2)) */
  y: number;
  /** Layer height (0 = table surface) */
  z: number;
}

export interface TileDef {
  key: string;
  matchGroup: string;
  suit: Suit;
  corner: string;
  val?: number;
  char?: string;
  color?: string;
  accent?: string;
  tilt?: number;
  hat?: string;
  bandana?: string;
  shades?: boolean;
  snow?: boolean;
}

export interface PlacedTile extends TileCoord {
  id: number;
  def: TileDef;
  removed: boolean;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface GeneratedBoardLayout {
  slots: TileCoord[];
  /** Display label for the generated variation (e.g. "Fortress" when Infinite Random rolls Fortress) */
  styleName: string;
}

/** 1. BOARD TEMPLATE — extend with new procedural or fixed 3D layouts */
export interface BoardTemplate {
  id: string;
  name: string;
  description: string;
  order?: number;
  /** Tile counts this board can generate (e.g. [144, 72]) */
  supportedSizes: number[];
  /** Optional list of compatible mode IDs; omit to allow any mode sharing a supported size */
  compatibleModes?: string[];
  generateLayout(targetCount: number, rng: () => number): GeneratedBoardLayout;
}

/** 2. GAME TYPE TEMPLATE — extend with new Mahjong rulesets */
export interface GameModeTemplate {
  id: string;
  name: string;
  description: string;
  order?: number;
  isDefault?: boolean;
  matchGroupSize: 2 | 3;
  defaultBoardId: string;
  supportedSizes: number[];
  /** Optional holding tray size (e.g. 7 for Triple-Tile Match) */
  trayCapacity?: number;
  isSelectable(tile: PlacedTile, activeBoardTiles: PlacedTile[]): boolean;
  canMatch(selected: PlacedTile[], activeBoardTiles: PlacedTile[]): boolean;
  getMatchPath?(a: PlacedTile, b: PlacedTile, activeBoardTiles: PlacedTile[]): Point2D[] | null;
  buildGroups(targetCount: number, rng: () => number): TileDef[][];
  assignSolvable(slots: TileCoord[], groups: TileDef[][], rng: () => number): PlacedTile[] | null;
}

/** 3. TILE ART PACK TEMPLATE — extend with new swappable SVG face designs */
export interface TileArtTemplate {
  id: string;
  name: string;
  description: string;
  order?: number;
  isDefault?: boolean;
  /** Shared SVG <defs> markup (gradients, filters) injected once into the DOM */
  sharedDefsSvg?: string;
  /** Render the complete <svg viewBox="0 0 60 78"> markup for a tile face */
  renderTileSvg(def: TileDef): string;
}

/** 4. TABLE THEME TEMPLATE — extend with new felt & UI color themes */
export interface TableThemeTemplate {
  id: string;
  name: string;
  description: string;
  order?: number;
  isDefault?: boolean;
  isLight?: boolean;
  metaThemeColor: string;
  tokens: {
    bgTop: string;
    bgMid: string;
    bgBot: string;
    surface: string;
    surfaceSolid: string;
    border: string;
    text: string;
    textMuted: string;
    accent: string;
    accentDark: string;
    tileBack: string;
    tileBackDark: string;
    tileSide: string;
    tileFace: string;
    tileFaceHi: string;
  };
}
