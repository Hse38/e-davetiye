/**
 * Multi-template system: structured, data-driven, category-based.
 * Each template has a clear personality and default config.
 */

import type { Template } from "./types";

const DEFAULT_LAYOUT: Template["layoutConfig"] = {
  variant: "single",
  sectionOrder: ["hero", "story", "details", "map", "countdown", "rsvp", "footer"],
};

export const TEMPLATES: Template[] = [
  // ─── Wedding (Düğün) ───────────────────────────────────────────────────────
  {
    id: "tpl-wedding-classic",
    categoryId: "cat-wedding",
    slug: "dugun-klasik",
    name: "Klasik Düğün",
    shortDescription: "Zarif ve zamansız. Serif tipografi ve nötr palet ile sade bir anlatım.",
    tagline: "Zarif ve zamansız",
    previewImage: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
    defaultColorPalette: "neutral",
    defaultFontSet: "serif",
    layoutConfig: DEFAULT_LAYOUT,
    enabledSections: { story: true, map: true, rsvp: true, music: true },
    isPremium: false,
    badge: "popular",
  },
  {
    id: "tpl-wedding-modern",
    categoryId: "cat-wedding",
    slug: "dugun-modern",
    name: "Modern Düğün",
    shortDescription: "Sade çizgiler ve doğal tonlar. Günümüz çiftleri için ferah bir tasarım.",
    tagline: "Modern ve sade",
    previewImage: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&q=80",
    defaultColorPalette: "sage",
    defaultFontSet: "modern",
    layoutConfig: DEFAULT_LAYOUT,
    enabledSections: { story: true, map: true, rsvp: true, music: true },
    isPremium: false,
    badge: null,
  },
  {
    id: "tpl-wedding-minimal",
    categoryId: "cat-wedding",
    slug: "dugun-minimal",
    name: "Minimal Düğün",
    shortDescription: "Az söz, çok his. Fildişi palet ve minimal tipografi ile dikkat çekmeyen bir şıklık.",
    tagline: "Az ile çok",
    previewImage: "https://images.unsplash.com/photo-1470240731273-782f2868ad3c?w=600&q=80",
    defaultColorPalette: "ivory",
    defaultFontSet: "minimal",
    layoutConfig: DEFAULT_LAYOUT,
    enabledSections: { story: true, map: true, rsvp: true, music: false },
    isPremium: true,
    badge: "premium",
  },
  // ─── Engagement (Nişan) ───────────────────────────────────────────────────
  {
    id: "tpl-engagement-romantic",
    categoryId: "cat-engagement",
    slug: "nisan-romantik",
    name: "Nişan Seremonisi",
    shortDescription: "Romantik başlangıç. Blush palet ve zarif serif ile duygusal bir davet.",
    tagline: "Romantik başlangıç",
    previewImage: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&q=80",
    defaultColorPalette: "blush",
    defaultFontSet: "romantic",
    layoutConfig: DEFAULT_LAYOUT,
    enabledSections: { story: true, map: true, rsvp: true, music: true },
    isPremium: false,
    badge: "popular",
  },
  {
    id: "tpl-engagement-modern",
    categoryId: "cat-engagement",
    slug: "nisan-modern",
    name: "Nişan Modern",
    shortDescription: "Sıcak kum tonları ve okunaklı modern font. Samimi ve davetkar.",
    tagline: "Samimi kutlama",
    previewImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80",
    defaultColorPalette: "sand",
    defaultFontSet: "modern",
    layoutConfig: DEFAULT_LAYOUT,
    enabledSections: { story: true, map: true, rsvp: true, music: false },
    isPremium: false,
    badge: "new",
  },
  // ─── Nikah ─────────────────────────────────────────────────────────────────
  {
    id: "tpl-nikah-classic",
    categoryId: "cat-nikah",
    slug: "nikah-klasik",
    name: "Nikah Töreni",
    shortDescription: "Sade ve anlamlı. Klasik tipografi ile saygın bir davet.",
    tagline: "Sade ve anlamlı",
    previewImage: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=600&q=80",
    defaultColorPalette: "neutral",
    defaultFontSet: "classic",
    layoutConfig: DEFAULT_LAYOUT,
    enabledSections: { story: true, map: true, rsvp: true, music: false },
    isPremium: false,
    badge: null,
  },
  {
    id: "tpl-nikah-minimal",
    categoryId: "cat-nikah",
    slug: "nikah-sade",
    name: "Nikah Sade",
    shortDescription: "Minimal ve huzur dolu. Yeşil tonlar ve sade font ile sakin bir görünüm.",
    tagline: "Huzur dolu",
    previewImage: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&q=80",
    defaultColorPalette: "sage",
    defaultFontSet: "minimal",
    layoutConfig: DEFAULT_LAYOUT,
    enabledSections: { story: true, map: true, rsvp: true, music: false },
    isPremium: false,
    badge: null,
  },
  // ─── Special (Özel Davet) ───────────────────────────────────────────────────
  {
    id: "tpl-special-elegant",
    categoryId: "cat-special",
    slug: "ozel-zarif",
    name: "Özel Gün",
    shortDescription: "Benzersiz kutlama için zarif ve çok yönlü bir şablon.",
    tagline: "Benzersiz kutlama",
    previewImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80",
    defaultColorPalette: "blush",
    defaultFontSet: "serif",
    layoutConfig: DEFAULT_LAYOUT,
    enabledSections: { story: true, map: true, rsvp: true, music: true },
    isPremium: false,
    badge: null,
  },
  {
    id: "tpl-special-modern",
    categoryId: "cat-special",
    slug: "ozel-modern",
    name: "Kutlama",
    shortDescription: "Doğum günü, yıldönümü veya özel anlar için modern ve neşeli bir tasarım.",
    tagline: "Neşeli ve modern",
    previewImage: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
    defaultColorPalette: "ivory",
    defaultFontSet: "modern",
    layoutConfig: DEFAULT_LAYOUT,
    enabledSections: { story: true, map: true, rsvp: true, music: true },
    isPremium: false,
    badge: "new",
  },
];

export function getTemplatesByCategoryId(categoryId: string): Template[] {
  return TEMPLATES.filter((t) => t.categoryId === categoryId);
}

export function getTemplateBySlug(slug: string): Template | undefined {
  return TEMPLATES.find((t) => t.slug === slug);
}

export function getTemplateById(id: string): Template | undefined {
  return TEMPLATES.find((t) => t.id === id);
}
