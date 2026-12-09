"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). pct(): toFixed(1)+"%", "—" when not finite.
// num(): toFixed(d), "—" when not finite.
// unitCost=cost+var; c0=price-unitCost; newPrice=price*(1-disc/100);
// c1=newPrice-unitCost; m0=price>0?c0/price*100:NaN;
// m1=newPrice>0?c1/newPrice*100:NaN; lost=m0-m1 (both finite);
// extra=(c0>0&&c1>0)?(c0/c1-1)*100:NaN;
// newUnits=units*(1+up/100); delta=price>0?newUnits*c1-units*c0:NaN;
// maxDisc=(price>0&&c0>0&&up>=0)?(1-(c0/(1+up/100)+unitCost)/price)*100:NaN.
// Tile classes (live): margin tile "dzc-o key" + " warn" iff c1<0
// (c1 is a plain number, never NaN — so at price 0/empty the margin dash
// renders AMBER); result tile "dzc-o" + " good" iff delta>=0 else " warn"
// (finite only); deepest tile "dzc-o" + " good" iff maxDisc>=disc else
// " warn" (finite only). The other three tiles are always plain blue.
// NOTE: price 0/empty does NOT dash everything. Contribution KEEPS -$33
// (0*0.8-27-6); only margin, margin points, extra, profit change and
// deepest dash. NOTE: price-only 60->100 leaves profit change UNCHANGED
// at -$4,125 — the delta formula is newUnits*c1-units*c0 and newUnits
// does not depend on price, so the change is real, not a misread.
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
  const [price, setPrice] = useState("60");
  const [cost, setCost] = useState("27");
  const [variable, setVariable] = useState("6");
  const [disc, setDisc] = useState("20");
  const [units, setUnits] = useState("500");
  const [uplift, setUplift] = useState("25");

  const out = useMemo(() => {
    const p = toNum(price);
    const c = toNum(cost);
    const v = toNum(variable);
    const d = toNum(disc);
    const u = toNum(units);
    const up = toNum(uplift);

    const unitCost = c + v;
    const c0 = p - unitCost;
    const newPrice = p * (1 - d / 100);
    const c1 = newPrice - unitCost;
    const m0 = p > 0 ? (c0 / p) * 100 : NaN;
    const m1 = newPrice > 0 ? (c1 / newPrice) * 100 : NaN;
    const lost =
      Number.isFinite(m0) && Number.isFinite(m1) ? m0 - m1 : NaN;
    const extra = c0 > 0 && c1 > 0 ? (c0 / c1 - 1) * 100 : NaN;
    const newUnits = u * (1 + up / 100);
    const delta = p > 0 ? newUnits * c1 - u * c0 : NaN;
    const maxDisc =
      p > 0 && c0 > 0 && up >= 0
        ? (1 - (c0 / (1 + up / 100) + unitCost) / p) * 100
        : NaN;

    const marginCls = c1 < 0 ? " warn" : "";
    const resultCls = Number.isFinite(delta)
      ? delta >= 0
        ? " good"
        : " warn"
      : "";
    const maxDiscCls = Number.isFinite(maxDisc)
      ? maxDisc >= d
        ? " good"
        : " warn"
      : "";

    return {
      margin: pct(m1),
      marginCls,
      contrib: money(c1),
      lost: Number.isFinite(lost) ? num(lost, 1) + " pp" : DASH,
      extra: Number.isFinite(extra) ? "+" + num(extra, 1) + "%" : DASH,
      result: money(delta),
      resultCls,
      maxDisc: pct(maxDisc),
      maxDiscCls,
    };
  }, [price, cost, variable, disc, units, uplift]);

  return (
    <div className="tdp-tool">
      <div className="tdp-grid">
        <div className="tdp-f">
          <label htmlFor="dp_price">Normal selling price</label>
          <span className="tdp-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="dp_price"
              value={price}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setPrice(e.target.value)}
            />
          </span>
          <span className="tdp-hint">
            The price before any discount, excluding tax.
          </span>
        </div>
        <div className="tdp-f">
          <label htmlFor="dp_cost">Landed cost of goods</label>
          <span className="tdp-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="dp_cost"
              value={cost}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setCost(e.target.value)}
            />
          </span>
          <span className="tdp-hint">
            Unit cost including freight and duty into your warehouse.
          </span>
        </div>
        <div className="tdp-f">
          <label htmlFor="dp_var">Other variable cost per unit</label>
          <span className="tdp-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="dp_var"
              value={variable}
              step={0.5}
              min={0}
              className="pre"
              onChange={(e) => setVariable(e.target.value)}
            />
          </span>
          <span className="tdp-hint">
            Payment and channel fees, pick, pack and delivery. Anything that
            scales per order.
          </span>
        </div>
        <div className="tdp-f">
          <label htmlFor="dp_disc">Discount</label>
          <span className="tdp-ip">
            <input
              type="number"
              inputMode="decimal"
              id="dp_disc"
              value={disc}
              step={1}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setDisc(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tdp-hint">
            The reduction off the normal price you are considering.
          </span>
        </div>
        <div className="tdp-f">
          <label htmlFor="dp_units">Units sold at full price</label>
          <span className="tdp-ip">
            <input
              type="number"
              inputMode="decimal"
              id="dp_units"
              value={units}
              step={10}
              min={0}
              className="plain"
              onChange={(e) => setUnits(e.target.value)}
            />
          </span>
          <span className="tdp-hint">
            What this product normally sells in the period the promotion
            would run.
          </span>
        </div>
        <div className="tdp-f">
          <label htmlFor="dp_uplift">Expected uplift in units</label>
          <span className="tdp-ip">
            <input
              type="number"
              inputMode="decimal"
              id="dp_uplift"
              value={uplift}
              step={5}
              min={0}
              className="sfx"
              onChange={(e) => setUplift(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tdp-hint">
            How much more volume you honestly expect the discount to bring.
          </span>
        </div>
      </div>
      <div className="tdp-out">
        <div className={`tdp-o key${out.marginCls}`}>
          <span className="tdp-lb">Margin after discount</span>
          <b id="dp_out_margin">{out.margin}</b>
          <span className="tdp-sb">
            Contribution margin on the discounted price.
          </span>
        </div>
        <div className="tdp-o">
          <span className="tdp-lb">Contribution per unit</span>
          <b id="dp_out_contrib">{out.contrib}</b>
          <span className="tdp-sb">
            What each discounted sale actually leaves behind.
          </span>
        </div>
        <div className="tdp-o">
          <span className="tdp-lb">Margin points given up</span>
          <b id="dp_out_lost">{out.lost}</b>
          <span className="tdp-sb">
            The gap between full-price and discounted margin.
          </span>
        </div>
        <div className="tdp-o">
          <span className="tdp-lb">Extra units to stand still</span>
          <b id="dp_out_extra">{out.extra}</b>
          <span className="tdp-sb">
            The volume lift needed just to match full-price profit.
          </span>
        </div>
        <div className={`tdp-o${out.resultCls}`}>
          <span className="tdp-lb">Profit change at your uplift</span>
          <b id="dp_out_result">{out.result}</b>
          <span className="tdp-sb">
            What the promotion adds or costs at the uplift you entered.
          </span>
        </div>
        <div className={`tdp-o${out.maxDiscCls}`}>
          <span className="tdp-lb">Deepest discount your uplift supports</span>
          <b id="dp_out_maxdisc">{out.maxDisc}</b>
          <span className="tdp-sb">
            Green when it is at or above the discount you are planning.
          </span>
        </div>
      </div>
      <p className="tdp-note">
        Contribution per unit is price minus landed cost minus variable
        cost. A discount comes off the price but none of the costs, so it
        lands entirely on contribution — which is why a 20% discount on a
        45% margin removes roughly a third of the profit per unit.{" "}
        <strong>Extra units to stand still</strong> is full-price
        contribution divided by discounted contribution, less one.{" "}
        <strong>Deepest discount your uplift supports</strong> solves the
        same equation backwards: the discount at which your expected extra
        volume exactly replaces the margin given away. Fixed promotion costs
        and any cannibalisation of customers who would have paid full price
        are not included — both make the real answer worse.
      </p>
    </div>
  );
}
