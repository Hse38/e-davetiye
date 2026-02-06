import { NextRequest, NextResponse } from "next/server";
import { getInvitationById, updateInvitation } from "@/lib/store";
import { getTemplateById } from "@/lib/mock-data";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const body = await request.json();
    const { status } = body;
    if (status !== "draft" && status !== "published") {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    const updated = updateInvitation(id, { status });
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ id: updated.id, status: updated.status });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const inv = getInvitationById(id);
  if (!inv) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const template = getTemplateById(inv.templateId);
  return NextResponse.json({
    id: inv.id,
    userId: inv.userId,
    templateId: inv.templateId,
    templateName: template?.name,
    slug: inv.slug,
    status: inv.status,
    content: inv.content,
    createdAt: inv.createdAt,
    updatedAt: inv.updatedAt,
  });
}
