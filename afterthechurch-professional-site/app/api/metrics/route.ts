import { NextRequest } from "next/server";
import { z } from "zod";
import { catalog } from "@/lib/metric-catalog";
import { createAdminClient } from "@/lib/supabase-admin";

const metric = z.object({
  page: z.string().max(150).refine(path => Object.hasOwn(catalog, path)),
  read: z.boolean(),
  source: z.enum(["Direct / unknown", "Internal", "TikTok", "Search", "Facebook", "Instagram", "YouTube", "Other"]),
  consent: z.literal(true)
}).strict();

function families(ua: string) {
  const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(ua) ? "Tablet"
    : /Mobile|iPhone|Android/i.test(ua) ? "Mobile" : "Desktop / other";
  const browser = /Edg/i.test(ua) ? "Edge" : /Firefox|FxiOS/i.test(ua) ? "Firefox"
    : /Chrome|CriOS/i.test(ua) ? "Chrome family" : /Safari/i.test(ua) ? "Safari" : "Other";
  const system = /iPhone|iPad|iPod/i.test(ua) ? "iOS" : /Android/i.test(ua) ? "Android"
    : /Windows/i.test(ua) ? "Windows" : /Macintosh/i.test(ua) ? "macOS"
    : /Linux/i.test(ua) ? "Linux" : "Other";
  return { device, browser, system };
}

export async function POST(request: NextRequest) {
  const headers = request.headers;
  const agent = headers.get("user-agent") || "";
  if (headers.get("origin") !== request.nextUrl.origin ||
      headers.get("content-type") !== "application/json" ||
      Number(headers.get("content-length") || 0) > 512) {
    return new Response(null, { status: 400 });
  }
  if (/bot|spider|crawler|preview|headless|lighthouse/i.test(agent) ||
      headers.get("sec-gpc") === "1" || headers.get("dnt") === "1" ||
      (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production")) {
    return new Response(null, { status: 204 });
  }
  const parsed = metric.safeParse(await request.json().catch(() => null));
  if (!parsed.success || (parsed.data.read && !parsed.data.page.startsWith("/resources/"))) {
    return new Response(null, { status: 400 });
  }

  const { page, source, read } = parsed.data;
  const code = headers.get("x-vercel-ip-country") || "";
  const country = /^[A-Z]{2}$/.test(code) ? code : "Unknown";
  const language = headers.get("accept-language")?.match(/^([a-z]{2})\b/i)?.[1].toLowerCase() || "Unknown";
  const { error } = await createAdminClient().rpc("record_site_metric", {
    p_page: page,
    p_read: read,
    p_buckets: { day: "today", country, source, language, ...families(agent) }
  });
  return new Response(null, { status: error ? 503 : 204 });
}
