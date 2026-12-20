import "./styles/main.css";
import { GameEngine } from "./core/state";
import { nativeBridge } from "./core/haptics";
import { ViewportController } from "./core/viewport";
import { BoardRenderer } from "./ui/renderer";
import { SettingsModal } from "./ui/settings-modal";
import { HudController } from "./ui/hud";

function applyTheme(engine: GameEngine): void {
  const theme = engine.theme;
  const t = theme.tokens;
  const root = document.documentElement.style;

  document.body.dataset.theme = theme.id;
  document.body.dataset.themeLight = theme.isLight ? "true" : "false";

  root.setProperty("--bg-top", t.bgTop);
  root.setProperty("--bg-mid", t.bgMid);
  root.setProperty("--bg-bot", t.bgBot);
  root.setProperty("--surface", t.surface);
  root.setProperty("--surface-solid", t.surfaceSolid);
  root.setProperty("--border", t.border);
  root.setProperty("--text", t.text);
  root.setProperty("--text-muted", t.textMuted);
  root.setProperty("--accent", t.accent);
  root.setProperty("--accent-dark", t.accentDark);
  root.setProperty("--tile-back", t.tileBack);
  root.setProperty("--tile-back-dark", t.tileBackDark);
  root.setProperty("--tile-side", t.tileSide);
  root.setProperty("--tile-face", t.tileFace);
  root.setProperty("--tile-face-hi", t.tileFaceHi);

  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = theme.metaThemeColor;
}

function bootstrap(): void {
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
    <svg id="svg-defs-host" width="0" height="0" style="position:absolute; pointer-events:none;" aria-hidden="true"></svg>

    <header>
      <div class="brand-group">
        <div class="brand-title">
          Infinite Mahjong
          <span class="brand-badge">Zero Ads</span>
        </div>
        <div class="seed-sub" id="board-meta">Fortress &bull; Seed #000000</div>
      </div>

      <div class="hud-stats">
        <div class="stat-pill">
          <span class="stat-label">Tiles</span>
          <span class="stat-val" id="stat-tiles">144</span>
        </div>
        <div class="stat-pill">
          <span class="stat-label" id="stat-moves-label">Moves</span>
          <span class="stat-val" id="stat-moves">0</span>
        </div>
        <div class="stat-pill">
          <span class="stat-label">Score</span>
          <span class="stat-val" id="stat-score">0</span>
        </div>
        <div class="stat-pill">
          <span class="stat-label">Time</span>
          <span class="stat-val" id="stat-time">0:00</span>
        </div>
        <button class="icon-btn" id="btn-settings" aria-label="Settings">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        </button>
      </div>
    </header>

    <main id="viewport">
      <div id="toast"></div>
      <div id="board-camera">
        <div id="board"></div>
      </div>
      <button id="reset-zoom-btn">Reset View</button>
    </main>

    <section id="holding-tray" hidden></section>

    <footer>
      <button class="action-btn" id="btn-undo" disabled>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 14L4 9l5-5"></path>
          <path d="M20 20v-7a4 4 0 0 0-4-4H4"></path>
        </svg>
        <span>Undo</span>
      </button>
      <button class="action-btn" id="btn-hint">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18h6"></path>
          <path d="M10 22h4"></path>
          <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"></path>
        </svg>
        <span>Hint</span>
      </button>
      <button class="action-btn" id="btn-shuffle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="16 3 21 3 21 8"></polyline>
          <line x1="4" y1="20" x2="21" y2="3"></line>
          <polyline points="21 16 21 21 16 21"></polyline>
          <line x1="15" y1="15" x2="21" y2="21"></line>
          <line x1="4" y1="4" x2="9" y2="9"></line>
        </svg>
        <span>Shuffle</span>
      </button>
      <button class="action-btn" id="btn-daily">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <span>Daily</span>
      </button>
      <button class="action-btn primary" id="btn-new">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"></path>
          <polyline points="21 3 21 8 16 8"></polyline>
        </svg>
        <span>New Board</span>
      </button>
    </footer>

    <div class="modal-backdrop" id="modal-settings"></div>

    <div class="modal-backdrop" id="modal-end">
      <div class="modal-card" style="text-align:center;">
        <h2 class="modal-title" id="end-title">Board Cleared!</h2>
        <p style="font-size:13px; color:var(--text-muted); margin:6px 0 0;" id="end-sub">Every tile matched cleanly.</p>

        <div class="win-grid">
          <div class="win-stat">
            <div class="big" id="end-score">0</div>
            <div class="lbl">Score</div>
          </div>
          <div class="win-stat">
            <div class="big" id="end-time">0:00</div>
            <div class="lbl">Time</div>
          </div>
          <div class="win-stat">
            <div class="big" id="end-wins">1</div>
            <div class="lbl">Total Wins</div>
          </div>
        </div>

        <button class="btn-block btn-gold" id="btn-end-primary">Play Next Infinite Board</button>
        <button class="btn-block btn-subtle" id="btn-end-secondary" style="display:none;">Smart Shuffle Remaining</button>
      </div>
    </div>
  `;

  const defsHost = app.querySelector<SVGSVGElement>("#svg-defs-host")!;
  const viewportEl = app.querySelector<HTMLElement>("#viewport")!;
  const cameraEl = app.querySelector<HTMLElement>("#board-camera")!;
  const boardEl = app.querySelector<HTMLElement>("#board")!;
  const resetZoomEl = app.querySelector<HTMLElement>("#reset-zoom-btn")!;
  const trayEl = app.querySelector<HTMLElement>("#holding-tray")!;
  const settingsEl = app.querySelector<HTMLElement>("#modal-settings")!;

  const engine = new GameEngine();
  const viewport = new ViewportController(viewportEl, cameraEl, boardEl, resetZoomEl);
  const renderer = new BoardRenderer(engine, viewport, boardEl, trayEl, defsHost);
  const settingsModal = new SettingsModal(engine, settingsEl);
  const hud = new HudController(engine, settingsModal, app);

  engine.subscribe((ev) => {
    if (ev.type === "new-board") {
      renderer.buildBoardDom();
      hud.updateAll();
    } else if (ev.type === "state-change") {
      renderer.refreshTileStates();
      hud.updateAll();
    } else if (ev.type === "art-change") {
      renderer.redrawTileFaces();
    } else if (ev.type === "theme-change") {
      applyTheme(engine);
    } else if (ev.type === "tick") {
      hud.updateTime();
    } else if (ev.type === "toast" && ev.message) {
      hud.showToast(ev.message);
    } else if (ev.type === "shake" && typeof ev.tileId === "number") {
      renderer.shakeTile(ev.tileId);
    }
  });

  applyTheme(engine);
  nativeBridge.init();
  engine.startNewGame();
}

bootstrap();
