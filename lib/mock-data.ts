import type { Category, InvitationContent } from "./types";
import { getDefaultThemeId } from "./themes";
import { getTemplateById, getTemplateBySlug, getTemplatesByCategoryId } from "./templates";

export { getTemplateBySlug, getTemplatesByCategoryId, getTemplateById } from "./templates";

export const CATEGORIES: Category[] = [
  { id: "cat-wedding", slug: "dugun", name: "Düğün", description: "Düğün davetiyeleri" },
  { id: "cat-engagement", slug: "nisan", name: "Nişan", description: "Nişan davetiyeleri" },
  { id: "cat-nikah", slug: "nikah", name: "Nikah", description: "Nikah töreni davetiyeleri" },
  { id: "cat-special", slug: "ozel", name: "Özel Davet", description: "Özel gün davetiyeleri" },
];

const defaultContent: InvitationContent = {
  brideName: "",
  groomName: "",
  eventTitle: "Düğün Davetiyesi",
  weddingDate: "",
  weddingTime: "18:00",
  description: "",
  venueName: "",
  venueAddress: "",
  googleMapsUrl: "",
  storyText: "Bu özel günümüzde sizleri de aramızda görmekten mutluluk duyarız.",
  backgroundMusicUrl: "",
  backgroundMusicEnabled: false,
  backgroundOption: "default",
  overlayIntensity: 0.25,
  fontOption: "serif",
  colorTheme: "neutral",
  themeId: getDefaultThemeId(),
  rsvpEnabled: true,
  rsvpAllowMessage: true,
  showStory: true,
  showMap: true,
  showMusic: true,
};

const categoryDefaultCopy: Record<string, { eventTitle: string; storyText: string }> = {
  "cat-wedding": {
    eventTitle: "Düğün Davetiyesi",
    storyText: "Bu özel günümüzde sizleri de aramızda görmekten mutluluk duyarız.",
  },
  "cat-engagement": {
    eventTitle: "Nişan Davetiyesi",
    storyText: "Birlikte yeni bir sayfa açıyoruz. Sizleri bu mutlu günümüzde yanımızda görmek isteriz.",
  },
  "cat-nikah": {
    eventTitle: "Nikah Töreni Davetiyesi",
    storyText: "Nikah törenimize sizleri de davet etmekten onur duyarız.",
  },
  "cat-special": {
    eventTitle: "Özel Davet",
    storyText: "Bu özel günümüzde sizleri aramızda görmek istiyoruz.",
  },
};

export function getDefaultContentForTemplate(templateId: string): InvitationContent {
  const base = { ...defaultContent };
  const template = getTemplateById(templateId);
  if (template) {
    base.colorTheme = template.defaultColorPalette;
    base.fontOption = template.defaultFontSet;
    base.themeId = getDefaultThemeId();
    base.showStory = template.enabledSections.story;
    base.showMap = template.enabledSections.map;
    base.rsvpEnabled = template.enabledSections.rsvp;
    base.showMusic = template.enabledSections.music;
    const copy = categoryDefaultCopy[template.categoryId];
    if (copy) {
      base.eventTitle = copy.eventTitle;
      base.storyText = copy.storyText;
    }
  } else {
    if (templateId.includes("engagement") || templateId.includes("nisan")) {
      base.eventTitle = "Nişan Davetiyesi";
      base.storyText = "Birlikte yeni bir sayfa açıyoruz. Sizleri bu mutlu günümüzde yanımızda görmek isteriz.";
    }
    if (templateId.includes("nikah")) {
      base.eventTitle = "Nikah Töreni Davetiyesi";
      base.storyText = "Nikah törenimize sizleri de davet etmekten onur duyarız.";
    }
    if (templateId.includes("special") || templateId.includes("ozel")) {
      base.eventTitle = "Özel Davet";
      base.storyText = "Bu özel günümüzde sizleri aramızda görmek istiyoruz.";
    }
  }
  return base;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}
