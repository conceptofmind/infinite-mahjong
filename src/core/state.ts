import type {
  BoardTemplate,
  GameModeTemplate,
  PlacedTile,
  Point2D,
  TableThemeTemplate,
  TileArtTemplate,
  TileDef,
} from "@/templates/types";
import {
  artPacks,
  boards,
  getBoardsForMode,
  getDefaultArtPack,
  getDefaultMode,
  getDefaultTheme,
  modes,
  themes,
} from "@/templates/registry";
import { createRandomSeed, createRng, getDailySeed, hashSeed, shuffleArray } from "./prng";
import { soundEngine } from "./audio";
import { nativeBridge } from "./haptics";
import { loadSavedData, saveData, type UserSettings } from "./storage";

export type EndState = "none" | "won" | "no-moves" | "tray-full";

export type EngineEventType =
  | "new-board"
  | "state-change"
  | "art-change"
  | "theme-change"
  | "tick"
  | "toast"
  | "shake";

export interface EngineEvent {
  type: EngineEventType;
  message?: string;
  tileId?: number;
}

interface UndoEntry {
  tiles: Array<{ id: number; removed: boolean; def: TileDef }>;
  trayIds: number[];
  score: number;
}

export class GameEngine {
  public settings: UserSettings;
  public totalWins: number;

  public mode: GameModeTemplate;
  public board: BoardTemplate;
  public artPack: TileArtTemplate;
  public theme: TableThemeTemplate;

  public seed = "";
  public styleName = "Fortress";
  public tiles: PlacedTile[] = [];
  public trayIds: number[] = [];
  public selectedId: number | null = null;
  public hintIds: number[] = [];
  public lastMatchPath: Point2D[] | null = null;

  public score = 0;
  public combo = 0;
  public lastMatchTs = 0;
  public seconds = 0;
  public endState: EndState = "none";

  private history: UndoEntry[] = [];
  private timerHandle: number | null = null;
  private listeners = new Set<(ev: EngineEvent) => void>();

  constructor() {
    const saved = loadSavedData();
    this.settings = saved.settings;
    this.totalWins = saved.totalWins;
    soundEngine.enabled = this.settings.sound;
    nativeBridge.hapticsEnabled = this.settings.haptics;

    this.mode = modes.get(this.settings.mode) ?? getDefaultMode();
    const compatible = getBoardsForMode(this.mode);
    this.board =
      compatible.find((b) => b.id === this.settings.style) ??
      boards.get(this.mode.defaultBoardId) ??
      compatible[0];
    this.artPack = artPacks.get(this.settings.tileArt) ?? getDefaultArtPack();
    this.theme = themes.get(this.settings.theme) ?? getDefaultTheme();

    // Ensure size is valid for the active mode/board
    if (!this.mode.supportedSizes.includes(this.settings.size)) {
      this.settings.size = this.mode.supportedSizes[0];
    }
  }

  public subscribe(fn: (ev: EngineEvent) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit(ev: EngineEvent): void {
    for (const fn of this.listeners) fn(ev);
  }

  private persist(): void {
    saveData({ settings: this.settings, totalWins: this.totalWins });
  }

  public getActiveBoardTiles(): PlacedTile[] {
    if (this.trayIds.length === 0) return this.tiles.filter((t) => !t.removed);
    const inTray = new Set(this.trayIds);
    return this.tiles.filter((t) => !t.removed && !inTray.has(t.id));
  }

  public getTrayTiles(): PlacedTile[] {
    const byId = new Map(this.tiles.map((t) => [t.id, t]));
    return this.trayIds
      .map((id) => byId.get(id))
      .filter((t): t is PlacedTile => Boolean(t && !t.removed));
  }

  public getRemainingCount(): number {
    return this.tiles.filter((t) => !t.removed).length;
  }

  public canUndo(): boolean {
    return this.history.length > 0;
  }

  public getPlayableInfo(): {
    active: PlacedTile[];
    free: PlacedTile[];
    pairs: Array<[PlacedTile, PlacedTile]>;
  } {
    const active = this.getActiveBoardTiles();
    const free = active.filter((t) => this.mode.isSelectable(t, active));
    const pairs: Array<[PlacedTile, PlacedTile]> = [];
    if (!this.mode.trayCapacity) {
      for (let i = 0; i < free.length; i++) {
        for (let j = i + 1; j < free.length; j++) {
          if (this.mode.canMatch([free[i], free[j]], active)) {
            pairs.push([free[i], free[j]]);
          }
        }
      }
    }
    return { active, free, pairs };
  }

  public startNewGame(customSeed?: string, toastMsg = "Guaranteed-Solvable Board Ready!"): void {
    const seedStr = customSeed ? String(customSeed).trim() : createRandomSeed();
    this.seed = seedStr || createRandomSeed();
    this.selectedId = null;
    this.hintIds = [];
    this.lastMatchPath = null;
    this.history = [];
    this.trayIds = [];
    this.score = 0;
    this.combo = 0;
    this.lastMatchTs = 0;
    this.seconds = 0;
    this.endState = "none";

    const targetCount = this.board.supportedSizes.includes(this.settings.size)
      ? this.settings.size
      : this.board.supportedSizes[0];

    let assignment: PlacedTile[] | null = null;
    let styleName = this.board.name;

    for (let attempt = 0; attempt < 40 && !assignment; attempt++) {
      const rng = createRng(hashSeed(`${this.seed}-${attempt}`));
      const layout = this.board.generateLayout(targetCount, rng);
      styleName = layout.styleName;
      const groups = this.mode.buildGroups(layout.slots.length, rng);
      assignment = this.mode.assignSolvable(layout.slots, groups, rng);
    }

    if (!assignment) {
      const fallbackBoard = boards.get("pyramid") ?? this.board;
      const rng = createRng(hashSeed(`${this.seed}-fallback`));
      const layout = fallbackBoard.generateLayout(targetCount, rng);
      styleName = layout.styleName;
      const groups = this.mode.buildGroups(layout.slots.length, rng);
      assignment = this.mode.assignSolvable(layout.slots, groups, rng);

      if (!assignment) {
        // Final flat fallback
        const flatDefs = shuffleArray(groups.flat(), rng);
        assignment = layout.slots.map((s, idx) => ({
          id: idx,
          x: s.x,
          y: s.y,
          z: s.z,
          def: flatDefs[idx % flatDefs.length],
          removed: false,
        }));
      }
    }

    this.styleName = styleName;
    this.tiles = assignment;

    this.startTimer();
    this.emit({ type: "new-board" });
    this.emit({ type: "toast", message: toastMsg });
  }

  public startDaily(): void {
    const dailySeed = getDailySeed();
    this.startNewGame(dailySeed, `Daily Board #${dailySeed}`);
  }

  public setMode(modeId: string): void {
    const next = modes.get(modeId);
    if (!next) return;
    this.mode = next;
    this.settings.mode = next.id;

    const compatible = getBoardsForMode(next);
    if (!compatible.some((b) => b.id === this.board.id)) {
      this.board = boards.get(next.defaultBoardId) ?? compatible[0];
      this.settings.style = this.board.id;
    }
    if (!next.supportedSizes.includes(this.settings.size)) {
      this.settings.size = next.supportedSizes[0];
    }
    this.persist();
  }

  public setBoardStyle(boardId: string): void {
    const next = boards.get(boardId);
    if (!next) return;
    this.board = next;
    this.settings.style = next.id;
    if (!next.supportedSizes.includes(this.settings.size)) {
      this.settings.size = next.supportedSizes[0];
    }
    this.persist();
  }

  public setBoardSize(size: number): void {
    this.settings.size = size === 72 ? 72 : 144;
    this.persist();
  }

  public setArtPack(artId: string): void {
    const next = artPacks.get(artId);
    if (!next) return;
    this.artPack = next;
    this.settings.tileArt = next.id;
    this.persist();
    this.emit({ type: "art-change" });
  }

  public setTheme(themeId: string): void {
    const next = themes.get(themeId);
    if (!next) return;
    this.theme = next;
    this.settings.theme = next.id;
    this.persist();
    this.emit({ type: "theme-change" });
  }

  public setToggle(key: "highlight" | "sound" | "haptics", value: boolean): void {
    this.settings[key] = value;
    if (key === "sound") soundEngine.enabled = value;
    if (key === "haptics") nativeBridge.hapticsEnabled = value;
    this.persist();
    if (key === "highlight") this.emit({ type: "state-change" });
  }

  public onTileTap(id: number): void {
    if (this.endState !== "none") return;
    const active = this.getActiveBoardTiles();
    const tile = active.find((t) => t.id === id);
    if (!tile || tile.removed) return;

    if (!this.mode.isSelectable(tile, active)) {
      soundEngine.play("error");
      nativeBridge.triggerHaptic("error");
      this.emit({ type: "shake", tileId: tile.id });
      return;
    }

    this.hintIds = [];
    this.lastMatchPath = null;

    if (this.mode.trayCapacity) {
      this.handleTrayTap(tile);
      return;
    }

    if (this.selectedId === id) {
      this.selectedId = null;
      soundEngine.play("select");
      this.emit({ type: "state-change" });
      return;
    }

    if (this.selectedId === null) {
      this.selectedId = id;
      soundEngine.play("select");
      nativeBridge.triggerHaptic("select");
      this.emit({ type: "state-change" });
      return;
    }

    const first = active.find((t) => t.id === this.selectedId);
    if (first && this.mode.canMatch([first, tile], active)) {
      this.pushUndo();
      const path = this.mode.getMatchPath ? this.mode.getMatchPath(first, tile, active) : null;
      first.removed = true;
      tile.removed = true;
      this.selectedId = null;
      this.lastMatchPath = path;

      this.awardMatchPoints();
      soundEngine.play("match");
      nativeBridge.triggerHaptic("match");
      this.checkEndCondition();
      this.emit({ type: "state-change" });
    } else {
      this.selectedId = id;
      soundEngine.play("select");
      nativeBridge.triggerHaptic("select");
      this.emit({ type: "state-change" });
    }
  }

  private handleTrayTap(tile: PlacedTile): void {
    const cap = this.mode.trayCapacity ?? 7;
    if (this.trayIds.length >= cap) return;

    this.pushUndo();
    const trayTiles = this.getTrayTiles();
    let insertIdx = trayTiles.length;
    for (let i = trayTiles.length - 1; i >= 0; i--) {
      if (trayTiles[i].def.matchGroup === tile.def.matchGroup) {
        insertIdx = i + 1;
        break;
      }
    }
    this.trayIds.splice(insertIdx, 0, tile.id);

    const updatedTray = this.getTrayTiles();
    const same = updatedTray.filter((t) => t.def.matchGroup === tile.def.matchGroup);
    if (same.length >= this.mode.matchGroupSize) {
      const clearIds = new Set(same.slice(0, this.mode.matchGroupSize).map((t) => t.id));
      for (const t of same.slice(0, this.mode.matchGroupSize)) {
        t.removed = true;
      }
      this.trayIds = this.trayIds.filter((id) => !clearIds.has(id));
      this.awardMatchPoints();
      soundEngine.play("match");
      nativeBridge.triggerHaptic("match");
    } else {
      soundEngine.play("select");
      nativeBridge.triggerHaptic("select");
    }

    this.checkEndCondition();
    this.emit({ type: "state-change" });
  }

  private awardMatchPoints(): void {
    const now = Date.now();
    this.combo = now - this.lastMatchTs < 4500 ? Math.min(this.combo + 1, 8) : 1;
    this.lastMatchTs = now;
    const pts = 100 * this.combo;
    this.score += pts;
    if (this.combo >= 3) {
      this.emit({ type: "toast", message: `${this.combo}x Combo! +${pts}` });
    }
  }

  public doUndo(): void {
    const snap = this.history.pop();
    if (!snap) return;

    const byId = new Map(this.tiles.map((t) => [t.id, t]));
    for (const entry of snap.tiles) {
      const t = byId.get(entry.id);
      if (t) {
        t.removed = entry.removed;
        t.def = entry.def;
      }
    }
    this.trayIds = [...snap.trayIds];
    this.score = snap.score;
    this.selectedId = null;
    this.hintIds = [];
    this.lastMatchPath = null;
    this.combo = 0;

    const wasEnded = this.endState !== "none";
    this.endState = "none";
    if (wasEnded) this.startTimer();

    soundEngine.play("select");
    nativeBridge.triggerHaptic("select");
    this.emit({ type: "art-change" });
    this.emit({ type: "state-change" });
  }

  public doHint(): void {
    if (this.endState !== "none") return;

    if (this.mode.trayCapacity) {
      const { free } = this.getPlayableInfo();
      const trayTiles = this.getTrayTiles();
      const counts = new Map<string, number>();
      for (const t of trayTiles) {
        counts.set(t.def.matchGroup, (counts.get(t.def.matchGroup) ?? 0) + 1);
      }
      let target: PlacedTile | undefined;
      for (const [grp, c] of counts.entries()) {
        if (c >= 2) {
          target = free.find((t) => t.def.matchGroup === grp);
          if (target) break;
        }
      }
      if (!target) {
        for (const [grp] of counts.entries()) {
          target = free.find((t) => t.def.matchGroup === grp);
          if (target) break;
        }
      }
      if (!target) target = free[0];
      if (!target) {
        this.emit({ type: "toast", message: "No moves left — tap Shuffle!" });
        return;
      }
      this.hintIds = [target.id];
      soundEngine.play("select");
      nativeBridge.triggerHaptic("select");
      this.emit({ type: "state-change" });
      return;
    }

    const { pairs } = this.getPlayableInfo();
    if (pairs.length === 0) {
      this.emit({ type: "toast", message: "No moves left — tap Shuffle!" });
      return;
    }
    const [a, b] = pairs[0];
    this.selectedId = null;
    this.hintIds = [a.id, b.id];
    soundEngine.play("select");
    nativeBridge.triggerHaptic("select");
    this.emit({ type: "state-change" });
  }

  public doSmartShuffle(): void {
    const active = this.getActiveBoardTiles();
    if (active.length < this.mode.matchGroupSize) return;

    this.pushUndo();

    const buckets = new Map<string, TileDef[]>();
    for (const t of active) {
      const g = t.def.matchGroup;
      const list = buckets.get(g) ?? [];
      list.push(t.def);
      buckets.set(g, list);
    }

    const groups: TileDef[][] = [];
    const leftovers: TileDef[] = [];
    for (const list of buckets.values()) {
      while (list.length >= this.mode.matchGroupSize) {
        const grp: TileDef[] = [];
        for (let k = 0; k < this.mode.matchGroupSize; k++) grp.push(list.pop()!);
        groups.push(grp);
      }
      while (list.length > 0) leftovers.push(list.pop()!);
    }

    const slots = active.map((t) => ({ x: t.x, y: t.y, z: t.z }));
    let assigned: PlacedTile[] | null = null;
    if (leftovers.length === 0) {
      for (let attempt = 0; attempt < 25 && !assigned; attempt++) {
        assigned = this.mode.assignSolvable(
          slots,
          groups,
          createRng(hashSeed(`${Date.now()}-${attempt}`))
        );
      }
    }

    if (assigned) {
      const byCoord = new Map<string, TileDef>();
      for (const p of assigned) byCoord.set(`${p.x},${p.y},${p.z}`, p.def);
      for (const tile of active) {
        const nextDef = byCoord.get(`${tile.x},${tile.y},${tile.z}`);
        if (nextDef) tile.def = nextDef;
      }
      this.emit({ type: "toast", message: "Smart Solvable Shuffle Applied!" });
    } else {
      const defs = shuffleArray(
        active.map((t) => t.def),
        createRng(Date.now())
      );
      active.forEach((t, i) => {
        t.def = defs[i];
      });
      this.emit({ type: "toast", message: "Remaining Tiles Shuffled" });
    }

    this.selectedId = null;
    this.hintIds = [];
    this.lastMatchPath = null;
    this.combo = 0;
    const wasEnded = this.endState !== "none";
    this.endState = "none";
    if (wasEnded) this.startTimer();

    soundEngine.play("match");
    nativeBridge.triggerHaptic("match");
    this.emit({ type: "art-change" });
    this.checkEndCondition();
    this.emit({ type: "state-change" });
  }

  private pushUndo(): void {
    this.history.push({
      tiles: this.tiles.map((t) => ({ id: t.id, removed: t.removed, def: t.def })),
      trayIds: [...this.trayIds],
      score: this.score,
    });
  }

  private checkEndCondition(): void {
    const remaining = this.getRemainingCount();
    if (remaining === 0) {
      this.stopTimer();
      this.totalWins += 1;
      this.persist();
      this.endState = "won";
      soundEngine.play("win");
      nativeBridge.triggerHaptic("win");
      return;
    }

    if (this.mode.trayCapacity && this.trayIds.length >= this.mode.trayCapacity) {
      this.stopTimer();
      this.endState = "tray-full";
      soundEngine.play("error");
      nativeBridge.triggerHaptic("error");
      return;
    }

    if (!this.mode.trayCapacity) {
      const { pairs } = this.getPlayableInfo();
      if (pairs.length === 0) {
        this.endState = "no-moves";
        soundEngine.play("error");
        nativeBridge.triggerHaptic("error");
        return;
      }
    }

    this.endState = "none";
  }

  private startTimer(): void {
    this.stopTimer();
    this.timerHandle = window.setInterval(() => {
      if (this.endState === "none") {
        this.seconds += 1;
        this.emit({ type: "tick" });
      }
    }, 1000);
  }

  private stopTimer(): void {
    if (this.timerHandle !== null) {
      clearInterval(this.timerHandle);
      this.timerHandle = null;
    }
  }
}
