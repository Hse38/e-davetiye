/**
 * Theme engine — emotion-driven visual styles for invitations only.
 * Each theme: background, text hierarchy, accent, overlay, typography pairing, animation mood.
 * Users select a THEME NAME; themes are applied per invitation, not site-wide.
 */

export type AnimationMood = "soft" | "balanced" | "sharp";

export interface ThemeColors {
  background: string;
  primary: string;
  secondary: string;
  accent: string;
  overlay: string;
}

export interface Theme {
  id: string;
  name: string;
  description: string;
  colors: ThemeColors;
  /** Typography pairing id from editor-config */
  fontOption: string;
  animationMood: AnimationMood;
  /** Optional very subtle texture (e.g. paper). No visible noise. */
  texture?: string;
}

export const THEMES: Theme[] = [
  {
    id: "modern-elegance",
    name: "Modern Zarif",
    description: "Temiz, çağdaş, premium. Açık ve havadar.",
    colors: {
      background: "#FAF9F7",
      primary: "#2C2826",
      secondary: "#6B6560",
      accent: "#B8A99A",
      overlay: "rgba(0,0,0,0.22)",
    },
    fontOption: "serif",
    animationMood: "balanced",
  },
  {
    id: "classic-romantic",
    name: "Klasik Romantik",
    description: "Geleneksel düğünler ve zarif törenler için. Zamansız ve duygusal.",
    colors: {
      background: "#F5F0EB",
      primary: "#3D2C2E",
      secondary: "#7A6B65",
      accent: "#C4A99E",
      overlay: "rgba(0,0,0,0.18)",
    },
    fontOption: "romantic",
    animationMood: "soft",
  },
  {
    id: "nostalgic-paper",
    name: "Nostaljik Kâğıt",
    description: "Vintage zarafet. Yumuşak kâğıt beji ve sepya aksan.",
    colors: {
      background: "#F2EDE6",
      primary: "#2A2522",
      secondary: "#6B5E54",
      accent: "#9C8B7A",
      overlay: "rgba(0,0,0,0.2)",
    },
    fontOption: "classic",
    animationMood: "soft",
  },
  {
    id: "minimal-modern",
    name: "Minimal Modern",
    description: "Sade, güvenli, modern. Tek aksan rengi.",
    colors: {
      background: "#FAFAFA",
      primary: "#1A1A1A",
      secondary: "#737373",
      accent: "#7A8B7A",
      overlay: "rgba(0,0,0,0.2)",
    },
    fontOption: "minimal",
    animationMood: "sharp",
  },
];

export function getThemeById(id: string): Theme | undefined {
  return THEMES.find((t) => t.id === id);
}

export function getDefaultThemeId(): string {
  return "modern-elegance";
}
