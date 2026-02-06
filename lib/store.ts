import type { User, Invitation, InvitationContent, RSVPSubmission } from "./types";
import { RESERVED_SLUGS, SLUG_REGEX, SLUG_MIN, SLUG_MAX } from "./constants";

const users = new Map<string, User>();
const invitationsById = new Map<string, Invitation>();
const invitationsBySlug = new Map<string, Invitation>();
const rsvps = new Map<string, RSVPSubmission[]>();

function nanoid(): string {
  return Math.random().toString(36).slice(2, 12);
}

// ─── Users (mock) ────────────────────────────────────────────────────────────
export function createUser(email: string, password: string, name?: string): User {
  const id = nanoid();
  const user: User = {
    id,
    email: email.toLowerCase().trim(),
    name: name?.trim() ?? null,
    provider: "email",
    createdAt: new Date().toISOString(),
  };
  users.set(id, user);
  return user;
}

export function findUserByEmail(email: string): User | undefined {
  const lower = email.toLowerCase().trim();
  return Array.from(users.values()).find((u) => u.email === lower);
}

export function getUserById(id: string): User | undefined {
  return users.get(id);
}

// ─── Slug validation ─────────────────────────────────────────────────────────
export function isSlugAvailable(slug: string, excludeInvitationId?: string): boolean {
  const s = slug.toLowerCase().trim();
  if (s.length < SLUG_MIN || s.length > SLUG_MAX) return false;
  if (!/^[a-z0-9][a-z0-9-]*[a-z0-9]$/.test(s) && s.length > 1) return false;
  if (/--/.test(s)) return false;
  if (RESERVED_SLUGS.has(s)) return false;
  const existing = invitationsBySlug.get(s);
  if (!existing) return true;
  return excludeInvitationId ? existing.id === excludeInvitationId : false;
}

export function validateSlug(slug: string): { ok: boolean; error?: string } {
  const s = slug.toLowerCase().trim();
  if (s.length < SLUG_MIN) return { ok: false, error: `En az ${SLUG_MIN} karakter olmalı` };
  if (s.length > SLUG_MAX) return { ok: false, error: `En fazla ${SLUG_MAX} karakter` };
  if (!/^[a-z0-9][a-z0-9-]*[a-z0-9]$/.test(s) && s.length > 1)
    return { ok: false, error: "Sadece küçük harf, rakam ve tire" };
  if (RESERVED_SLUGS.has(s)) return { ok: false, error: "Bu adres kullanılamaz" };
  return { ok: true };
}

// ─── Invitations ──────────────────────────────────────────────────────────────
export function createInvitation(
  userId: string,
  templateId: string,
  content: InvitationContent,
  slug?: string,
  status: Invitation["status"] = "draft"
): Invitation {
  const id = nanoid();
  const now = new Date().toISOString();
  const finalSlug =
    status === "published" && slug && isSlugAvailable(slug)
      ? slug.toLowerCase().trim()
      : generateUniqueSlug();
  const inv: Invitation = {
    id,
    userId,
    templateId,
    slug: finalSlug,
    status,
    content,
    createdAt: now,
    updatedAt: now,
  };
  invitationsById.set(id, inv);
  invitationsBySlug.set(inv.slug, inv);
  return inv;
}

function generateUniqueSlug(): string {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  for (let attempt = 0; attempt < 50; attempt++) {
    let s = "";
    for (let i = 0; i < 8; i++) s += chars[Math.floor(Math.random() * chars.length)];
    if (isSlugAvailable(s)) return s;
  }
  return "inv-" + nanoid();
}

export function updateInvitation(
  invitationId: string,
  updates: { content?: InvitationContent; slug?: string; status?: Invitation["status"] }
): Invitation | undefined {
  const inv = invitationsById.get(invitationId);
  if (!inv) return undefined;
  if (updates.slug !== undefined) {
    if (!isSlugAvailable(updates.slug, invitationId)) return undefined;
    invitationsBySlug.delete(inv.slug);
    inv.slug = updates.slug.toLowerCase().trim();
    invitationsBySlug.set(inv.slug, inv);
  }
  if (updates.content !== undefined) inv.content = updates.content;
  if (updates.status !== undefined) inv.status = updates.status;
  inv.updatedAt = new Date().toISOString();
  return inv;
}

export function getInvitationById(id: string): Invitation | undefined {
  return invitationsById.get(id);
}

export function getInvitationBySlug(slug: string): Invitation | undefined {
  return invitationsBySlug.get(slug.toLowerCase());
}

export function getPublishedInvitationBySlug(slug: string): Invitation | undefined {
  const inv = invitationsBySlug.get(slug.toLowerCase());
  return inv?.status === "published" ? inv : undefined;
}

export function getInvitationsByUser(userId: string): Invitation[] {
  return Array.from(invitationsById.values())
    .filter((i) => i.userId === userId)
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

// ─── RSVP ────────────────────────────────────────────────────────────────────
export function saveRSVP(slug: string, attending: boolean, note?: string): void {
  const inv = getInvitationBySlug(slug);
  if (!inv) return;
  const list = rsvps.get(slug) ?? [];
  list.push({
    invitationId: inv.id,
    slug,
    attending,
    note,
    submittedAt: new Date().toISOString(),
  });
  rsvps.set(slug, list);
}

export function getRSVPs(slug: string): RSVPSubmission[] {
  return rsvps.get(slug) ?? [];
}

// ─── Seed demo (published) for /demo ──────────────────────────────────────────
export function seedDemoInvitation(): void {
  if (invitationsBySlug.has("demo")) return;
  const { getDefaultContentForTemplate } = require("./mock-data");
  const content = getDefaultContentForTemplate("tpl-wedding-classic");
  Object.assign(content, {
    brideName: "Elif",
    groomName: "Can",
    eventTitle: "Düğün Davetiyesi",
    weddingDate: "2025-09-20",
    weddingTime: "18:00",
    venueName: "Sunset Garden",
    venueAddress: "İstanbul, Türkiye",
    googleMapsUrl: "https://www.google.com/maps?output=embed&q=Sunset+Garden+Istanbul",
    storyText: "Yollarımız yağmurlu bir salı günü kesişti. Paylaştığımız bir şemsiye, paylaştığımız hayaller ve fırtınaları birlikte yürüme sözümüze dönüştü. Sizinle bu günü kutlamak için sabırsızlanıyoruz.",
  });
  createInvitation("demo-user", "tpl-wedding-classic", content, "demo", "published");
}
