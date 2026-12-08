"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML, post-2187).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). num(): toFixed(d), "—" when not finite.
// paidRev=tgt*sh; orders=aov>0?paidRev/aov:NaN;
// clicks=(cvr>0&&isFinite(orders))?orders/cvr:NaN;
// budget=(isFinite(clicks)&&cpc>0)?clicks*cpc:NaN;
// daily=isFinite(budget)?budget/30:NaN;
// cpa=(orders>0&&isFinite(budget))?budget/orders:NaN;
// roas=budget>0?paidRev/budget:NaN; be=mg>0?1/mg:NaN;
// profit=isFinite(budget)?paidRev*mg-budget:NaN.
// Tile classes (live): budget "dzc-o key" + " warn" iff profit<0; ROAS
// "dzc-o" + " good" iff roas>=be, " warn" iff roas<be (both finite);
// profit "dzc-o" + " good" iff profit>=0, " warn" iff profit<0 (finite);
// daily, CPO and break-even tiles never get a class.
// NOTE (walkthrough error, corrected from the live script): emptying
// Revenue target does NOT dash five outputs. paidRev=0 -> orders=0 ->
// clicks=0 -> budget=$0, daily=$0, CPO "—", ROAS "—", break-even stays,
// contribution=$0. Only conversion rate 0 (or AOV 0) dashes five outputs.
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
  const [target, setTarget] = useState("120000");
  const [share, setShare] = useState("45");
  const [aov, setAov] = useState("85");
  const [cvr, setCvr] = useState("3.2");
  const [cpc, setCpc] = useState("0.85");
  const [margin, setMargin] = useState("38");

  const out = useMemo(() => {
    const tgt = toNum(target);
    const sh = toNum(share) / 100;
    const av = toNum(aov);
    const cv = toNum(cvr) / 100;
    const cp = toNum(cpc);
    const mg = toNum(margin) / 100;

    const paidRev = tgt * sh;
    const orders = av > 0 ? paidRev / av : NaN;
    const clicks = cv > 0 && Number.isFinite(orders) ? orders / cv : NaN;
    const budget = Number.isFinite(clicks) && cp > 0 ? clicks * cp : NaN;
    const daily = Number.isFinite(budget) ? budget / 30 : NaN;
    const cpa =
      orders > 0 && Number.isFinite(budget) ? budget / orders : NaN;
    const roas = budget > 0 ? paidRev / budget : NaN;
    const be = mg > 0 ? 1 / mg : NaN;
    const profit = Number.isFinite(budget) ? paidRev * mg - budget : NaN;

    const budgetCls =
      Number.isFinite(profit) && profit < 0 ? " warn" : "";
    const roasCls =
      Number.isFinite(roas) && Number.isFinite(be)
        ? roas >= be
          ? " good"
          : " warn"
        : "";
    const profitCls = Number.isFinite(profit)
      ? profit >= 0
        ? " good"
        : " warn"
      : "";

    return {
      budget: money(budget),
      budgetCls,
      daily: money(daily),
      cpa: money(cpa),
      roas: Number.isFinite(roas) ? num(roas, 2) + "x" : DASH,
      roasCls,
      be: Number.isFinite(be) ? num(be, 2) + "x" : DASH,
      profit: money(profit),
      profitCls,
    };
  }, [target, share, aov, cvr, cpc, margin]);

  return (
    <div className="tpb-tool">
      <div className="tpb-grid">
        <div className="tpb-f">
          <label htmlFor="pb_target">Revenue target for the period</label>
          <span className="tpb-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="pb_target"
              value={target}
              step={1000}
              min={0}
              className="pre"
              onChange={(e) => setTarget(e.target.value)}
            />
          </span>
          <span className="tpb-hint">
            Total online revenue the period has to produce, all channels
            together.
          </span>
        </div>
        <div className="tpb-f">
          <label htmlFor="pb_share">Share coming from paid</label>
          <span className="tpb-ip">
            <input
              type="number"
              inputMode="decimal"
              id="pb_share"
              value={share}
              step={5}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setShare(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tpb-hint">
            How much of that target paid media is expected to carry.
          </span>
        </div>
        <div className="tpb-f">
          <label htmlFor="pb_aov">Average order value</label>
          <span className="tpb-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="pb_aov"
              value={aov}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setAov(e.target.value)}
            />
          </span>
          <span className="tpb-hint">
            Revenue divided by orders on paid traffic, which is often lower
            than the site average.
          </span>
        </div>
        <div className="tpb-f">
          <label htmlFor="pb_cvr">Conversion rate on paid traffic</label>
          <span className="tpb-ip">
            <input
              type="number"
              inputMode="decimal"
              id="pb_cvr"
              value={cvr}
              step={0.1}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setCvr(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tpb-hint">
            Orders divided by paid sessions. Use last quarter, not your best
            month.
          </span>
        </div>
        <div className="tpb-f">
          <label htmlFor="pb_cpc">Average cost per click</label>
          <span className="tpb-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="pb_cpc"
              value={cpc}
              step={0.05}
              min={0}
              className="pre"
              onChange={(e) => setCpc(e.target.value)}
            />
          </span>
          <span className="tpb-hint">
            Blended across the campaigns that would carry this budget.
          </span>
        </div>
        <div className="tpb-f">
          <label htmlFor="pb_margin">Contribution margin</label>
          <span className="tpb-ip">
            <input
              type="number"
              inputMode="decimal"
              id="pb_margin"
              value={margin}
              step={1}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setMargin(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tpb-hint">
            After cost of goods, fees and delivery, before advertising.
          </span>
        </div>
      </div>
      <div className="tpb-out">
        <div className={`tpb-o key${out.budgetCls}`}>
          <span className="tpb-lb">Budget for the period</span>
          <b id="pb_out_budget">{out.budget}</b>
          <span className="tpb-sb">
            What the paid share of the target costs to deliver.
          </span>
        </div>
        <div className="tpb-o">
          <span className="tpb-lb">Daily budget</span>
          <b id="pb_out_daily">{out.daily}</b>
          <span className="tpb-sb">
            Across a thirty-day month, before any pacing.
          </span>
        </div>
        <div className="tpb-o">
          <span className="tpb-lb">Cost per order</span>
          <b id="pb_out_cpa">{out.cpa}</b>
          <span className="tpb-sb">
            Cost per click divided by conversion rate.
          </span>
        </div>
        <div className={`tpb-o${out.roasCls}`}>
          <span className="tpb-lb">ROAS this plan implies</span>
          <b id="pb_out_roas">{out.roas}</b>
          <span className="tpb-sb">
            Green when it clears break-even, amber when it does not.
          </span>
        </div>
        <div className="tpb-o">
          <span className="tpb-lb">Break-even ROAS to beat</span>
          <b id="pb_out_break">{out.be}</b>
          <span className="tpb-sb">
            One divided by your contribution margin.
          </span>
        </div>
        <div className={`tpb-o${out.profitCls}`}>
          <span className="tpb-lb">Contribution after ad spend</span>
          <b id="pb_out_profit">{out.profit}</b>
          <span className="tpb-sb">
            What the plan leaves once the media is paid for.
          </span>
        </div>
      </div>
      <p className="tpb-note">
        Paid revenue is the target times the paid share. Divide by average
        order value for the orders required, divide again by the conversion
        rate for the clicks, and multiply by cost per click for the budget —
        at the defaults that is 635 orders, 19,853 clicks and $16,875. Cost
        per order simplifies to cost per click divided by conversion rate, so
        it moves on those two alone. The figure this calculator cannot give
        you is whether the auctions will actually deliver that many clicks at
        that price: past a certain volume the cost per click rises, and the
        honest way to find that ceiling is to walk the budget up and watch
        it.
      </p>
    </div>
  );
}
