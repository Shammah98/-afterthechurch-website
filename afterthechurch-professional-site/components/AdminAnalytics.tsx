"use client";

import { useEffect, useState } from "react";
import { getAdminAccessToken } from "@/lib/supabase-browser";

type Counts = { views: number; reads: number };
type Row = Counts & { page: string; dimension: string; bucket: string };
type Report = { rows: Row[]; catalog: Record<string, string>; firstDay: string | null; today: string };
const groups = {
  country: "Countries", source: "Traffic sources", device: "Devices",
  browser: "Browsers", system: "Operating systems", language: "Languages"
};

function sum(rows: Row[], dimension: string, byPage = false) {
  const result = new Map<string, Counts>();
  for (const row of rows) {
    if (row.dimension !== dimension) continue;
    const key = byPage ? row.page : row.bucket;
    const count = result.get(key) || { views: 0, reads: 0 };
    count.views += row.views;
    count.reads += row.reads;
    result.set(key, count);
  }
  return result;
}

function label(dimension: string, value: string) {
  if (value === "Unknown" || !["country", "language"].includes(dimension)) return value;
  try {
    return new Intl.DisplayNames(["en"], { type: dimension === "country" ? "region" : "language" }).of(value) || value;
  } catch { return value; }
}

export default function AdminAnalytics() {
  const [days, setDays] = useState(30);
  const [page, setPage] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setFailed(false);
    setReport(null);
    async function load() {
      const token = await getAdminAccessToken();
      if (!token) throw new Error();
      const response = await fetch("/api/admin/analytics?days=" + days, {
        headers: { Authorization: "Bearer " + token }, cache: "no-store", signal: controller.signal
      });
      if (!response.ok) throw new Error();
      const data: Report = await response.json();
      if (!controller.signal.aborted) setReport(data);
    }
    load().catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [days, refresh]);

  const rows = report?.rows || [];
  const filtered = rows.filter(row => !page || row.page === page);
  const daily = sum(filtered, "day");
  const totals = sum(rows, "day", true);
  const countries = sum(filtered, "country");
  countries.delete("Unknown");
  const views = Array.from(daily.values()).reduce((n, item) => n + item.views, 0);
  const reads = Array.from(daily.values()).reduce((n, item) => n + item.reads, 0);
  const peak = Math.max(1, ...Array.from(daily.values(), item => item.views));
  const timeline = report ? Array.from({ length: days }, (_, i) => {
    const date = new Date(Date.parse(report.today) - (days - i - 1) * 86400000).toISOString().slice(0, 10);
    return { date, count: daily.get(date)?.views || 0 };
  }) : [];
  const pages = Object.keys(report?.catalog || {}).sort((a, b) =>
    (totals.get(b)?.views || 0) - (totals.get(a)?.views || 0));

  return (
    <details className="atcStats">
      <summary>Website analytics</summary>
      <div className="metricFilters">
        <label>Period (UTC)
          <select value={days} onChange={event => setDays(Number(event.target.value))}>
            {[1, 7, 30, 90, 365].map(n => <option key={n} value={n}>{n === 1 ? "Today" : "Last " + n + " days"}</option>)}
          </select>
        </label>
        <label>Page or article
          <select value={page} onChange={event => setPage(event.target.value)}>
            <option value="">All tracked pages</option>
            {pages.map(key => <option value={key} key={key}>{report?.catalog[key]}</option>)}
          </select>
        </label>
        <button onClick={() => setRefresh(n => n + 1)}>Refresh</button>
      </div>
      {!report ? <p role="status">{failed ? "Could not load analytics. Refresh or sign in again." : "Loading analytics…"}</p> : <>
        <p>{page ? report.catalog[page] : "All tracked pages"} · Through {report.today} UTC</p>
        <div className="metricNumbers">
          <div><b>{views.toLocaleString()}</b>Page views</div>
          <div><b>{reads.toLocaleString()}</b>Estimated reads</div>
          <div><b>{countries.size}</b>Known countries</div>
        </div>
        <p>Opted-in views include repeat visits. An estimated read requires 30 visible seconds and 75% progress in the full article. Views and reads count on the day each occurs.</p>
        {report.firstDay && <p>Earliest retained activity · {report.firstDay}</p>}
        {!daily.size ? <p>No recorded activity for this selection.</p> : <>
          <h3>Daily views</h3>
          <div className="metricBars" aria-hidden="true">
            {timeline.map(({ date, count }) => <span key={date} title={date + " · " + count}
              style={{ height: count ? Math.max(2, count / peak * 100) + "%" : 0 }} />)}
          </div>
          <details><summary>{timeline[0]?.date} – {report.today} · Daily figures</summary>
            <div className="metricScroll"><table><thead><tr><th>Date</th><th>Views</th><th>Reads</th></tr></thead>
              <tbody>{timeline.map(({ date, count }) =>
                <tr key={date}><td>{date}</td><td>{count}</td><td>{daily.get(date)?.reads || 0}</td></tr>)}</tbody>
            </table></div>
          </details>
        </>}
        <h3>Pages and articles</h3>
        <p>Select a title to see its countries and traffic sources below.</p>
        <div className="metricScroll"><table>
          <thead><tr><th>All pages</th><th>Views</th><th>Reads</th></tr></thead>
          <tbody>{pages.map(key => <tr key={key}>
            <td><button aria-pressed={key === page} onClick={() => setPage(key === page ? "" : key)}>{report.catalog[key]}</button></td>
            <td>{totals.get(key)?.views || 0}</td>
            <td>{key.startsWith("/resources/") ? totals.get(key)?.reads || 0 : "—"}</td>
          </tr>)}</tbody>
        </table></div>
        <h3>{page ? report.catalog[page] : "All tracked pages"}</h3>
        <div className="metricGroups">
          {Object.entries(groups).map(([dimension, title]) => (
            <div className="metricScroll" key={dimension}><table>
              <thead><tr><th>{title}</th><th>Views</th><th>Reads</th></tr></thead>
              <tbody>{Array.from(sum(filtered, dimension)).sort((a,b) => b[1].views - a[1].views)
                .map(([value, counts]) => <tr key={value}>
                  <td>{label(dimension, value)}</td><td>{counts.views}</td><td>{counts.reads}</td>
                </tr>)}</tbody>
            </table>{!filtered.length && <p>No data yet</p>}</div>
          ))}
        </div>
      </>}
    </details>
  );
}
