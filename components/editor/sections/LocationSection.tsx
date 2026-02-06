"use client";

import type { InvitationContent } from "@/lib/types";

interface LocationSectionProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

export default function LocationSection({ content, updateContent }: LocationSectionProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">Mekan adı</label>
        <input
          type="text"
          value={content.venueName}
          onChange={(e) => updateContent({ venueName: e.target.value })}
          placeholder="Örn: Sunset Garden"
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
        />
      </div>
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">Adres</label>
        <input
          type="text"
          value={content.venueAddress ?? ""}
          onChange={(e) => updateContent({ venueAddress: e.target.value || undefined })}
          placeholder="İstanbul, Türkiye"
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
        />
      </div>
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">Harita linki</label>
        <input
          type="url"
          value={content.googleMapsUrl}
          onChange={(e) => updateContent({ googleMapsUrl: e.target.value })}
          placeholder="Google Maps paylaşım linki"
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
        />
        <p className="font-sans text-xs text-stone mt-1">Boş bırakırsan mekan adına göre harita gösterilir.</p>
      </div>
    </div>
  );
}
