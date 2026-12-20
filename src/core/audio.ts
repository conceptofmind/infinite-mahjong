export type SoundKind = "select" | "match" | "error" | "win";

class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getAudio(): AudioContext | null {
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public play(kind: SoundKind): void {
    if (!this.enabled) return;
    const ctx = this.getAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    const playClack = (freq: number, start: number, dur: number, vol: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.45, start + dur);
      gain.gain.setValueAtTime(vol, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };

    if (kind === "select") {
      playClack(920, now, 0.045, 0.14);
    } else if (kind === "match") {
      playClack(1040, now, 0.05, 0.16);
      playClack(1480, now + 0.04, 0.065, 0.15);
    } else if (kind === "error") {
      playClack(260, now, 0.09, 0.14);
    } else if (kind === "win") {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        playClack(f, now + i * 0.09, 0.22, 0.15)
      );
    }
  }
}

export const soundEngine = new SoundEngine();
