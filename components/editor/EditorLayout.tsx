"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import type { InvitationContent } from "@/lib/types";
import { validateSlug } from "@/lib/store";
import InvitationView from "@/components/invitation/InvitationView";
import MobileFrame from "./MobileFrame";
import AccordionSection from "./AccordionSection";
import ContentSection from "./sections/ContentSection";
import VisualStyleSection from "./sections/VisualStyleSection";
import TypographySection from "./sections/TypographySection";
import MediaSection from "./sections/MediaSection";
import LocationSection from "./sections/LocationSection";
import RSVPSection from "./sections/RSVPSection";
import SectionVisibilitySection from "./sections/SectionVisibilitySection";
import PublishSection from "./sections/PublishSection";

const DRAFT_KEY = "edavetiye_editor_draft";

interface EditorLayoutProps {
  content: InvitationContent;
  updateContent: (updates: Partial<InvitationContent>) => void;
  templateName: string;
  templateId: string;
  invitationId?: string;
}

export default function EditorLayout({
  content,
  updateContent,
  templateName,
  templateId,
  invitationId,
}: EditorLayoutProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [publishSlug, setPublishSlug] = useState("");
  const [publishError, setPublishError] = useState("");
  const [saving, setSaving] = useState(false);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSaveDraft = useCallback(async () => {
    if (!user) {
      router.push("/giris?redirect=/editor");
      return;
    }
    setSaving(true);
    setPublishError("");
    try {
      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          templateId,
          content,
          status: "draft",
          invitationId: invitationId || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Kaydedilemedi");
      if (data.id && !invitationId) router.push(`/editor?edit=${data.id}`);
      if (typeof window !== "undefined") localStorage.removeItem(DRAFT_KEY);
    } catch (e) {
      setPublishError(e instanceof Error ? e.message : "Bir hata oluştu.");
    } finally {
      setSaving(false);
    }
  }, [user, templateId, content, invitationId, router]);

  const handlePublish = useCallback(async () => {
    if (!user) {
      router.push("/giris?redirect=/editor");
      return;
    }
    const slug = publishSlug.trim().toLowerCase();
    const validation = validateSlug(slug);
    if (!validation.ok) {
      setPublishError(validation.error ?? "Geçersiz adres");
      return;
    }
    setSaving(true);
    setPublishError("");
    try {
      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          templateId,
          content,
          slug,
          status: "published",
          invitationId,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Yayınlanamadı");
      if (typeof window !== "undefined") localStorage.removeItem(DRAFT_KEY);
      router.push(data.url ? `/${data.slug}` : "/panel");
    } catch (e) {
      setPublishError(e instanceof Error ? e.message : "Bir hata oluştu.");
    } finally {
      setSaving(false);
    }
  }, [user, templateId, content, publishSlug, invitationId, router]);

  useEffect(() => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      try {
        localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({ templateId, content, updatedAt: Date.now() })
        );
      } catch {
        // ignore
      }
      saveTimeoutRef.current = null;
    }, 1200);
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, [content, templateId]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-sand/30">
      <header className="lg:hidden shrink-0 px-4 py-3 border-b border-sand bg-cream flex items-center justify-between">
        <Link href="/" className="font-serif text-lg text-charcoal">
          eDavetiye
        </Link>
        <span className="font-sans text-sm text-stone">{templateName}</span>
      </header>

      <aside className="lg:w-[50%] xl:w-[45%] shrink-0 flex flex-col lg:min-h-screen lg:border-r border-sand bg-cream">
        <div className="hidden lg:flex lg:items-center lg:justify-between lg:px-5 lg:py-4 lg:border-b border-sand">
          <Link href="/" className="font-serif text-lg text-charcoal">
            eDavetiye
          </Link>
          <span className="font-sans text-sm text-stone">{templateName}</span>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-6 lg:px-6">
          <AccordionSection id="content" title="Metin" defaultOpen={false}>
            <ContentSection content={content} updateContent={updateContent} />
          </AccordionSection>
          <AccordionSection id="style" title="Görünüm" defaultOpen={false}>
            <VisualStyleSection content={content} updateContent={updateContent} />
          </AccordionSection>
          <AccordionSection id="typography" title="Yazı stili" defaultOpen={false}>
            <TypographySection content={content} updateContent={updateContent} />
          </AccordionSection>
          <AccordionSection id="media" title="Müzik" defaultOpen={false}>
            <MediaSection content={content} updateContent={updateContent} />
          </AccordionSection>
          <AccordionSection id="location" title="Konum" defaultOpen={false}>
            <LocationSection content={content} updateContent={updateContent} />
          </AccordionSection>
          <AccordionSection id="rsvp" title="Katılım" defaultOpen={false}>
            <RSVPSection content={content} updateContent={updateContent} />
          </AccordionSection>
          <AccordionSection id="visibility" title="Bölümleri göster / gizle" defaultOpen={false}>
            <SectionVisibilitySection content={content} updateContent={updateContent} />
          </AccordionSection>
          <AccordionSection id="publish" title="Kaydet ve yayınla" defaultOpen={false}>
            <PublishSection
              content={content}
              publishSlug={publishSlug}
              setPublishSlug={setPublishSlug}
              publishError={publishError}
              saving={saving}
              onSaveDraft={handleSaveDraft}
              onPublish={handlePublish}
            />
          </AccordionSection>
        </div>
      </aside>

      <section className="flex-1 flex flex-col items-center justify-start lg:justify-center p-4 lg:p-8 bg-sand/20 min-h-[480px]">
        <div className="w-full flex justify-center">
          <MobileFrame>
            <InvitationView content={content} isPreview />
          </MobileFrame>
        </div>
        <p className="font-sans text-xs text-stone mt-4 text-center">
          Önizleme • Değişiklikler anında yansır
        </p>
      </section>
    </div>
  );
}
