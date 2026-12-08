"use client";

import { useState } from "react";

// Port of the live calculator script (inline in the served HTML, elementor
// page 2195, .dzc widget). Fully live — no calculate button, no validation:
// outputs recalculate on every input/change, and an empty or zero monthly
// sessions silently produces em dashes. All formulas, strings, steps and
// class toggles are taken from that script verbatim.
//
// money() is toLocaleString USD with 0 fraction digits (— if not finite);
// orders use num(orders,0); revenue per session is "$"+num(rps,2).
// The live script's pct() is defined but never called by any output, so it
// is not reproduced here. Colour logic, from the script: only the
// "Revenue over the projection" tile and the "Contribution over the
// projection" tile get class toggles — total gets "good" when finite,
// contribution gets "good" when > 0 and "warn" when <= 0 (and finite).
// The other four tiles never change class.

const DASH = String.fromCharCode(8212);

function g(v: string): number {
  const n = parseFloat(v);
  return isFinite(n) ? n : 0;
}

function money(n: number): string {
  if (!isFinite(n)) return DASH;
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

function num(n: number, d?: number): string {
  return n.toFixed(d === undefined ? 2 : d);
}

const FIELDS: {
  id: string;
  label: string;
  hint: string;
  step: number;
  min: number;
  max?: number;
  def: string;
  affix: string | null;
}[] = [
  {
    id: "rv_sessions",
    label: "Monthly sessions",
    hint: "All traffic to the store in a month, every channel and device.",
    step: 1000,
    min: 0,
    def: "45000",
    affix: null,
  },
  {
    id: "rv_cvr",
    label: "Conversion rate",
    hint: "Orders divided by sessions. Use a full recent quarter, not your best month.",
    step: 0.1,
    min: 0,
    max: 100,
    def: "2.2",
    affix: "%",
  },
  {
    id: "rv_aov",
    label: "Average order value",
    hint: "Merchandise revenue divided by orders, net of discounts and returns.",
    step: 1,
    min: 0,
    def: "82",
    affix: "$",
  },
  {
    id: "rv_growth",
    label: "Monthly growth",
    hint: "Compound month on month. Three per cent is roughly 43% over a year.",
    step: 0.5,
    min: 0,
    def: "3",
    affix: "%",
  },
  {
    id: "rv_months",
    label: "Months to project",
    hint: "How far ahead to run the forecast, counting this month as the first.",
    step: 1,
    min: 1,
    def: "12",
    affix: "mo",
  },
  {
    id: "rv_margin",
    label: "Contribution margin",
    hint: "After cost of goods, fees and delivery, before marketing.",
    step: 1,
    min: 0,
    max: 100,
    def: "36",
    affix: "%",
  },
];

export default function Calculator() {
  const [sessions, setSessions] = useState("45000");
  const [cvr, setCvr] = useState("2.2");
  const [aov, setAov] = useState("82");
  const [growth, setGrowth] = useState("3");
  const [months, setMonths] = useState("12");
  const [margin, setMargin] = useState("36");

  const values: Record<string, string> = {
    rv_sessions: sessions,
    rv_cvr: cvr,
    rv_aov: aov,
    rv_growth: growth,
    rv_months: months,
    rv_margin: margin,
  };
  const setters: Record<string, (v: string) => void> = {
    rv_sessions: setSessions,
    rv_cvr: setCvr,
    rv_aov: setAov,
    rv_growth: setGrowth,
    rv_months: setMonths,
    rv_margin: setMargin,
  };

  const ses = g(sessions);
  const cv = g(cvr) / 100;
  const av = g(aov);
  const gr = g(growth) / 100;
  const mo = g(months);
  const mg = g(margin) / 100;

  const orders = ses > 0 && cv > 0 ? ses * cv : NaN;
  const month = isFinite(orders) ? orders * av : NaN;
  const rps = ses > 0 && isFinite(month) ? month / ses : NaN;
  const n = mo > 0 ? Math.floor(mo) : NaN;
  let total = NaN;
  if (isFinite(month) && isFinite(n)) {
    total = gr === 0 ? month * n : (month * (Math.pow(1 + gr, n) - 1)) / gr;
  }
  const exitM =
    isFinite(month) && isFinite(n) ? month * Math.pow(1 + gr, n - 1) : NaN;
  const contrib = isFinite(total) ? total * mg : NaN;

  const totalCls = "trv-o" + (isFinite(total) ? " good" : "");
  const contribCls =
    "trv-o" +
    (isFinite(contrib) ? (contrib > 0 ? " good" : " warn") : "");

  return (
    <div className="trv-tool">
      <div className="trv-grid">
        {FIELDS.map((fld) => (
          <div className="trv-f" key={fld.id}>
            <label htmlFor={fld.id}>{fld.label}</label>
            <span className="trv-ip">
              {fld.affix === "$" ? (
                <>
                  <i>$</i>
                  <input
                    className="pre"
                    id={fld.id}
                    inputMode="decimal"
                    min={fld.min}
                    {...(fld.max !== undefined ? { max: fld.max } : {})}
                    step={fld.step}
                    type="number"
                    value={values[fld.id]}
                    onChange={(e) => setters[fld.id](e.target.value)}
                  />
                </>
              ) : fld.affix ? (
                <>
                  <input
                    className="sfx"
                    id={fld.id}
                    inputMode="decimal"
                    min={fld.min}
                    {...(fld.max !== undefined ? { max: fld.max } : {})}
                    step={fld.step}
                    type="number"
                    value={values[fld.id]}
                    onChange={(e) => setters[fld.id](e.target.value)}
                  />
                  <i className="sfx">{fld.affix}</i>
                </>
              ) : (
                <input
                  id={fld.id}
                  inputMode="decimal"
                  min={fld.min}
                  step={fld.step}
                  type="number"
                  value={values[fld.id]}
                  onChange={(e) => setters[fld.id](e.target.value)}
                />
              )}
            </span>
            <span className="trv-hint">{fld.hint}</span>
          </div>
        ))}
      </div>
      <div className="trv-out">
        <div className="trv-o key">
          <span className="trv-lb">Revenue this month</span>
          <b>{money(month)}</b>
          <span className="trv-sb">
            Sessions × conversion rate × order value.
          </span>
        </div>
        <div className="trv-o">
          <span className="trv-lb">Orders this month</span>
          <b>{isFinite(orders) ? num(orders, 0) : DASH}</b>
          <span className="trv-sb">
            The volume the rest of the business has to fulfil.
          </span>
        </div>
        <div className="trv-o">
          <span className="trv-lb">Revenue per session</span>
          <b>{isFinite(rps) ? "$" + num(rps, 2) : DASH}</b>
          <span className="trv-sb">
            What one visit is worth. The number to judge traffic buys
            against.
          </span>
        </div>
        <div className={totalCls}>
          <span className="trv-lb">Revenue over the projection</span>
          <b>{money(total)}</b>
          <span className="trv-sb">
            Every month in the horizon, compounded at your growth rate.
          </span>
        </div>
        <div className="trv-o">
          <span className="trv-lb">Revenue in the final month</span>
          <b>{money(exitM)}</b>
          <span className="trv-sb">
            The run rate you would be leaving the period on.
          </span>
        </div>
        <div className={contribCls}>
          <span className="trv-lb">Contribution over the projection</span>
          <b>{money(contrib)}</b>
          <span className="trv-sb">
            What the forecast leaves before marketing and overheads.
          </span>
        </div>
      </div>
      <p className="trv-note">
        Revenue = sessions × conversion rate × average order value. The
        projection compounds that first month at your growth rate and sums
        the series: month × ((1 + g)<sup>n</sup> − 1) ÷ g, or simply month ×
        n when growth is zero. <strong>Revenue per session</strong> is
        conversion rate × order value, which is the cleanest way to judge
        whether a traffic source is worth its cost — if a channel costs more
        per click than a session is worth, no amount of volume fixes it. Two
        things this deliberately does not model: seasonality, which can swing
        a single month by more than a year of compound growth, and the fact
        that traffic bought at scale usually converts worse than the traffic
        you have now.
      </p>
    </div>
  );
}
