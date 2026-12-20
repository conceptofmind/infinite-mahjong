import type { GameEngine } from "@/core/state";
import { artPacks, getBoardsForMode, modes, themes } from "@/templates/registry";

export class SettingsModal {
  private engine: GameEngine;
  private backdropEl: HTMLElement;
  private optMode: HTMLSelectElement;
  private optTileArt: HTMLSelectElement;
  private optStyle: HTMLSelectElement;
  private optSize: HTMLSelectElement;
  private optTheme: HTMLSelectElement;
  private optHighlight: HTMLInputElement;
  private optSound: HTMLInputElement;
  private optHaptics: HTMLInputElement;
  private inputSeed: HTMLInputElement;

  constructor(engine: GameEngine, backdropEl: HTMLElement) {
    this.engine = engine;
    this.backdropEl = backdropEl;

    this.backdropEl.innerHTML = `
      <div class="modal-card">
        <div class="modal-header">
          <h2 class="modal-title">Game Settings</h2>
          <button class="icon-btn" id="close-settings" aria-label="Close">&times;</button>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Game Mode</div>
            <div class="setting-desc">Solitaire, Triple-Match, or Shisen-Sho</div>
          </div>
          <select id="opt-mode"></select>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Chip Artwork</div>
            <div class="setting-desc">Teacup Pom or Classic tiles</div>
          </div>
          <select id="opt-tileart"></select>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Board Architecture</div>
            <div class="setting-desc">Infinite procedural variations</div>
          </div>
          <select id="opt-style"></select>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Board Size</div>
            <div class="setting-desc">Standard 144 or Quick 72 tiles</div>
          </div>
          <select id="opt-size"></select>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Table Theme</div>
            <div class="setting-desc">Visual felt color</div>
          </div>
          <select id="opt-theme"></select>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Highlight Free Tiles</div>
            <div class="setting-desc">Gently shade locked tiles</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="opt-highlight" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Tile Sound Effects</div>
            <div class="setting-desc">Wooden mahjong tile clacks</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="opt-sound" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Haptic Feedback</div>
            <div class="setting-desc">Subtle taps on iOS &amp; Android</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="opt-haptics" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row" style="flex-direction:column; align-items:stretch;">
          <div class="setting-label">Play Specific Board Seed</div>
          <div class="seed-row">
            <input type="text" id="input-seed" placeholder="Enter any number or word..." />
            <button id="btn-load-seed">Play</button>
          </div>
        </div>

        <div class="pledge-box">
          <strong>100% Free &amp; Privacy Pledge:</strong> Infinite Mahjong has zero ads, zero tracking, zero pop-ups, zero in-app purchases, and never connects to the internet. Every board is generated locally on your device.
        </div>

        <button class="btn-block btn-gold" id="btn-apply-new">Start New Board</button>
      </div>
    `;

    this.optMode = this.backdropEl.querySelector("#opt-mode")!;
    this.optTileArt = this.backdropEl.querySelector("#opt-tileart")!;
    this.optStyle = this.backdropEl.querySelector("#opt-style")!;
    this.optSize = this.backdropEl.querySelector("#opt-size")!;
    this.optTheme = this.backdropEl.querySelector("#opt-theme")!;
    this.optHighlight = this.backdropEl.querySelector("#opt-highlight")!;
    this.optSound = this.backdropEl.querySelector("#opt-sound")!;
    this.optHaptics = this.backdropEl.querySelector("#opt-haptics")!;
    this.inputSeed = this.backdropEl.querySelector("#input-seed")!;

    this.populateStaticOptions();
    this.bindEvents();
    this.syncUi();
  }

  public open(): void {
    this.syncUi();
    this.inputSeed.value = this.engine.seed;
    this.backdropEl.classList.add("open");
  }

  public close(): void {
    this.backdropEl.classList.remove("open");
  }

  private populateStaticOptions(): void {
    this.optMode.innerHTML = Array.from(modes.values())
      .map((m) => `<option value="${m.id}">${m.name}</option>`)
      .join("");

    this.optTileArt.innerHTML = Array.from(artPacks.values())
      .map((p) => `<option value="${p.id}">${p.name}</option>`)
      .join("");

    this.optTheme.innerHTML = Array.from(themes.values())
      .map((t) => `<option value="${t.id}">${t.name}</option>`)
      .join("");
  }

  private populateDynamicBoardAndSizeOptions(): void {
    const compatBoards = getBoardsForMode(this.engine.mode);
    this.optStyle.innerHTML = compatBoards
      .map((b) => `<option value="${b.id}">${b.name}</option>`)
      .join("");
    this.optStyle.value = this.engine.board.id;

    const sizes = this.engine.board.supportedSizes.filter((sz) =>
      this.engine.mode.supportedSizes.includes(sz)
    );
    this.optSize.innerHTML = sizes
      .map((sz) => `<option value="${sz}">${sz === 144 ? "Standard (144)" : `Quick (${sz})`}</option>`)
      .join("");
    this.optSize.value = String(this.engine.settings.size);
  }

  public syncUi(): void {
    this.optMode.value = this.engine.mode.id;
    this.optTileArt.value = this.engine.artPack.id;
    this.optTheme.value = this.engine.theme.id;
    this.populateDynamicBoardAndSizeOptions();
    this.optHighlight.checked = this.engine.settings.highlight;
    this.optSound.checked = this.engine.settings.sound;
    this.optHaptics.checked = this.engine.settings.haptics;
  }

  private bindEvents(): void {
    this.backdropEl.querySelector("#close-settings")?.addEventListener("click", () => this.close());
    this.backdropEl.addEventListener("click", (e) => {
      if (e.target === this.backdropEl) this.close();
    });

    this.optMode.addEventListener("change", () => {
      this.engine.setMode(this.optMode.value);
      this.populateDynamicBoardAndSizeOptions();
    });

    this.optTileArt.addEventListener("change", () => {
      this.engine.setArtPack(this.optTileArt.value);
    });

    this.optStyle.addEventListener("change", () => {
      this.engine.setBoardStyle(this.optStyle.value);
      this.populateDynamicBoardAndSizeOptions();
    });

    this.optSize.addEventListener("change", () => {
      this.engine.setBoardSize(Number(this.optSize.value));
    });

    this.optTheme.addEventListener("change", () => {
      this.engine.setTheme(this.optTheme.value);
    });

    this.optHighlight.addEventListener("change", () => {
      this.engine.setToggle("highlight", this.optHighlight.checked);
    });

    this.optSound.addEventListener("change", () => {
      this.engine.setToggle("sound", this.optSound.checked);
    });

    this.optHaptics.addEventListener("change", () => {
      this.engine.setToggle("haptics", this.optHaptics.checked);
    });

    this.backdropEl.querySelector("#btn-load-seed")?.addEventListener("click", () => {
      const val = this.inputSeed.value.trim();
      this.close();
      this.engine.startNewGame(val || undefined);
    });

    this.backdropEl.querySelector("#btn-apply-new")?.addEventListener("click", () => {
      this.close();
      this.engine.startNewGame();
    });
  }
}
