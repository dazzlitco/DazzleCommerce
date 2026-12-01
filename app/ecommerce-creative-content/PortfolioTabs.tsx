"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

/*
 * Portfolio tab filter for eCommerce Creative Content — /ecommerce-creative-content/
 * Client component so the server page can export metadata (CRO/EAD pattern).
 *
 * Live quirks reproduced here:
 * - The live portfolio grid repeats the same 6 projects across 7 tab panels with a
 *   different stock image per panel (19 distinct live photos across 19 slots); each
 *   tab panel here holds its own copy of its subset grid (same project card repeated
 *   across panels, as on the live page), and each panel uses its own matching image
 *   via panelImages below — the 6 base images match the "All" tab, and 13 further
 *   matching images cover the other panels (verified against live 2026-11-30).
 * - Only Nutriblend and Kitchenary have links in the portfolio grid on the live page;
 *   the other four brand names are plain text.
 * - Live project cards: image + centered "Name — Project" line, brand name, plain
 *   subtitle, grey caps OBJECTIVE / DELIVERABLES / CHANNELS labels with 15px bodies,
 *   and a green result pill row with a fa-arrow-trend-up icon.
 */

export type AssetFilter =
  | "All"
  | "Product"
  | "Ads"
  | "Social"
  | "Email"
  | "Marketplace"
  | "Video";

const filters: AssetFilter[] = [
  "All",
  "Product",
  "Ads",
  "Social",
  "Email",
  "Marketplace",
  "Video",
];

export type Project = {
  name: string;
  href?: string;
  project: string;
  objective: string;
  deliverables: string;
  channels: string;
  result: string;
  img: string;
  imgAlt: string;
  tags: Exclude<AssetFilter, "All">[];
};

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="ecc-card ecc-proj-card">
      <div className="ecc-proj-fig">
        <Image src={p.img} alt={p.imgAlt} width={1200} height={800} />
        <h4>
          {p.name} — {p.project}
        </h4>
      </div>
      <h3>{p.href ? <Link href={p.href}>{p.name}</Link> : p.name}</h3>
      <p className="ecc-proj-sub">{p.project}</p>
      <p className="ecc-proj-label">Objective</p>
      <p className="ecc-proj-body">{p.objective}</p>
      <p className="ecc-proj-label">Deliverables</p>
      <p className="ecc-proj-body">{p.deliverables}</p>
      <p className="ecc-proj-label">Channels</p>
      <p className="ecc-proj-body">{p.channels}</p>
      <p className="ecc-proj-result">
        <i className="fa-solid fa-arrow-trend-up" aria-hidden="true" />
        <span>{p.result}</span>
      </p>
    </article>
  );
}

// Live per-panel photos (verified from the live tab panels 2026-11-30): each
// project appears under several tabs with a different stock photo per panel.
// Key: "<Tab>-<project name>". The "All" tab uses each project's base img/imgAlt.
const panelImages: Record<string, { img: string; imgAlt: string }> = {
  "Product-Nutriblend": {
    img: "/images/ecommerce-creative-content-nutriblend-product.webp",
    imgAlt: "A powder jar photographed with its scoop",
  },
  "Product-Cadence Audio": {
    img: "/images/ecommerce-creative-content-cadence-audio-product.webp",
    imgAlt: "Wireless earphones photographed as a product shot",
  },
  "Product-Kitchenary": {
    img: "/images/ecommerce-creative-content-kitchenary-product.webp",
    imgAlt: "Kitchen products arranged on a wooden shelf",
  },
  "Product-Aurelia Studio": {
    img: "/images/ecommerce-creative-content-aurelia-studio-product.webp",
    imgAlt: "A seated studio fashion shot",
  },
  "Ads-Nutriblend": {
    img: "/images/ecommerce-creative-content-nutriblend-ads.webp",
    imgAlt: "A cylindrical supplement container",
  },
  "Ads-Men’s grooming brand": {
    img: "/images/ecommerce-creative-content-grooming-brand-ads.webp",
    imgAlt: "Labelled grooming containers",
  },
  "Social-Men’s grooming brand": {
    img: "/images/ecommerce-creative-content-grooming-brand-social.webp",
    imgAlt: "A grooming bottle beside a brush",
  },
  "Social-Harvest Table": {
    img: "/images/ecommerce-creative-content-harvest-table-social.webp",
    imgAlt: "A packaging box on a textured surface",
  },
  "Email-Nutriblend": {
    img: "/images/ecommerce-creative-content-nutriblend-email.webp",
    imgAlt: "Holding a glass supplement jar",
  },
  "Email-Harvest Table": {
    img: "/images/ecommerce-creative-content-harvest-table-email.webp",
    imgAlt: "A branded product box on a white table",
  },
  "Marketplace-Cadence Audio": {
    img: "/images/ecommerce-creative-content-cadence-audio-marketplace.webp",
    imgAlt: "Corded headphones on a plain background",
  },
  "Video-Men’s grooming brand": {
    img: "/images/ecommerce-creative-content-grooming-brand-video.webp",
    imgAlt: "Grooming products arranged on wood",
  },
  "Video-Harvest Table": {
    img: "/images/ecommerce-creative-content-harvest-table-video.webp",
    imgAlt: "A labelled product vial beside its packaging",
  },
};

// Live tab membership (verified from the live tab panels): the same project
// appears under several tabs, and each panel holds its own copy of its subset.
const panelsFor = (value: AssetFilter, projects: Project[]): Project[] =>
  value === "All"
    ? projects
    : projects
        .filter((p) => p.tags.includes(value))
        .map((p) => {
          const override = panelImages[`${value}-${p.name}`];
          return override ? { ...p, img: override.img, imgAlt: override.imgAlt } : p;
        });

export default function PortfolioTabs({ projects }: { projects: Project[] }) {
  const [activeTab, setActiveTab] = useState<AssetFilter>("All");

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter projects by asset type"
        className="ecc-tabs"
      >
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={activeTab === f}
            onClick={() => setActiveTab(f)}
            className={activeTab === f ? "ecc-tab ecc-tab-active" : "ecc-tab"}
          >
            {f}
          </button>
        ))}
      </div>
      {filters.map((f) => (
        <div key={f} role="tabpanel" hidden={activeTab !== f} className="ecc-tabpanel">
          <div className="ecc-grid-portfolio">
            {panelsFor(f, projects).map((p) => (
              <ProjectCard key={`${f}-${p.name}`} p={p} />
            ))}
          </div>
        </div>
      ))}
      <div className="btn-row ecc-portfolio-btns">
        <Link className="btn" href="/portfolio/">
          See the full portfolio{" "}
          <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        </Link>
        <Link className="btn btn-outline" href="/case-studies/">
          Read case studies
        </Link>
      </div>
    </>
  );
}
