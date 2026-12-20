import type { GameEngine } from "@/core/state";
import type { ViewportController } from "@/core/viewport";

const TILE_W = 60;
const TILE_H = 78;
const STEP_X = 31;
const STEP_Y = 40;
const Z_SHIFT_X = -5;
const Z_SHIFT_Y = -6;

export class BoardRenderer {
  private engine: GameEngine;
  private viewport: ViewportController;
  private boardEl: HTMLElement;
  private trayEl: HTMLElement;
  private defsHostEl: SVGSVGElement;
  private tileElements = new Map<number, HTMLElement>();
  private pathSvgEl: SVGSVGElement | null = null;
  private boardW = 500;
  private boardH = 500;

  constructor(
    engine: GameEngine,
    viewport: ViewportController,
    boardEl: HTMLElement,
    trayEl: HTMLElement,
    defsHostEl: SVGSVGElement
  ) {
    this.engine = engine;
    this.viewport = viewport;
    this.boardEl = boardEl;
    this.trayEl = trayEl;
    this.defsHostEl = defsHostEl;
  }

  public syncSharedDefs(): void {
    const packId = this.engine.artPack.id;
    if (this.defsHostEl.dataset.packId === packId) return;
    this.defsHostEl.dataset.packId = packId;
    this.defsHostEl.innerHTML = `<defs>${this.engine.artPack.sharedDefsSvg ?? ""}</defs>`;
  }

  public buildBoardDom(): void {
    this.syncSharedDefs();
    this.boardEl.innerHTML = "";
    this.tileElements.clear();
    this.pathSvgEl = null;

    let maxX = 0;
    let maxY = 0;

    for (const t of this.engine.tiles) {
      const px = t.x * STEP_X + t.z * Z_SHIFT_X + 24;
      const py = t.y * STEP_Y + t.z * Z_SHIFT_Y + 24;
      if (px + TILE_W + 24 > maxX) maxX = px + TILE_W + 24;
      if (py + TILE_H + 24 > maxY) maxY = py + TILE_H + 24;

      const el = document.createElement("div");
      el.className = "tile";
      el.dataset.id = String(t.id);
      el.style.left = `${px}px`;
      el.style.top = `${py}px`;
      el.style.zIndex = String(t.z * 500 + t.y * 20 + t.x);
      el.innerHTML = `
        <div class="tile-depth"></div>
        <div class="tile-bevel"></div>
        <div class="tile-face">${this.engine.artPack.renderTileSvg(t.def)}</div>
      `;

      el.addEventListener("click", (ev) => {
        if (this.viewport.shouldSuppressClick()) return;
        ev.stopPropagation();
        this.engine.onTileTap(t.id);
      });

      this.tileElements.set(t.id, el);
      this.boardEl.appendChild(el);
    }

    this.boardW = maxX;
    this.boardH = maxY;
    this.boardEl.style.width = `${maxX}px`;
    this.boardEl.style.height = `${maxY}px`;

    this.refreshTileStates();
    this.viewport.fitBoardToViewport();
  }

  public redrawTileFaces(): void {
    this.syncSharedDefs();
    for (const t of this.engine.tiles) {
      const el = this.tileElements.get(t.id);
      if (!el) continue;
      const face = el.querySelector(".tile-face");
      if (face) face.innerHTML = this.engine.artPack.renderTileSvg(t.def);
    }
    this.renderTray();
  }

  public shakeTile(tileId: number): void {
    const el = this.tileElements.get(tileId);
    if (!el) return;
    el.classList.remove("shake");
    void el.offsetWidth;
    el.classList.add("shake");
  }

  public refreshTileStates(): void {
    const { free } = this.engine.getPlayableInfo();
    const freeIds = new Set(free.map((t) => t.id));
    const inTray = new Set(this.engine.trayIds);
    const hintIds = new Set(this.engine.hintIds);
    const dim = this.engine.settings.highlight;

    for (const t of this.engine.tiles) {
      const el = this.tileElements.get(t.id);
      if (!el) continue;

      if (t.removed || inTray.has(t.id)) {
        el.classList.add("matched");
        el.classList.remove("selected", "blocked", "dim-blocked", "hinted");
        continue;
      }

      el.classList.remove("matched");
      const isFree = freeIds.has(t.id);
      el.classList.toggle("blocked", !isFree);
      el.classList.toggle("dim-blocked", !isFree && dim);
      el.classList.toggle("selected", t.id === this.engine.selectedId);
      el.classList.toggle("hinted", hintIds.has(t.id));
    }

    this.renderMatchPath();
    this.renderTray();
  }

  private renderMatchPath(): void {
    if (this.pathSvgEl) {
      this.pathSvgEl.remove();
      this.pathSvgEl = null;
    }

    const pts = this.engine.lastMatchPath;
    if (!pts || pts.length < 2) return;

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "path-overlay");
    svg.setAttribute("viewBox", `0 0 ${this.boardW} ${this.boardH}`);
    const d = pts
      .map((p, idx) => {
        const sx = (p.x - 1) * STEP_X + TILE_W / 2 + 24;
        const sy = (p.y - 1) * STEP_Y + TILE_H / 2 + 24;
        return `${idx === 0 ? "M" : "L"}${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(" ");
    const pathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
    pathEl.setAttribute("d", d);
    svg.appendChild(pathEl);

    this.pathSvgEl = svg;
    this.boardEl.appendChild(svg);
    window.setTimeout(() => {
      if (this.pathSvgEl === svg) {
        svg.remove();
        this.pathSvgEl = null;
      }
    }, 360);
  }

  private renderTray(): void {
    const cap = this.engine.mode.trayCapacity;
    if (!cap) {
      this.trayEl.hidden = true;
      this.trayEl.innerHTML = "";
      return;
    }

    this.trayEl.hidden = false;
    const trayTiles = this.engine.getTrayTiles();
    const slots: string[] = [];
    for (let i = 0; i < cap; i++) {
      const t = trayTiles[i];
      if (t) {
        slots.push(
          `<div class="tray-slot filled">${this.engine.artPack.renderTileSvg(t.def)}</div>`
        );
      } else {
        slots.push(`<div class="tray-slot empty"></div>`);
      }
    }
    this.trayEl.innerHTML = `<div class="tray-track">${slots.join("")}</div>`;
  }
}
