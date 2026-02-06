import { NextResponse } from "next/server";
import { saveRSVP } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { slug, attending, note } = body;
    if (!slug || typeof attending !== "boolean") {
      return NextResponse.json(
        { error: "Missing slug or attending" },
        { status: 400 }
      );
    }
    saveRSVP(slug, attending, note);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
