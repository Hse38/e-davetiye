"use client";

import type { InvitationContent } from "@/lib/types";

const BACKGROUND_OPTIONS: { value: InvitationContent["backgroundOption"]; label: string }[] = [
  { value: "default", label: "Varsayılan" },
  { value: "elegant-1", label: "Açık ton" },
  { value: "elegant-2", label: "Sıcak ton" },
  { value: "custom", label: "Özel görsel" },
];

const FONT_OPTIONS: { value: InvitationContent["fontOption"]; label: string }[] = [
  { value: "serif", label: "Serif (Klasik)" },
  { value: "modern", label: "Modern" },
  { value: "classic", label: "Klasik" },
];

const COLOR_THEMES: { value: InvitationContent["colorTheme"]; label: string }[] = [
  { value: "neutral", label: "Nötr" },
  { value: "blush", label: "Blush" },
  { value: "sage", label: "Sage" },
  { value: "sand", label: "Kum" },
];

interface VisualStylePanelProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

export default function VisualStylePanel({ content, updateContent }: VisualStylePanelProps) {
  return (
    <div className="space-y-6">
      <h3 className="font-serif text-lg text-charcoal">Görünüm</h3>

      <div>
        <label className="block font-sans text-sm text-charcoal mb-2">Arka plan</label>
        <div className="grid grid-cols-2 gap-2">
          {BACKGROUND_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => updateContent({ backgroundOption: opt.value })}
              className={`py-2.5 px-3 rounded-lg border font-sans text-sm transition-colors ${
                content.backgroundOption === opt.value
                  ? "border-charcoal bg-charcoal/5 text-charcoal"
                  : "border-sand text-stone hover:border-stone"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {content.backgroundOption === "custom" && (
          <input
            type="url"
            value={content.customBackgroundUrl ?? ""}
            onChange={(e) => updateContent({ customBackgroundUrl: e.target.value || undefined })}
            placeholder="Görsel URL"
            className="mt-2 w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          />
        )}
      </div>

      <div>
        <label className="block font-sans text-sm text-charcoal mb-2">Yazı stili</label>
        <div className="flex flex-wrap gap-2">
          {FONT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => updateContent({ fontOption: opt.value })}
              className={`py-2 px-3 rounded-lg border font-sans text-sm ${
                content.fontOption === opt.value
                  ? "border-charcoal bg-charcoal/5 text-charcoal"
                  : "border-sand text-stone hover:border-stone"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block font-sans text-sm text-charcoal mb-2">Renk paleti</label>
        <div className="grid grid-cols-2 gap-2">
          {COLOR_THEMES.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => updateContent({ colorTheme: opt.value })}
              className={`py-2.5 px-3 rounded-lg border font-sans text-sm ${
                content.colorTheme === opt.value
                  ? "border-charcoal bg-charcoal/5 text-charcoal"
                  : "border-sand text-stone hover:border-stone"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
