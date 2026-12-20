import type { GameEngine } from "@/core/state";
import type { SettingsModal } from "./settings-modal";

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export class HudController {
  private engine: GameEngine;
  private settingsModal: SettingsModal;

  private elMeta: HTMLElement;
  private elStatTiles: HTMLElement;
  private elStatMoves: HTMLElement;
  private elStatMovesLabel: HTMLElement;
  private elStatScore: HTMLElement;
  private elStatTime: HTMLElement;
  private btnUndo: HTMLButtonElement;
  private elToast: HTMLElement;
  private elModalEnd: HTMLElement;
  private elEndTitle: HTMLElement;
  private elEndSub: HTMLElement;
  private elEndScore: HTMLElement;
  private elEndTime: HTMLElement;
  private elEndWins: HTMLElement;
  private btnEndPrimary: HTMLButtonElement;
  private btnEndSecondary: HTMLButtonElement;

  private toastTimer: number | null = null;

  constructor(engine: GameEngine, settingsModal: SettingsModal, root: HTMLElement) {
    this.engine = engine;
    this.settingsModal = settingsModal;

    this.elMeta = root.querySelector("#board-meta")!;
    this.elStatTiles = root.querySelector("#stat-tiles")!;
    this.elStatMoves = root.querySelector("#stat-moves")!;
    this.elStatMovesLabel = root.querySelector("#stat-moves-label")!;
    this.elStatScore = root.querySelector("#stat-score")!;
    this.elStatTime = root.querySelector("#stat-time")!;
    this.btnUndo = root.querySelector("#btn-undo")!;
    this.elToast = root.querySelector("#toast")!;
    this.elModalEnd = root.querySelector("#modal-end")!;
    this.elEndTitle = root.querySelector("#end-title")!;
    this.elEndSub = root.querySelector("#end-sub")!;
    this.elEndScore = root.querySelector("#end-score")!;
    this.elEndTime = root.querySelector("#end-time")!;
    this.elEndWins = root.querySelector("#end-wins")!;
    this.btnEndPrimary = root.querySelector("#btn-end-primary")!;
    this.btnEndSecondary = root.querySelector("#btn-end-secondary")!;

    root.querySelector("#btn-settings")?.addEventListener("click", () => this.settingsModal.open());
    this.btnUndo.addEventListener("click", () => this.engine.doUndo());
    root.querySelector("#btn-hint")?.addEventListener("click", () => this.engine.doHint());
    root.querySelector("#btn-shuffle")?.addEventListener("click", () => this.engine.doSmartShuffle());
    root.querySelector("#btn-daily")?.addEventListener("click", () => this.engine.startDaily());
    root.querySelector("#btn-new")?.addEventListener("click", () => this.engine.startNewGame());

    this.btnEndPrimary.addEventListener("click", () => {
      this.closeEndModal();
      if (this.engine.endState === "no-moves") {
        this.engine.doSmartShuffle();
      } else if (this.engine.endState === "tray-full") {
        this.engine.doUndo();
      } else {
        this.engine.startNewGame();
      }
    });

    this.btnEndSecondary.addEventListener("click", () => {
      this.closeEndModal();
      this.engine.startNewGame();
    });
  }

  public showToast(msg: string): void {
    this.elToast.textContent = msg;
    this.elToast.classList.add("show");
    if (this.toastTimer !== null) clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.elToast.classList.remove("show");
    }, 1900);
  }

  public closeEndModal(): void {
    this.elModalEnd.classList.remove("open");
  }

  public updateTime(): void {
    this.elStatTime.textContent = formatTime(this.engine.seconds);
  }

  public updateAll(): void {
    const modePrefix = this.engine.mode.id === "classic" ? "" : `${this.engine.mode.name} • `;
    this.elMeta.textContent = `${modePrefix}${this.engine.styleName} • Seed #${this.engine.seed}`;

    const { free, pairs } = this.engine.getPlayableInfo();
    this.elStatTiles.textContent = String(this.engine.getRemainingCount());
    this.elStatMovesLabel.textContent = this.engine.mode.trayCapacity ? "Open" : "Moves";
    this.elStatMoves.textContent = String(this.engine.mode.trayCapacity ? free.length : pairs.length);
    this.elStatScore.textContent = String(this.engine.score);
    this.elStatTime.textContent = formatTime(this.engine.seconds);
    this.btnUndo.disabled = !this.engine.canUndo();

    this.syncEndModal();
  }

  private syncEndModal(): void {
    if (this.engine.endState === "none") {
      this.elModalEnd.classList.remove("open");
      return;
    }

    this.elEndScore.textContent = String(this.engine.score);
    this.elEndTime.textContent = formatTime(this.engine.seconds);
    this.elEndWins.textContent = String(this.engine.totalWins);

    if (this.engine.endState === "won") {
      this.elEndTitle.textContent = "Board Cleared!";
      this.elEndSub.textContent = `Seed #${this.engine.seed} solved cleanly.`;
      this.btnEndPrimary.textContent = "Play Next Infinite Board";
      this.btnEndSecondary.style.display = "none";
    } else if (this.engine.endState === "tray-full") {
      this.elEndTitle.textContent = "Holding Tray Full";
      this.elEndSub.textContent = "Undo a move to clear space in your tray, or start a fresh board.";
      this.btnEndPrimary.textContent = "Undo Last Move";
      this.btnEndSecondary.style.display = "block";
      this.btnEndSecondary.textContent = "Start Fresh Board";
    } else {
      this.elEndTitle.textContent = "No Moves Remaining";
      this.elEndSub.textContent =
        "Smart Shuffle rearranges the remaining tiles into a solvable layout.";
      this.btnEndPrimary.textContent = "Smart Shuffle Remaining";
      this.btnEndSecondary.style.display = "block";
      this.btnEndSecondary.textContent = "Start Fresh Board";
    }

    this.elModalEnd.classList.add("open");
  }
}
