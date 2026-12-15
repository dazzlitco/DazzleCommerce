"use client";

import type { ReactNode } from "react";
import PlatformLogo, { type PlatformLogoKey } from "./PlatformLogo";

/**
 * Animated 4th-column panels for the megamenus (Alif spec 2026-12-15):
 * each dropdown = 3 link columns + this motion panel explaining its
 * purpose. Pure CSS/SVG animation (see .mm-* in globals.css), started
 * by nav-item hover/focus-within, static end-state under
 * prefers-reduced-motion. Decorative graphic layers are aria-hidden;
 * caption + foot content are real text/links.
 */

function Panel({
  variant,
  caption,
  children,
  foot,
}: {
  variant: string;
  caption: string;
  children: ReactNode;
  foot: ReactNode;
}) {
  return (
    <aside className={`mega-motion mm-${variant}`}>
      <p className="mm-caption">{caption}</p>
      <div className="mm-stage" aria-hidden="true">
        {children}
      </div>
      <div className="mm-foot">{foot}</div>
    </aside>
  );
}

export function ServicesMotion({ foot }: { foot: ReactNode }) {
  return (
    <Panel variant="services" caption="Full-funnel growth, managed end to end." foot={foot}>
      <svg className="mm-chart" viewBox="0 0 260 150" fill="none">
        <defs>
          <linearGradient id="mm-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="mm-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        {[30, 65, 100, 135].map((y) => (
          <line key={y} x1="8" x2="252" y1={y} y2={y} stroke="rgba(148,197,255,0.16)" strokeDasharray="3 5" />
        ))}
        <g className="mm-bars">
          {[34, 52, 44, 68, 60, 86, 104].map((h, i) => (
            <rect
              key={i}
              className="mm-bar"
              style={{ animationDelay: `${0.15 + i * 0.12}s` }}
              x={18 + i * 34}
              y={138 - h}
              width="17"
              height={h}
              rx="4"
              fill="rgba(56,189,248,0.30)"
            />
          ))}
        </g>
        <path
          className="mm-area"
          d="M10 128 C48 118 66 96 96 100 C126 104 140 72 172 62 C204 52 226 30 250 18 L250 140 L10 140 Z"
          fill="url(#mm-area)"
        />
        <path
          className="mm-line"
          d="M10 128 C48 118 66 96 96 100 C126 104 140 72 172 62 C204 52 226 30 250 18"
          stroke="url(#mm-line)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {[
          [96, 100],
          [172, 62],
          [250, 18],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            className="mm-dot"
            style={{ animationDelay: `${0.7 + i * 0.45}s` }}
            cx={cx}
            cy={cy}
            r="5"
            fill="#fff"
            stroke="#0ea5e9"
            strokeWidth="3"
          />
        ))}
      </svg>
      <span className="mm-chip mm-chip-a">
        ROAS <strong>6.7x</strong> <em>↑ 18%</em>
      </span>
      <span className="mm-chip mm-chip-b">
        Revenue <strong>+38%</strong>
      </span>
    </Panel>
  );
}

const ORBIT: { brand: PlatformLogoKey; x: number; y: number }[] = [
  { brand: "shopify", x: 50, y: 4 },
  { brand: "amazon", x: 86, y: 18 },
  { brand: "woocommerce", x: 92, y: 52 },
  { brand: "walmart", x: 78, y: 84 },
  { brand: "ebay", x: 50, y: 94 },
  { brand: "etsy", x: 20, y: 84 },
  { brand: "tiktok", x: 7, y: 52 },
  { brand: "meta", x: 14, y: 18 },
  { brand: "google", x: 50, y: 30 },
];

export function PlatformsMotion({ foot }: { foot: ReactNode }) {
  return (
    <Panel variant="platforms" caption="Every platform and marketplace, one team." foot={foot}>
      <svg className="mm-orbit-lines" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
        {ORBIT.map((o) => (
          <line
            key={o.brand}
            className="mm-orbit-line"
            x1="50"
            y1="52"
            x2={o.x}
            y2={o.y}
            stroke="rgba(125,211,252,0.35)"
            strokeWidth="0.5"
            strokeDasharray="2 2"
          />
        ))}
      </svg>
      <span className="mm-ring mm-ring-a" />
      <span className="mm-ring mm-ring-b" />
      <span className="mm-hub">
        <i className="fa-solid fa-layer-group" />
      </span>
      {ORBIT.map((o, i) => (
        <span
          key={o.brand}
          className="mm-logo-chip"
          style={{ left: `${o.x}%`, top: `${o.y}%`, animationDelay: `${i * 0.35}s` }}
        >
          <PlatformLogo brand={o.brand} size={20} />
        </span>
      ))}
    </Panel>
  );
}

const INDUSTRY_CARDS = [
  { icon: "fa-shirt", label: "Fashion" },
  { icon: "fa-wand-magic-sparkles", label: "Beauty" },
  { icon: "fa-heart-pulse", label: "Health" },
  { icon: "fa-couch", label: "Home" },
  { icon: "fa-mobile-screen", label: "Tech" },
  { icon: "fa-dumbbell", label: "Sports" },
];

export function IndustriesMotion({ foot }: { foot: ReactNode }) {
  return (
    <Panel variant="industries" caption="Playbooks tuned to your category." foot={foot}>
      <div className="mm-cat-grid">
        {INDUSTRY_CARDS.map((c, i) => (
          <span key={c.label} className="mm-cat-card" style={{ animationDelay: `${i * 0.14}s` }}>
            <i className={`fa-solid ${c.icon}`} />
            <small>{c.label}</small>
          </span>
        ))}
      </div>
      <span className="mm-chip mm-chip-a">
        Margin <strong>modelled first</strong>
      </span>
    </Panel>
  );
}

const PINS = [
  { x: 16, y: 30 },
  { x: 30, y: 22 },
  { x: 47, y: 28 },
  { x: 58, y: 42 },
  { x: 72, y: 30 },
  { x: 84, y: 52 },
  { x: 64, y: 68 },
  { x: 38, y: 62 },
];

export function LocationsMotion({ foot }: { foot: ReactNode }) {
  return (
    <Panel variant="locations" caption="Local expertise, global reach." foot={foot}>
      <svg className="mm-map" viewBox="0 0 260 150" fill="none">
        {Array.from({ length: 9 }).map((_, r) =>
          Array.from({ length: 16 }).map((__, c) => {
            const x = 12 + c * 15.5;
            const y = 14 + r * 15.5;
            const land =
              (r > 1 && r < 6 && c > 1 && c < 6) ||
              (r > 0 && r < 4 && c > 6 && c < 11) ||
              (r > 3 && r < 8 && c > 7 && c < 10) ||
              (r > 1 && r < 5 && c > 10 && c < 15) ||
              (r > 5 && r < 8 && c > 12 && c < 15);
            return (
              <circle
                key={`${r}-${c}`}
                cx={x}
                cy={y}
                r="2"
                fill={land ? "rgba(125,211,252,0.55)" : "rgba(125,211,252,0.13)"}
              />
            );
          })
        )}
        <path className="mm-arc" d="M42 45 Q95 2 148 42" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" />
        <path
          className="mm-arc mm-arc-b"
          d="M148 42 Q196 8 234 62"
          stroke="#f97316"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          className="mm-arc mm-arc-c"
          d="M99 93 Q140 128 187 78"
          stroke="#38bdf8"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </svg>
      {PINS.map((p, i) => (
        <span
          key={i}
          className="mm-pin"
          style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${i * 0.3}s` }}
        >
          <i className="fa-solid fa-location-dot" />
        </span>
      ))}
      <span className="mm-chip mm-chip-b">
        <strong>12+</strong> markets served
      </span>
    </Panel>
  );
}

export function ResourcesMotion({ foot }: { foot: ReactNode }) {
  return (
    <Panel variant="resources" caption="Tools, guides and benchmarks to grow smarter." foot={foot}>
      <div className="mm-doc-stack">
        <span className="mm-doc mm-doc-a">
          <i className="fa-solid fa-book-open" />
          <small>Guides</small>
        </span>
        <span className="mm-doc mm-doc-b">
          <i className="fa-solid fa-calculator" />
          <small>Calculators</small>
        </span>
        <span className="mm-doc mm-doc-c">
          <i className="fa-solid fa-chart-column" />
          <small>Benchmarks</small>
        </span>
      </div>
      <svg className="mm-gauge" viewBox="0 0 120 70" fill="none">
        <path d="M10 62 A52 52 0 0 1 110 62" stroke="rgba(125,211,252,0.25)" strokeWidth="9" strokeLinecap="round" />
        <path
          className="mm-gauge-arc"
          d="M10 62 A52 52 0 0 1 110 62"
          stroke="#0ea5e9"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <line className="mm-needle" x1="60" y1="62" x2="60" y2="24" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
        <circle cx="60" cy="62" r="6" fill="#fff" />
      </svg>
      <ul className="mm-ticks">
        {["Checklists", "Templates", "Statistics"].map((t, i) => (
          <li key={t} style={{ animationDelay: `${0.4 + i * 0.3}s` }}>
            <svg viewBox="0 0 16 16" fill="none">
              <path className="mm-tick" d="M2.5 8.5 L6 12 L13.5 3.5" stroke="#34d399" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
