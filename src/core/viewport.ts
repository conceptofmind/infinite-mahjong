export interface CameraState {
  x: number;
  y: number;
  scale: number;
  baseX: number;
  baseY: number;
  baseScale: number;
}

export class ViewportController {
  private viewportEl: HTMLElement;
  private cameraEl: HTMLElement;
  private boardEl: HTMLElement;
  private resetBtnEl: HTMLElement;

  private cam: CameraState = { x: 0, y: 0, scale: 1, baseX: 0, baseY: 0, baseScale: 1 };
  private pointers = new Map<number, { x: number; y: number }>();
  private gestureMoved = false;
  private startDist = 0;
  private startScale = 1;
  private lastMid: { x: number; y: number } | null = null;
  private dragStart: { x: number; y: number; camX: number; camY: number } | null = null;
  private suppressClickUntil = 0;

  constructor(
    viewportEl: HTMLElement,
    cameraEl: HTMLElement,
    boardEl: HTMLElement,
    resetBtnEl: HTMLElement
  ) {
    this.viewportEl = viewportEl;
    this.cameraEl = cameraEl;
    this.boardEl = boardEl;
    this.resetBtnEl = resetBtnEl;
    this.bindEvents();
  }

  public shouldSuppressClick(): boolean {
    return Date.now() < this.suppressClickUntil;
  }

  public fitBoardToViewport(): void {
    const vw = this.viewportEl.clientWidth;
    const vh = this.viewportEl.clientHeight;
    const bw = this.boardEl.offsetWidth || 500;
    const bh = this.boardEl.offsetHeight || 500;
    const pad = 12;
    const scale = Math.min((vw - pad * 2) / bw, (vh - pad * 2) / bh, 1.35);
    const x = (vw - bw * scale) / 2;
    const y = (vh - bh * scale) / 2;
    this.cam = { x, y, scale, baseX: x, baseY: y, baseScale: scale };
    this.applyCamera();
  }

  private applyCamera(): void {
    this.cameraEl.style.transform = `translate3d(${this.cam.x}px, ${this.cam.y}px, 0) scale(${this.cam.scale})`;
    const moved =
      Math.abs(this.cam.scale - this.cam.baseScale) > 0.04 ||
      Math.abs(this.cam.x - this.cam.baseX) > 20 ||
      Math.abs(this.cam.y - this.cam.baseY) > 20;
    this.resetBtnEl.classList.toggle("visible", moved);
  }

  private bindEvents(): void {
    this.viewportEl.addEventListener("pointerdown", (e) => {
      if ((e.target as HTMLElement | null)?.closest("button")) return;
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.pointers.size === 1) {
        this.gestureMoved = false;
        this.dragStart = { x: e.clientX, y: e.clientY, camX: this.cam.x, camY: this.cam.y };
      } else if (this.pointers.size === 2) {
        this.gestureMoved = true;
        const [p1, p2] = Array.from(this.pointers.values());
        this.startDist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        this.startScale = this.cam.scale;
        this.lastMid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      }
    });

    window.addEventListener("pointermove", (e) => {
      if (!this.pointers.has(e.pointerId)) return;
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.pointers.size === 1 && this.dragStart) {
        const dx = e.clientX - this.dragStart.x;
        const dy = e.clientY - this.dragStart.y;
        if (Math.hypot(dx, dy) > 8) {
          this.gestureMoved = true;
          this.cam.x = this.dragStart.camX + dx;
          this.cam.y = this.dragStart.camY + dy;
          this.applyCamera();
        }
      } else if (this.pointers.size === 2 && this.lastMid) {
        this.gestureMoved = true;
        const [p1, p2] = Array.from(this.pointers.values());
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
        const nextScale = Math.max(
          this.cam.baseScale * 0.75,
          Math.min(2.6, this.startScale * (dist / (this.startDist || 1)))
        );
        const rect = this.viewportEl.getBoundingClientRect();
        const mx = mid.x - rect.left;
        const my = mid.y - rect.top;
        const ratio = nextScale / this.cam.scale;
        this.cam.x = mx - (mx - this.cam.x) * ratio + (mid.x - this.lastMid.x);
        this.cam.y = my - (my - this.cam.y) * ratio + (mid.y - this.lastMid.y);
        this.cam.scale = nextScale;
        this.lastMid = mid;
        this.applyCamera();
      }
    });

    const endPointer = (e: PointerEvent) => {
      if (!this.pointers.has(e.pointerId)) return;
      if (this.gestureMoved) this.suppressClickUntil = Date.now() + 200;
      this.pointers.delete(e.pointerId);
      if (this.pointers.size < 2) this.lastMid = null;
      if (this.pointers.size === 0) {
        this.dragStart = null;
        this.gestureMoved = false;
      }
    };

    window.addEventListener("pointerup", endPointer);
    window.addEventListener("pointercancel", endPointer);

    this.viewportEl.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.09 : 0.92;
        const nextScale = Math.max(this.cam.baseScale * 0.75, Math.min(2.6, this.cam.scale * factor));
        const rect = this.viewportEl.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const ratio = nextScale / this.cam.scale;
        this.cam.x = mx - (mx - this.cam.x) * ratio;
        this.cam.y = my - (my - this.cam.y) * ratio;
        this.cam.scale = nextScale;
        this.applyCamera();
      },
      { passive: false }
    );

    this.resetBtnEl.addEventListener("click", () => this.fitBoardToViewport());
    window.addEventListener("resize", () => this.fitBoardToViewport());
  }
}
