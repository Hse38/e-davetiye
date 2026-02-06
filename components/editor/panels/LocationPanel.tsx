"use client";

import type { InvitationContent } from "@/lib/types";

interface LocationPanelProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

export default function LocationPanel({ content, updateContent }: LocationPanelProps) {
  return (
    <div className="space-y-5">
      <h3 className="font-serif text-lg text-charcoal">Konum</h3>
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">Mekan adı</label>
        <input
          type="text"
          value={content.venueName}
          onChange={(e) => updateContent({ venueName: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          placeholder="Sunset Garden"
        />
      </div>
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">Adres</label>
        <input
          type="text"
          value={content.venueAddress ?? ""}
          onChange={(e) => updateContent({ venueAddress: e.target.value || undefined })}
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          placeholder="İstanbul, Türkiye"
        />
      </div>
      <div>
        <label className="block font-sans text-sm text-charcoal mb-1">Google Maps linki</label>
        <input
          type="url"
          value={content.googleMapsUrl}
          onChange={(e) => updateContent({ googleMapsUrl: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          placeholder="https://www.google.com/maps/..."
        />
        <p className="font-sans text-xs text-stone mt-1">
          Haritada göstermek için link veya mekan adı yeterli.
        </p>
      </div>
    </div>
  );
}
