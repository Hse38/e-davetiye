// ─── User & Auth ─────────────────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  name: string | null;
  provider: "email" | "google";
  createdAt: string;
}

// ─── Categories & Templates ──────────────────────────────────────────────────
export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export type TemplateBadge = "popular" | "new" | "premium" | null;

export interface TemplateLayoutConfig {
  /** Layout variant id for future multi-layout support */
  variant: string;
  /** Section order (e.g. ["hero", "story", "details", "map", "countdown", "rsvp", "footer"]) */
  sectionOrder: string[];
}

export interface TemplateEnabledSections {
  story: boolean;
  map: boolean;
  rsvp: boolean;
  music: boolean;
}

export interface Template {
  id: string;
  categoryId: string;
  /** Unique across all templates (e.g. dugun-klasik, nisan-romantik) */
  slug: string;
  name: string;
  /** Short emotional description for gallery card */
  shortDescription: string;
  tagline?: string;
  previewImage: string;
  /** Default color palette id from editor-config */
  defaultColorPalette: string;
  /** Default font set id from editor-config */
  defaultFontSet: string;
  layoutConfig: TemplateLayoutConfig;
  enabledSections: TemplateEnabledSections;
  isPremium: boolean;
  badge: TemplateBadge;
}

// ─── Invitation content (what user customizes) ────────────────────────────────
export interface InvitationContent {
  brideName: string;
  groomName: string;
  eventTitle: string;
  weddingDate: string;
  weddingTime: string;
  description: string;
  venueName: string;
  venueAddress?: string;
  googleMapsUrl: string;
  storyText: string;
  backgroundMusicUrl?: string;
  backgroundMusicEnabled: boolean;
  backgroundOption: string;
  customBackgroundUrl?: string;
  overlayIntensity: number;
  fontOption: string;
  colorTheme: string;
  /** Emotion-driven theme id (from themes.ts). When set, overrides color + typography for invitation view. */
  themeId: string;
  rsvpEnabled: boolean;
  rsvpAllowMessage: boolean;
  showStory: boolean;
  showMap: boolean;
  showMusic: boolean;
}

// ─── Invitation (full document) ───────────────────────────────────────────────
export type InvitationStatus = "draft" | "published";

export interface Invitation {
  id: string;
  userId: string;
  templateId: string;
  slug: string;
  status: InvitationStatus;
  content: InvitationContent;
  createdAt: string;
  updatedAt: string;
}

// ─── RSVP ────────────────────────────────────────────────────────────────────
export interface RSVPSubmission {
  invitationId: string;
  slug: string;
  attending: boolean;
  note?: string;
  submittedAt: string;
}
