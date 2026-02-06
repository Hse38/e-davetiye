"use client";

import type { InvitationContent } from "@/lib/types";

interface MediaSectionProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

export default function MediaSection({ content, updateContent }: MediaSectionProps) {
  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 font-sans text-sm text-charcoal cursor-pointer">
        <input
          type="checkbox"
          checked={content.backgroundMusicEnabled}
          onChange={(e) => updateContent({ backgroundMusicEnabled: e.target.checked })}
          className="rounded border-stone text-charcoal"
        />
        Arka plan müziği açık
      </label>
      {content.backgroundMusicEnabled && (
        <div>
          <label className="block font-sans text-sm text-charcoal mb-1">Müzik linki (MP3)</label>
          <input
            type="url"
            value={content.backgroundMusicUrl ?? ""}
            onChange={(e) => updateContent({ backgroundMusicUrl: e.target.value || undefined })}
            placeholder="https://..."
            className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          />
          <p className="font-sans text-xs text-stone mt-1">Varsayılan kapalı; ziyaretçi isterse açar.</p>
        </div>
      )}
    </div>
  );
}
