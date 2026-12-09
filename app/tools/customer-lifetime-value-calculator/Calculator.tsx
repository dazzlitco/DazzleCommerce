"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). num(): toFixed(d), "—" when not finite.
// perYear=aov*(cm/100)*freq; ltv=perYear*yrs;
// pv=(d>0&&yrs>0)?perYear*(1-(1+d)^-yrs)/d:ltv;
// ratio=cac>0?ltv/cac:NaN; months=perYear>0?cac/(perYear/12):NaN;
// lifeOrders=freq*yrs.
// Tile classes (live): ratio tile "dzc-o key" + " warn" iff finite ratio
// && ratio<=1. Present-value tile "dzc-o" + " warn" iff finite pv &&
// cac>0 && pv<cac. The other four tiles are always plain blue. Only the
// VALUE colour changes (warn #B45309, good #0D9668 — no good class is
// ever applied on this page; the script has no "good" branch).
// NOTE: AOV 0/empty -> perYear 0, so $0 / $0 / $0 / 0.00 / "—" (months)
// / 4.75; ratio 0.00 and PV $0 both turn amber (ratio<=1, pv<cac).
// NOTE: ratio divides the UNDISCOUNTED lifetime figure (the convention);
// the present-value tile is a separate, discounted figure.
function money(v: number): string {
  if (!Number.isFinite(v)) return DASH;
  return v.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

function num(v: number, dp: number): string {
  if (!Number.isFinite(v)) return DASH;
  return v.toFixed(dp);
}

function toNum(s: string): number {
  const v = parseFloat(s);
  return Number.isNaN(v) ? 0 : v;
}

export default function Calculator() {
  const [aov, setAov] = useState("80");
  const [margin, setMargin] = useState("32");
  const [freq, setFreq] = useState("1.9");
  const [yrs, setYrs] = useState("2.5");
  const [cac, setCac] = useState("43");
  const [disc, setDisc] = useState("10");

  const out = useMemo(() => {
    const a = toNum(aov);
    const cm = toNum(margin);
    const f = toNum(freq);
    const y = toNum(yrs);
    const c = toNum(cac);
    const d = toNum(disc) / 100;

    const perYear = a * (cm / 100) * f;
    const ltv = perYear * y;
    const pv = d > 0 && y > 0 ? (perYear * (1 - Math.pow(1 + d, -y))) / d : ltv;
    const ratio = c > 0 ? ltv / c : NaN;
    const months = perYear > 0 ? c / (perYear / 12) : NaN;
    const lifeOrders = f * y;

    const ratioCls =
      Number.isFinite(ratio) && ratio <= 1 ? " warn" : "";
    const pvCls =
      Number.isFinite(pv) && c > 0 && pv < c ? " warn" : "";

    return {
      perYear: money(perYear),
      ltv: money(ltv),
      pv: money(pv),
      pvCls,
      ratio: num(ratio, 2),
      ratioCls,
      months: num(months, 1),
      lifeOrders: num(lifeOrders, 2),
    };
  }, [aov, margin, freq, yrs, cac, disc]);

  return (
    <div className="tcl-tool">
      <div className="tcl-grid">
        <div className="tcl-f">
          <label htmlFor="tv_aov">Average order value</label>
          <span className="tcl-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tv_aov"
              value={aov}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setAov(e.target.value)}
            />
          </span>
          <span className="tcl-hint">
            Typical order total, excluding tax and delivery charged to the
            customer.
          </span>
        </div>
        <div className="tcl-f">
          <label htmlFor="tv_cm">Contribution margin</label>
          <span className="tcl-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tv_cm"
              value={margin}
              step={0.5}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setMargin(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tcl-hint">
            After goods, fees, delivery and returns. Using gross margin
            here inflates everything below.
          </span>
        </div>
        <div className="tcl-f">
          <label htmlFor="tv_freq">Orders per year</label>
          <span className="tcl-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tv_freq"
              value={freq}
              step={0.1}
              min={0}
              className="plain"
              onChange={(e) => setFreq(e.target.value)}
            />
          </span>
          <span className="tcl-hint">
            Average purchases per active customer per year, from your own
            order data.
          </span>
        </div>
        <div className="tcl-f">
          <label htmlFor="tv_yrs">Customer lifespan</label>
          <span className="tcl-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tv_yrs"
              value={yrs}
              step={0.1}
              min={0}
              className="sfx"
              onChange={(e) => setYrs(e.target.value)}
            />
            <i className="sfx">yr</i>
          </span>
          <span className="tcl-hint">
            How long a customer keeps buying. Measure it; do not assume
            five years.
          </span>
        </div>
        <div className="tcl-f">
          <label htmlFor="tv_cac">Customer acquisition cost</label>
          <span className="tcl-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tv_cac"
              value={cac}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setCac(e.target.value)}
            />
          </span>
          <span className="tcl-hint">
            Blended CAC, ideally. The CAC calculator works it out if you
            do not have it.
          </span>
        </div>
        <div className="tcl-f">
          <label htmlFor="tv_disc">Annual discount rate</label>
          <span className="tcl-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tv_disc"
              value={disc}
              step={0.5}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setDisc(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tcl-hint">
            What money is worth to you over time. Set to zero to skip
            discounting.
          </span>
        </div>
      </div>
      <div className="tcl-out">
        <div className="tcl-o">
          <span className="tcl-lb">Contribution per year</span>
          <b id="tv_out_year">{out.perYear}</b>
          <span className="tcl-sb">
            Order value × margin × orders per year
          </span>
        </div>
        <div className="tcl-o">
          <span className="tcl-lb">Lifetime contribution</span>
          <b id="tv_out_ltv">{out.ltv}</b>
          <span className="tcl-sb">Across the full lifespan, undiscounted</span>
        </div>
        <div className={`tcl-o${out.pvCls}`}>
          <span className="tcl-lb">Present value today</span>
          <b id="tv_out_pv">{out.pv}</b>
          <span className="tcl-sb">
            The same stream, discounted at the rate above
          </span>
        </div>
        <div className={`tcl-o key${out.ratioCls}`}>
          <span className="tcl-lb">LTV to CAC ratio</span>
          <b id="tv_out_ratio">{out.ratio}</b>
          <span className="tcl-sb">
            Lifetime contribution divided by acquisition cost
          </span>
        </div>
        <div className="tcl-o">
          <span className="tcl-lb">Months to pay back CAC</span>
          <b id="tv_out_months">{out.months}</b>
          <span className="tcl-sb">How long the acquisition money is tied up</span>
        </div>
        <div className="tcl-o">
          <span className="tcl-lb">Orders per customer, lifetime</span>
          <b id="tv_out_orders">{out.lifeOrders}</b>
          <span className="tcl-sb">Orders per year × lifespan</span>
        </div>
      </div>
      <p className="tcl-note">
        <strong>Formula:</strong> contribution per year = order value ×
        contribution margin × orders per year. Lifetime contribution = that
        figure × lifespan. Present value discounts the same stream as an
        annuity: contribution per year × (1 − (1 + rate)
        <sup>−years</sup>) ÷ rate. The ratio uses the undiscounted
        lifetime figure, which is the convention; the present value tile is
        there so you can see what the convention costs you. Nothing is sent
        anywhere — this runs entirely in your browser.
      </p>
    </div>
  );
}
