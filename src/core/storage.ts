export interface UserSettings {
  mode: string;
  tileArt: string;
  style: string;
  size: number;
  theme: string;
  highlight: boolean;
  sound: boolean;
  haptics: boolean;
}

export interface SavedData {
  settings: UserSettings;
  totalWins: number;
}

const STORAGE_KEY = "infinite_mahjong_pom_default_v2";

const DEFAULT_SETTINGS: UserSettings = {
  mode: "classic",
  tileArt: "pom",
  style: "random",
  size: 144,
  theme: "jade",
  highlight: true,
  sound: true,
  haptics: true,
};

export function loadSavedData(): SavedData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { settings: { ...DEFAULT_SETTINGS }, totalWins: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<SavedData>;
    return {
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings ?? {}),
      },
      totalWins: typeof parsed.totalWins === "number" ? parsed.totalWins : 0,
    };
  } catch {
    return { settings: { ...DEFAULT_SETTINGS }, totalWins: 0 };
  }
}

export function saveData(data: SavedData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}
