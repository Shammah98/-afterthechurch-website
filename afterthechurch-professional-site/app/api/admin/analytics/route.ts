import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest, isAdminEmail } from "@/lib/auth-server";
import { createAdminClient } from "@/lib/supabase-admin";
import { catalog } from "@/lib/metric-catalog";

export async function GET(request: NextRequest) {
  const user = await getUserFromRequest(request);
  if (!user || !isAdminEmail(user.email)) return new Response(null, { status: 403 });
  const days = Number(request.nextUrl.searchParams.get("days") || 30);
  if (![1, 7, 30, 90, 365].includes(days)) return new Response(null, { status: 400 });

  const { data, error } = await createAdminClient().rpc("site_metric_report", { p_days: days });
  if (error || !data) return new Response(null, { status: 503 });
  return NextResponse.json({ ...data, catalog }, { headers: { "Cache-Control": "private, no-store" } });
}
