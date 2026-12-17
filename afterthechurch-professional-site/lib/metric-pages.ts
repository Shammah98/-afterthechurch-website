export const publicPages: Record<string, string> = {
  "/": "Home",
  "/resources": "Resources",
  "/stories": "Stories",
  "/stories/detail": "Story pages (combined)",
  "/about": "About",
  "/faq": "FAQ",
  "/privacy": "Privacy",
  "/terms": "Terms"
};

export function metricPage(path: string) {
  if (Object.hasOwn(publicPages, path)) return path;
  if (/^\/stories\/[^/]+$/.test(path)) return "/stories/detail";
  if (/^\/resources\/[a-z0-9-]{1,130}$/.test(path)) return path;
  return null;
}
