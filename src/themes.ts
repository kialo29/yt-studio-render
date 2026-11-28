import { ThemeName } from "./schema";

export interface ThemePalette {
  name: ThemeName;
  bg: string;
  bgSecondary: string;
  surface: string;
  surfaceBorder: string;
  gridColor: string;
  text: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  accentSecondary: string;
  danger: string;
  success: string;
  captionBg: string;
  captionText: string;
  isDark: boolean;
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
}

export const THEMES: Record<ThemeName, ThemePalette> = {
  "editorial-dark": {
    name: "editorial-dark",
    bg: "#090D16",
    bgSecondary: "#111827",
    surface: "rgba(255, 255, 255, 0.055)",
    surfaceBorder: "rgba(255, 255, 255, 0.12)",
    gridColor: "rgba(148, 163, 184, 0.08)",
    text: "#F8FAFC",
    textMuted: "#94A3B8",
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.16)",
    accentSecondary: "#F59E0B",
    danger: "#FB7185",
    success: "#34D399",
    captionBg: "rgba(9, 13, 22, 0.86)",
    captionText: "#F8FAFC",
    isDark: true,
    fontDisplay:
      "'Inter', 'SF Pro Display', 'Segoe UI', system-ui, -apple-system, sans-serif",
    fontBody:
      "'Inter', 'SF Pro Text', 'Segoe UI', system-ui, -apple-system, sans-serif",
    fontMono: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
  },
  "vox-paper": {
    name: "vox-paper",
    bg: "#F6F3EB",
    bgSecondary: "#EAE4D5",
    surface: "rgba(24, 24, 27, 0.045)",
    surfaceBorder: "rgba(24, 24, 27, 0.14)",
    gridColor: "rgba(24, 24, 27, 0.065)",
    text: "#18181B",
    textMuted: "#52525B",
    accent: "#D97706",
    accentSoft: "rgba(217, 119, 6, 0.14)",
    accentSecondary: "#DC2626",
    danger: "#DC2626",
    success: "#059669",
    captionBg: "rgba(24, 24, 27, 0.9)",
    captionText: "#FAF8F5",
    isDark: false,
    fontDisplay:
      "'Georgia', 'Iowan Old Style', 'Palatino Linotype', 'Times New Roman', serif",
    fontBody:
      "'Inter', 'Helvetica Neue', 'Segoe UI', system-ui, -apple-system, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
  },
  "tech-neon": {
    name: "tech-neon",
    bg: "#07070A",
    bgSecondary: "#12121A",
    surface: "rgba(255, 255, 255, 0.05)",
    surfaceBorder: "rgba(168, 85, 247, 0.25)",
    gridColor: "rgba(16, 185, 129, 0.08)",
    text: "#FAFAFA",
    textMuted: "#A1A1AA",
    accent: "#10B981",
    accentSoft: "rgba(16, 185, 129, 0.16)",
    accentSecondary: "#A855F7",
    danger: "#F43F5E",
    success: "#10B981",
    captionBg: "rgba(7, 7, 10, 0.88)",
    captionText: "#FAFAFA",
    isDark: true,
    fontDisplay:
      "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
    fontBody:
      "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
    fontMono: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
  },
  marginal: {
    name: "marginal",
    bg: "#F7F3EA",
    bgSecondary: "#ECE6D8",
    surface: "rgba(20, 20, 20, 0.038)",
    surfaceBorder: "rgba(20, 20, 20, 0.14)",
    gridColor: "rgba(20, 20, 20, 0.055)",
    text: "#141414",
    textMuted: "#52525B",
    accent: "#0F3D2E",
    accentSoft: "rgba(15, 61, 46, 0.12)",
    accentSecondary: "#D97706",
    danger: "#B91C1C",
    success: "#0F5132",
    captionBg: "rgba(15, 61, 46, 0.94)",
    captionText: "#F7F3EA",
    isDark: false,
    fontDisplay:
      "'Georgia', 'Iowan Old Style', 'Palatino Linotype', 'Times New Roman', serif",
    fontBody:
      "'Inter', 'Helvetica Neue', 'Segoe UI', system-ui, -apple-system, sans-serif",
    fontMono: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
  },
  "history-parchment": {
    name: "history-parchment",
    bg: "#F4ECE0",
    bgSecondary: "#E7DAC6",
    surface: "rgba(28, 25, 23, 0.042)",
    surfaceBorder: "rgba(28, 25, 23, 0.18)",
    gridColor: "rgba(120, 90, 55, 0.07)",
    text: "#1C1917",
    textMuted: "#57534E",
    accent: "#1B2A4A",
    accentSoft: "rgba(27, 42, 74, 0.13)",
    accentSecondary: "#B45309",
    danger: "#991B1B",
    success: "#166534",
    captionBg: "rgba(27, 42, 74, 0.94)",
    captionText: "#F4ECE0",
    isDark: false,
    fontDisplay:
      "'Georgia', 'Palatino Linotype', 'Book Antiqua', 'Times New Roman', serif",
    fontBody:
      "'Inter', 'Helvetica Neue', 'Segoe UI', system-ui, -apple-system, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
  },
  "star-wars-holocron": {
    name: "star-wars-holocron",
    bg: "#070A12",
    bgSecondary: "#0E1628",
    surface: "rgba(56, 189, 248, 0.065)",
    surfaceBorder: "rgba(56, 189, 248, 0.24)",
    gridColor: "rgba(56, 189, 248, 0.075)",
    text: "#F1F5F9",
    textMuted: "#94A3B8",
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.16)",
    accentSecondary: "#F59E0B",
    danger: "#EF4444",
    success: "#22C55E",
    captionBg: "rgba(7, 10, 18, 0.92)",
    captionText: "#F1F5F9",
    isDark: true,
    fontDisplay:
      "'Inter', 'SF Pro Display', 'Segoe UI', system-ui, -apple-system, sans-serif",
    fontBody:
      "'Inter', 'SF Pro Text', 'Segoe UI', system-ui, -apple-system, sans-serif",
    fontMono: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
  },
};

export function getTheme(name: ThemeName = "editorial-dark"): ThemePalette {
  return THEMES[name] ?? THEMES["editorial-dark"];
}
