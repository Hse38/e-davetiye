/**
 * Editor configuration: predefined options only.
 * No free color picker, no arbitrary fonts — controlled creative experience.
 */

export interface BackgroundOption {
  id: string;
  label: string;
  imageUrl: string;
}

export const BACKGROUND_OPTIONS: BackgroundOption[] = [
  { id: "default", label: "Varsayılan", imageUrl: "" },
  {
    id: "elegant-1",
    label: "Açık ton",
    imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
  },
  {
    id: "elegant-2",
    label: "Sıcak ton",
    imageUrl: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
  },
  {
    id: "elegant-3",
    label: "Doğal",
    imageUrl: "https://images.unsplash.com/photo-1470240731273-782f2868ad3c?w=800&q=80",
  },
  {
    id: "elegant-4",
    label: "Romantik",
    imageUrl: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
  },
];

export interface ColorPalette {
  id: string;
  label: string;
  primary: string;
  secondary: string;
  accent: string;
  overlay: string;
}

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: "neutral",
    label: "Nötr",
    primary: "#2C2826",
    secondary: "#9C958C",
    accent: "#7A8B7A",
    overlay: "rgba(0,0,0,0.25)",
  },
  {
    id: "blush",
    label: "Blush",
    primary: "#3D2C2E",
    secondary: "#8B7355",
    accent: "#C4A99E",
    overlay: "rgba(0,0,0,0.2)",
  },
  {
    id: "sage",
    label: "Sage",
    primary: "#2C332C",
    secondary: "#6B7B6B",
    accent: "#7A8B7A",
    overlay: "rgba(0,0,0,0.22)",
  },
  {
    id: "sand",
    label: "Kum",
    primary: "#3D3832",
    secondary: "#8B8378",
    accent: "#A89888",
    overlay: "rgba(0,0,0,0.2)",
  },
  {
    id: "ivory",
    label: "Fildişi",
    primary: "#2A2520",
    secondary: "#7A7268",
    accent: "#B8A99A",
    overlay: "rgba(0,0,0,0.18)",
  },
];

export interface TypographyStyle {
  id: string;
  label: string;
  headingClass: string;
  bodyClass: string;
}

export const TYPOGRAPHY_STYLES: TypographyStyle[] = [
  { id: "serif", label: "Klasik", headingClass: "font-serif", bodyClass: "font-sans" },
  { id: "modern", label: "Modern", headingClass: "font-sans", bodyClass: "font-sans" },
  { id: "classic", label: "Zarif", headingClass: "font-serif", bodyClass: "font-serif" },
  { id: "minimal", label: "Minimal", headingClass: "font-sans font-medium", bodyClass: "font-sans" },
  { id: "romantic", label: "Romantik", headingClass: "font-serif font-medium", bodyClass: "font-sans" },
];

export const STORY_MAX_LENGTH = 400;
export const TITLE_MAX_LENGTH = 80;
export const EVENT_TITLE_MAX_LENGTH = 60;
