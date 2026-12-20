import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle, NotificationType } from "@capacitor/haptics";
import { SplashScreen } from "@capacitor/splash-screen";

export type HapticKind = "select" | "match" | "error" | "win";

interface SystemBarsPlugin {
  setStyle?: (opts: { style: string }) => Promise<void> | void;
}

class NativeBridge {
  public hapticsEnabled = true;

  public init(): void {
    try {
      const winCap = (window as unknown as { Capacitor?: { Plugins?: { SystemBars?: SystemBarsPlugin } } })
        .Capacitor;
      const systemBars = winCap?.Plugins?.SystemBars;
      if (systemBars?.setStyle) {
        void systemBars.setStyle({ style: "DARK" });
      }
      if (Capacitor.isNativePlatform()) {
        setTimeout(() => {
          void SplashScreen.hide().catch(() => {});
        }, 250);
      }
    } catch {
      // Ignore outside native shell
    }
  }

  public triggerHaptic(type: HapticKind): void {
    if (!this.hapticsEnabled) return;
    try {
      if (Capacitor.isNativePlatform()) {
        if (type === "select") void Haptics.selectionChanged().catch(() => {});
        else if (type === "match") void Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
        else if (type === "error")
          void Haptics.notification({ type: NotificationType.Warning }).catch(() => {});
        else if (type === "win")
          void Haptics.notification({ type: NotificationType.Success }).catch(() => {});
      } else if (typeof navigator !== "undefined" && navigator.vibrate) {
        if (type === "match") navigator.vibrate(12);
        else if (type === "error") navigator.vibrate([18, 30, 18]);
        else if (type === "win") navigator.vibrate([25, 40, 25, 40, 60]);
      }
    } catch {
      // Ignore unsupported environments
    }
  }
}

export const nativeBridge = new NativeBridge();
