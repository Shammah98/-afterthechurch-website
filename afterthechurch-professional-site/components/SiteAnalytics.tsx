"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { metricPage } from "@/lib/metric-pages";

const key = "atc-analytics-choice-v1";
type Choice = "allow" | "decline" | "ask" | "blocked";

function preference(): Choice {
  if (navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) {
    return "blocked";
  }
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    if (saved?.until > Date.now() && ["allow", "decline"].includes(saved.choice)) return saved.choice;
  } catch { /* Storage is optional. */ }
  return "ask";
}

function referral() {
  if (!document.referrer) return "Direct / unknown";
  const host = new URL(document.referrer).hostname;
  if (host === location.hostname) return "Internal";
  if (/(^|\.)tiktok\.com$/.test(host)) return "TikTok";
  if (/(^|\.)(google|bing|duckduckgo|yahoo)\./.test(host)) return "Search";
  if (/(^|\.)(facebook\.com|fb\.com)$/.test(host)) return "Facebook";
  if (/(^|\.)instagram\.com$/.test(host)) return "Instagram";
  if (/(^|\.)youtube\.com$/.test(host)) return "YouTube";
  return "Other";
}

export default function SiteAnalytics() {
  const path = usePathname();
  const page = metricPage(path);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [editing, setEditing] = useState(false);
  const visit = useRef({ path, source: "", viewed: false, read: false, seconds: 0 });

  useEffect(() => {
    const sync = () => setChoice(preference());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  function choose(next: "allow" | "decline") {
    setChoice(next);
    setEditing(false);
    try {
      localStorage.setItem(key, JSON.stringify({ choice: next, until: Date.now() + 180 * 86400000 }));
    } catch { /* Keep the choice in memory for this visit. */ }
  }

  useEffect(() => {
    if (visit.current.path !== path) {
      visit.current = { path, source: "Internal", viewed: false, read: false, seconds: 0 };
    }
    if (!page || choice !== "allow") return;
    const current = visit.current;
    current.source ||= referral();
    function send(read: boolean) {
      void fetch("/api/metrics", {
        method: "POST", credentials: "omit", referrerPolicy: "origin", keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page, read, source: current.source, consent: true })
      }).catch(() => {});
    }
    function view() {
      if (document.visibilityState !== "visible" || current.viewed) return;
      current.viewed = true;
      send(false);
    }
    view();
    document.addEventListener("visibilitychange", view);
    let timer: number | undefined;
    if (page.startsWith("/resources/") && !current.read) {
      timer = window.setInterval(() => {
        if (document.visibilityState !== "visible" || !current.viewed) return;
        const article = document.querySelector('[data-full-article="yes"]');
        if (!article) return;
        const box = article.getBoundingClientRect();
        if (box.bottom <= 0 || box.top >= innerHeight || !box.height) return;
        current.seconds++;
        if (current.seconds >= 30 && innerHeight - box.top >= box.height * 0.75) {
          current.read = true;
          send(true);
          window.clearInterval(timer);
        }
      }, 1000);
    }
    return () => {
      document.removeEventListener("visibilitychange", view);
      window.clearInterval(timer);
    };
  }, [choice, page, path]);

  if ((!page && path !== "/privacy") || !choice || choice === "blocked") return null;
  if (!editing && (choice !== "ask" || path === "/privacy" || path.startsWith("/stories/"))) {
    return <button className="metricChoice" onClick={() => setEditing(true)}>Analytics preferences</button>;
  }
  return (
    <aside className="metricPrompt" aria-label="Optional analytics">
      <span>May we count page views and reading progress by country, referral source, language and device?
        {" "}<a href="/privacy#storage">Privacy details</a></span>
      <div>
        <button onClick={() => choose("allow")}>Allow analytics</button>
        <button onClick={() => choose("decline")}>Decline</button>
      </div>
    </aside>
  );
}
