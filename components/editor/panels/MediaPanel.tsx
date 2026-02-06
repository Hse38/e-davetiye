"use client";

import type { InvitationContent } from "@/lib/types";

interface MediaPanelProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

export default function MediaPanel({ content, updateContent }: MediaPanelProps) {
  return (
    <div className="space-y-6">
      <h3 className="font-serif text-lg text-charcoal">Medya</h3>
      <div>
        <label className="flex items-center gap-2 font-sans text-sm text-charcoal mb-2">
          <input
            type="checkbox"
            checked={content.backgroundMusicEnabled}
            onChange={(e) => updateContent({ backgroundMusicEnabled: e.target.checked })}
            className="rounded border-stone"
          />
          Arka plan müziği
        </label>
        {content.backgroundMusicEnabled && (
          <input
            type="url"
            value={content.backgroundMusicUrl ?? ""}
            onChange={(e) => updateContent({ backgroundMusicUrl: e.target.value || undefined })}
            placeholder="Müzik dosyası URL (mp3)"
            className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          />
        )}
      </div>
    </div>
  );
}
