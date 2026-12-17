"use client";

import { useEffect, useState } from "react";

/* Search + category filter for the /platforms/ hub (Alif 2026-12-16).
   The cards are server-rendered in full (SEO, no-JS); this only shows or
   hides them in the browser. Cards carry data-platform-card / -category /
   -name, their sections data-platform-section. */
const CATEGORIES = [
  { key: "all", label: "All platforms" },
  { key: "store", label: "Store platforms" },
  { key: "global", label: "Global marketplaces" },
  { key: "regional", label: "Regional marketplaces" },
  { key: "b2b", label: "B2B & wholesale" },
];

export default function PlatformsHubFilter({ total }: { total: number }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [shown, setShown] = useState(total);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll<HTMLElement>("[data-platform-card]").forEach((card) => {
      const match =
        (category === "all" || card.dataset.platformCategory === category) &&
        (!q || (card.dataset.platformName ?? "").includes(q));
      card.style.display = match ? "" : "none";
      if (match) visible += 1;
    });
    document.querySelectorAll<HTMLElement>("[data-platform-section]").forEach((section) => {
      const any = section.querySelector('[data-platform-card]:not([style*="display: none"])');
      section.style.display = any ? "" : "none";
    });
    setShown(visible);
  }, [query, category]);

  const filtering = query.trim() !== "" || category !== "all";

  return (
    <div className="plt-filter">
      <div className="plt-filter-search">
        <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search all ${total} platforms — try Shopify, Amazon, Shopee…`}
          aria-label="Search platforms by name"
        />
        {query ? (
          <button type="button" className="plt-filter-clear" onClick={() => setQuery("")} aria-label="Clear search">
            ✕
          </button>
        ) : null}
      </div>
      <div className="plt-filter-chips" role="group" aria-label="Filter platforms by category">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            className={`plt-filter-chip${category === c.key ? " is-active" : ""}`}
            aria-pressed={category === c.key}
            onClick={() => setCategory(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="plt-filter-count" role="status">
        {shown === 0
          ? "No platform matches that search — tell us anyway, the disciplines transfer."
          : filtering
            ? `Showing ${shown} of ${total} platforms`
            : `${total} platforms — search by name or filter by category`}
      </p>
    </div>
  );
}
