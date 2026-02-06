import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { RESERVED_SLUGS } from "@/lib/constants";
import { getPublishedInvitationBySlug, seedDemoInvitation } from "@/lib/store";
import InvitationView from "@/components/invitation/InvitationView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (RESERVED_SLUGS.has(slug.toLowerCase())) return { title: "eDavetiye" };
  if (slug.toLowerCase() === "demo") seedDemoInvitation();
  const inv = getPublishedInvitationBySlug(slug);
  if (!inv) return { title: "Davetiye" };
  const c = inv.content;
  return {
    title: `${c.brideName} & ${c.groomName} | Düğün Davetiyesi`,
    description: (c.storyText || c.eventTitle || "").slice(0, 160),
  };
}

export default async function PublicInvitationPage({ params }: PageProps) {
  const { slug } = await params;
  const lower = slug.toLowerCase();

  if (RESERVED_SLUGS.has(lower)) notFound();

  if (lower === "demo") seedDemoInvitation();
  const inv = getPublishedInvitationBySlug(lower);
  if (!inv) notFound();

  return <InvitationView content={inv.content} slug={inv.slug} />;
}
