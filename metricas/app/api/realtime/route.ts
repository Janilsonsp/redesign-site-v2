import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getRealtimeData } from "@/lib/dashboard";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await auth();

  if (!session?.user?.email) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    return NextResponse.json(await getRealtimeData());
  } catch {
    return NextResponse.json({ error: "ga_error" }, { status: 502 });
  }
}
