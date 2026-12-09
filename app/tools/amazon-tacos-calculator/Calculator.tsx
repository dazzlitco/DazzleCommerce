"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). pct(): toFixed(1)+"%", "—" when not finite.
// num(): toFixed(d), "—" when not finite.
// tacos=tot>0?sp/tot*100:NaN; acos=ar>0?sp/ar*100:NaN;
// org=(tot>0&&tot>=ar)?(tot-ar)/tot*100:NaN; prev=ptot>0?psp/ptot*100:NaN;
// chg=(finite tacos&&finite prev)?tacos-prev:NaN; be=mg>0?mg:NaN;
// profit=tot>0?tot*mg/100-sp:NaN.
// Change text: finite ? (chg>0?"+":"")+chg.toFixed(1)+" pp" : "—".
// Tile classes (live): TACoS tile "dzc-o key" + " warn" iff finite tacos
// && finite be && tacos>be. Change tile "dzc-o" + (finite chg ?
// (chg<0 ? " good" : (chg>0 ? " warn" : "")) : ""). Profit tile
// "dzc-o" + (finite profit ? (profit>0 ? " good" : " warn") : "").
// The other three tiles are always plain blue. Only the VALUE colour
// changes (warn #B45309, good #0D9668).
// NOTE: profit==0 -> warn (profit>0 is false); change==0 -> plain.
// NOTE: total sales 0/empty does NOT dash everything: TACoS, organic,
// change and contribution dash, but ACoS and break-even KEEP their
// values (acos needs only ad-attributed sales; break-even is the margin).
// NOTE: ad-attributed sales > total sales -> organic share dashes (the
// script returns NaN when tot<ar), which is what FAQ Q6 describes.
function money(v: number): string {
  if (!Number.isFinite(v)) return DASH;
  return v.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

function pct(v: number): string {
  if (!Number.isFinite(v)) return DASH;
  return v.toFixed(1) + "%";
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
  const [spend, setSpend] = useState("4200");
  const [adrev, setAdrev] = useState("16800");
  const [total, setTotal] = useState("52000");
  const [margin, setMargin] = useState("32");
  const [prevSpend, setPrevSpend] = useState("3600");
  const [prevTotal, setPrevTotal] = useState("41000");

  const out = useMemo(() => {
    const sp = toNum(spend);
    const ar = toNum(adrev);
    const tot = toNum(total);
    const mg = toNum(margin);
    const psp = toNum(prevSpend);
    const ptot = toNum(prevTotal);

    const tacos = tot > 0 ? (sp / tot) * 100 : NaN;
    const acos = ar > 0 ? (sp / ar) * 100 : NaN;
    const org =
      tot > 0 && tot >= ar ? ((tot - ar) / tot) * 100 : NaN;
    const prev = ptot > 0 ? (psp / ptot) * 100 : NaN;
    const chg =
      Number.isFinite(tacos) && Number.isFinite(prev)
        ? tacos - prev
        : NaN;
    const be = mg > 0 ? mg : NaN;
    const profit = tot > 0 ? (tot * mg) / 100 - sp : NaN;

    const tacosCls =
      Number.isFinite(tacos) && Number.isFinite(be) && tacos > be
        ? " warn"
        : "";
    const chgCls = Number.isFinite(chg)
      ? chg < 0
        ? " good"
        : chg > 0
          ? " warn"
          : ""
      : "";
    const profitCls = Number.isFinite(profit)
      ? profit > 0
        ? " good"
        : " warn"
      : "";

    return {
      tacos: pct(tacos),
      tacosCls,
      acos: pct(acos),
      org: pct(org),
      chg: Number.isFinite(chg)
        ? (chg > 0 ? "+" : "") + num(chg, 1) + " pp"
        : DASH,
      chgCls,
      be: pct(be),
      profit: money(profit),
      profitCls,
    };
  }, [spend, adrev, total, margin, prevSpend, prevTotal]);

  return (
    <div className="tta-tool">
      <div className="tta-grid">
        <div className="tta-f">
          <label htmlFor="ta_spend">Advertising spend</label>
          <span className="tta-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ta_spend"
              value={spend}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setSpend(e.target.value)}
            />
          </span>
          <span className="tta-hint">
            All Amazon ad spend in the period — Sponsored Products, Brands
            and Display together.
          </span>
        </div>
        <div className="tta-f">
          <label htmlFor="ta_adrev">Ad-attributed sales</label>
          <span className="tta-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ta_adrev"
              value={adrev}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setAdrev(e.target.value)}
            />
          </span>
          <span className="tta-hint">
            Sales Amazon credits to those campaigns in the same window.
          </span>
        </div>
        <div className="tta-f">
          <label htmlFor="ta_total">Total sales</label>
          <span className="tta-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ta_total"
              value={total}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setTotal(e.target.value)}
            />
          </span>
          <span className="tta-hint">
            Everything the account sold in the period, advertised and
            organic.
          </span>
        </div>
        <div className="tta-f">
          <label htmlFor="ta_margin">Contribution margin before ads</label>
          <span className="tta-ip">
            <input
              type="number"
              inputMode="decimal"
              id="ta_margin"
              value={margin}
              step={0.5}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setMargin(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tta-hint">
            After cost of goods, referral fee and FBA — but before any
            advertising.
          </span>
        </div>
        <div className="tta-f">
          <label htmlFor="ta_prevspend">Ad spend, previous period</label>
          <span className="tta-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ta_prevspend"
              value={prevSpend}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setPrevSpend(e.target.value)}
            />
          </span>
          <span className="tta-hint">
            The same measure one period back, for the trend.
          </span>
        </div>
        <div className="tta-f">
          <label htmlFor="ta_prevtotal">Total sales, previous period</label>
          <span className="tta-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ta_prevtotal"
              value={prevTotal}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setPrevTotal(e.target.value)}
            />
          </span>
          <span className="tta-hint">
            Total sales one period back, over the same number of days.
          </span>
        </div>
      </div>
      <div className="tta-out">
        <div className={`tta-o key${out.tacosCls}`}>
          <span className="tta-lb">TACoS</span>
          <b id="ta_out_tacos">{out.tacos}</b>
          <span className="tta-sb">
            Ad spend ÷ total sales. Amber once it passes break-even.
          </span>
        </div>
        <div className="tta-o">
          <span className="tta-lb">ACoS</span>
          <b id="ta_out_acos">{out.acos}</b>
          <span className="tta-sb">
            Ad spend ÷ ad-attributed sales.
          </span>
        </div>
        <div className="tta-o">
          <span className="tta-lb">Organic share of sales</span>
          <b id="ta_out_organic">{out.org}</b>
          <span className="tta-sb">
            Sales advertising was not credited with.
          </span>
        </div>
        <div className={`tta-o${out.chgCls}`}>
          <span className="tta-lb">Change vs last period</span>
          <b id="ta_out_change">{out.chg}</b>
          <span className="tta-sb">
            In percentage points. Green when TACoS is falling.
          </span>
        </div>
        <div className="tta-o">
          <span className="tta-lb">Break-even TACoS</span>
          <b id="ta_out_break">{out.be}</b>
          <span className="tta-sb">
            Your contribution margin. Spend past it and the account loses
            money.
          </span>
        </div>
        <div className={`tta-o${out.profitCls}`}>
          <span className="tta-lb">Contribution after ads</span>
          <b id="ta_out_profit">{out.profit}</b>
          <span className="tta-sb">
            Total sales × margin, less every advertising dollar.
          </span>
        </div>
      </div>
      <p className="tta-note">
        TACoS = advertising spend ÷ <strong>total</strong> sales × 100.
        ACoS uses only the sales advertising was credited with, which is
        why ACoS is always the larger of the two and why it can look
        healthy while the account is going backwards. Break-even TACoS is
        simply your contribution margin: once total ad spend exceeds the
        total contribution those sales produced, the account is buying
        revenue at a loss regardless of what any individual campaign
        reports.
      </p>
    </div>
  );
}
