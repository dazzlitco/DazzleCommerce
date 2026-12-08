"use client";

import { useState } from "react";

// Port of the live calculator script (inline in the served HTML, elementor
// page 2203, widget ba6e7b4). Fully live — no calculate button, no
// validation: outputs recalculate on every input/change, and an empty or
// zero AOV silently produces em dashes. All formulas, strings, limits and
// class toggles are taken from that script verbatim.
//
// Deterministic break-even revenue at the defaults is $8,048:
// breakRev = fixed / (contrib / aov) = 2400 / (17.594 / 59) ≈ 8048.198,
// money() rounds to 0 fraction digits. The walkthrough's first-load $8,049
// and the FAQ's "about $8,050" are live's own loose wording; the FAQ copy is
// reproduced verbatim and the tool uses the JS-determined $8,048.
// The second case's margin is 40.85% exactly, but toFixed(1) on the
// float gives "40.8" — the live display rule, reproduced by using the same
// toFixed(1) call. Revenue to break even there is $4,406, computed from the
// UNROUNDED order count (1800 / 32.68 ≈ 55.08 × 80), not 56 × 80.

const DASH = String.fromCharCode(8212);

function g(v: string): number {
  const n = parseFloat(v);
  return isFinite(n) ? n : 0;
}

function money(n: number): string {
  return n.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

function pct(n: number): string {
  return n.toFixed(1) + "%";
}

function num(n: number, d?: number): string {
  return n.toFixed(d === undefined ? 2 : d);
}

function m2(v: number): string {
  return v < 0 ? "-$" + num(-v, 2) : "$" + num(v, 2);
}

const FIELDS = [
  {
    id: "sp_aov",
    label: "Average order value",
    hint: "Merchandise revenue divided by orders, net of discounts and returns.",
    step: 1,
    def: "59",
    affix: "$",
  },
  {
    id: "sp_cost",
    label: "Cost of goods per order",
    hint: "Landed cost of everything in a typical basket, including freight in.",
    step: 0.5,
    def: "21",
    affix: "$",
  },
  {
    id: "sp_rate",
    label: "Effective payment rate",
    hint: "All in, including any fixed fee. 2.9% + 30¢ on a $59 order works out at about 3.4%.",
    step: 0.1,
    def: "3.4",
    affix: "%",
  },
  {
    id: "sp_fulfil",
    label: "Fulfilment per order",
    hint: "Pick, pack, packaging and the delivery you pay for after any customer contribution.",
    step: 0.25,
    def: "6.40",
    affix: "$",
  },
  {
    id: "sp_ads",
    label: "Marketing per order",
    hint: "Total marketing spend divided by total orders, not just paid-attributed ones.",
    step: 0.5,
    def: "12",
    affix: "$",
  },
  {
    id: "sp_fixed",
    label: "Fixed costs per month",
    hint: "Shopify plan, every app subscription, themes, tools and any retained people.",
    step: 100,
    def: "2400",
    affix: "$",
  },
] as const;

export default function Calculator() {
  const [aov, setAov] = useState("59");
  const [cost, setCost] = useState("21");
  const [rate, setRate] = useState("3.4");
  const [fulfil, setFulfil] = useState("6.40");
  const [ads, setAds] = useState("12");
  const [fixed, setFixed] = useState("2400");

  const values: Record<string, string> = {
    sp_aov: aov,
    sp_cost: cost,
    sp_rate: rate,
    sp_fulfil: fulfil,
    sp_ads: ads,
    sp_fixed: fixed,
  };
  const setters: Record<string, (v: string) => void> = {
    sp_aov: setAov,
    sp_cost: setCost,
    sp_rate: setRate,
    sp_fulfil: setFulfil,
    sp_ads: setAds,
    sp_fixed: setFixed,
  };

  const a = g(aov);
  const c = g(cost);
  const r = g(rate);
  const f = g(fulfil);
  const m = g(ads);
  const fx = g(fixed);

  const fees = a > 0 ? (a * r) / 100 : NaN;
  const beforeAds = a > 0 ? a - c - fees - f : NaN;
  const contrib = isFinite(beforeAds) ? beforeAds - m : NaN;
  const margin = a > 0 && isFinite(contrib) ? (contrib / a) * 100 : NaN;
  const maxcac = isFinite(beforeAds) ? beforeAds : NaN;
  const orders = contrib > 0 && fx >= 0 ? Math.ceil(fx / contrib) : NaN;
  const breakRev = contrib > 0 && a > 0 ? fx / (contrib / a) : NaN;

  const contribCls =
    "tsp-o key" + (contrib <= 0 ? " warn" : "");
  const marginCls =
    "tsp-o" + (margin >= 25 ? " good" : margin < 10 ? " warn" : "");
  const ordersCls = "tsp-o" + (isFinite(orders) ? "" : " warn");

  return (
    <div className="tsp-tool">
      <div className="tsp-grid">
        {FIELDS.map((fld) => (
          <div className="tsp-f" key={fld.id}>
            <label htmlFor={fld.id}>{fld.label}</label>
            <span className="tsp-ip">
              {fld.affix === "%" ? (
                <>
                  <input
                    className="sfx"
                    id={fld.id}
                    inputMode="decimal"
                    min={0}
                    max={100}
                    step={fld.step}
                    type="number"
                    value={values[fld.id]}
                    onChange={(e) => setters[fld.id](e.target.value)}
                  />
                  <i className="sfx">%</i>
                </>
              ) : (
                <>
                  <i>$</i>
                  <input
                    className="pre"
                    id={fld.id}
                    inputMode="decimal"
                    min={0}
                    step={fld.step}
                    type="number"
                    value={values[fld.id]}
                    onChange={(e) => setters[fld.id](e.target.value)}
                  />
                </>
              )}
            </span>
            <span className="tsp-hint">{fld.hint}</span>
          </div>
        ))}
      </div>
      <div className="tsp-out">
        <div className={contribCls}>
          <span className="tsp-lb">Contribution per order</span>
          <b>{isFinite(contrib) ? m2(contrib) : DASH}</b>
          <span className="tsp-sb">
            What one order leaves after every variable cost.
          </span>
        </div>
        <div className={marginCls}>
          <span className="tsp-lb">Contribution margin</span>
          <b>{isFinite(margin) ? pct(margin) : DASH}</b>
          <span className="tsp-sb">
            Green at 25% or better, amber below 10%.
          </span>
        </div>
        <div className="tsp-o">
          <span className="tsp-lb">Payment fees per order</span>
          <b>{isFinite(fees) ? m2(fees) : DASH}</b>
          <span className="tsp-sb">
            The smallest line here, and the one people worry about most.
          </span>
        </div>
        <div className="tsp-o">
          <span className="tsp-lb">Most you can pay per order</span>
          <b>{isFinite(maxcac) ? m2(maxcac) : DASH}</b>
          <span className="tsp-sb">
            Contribution before marketing. Your true acquisition ceiling.
          </span>
        </div>
        <div className={ordersCls}>
          <span className="tsp-lb">Orders to cover fixed costs</span>
          <b>{isFinite(orders) ? num(orders, 0) : DASH}</b>
          <span className="tsp-sb">
            Per month, before the store makes anything at all.
          </span>
        </div>
        <div className="tsp-o">
          <span className="tsp-lb">Revenue to break even</span>
          <b>{isFinite(breakRev) ? money(breakRev) : DASH}</b>
          <span className="tsp-sb">
            What those orders are worth at your average order value.
          </span>
        </div>
      </div>
      <p className="tsp-note">
        Contribution per order = average order value − cost of goods − payment
        fees − fulfilment − marketing.{" "}
        <strong>Orders to cover fixed costs</strong> is your monthly fixed
        stack divided by that contribution, rounded up;{" "}
        <strong>revenue to break even</strong> is the same thing expressed in
        sales. At the defaults, $2,400 of plan and apps needs 137 orders a
        month before the store earns anything. Notice which line actually
        hurts: payment fees are $2.01 on a $59 order while fulfilment is $6.40
        and marketing is $12. Shopify charges an additional transaction fee if
        you use a third-party gateway rather than Shopify Payments — add that
        to the effective rate if it applies to you. Returns are not modelled
        here; on apparel they will move the answer materially.
      </p>
    </div>
  );
}
