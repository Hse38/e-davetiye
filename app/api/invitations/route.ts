import { NextRequest, NextResponse } from "next/server";
import {
  createInvitation,
  getInvitationsByUser,
} from "@/lib/store";
import type { InvitationContent } from "@/lib/types";

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");
  if (!userId) {
    return NextResponse.json({ error: "userId required" }, { status: 400 });
  }
  const list = getInvitationsByUser(userId);
  return NextResponse.json(
    list.map((inv) => ({
      id: inv.id,
      slug: inv.slug,
      status: inv.status,
      templateId: inv.templateId,
      content: inv.content,
      createdAt: inv.createdAt,
      updatedAt: inv.updatedAt,
    }))
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, templateId, content, slug, status, invitationId } = body;

    if (!userId || !content) {
      return NextResponse.json(
        { error: "userId and content required" },
        { status: 400 }
      );
    }

    const normalizedContent = normalizeContent(content);

    if (invitationId) {
      const { updateInvitation, getInvitationById } = await import("@/lib/store");
      const existing = getInvitationById(invitationId);
      if (!existing || existing.userId !== userId) {
        return NextResponse.json({ error: "Davetiye bulunamadı." }, { status: 404 });
      }
      const updates: { content: InvitationContent; slug?: string; status?: "draft" | "published" } = {
        content: normalizedContent,
      };
      if (status === "published" && slug) {
        updates.slug = slug.trim().toLowerCase();
        updates.status = "published";
      }
      const updated = updateInvitation(invitationId, updates);
      if (!updated) {
        return NextResponse.json({ error: "Adres kullanımda veya geçersiz." }, { status: 400 });
      }
      return NextResponse.json({
        id: updated.id,
        slug: updated.slug,
        url: `/${updated.slug}`,
        status: updated.status,
      });
    }

    const template = templateId || "tpl-wedding";
    const invStatus = status === "published" ? "published" : "draft";
    if (invStatus === "published" && !slug) {
      return NextResponse.json(
        { error: "Yayınlamak için davetiye adresi gerekli." },
        { status: 400 }
      );
    }
    const inv = createInvitation(
      userId,
      template,
      normalizedContent,
      invStatus === "published" ? slug : undefined,
      invStatus
    );
    return NextResponse.json({
      id: inv.id,
      slug: inv.slug,
      url: `/${inv.slug}`,
      status: inv.status,
    });
  } catch (e) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

function normalizeContent(raw: Record<string, unknown>): InvitationContent {
  return {
    brideName: String(raw.brideName ?? "").trim(),
    groomName: String(raw.groomName ?? "").trim(),
    eventTitle: String(raw.eventTitle ?? "Davetiye").trim(),
    weddingDate: String(raw.weddingDate ?? "").trim(),
    weddingTime: String(raw.weddingTime ?? "18:00").trim(),
    description: String(raw.description ?? "").trim(),
    venueName: String(raw.venueName ?? "").trim(),
    venueAddress: raw.venueAddress ? String(raw.venueAddress).trim() : undefined,
    googleMapsUrl: String(raw.googleMapsUrl ?? "").trim(),
    storyText: String(raw.storyText ?? "").trim(),
    backgroundMusicUrl: raw.backgroundMusicUrl ? String(raw.backgroundMusicUrl).trim() : undefined,
    backgroundMusicEnabled: Boolean(raw.backgroundMusicEnabled),
    backgroundOption: String(raw.backgroundOption ?? "default"),
    customBackgroundUrl: raw.customBackgroundUrl ? String(raw.customBackgroundUrl).trim() : undefined,
    overlayIntensity: Math.min(1, Math.max(0, Number(raw.overlayIntensity ?? 0.25))),
    fontOption: String(raw.fontOption ?? "serif"),
    colorTheme: String(raw.colorTheme ?? "neutral"),
    themeId: String(raw.themeId ?? "modern-elegance"),
    rsvpEnabled: raw.rsvpEnabled !== false,
    rsvpAllowMessage: raw.rsvpAllowMessage !== false,
    showStory: raw.showStory !== false,
    showMap: raw.showMap !== false,
    showMusic: raw.showMusic !== false,
  };
}
