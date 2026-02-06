"use client";

import type { InvitationContent } from "@/lib/types";
import { SLUG_MIN, SLUG_MAX } from "@/lib/constants";

interface PublishPanelProps {
  content: InvitationContent;
  publishSlug: string;
  setPublishSlug: (s: string) => void;
  publishError: string;
  saving: boolean;
  onSaveDraft: () => void;
  onPublish: () => void;
}

export default function PublishPanel({
  publishSlug,
  setPublishSlug,
  publishError,
  saving,
  onSaveDraft,
  onPublish,
}: PublishPanelProps) {
  const slugLower = publishSlug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const showSlug = slugLower !== publishSlug.trim().toLowerCase();

  return (
    <div className="space-y-6">
      <h3 className="font-serif text-lg text-charcoal">Kaydet / Yayınla</h3>
      <button
        type="button"
        onClick={onSaveDraft}
        disabled={saving}
        className="w-full py-3 rounded-lg border border-stone/50 text-charcoal font-sans font-medium hover:border-stone disabled:opacity-60"
      >
        Taslak olarak kaydet
      </button>
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">
          Davetiye adresi (yayınlamak için)
        </label>
        <div className="flex items-center gap-2">
          <span className="font-sans text-stone text-sm">edavetiye.com/</span>
          <input
            type="text"
            value={publishSlug}
            onChange={(e) => setPublishSlug(e.target.value.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase())}
            placeholder="elif-can-2025"
            className="flex-1 px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          />
        </div>
        <p className="font-sans text-xs text-stone mt-1">
          {SLUG_MIN}–{SLUG_MAX} karakter, sadece küçük harf, rakam ve tire.
        </p>
        {showSlug && slugLower && (
          <p className="font-sans text-xs text-sage mt-1">Önerilen: {slugLower}</p>
        )}
      </div>
      {publishError && (
        <p className="font-sans text-sm text-red-600/90">{publishError}</p>
      )}
      <button
        type="button"
        onClick={onPublish}
        disabled={saving || !publishSlug.trim()}
        className="w-full py-3 rounded-lg bg-charcoal text-cream font-sans font-medium hover:bg-charcoal/90 disabled:opacity-60"
      >
        {saving ? "Yayınlanıyor..." : "Yayınla"}
      </button>
    </div>
  );
}
