"use client";

import type { InvitationContent } from "@/lib/types";
import { STORY_MAX_LENGTH, TITLE_MAX_LENGTH, EVENT_TITLE_MAX_LENGTH } from "@/lib/editor-config";

interface ContentSectionProps {
  content: InvitationContent;
  updateContent: (u: Partial<InvitationContent>) => void;
}

function Field({
  label,
  value,
  onChange,
  maxLength,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  maxLength?: number;
  placeholder?: string;
  type?: string;
}) {
  const remaining = maxLength != null ? maxLength - value.length : null;
  return (
    <div>
      <label className="block font-sans text-sm text-charcoal mb-1">{label}</label>
      {type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, maxLength ?? undefined))}
          placeholder={placeholder}
          rows={4}
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm resize-none focus:outline-none focus:ring-2 focus:ring-stone/30"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, maxLength ?? undefined))}
          placeholder={placeholder}
          className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
        />
      )}
      {maxLength != null && remaining != null && (
        <p className="font-sans text-xs text-stone mt-1">{remaining} karakter kaldı</p>
      )}
    </div>
  );
}

export default function ContentSection({ content, updateContent }: ContentSectionProps) {
  return (
    <div className="space-y-4">
      <Field
        label="Gelin adı"
        value={content.brideName}
        onChange={(v) => updateContent({ brideName: v })}
        maxLength={TITLE_MAX_LENGTH}
        placeholder="Elif"
      />
      <Field
        label="Damat adı"
        value={content.groomName}
        onChange={(v) => updateContent({ groomName: v })}
        maxLength={TITLE_MAX_LENGTH}
        placeholder="Can"
      />
      <Field
        label="Etkinlik başlığı"
        value={content.eventTitle}
        onChange={(v) => updateContent({ eventTitle: v })}
        maxLength={EVENT_TITLE_MAX_LENGTH}
        placeholder="Düğün Davetiyesi"
      />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block font-sans text-sm text-charcoal mb-1">Tarih</label>
          <input
            type="date"
            value={content.weddingDate}
            onChange={(e) => updateContent({ weddingDate: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          />
        </div>
        <div>
          <label className="block font-sans text-sm text-charcoal mb-1">Saat</label>
          <input
            type="text"
            value={content.weddingTime}
            onChange={(e) => updateContent({ weddingTime: e.target.value })}
            placeholder="18:00"
            className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-stone/30"
          />
        </div>
      </div>
      <Field
        label="Hikaye / davet metni"
        value={content.storyText}
        onChange={(v) => updateContent({ storyText: v })}
        maxLength={STORY_MAX_LENGTH}
        placeholder="Kısa bir hikaye veya davet metni..."
        type="textarea"
      />
    </div>
  );
}
