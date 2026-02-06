"use client";

import type { InvitationContent } from "@/lib/types";
import { BACKGROUND_OPTIONS, COLOR_PALETTES } from "@/lib/editor-config";
import { THEMES } from "@/lib/themes";

interface VisualStyleSectionProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

export default function VisualStyleSection({ content, updateContent }: VisualStyleSectionProps) {
  const overlayPercent = Math.round((content.overlayIntensity ?? 0.25) * 100);
  const themeId = content.themeId ?? "modern-elegance";

  return (
    <div className="space-y-6">
      <div>
        <p className="font-sans text-sm text-charcoal mb-2">Tema</p>
        <p className="font-sans text-xs text-stone mb-2">Davetiyenin hissi: renk ve yazı stili birlikte uyumlu olur.</p>
        <div className="grid grid-cols-2 gap-2">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => updateContent({ themeId: theme.id })}
              className={`flex flex-col items-start gap-1.5 py-3 px-3 rounded-lg border-2 transition-all text-left ${
                themeId === theme.id ? "border-charcoal bg-charcoal/5" : "border-sand hover:border-stone/60"
              }`}
            >
              <span className="font-sans text-sm font-medium text-charcoal">{theme.name}</span>
              <span className="font-sans text-xs text-stone line-clamp-2">{theme.description}</span>
              <span className="flex gap-1 mt-1">
                <span
                  className="w-4 h-4 rounded-full border border-white shadow-inner"
                  style={{ backgroundColor: theme.colors.primary }}
                  title="Metin"
                />
                <span
                  className="w-4 h-4 rounded-full border border-white shadow-inner"
                  style={{ backgroundColor: theme.colors.accent }}
                  title="Aksan"
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="font-sans text-sm text-charcoal mb-2">Arka plan</p>
        <div className="grid grid-cols-3 gap-2">
          {BACKGROUND_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => updateContent({ backgroundOption: opt.id, customBackgroundUrl: undefined })}
              className={`aspect-square rounded-lg border-2 overflow-hidden transition-all ${
                content.backgroundOption === opt.id
                  ? "border-charcoal ring-2 ring-charcoal/20"
                  : "border-sand hover:border-stone/60"
              }`}
              title={opt.label}
            >
              {opt.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element -- external template thumbnails
                <img
                  src={opt.imageUrl}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="w-full h-full flex items-center justify-center bg-sand/50 text-stone text-xs">
                  Yok
                </span>
              )}
            </button>
          ))}
          <button
            type="button"
            onClick={() => updateContent({ backgroundOption: "custom" })}
            className={`aspect-square rounded-lg border-2 border-dashed flex items-center justify-center text-stone hover:border-stone/60 transition-colors ${
              content.backgroundOption === "custom" ? "border-charcoal bg-charcoal/5" : "border-sand"
            }`}
            title="Özel görsel"
          >
            <span className="text-xs">+ Yükle</span>
          </button>
        </div>
        {content.backgroundOption === "custom" && (
          <input
            type="url"
            value={content.customBackgroundUrl ?? ""}
            onChange={(e) => updateContent({ customBackgroundUrl: e.target.value || undefined })}
            placeholder="Görsel linki"
            className="mt-2 w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          />
        )}
      </div>

      <div>
        <p className="font-sans text-sm text-charcoal mb-2">Karartma</p>
        <input
          type="range"
          min={0}
          max={50}
          value={overlayPercent}
          onChange={(e) => updateContent({ overlayIntensity: Number(e.target.value) / 100 })}
          className="w-full h-2 rounded-full appearance-none bg-sand accent-charcoal"
        />
        <p className="font-sans text-xs text-stone mt-1">Metnin okunaklı olması için hafif karartma</p>
      </div>

      <div>
        <p className="font-sans text-sm text-charcoal mb-2">Renk paleti</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {COLOR_PALETTES.map((pal) => (
            <button
              key={pal.id}
              type="button"
              onClick={() => updateContent({ colorTheme: pal.id })}
              className={`flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-lg border-2 transition-all ${
                content.colorTheme === pal.id ? "border-charcoal bg-charcoal/5" : "border-sand hover:border-stone/60"
              }`}
            >
              <span className="font-sans text-xs text-charcoal">{pal.label}</span>
              <span
                className="w-6 h-6 rounded-full border border-white shadow-inner"
                style={{ backgroundColor: pal.primary }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
