"use client";

import { useState } from "react";

// Port of the live calculator script (inline in the served HTML, elementor
// page 2199, .dzc widget). Fully live — no calculate button, no validation:
// outputs recalculate on every input/change, and an empty or zero selling
// price silently produces em dashes. All formulas, strings, steps and class
// toggles are taken from that script verbatim.
//
// The live script's money() (currency, 0 fraction digits) is defined but
// never called — every money output uses m2() (2 decimals) and every
// percentage uses pct() (toFixed(1)) — so money() is not reproduced here.
// Colour logic, from the script: the net tile is "key" and goes warn when
// net <= 0; the margin tile goes good at >= 20% and warn below 10%; the
// return-on-cost tile goes good at >= 50% and warn below 25%. The
// walkthrough reported no green/amber colouring in the rendered view, but
// the script and the .dzc CSS (.good b #0D9668, .warn b #B45309) prove it:
// at the defaults the margin (26.4%) and return on cost (87.3%) tiles both
// render green.

const DASH = String.fromCharCode(8212);

function g(v: string): number {
  const n = parseFloat(v);
  return isFinite(n) ? n : 0;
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
    id: "fb_price",
    label: "Selling price",
    hint: "What the buyer pays, excluding tax and any delivery they are charged.",
    step: 0.5,
    def: "34.99",
    affix: "$",
  },
  {
    id: "fb_cost",
    label: "Landed cost of goods",
    hint: "Unit cost including freight and duty into your own warehouse or 3PL.",
    step: 0.25,
    def: "9.50",
    affix: "$",
  },
  {
    id: "fb_ref",
    label: "Referral fee",
    hint: "Category dependent. Most categories are 15%, some are 8% and a few are 17%.",
    step: 0.5,
    def: "15",
    affix: "%",
  },
  {
    id: "fb_fba",
    label: "FBA fulfilment fee",
    hint: "Per unit, from the fee preview. Driven by the size tier and shipping weight.",
    step: 0.1,
    def: "5.69",
    affix: "$",
  },
  {
    id: "fb_ship",
    label: "Inbound and storage per unit",
    hint: "Prep, labelling, freight into the network and monthly storage, divided by units sold.",
    step: 0.05,
    def: "1.10",
    affix: "$",
  },
  {
    id: "fb_ads",
    label: "Advertising per unit sold",
    hint: "Total ad spend divided by total units, not just the units advertising was credited with.",
    step: 0.1,
    def: "4.20",
    affix: "$",
  },
] as const;

export default function Calculator() {
  const [price, setPrice] = useState("34.99");
  const [cost, setCost] = useState("9.50");
  const [ref, setRef] = useState("15");
  const [fba, setFba] = useState("5.69");
  const [ship, setShip] = useState("1.10");
  const [ads, setAds] = useState("4.20");

  const values: Record<string, string> = {
    fb_price: price,
    fb_cost: cost,
    fb_ref: ref,
    fb_fba: fba,
    fb_ship: ship,
    fb_ads: ads,
  };
  const setters: Record<string, (v: string) => void> = {
    fb_price: setPrice,
    fb_cost: setCost,
    fb_ref: setRef,
    fb_fba: setFba,
    fb_ship: setShip,
    fb_ads: setAds,
  };

  const p = g(price);
  const c = g(cost);
  const rp = g(ref);
  const f = g(fba);
  const sh = g(ship);
  const a = g(ads);

  const refFee = (p * rp) / 100;
  const amzFees = refFee + f;
  const landed = c + sh;
  const beforeAds = p > 0 ? p - amzFees - landed : NaN;
  const net = isFinite(beforeAds) ? beforeAds - a : NaN;
  const netMargin = p > 0 && isFinite(net) ? (net / p) * 100 : NaN;
  const beAcos = p > 0 && isFinite(beforeAds) ? (beforeAds / p) * 100 : NaN;
  const roi = landed > 0 && isFinite(net) ? (net / landed) * 100 : NaN;

  const netCls =
    "tfb-o key" + (isFinite(net) && net <= 0 ? " warn" : "");
  const marginCls =
    "tfb-o" +
    (isFinite(netMargin)
      ? netMargin >= 20
        ? " good"
        : netMargin < 10
          ? " warn"
          : ""
      : "");
  const roiCls =
    "tfb-o" +
    (isFinite(roi) ? (roi >= 50 ? " good" : roi < 25 ? " warn" : "") : "");

  return (
    <div className="tfb-tool">
      <div className="tfb-grid">
        {FIELDS.map((fld) => (
          <div className="tfb-f" key={fld.id}>
            <label htmlFor={fld.id}>{fld.label}</label>
            <span className="tfb-ip">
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
            <span className="tfb-hint">{fld.hint}</span>
          </div>
        ))}
      </div>
      <div className="tfb-out">
        <div className={netCls}>
          <span className="tfb-lb">Net profit per unit</span>
          <b>{isFinite(net) ? m2(net) : DASH}</b>
          <span className="tfb-sb">
            After every fee and after advertising.
          </span>
        </div>
        <div className={marginCls}>
          <span className="tfb-lb">Net margin</span>
          <b>{isFinite(netMargin) ? pct(netMargin) : DASH}</b>
          <span className="tfb-sb">
            Green at 20% or better, amber below 10%.
          </span>
        </div>
        <div className="tfb-o">
          <span className="tfb-lb">Amazon fees per unit</span>
          <b>{p > 0 ? m2(amzFees) : DASH}</b>
          <span className="tfb-sb">
            Referral fee plus the FBA fulfilment fee.
          </span>
        </div>
        <div className="tfb-o">
          <span className="tfb-lb">Contribution before ads</span>
          <b>{isFinite(beforeAds) ? m2(beforeAds) : DASH}</b>
          <span className="tfb-sb">
            What every advertising dollar is spent out of.
          </span>
        </div>
        <div className="tfb-o">
          <span className="tfb-lb">Break-even ACoS</span>
          <b>{isFinite(beAcos) ? pct(beAcos) : DASH}</b>
          <span className="tfb-sb">
            Spend past this on a unit and it stops making money.
          </span>
        </div>
        <div className={roiCls}>
          <span className="tfb-lb">Return on cost</span>
          <b>{isFinite(roi) ? pct(roi) : DASH}</b>
          <span className="tfb-sb">
            Net profit against the cash each unit ties up.
          </span>
        </div>
      </div>
      <p className="tfb-note">
        Net profit = price − referral fee − FBA fee − landed cost − inbound
        and storage − advertising.{" "}
        <strong>Break-even ACoS</strong> is contribution before advertising
        divided by price: at the defaults that is 38.4%, meaning a campaign
        spending more than 38 cents per dollar of sales on this unit is
        losing money on it. <strong>Return on cost</strong> divides net profit
        by landed cost plus inbound, because on Amazon the constraint is
        usually cash tied up in stock rather than margin percentage — two
        products on the same margin can have very different reorder
        economics. Not modelled here: returns, which are worse on apparel
        than almost anywhere, long-term storage surcharges on ageing stock,
        and the monthly professional selling plan, all of which make the real
        figure slightly lower.
      </p>
    </div>
  );
}
