"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). pct(): toFixed(1) + "%", "—" when not finite.
// fees=price*(fee/100); gross=price-cogs; grossPct=price>0?gross/price*100:NaN;
// markup=(cogs>0&&price>0)?gross/cogs*100:NaN; kept=price-cogs-fees-ship;
// retCost=ship+fees; contrib=(1-r)*kept-r*retCost; contribPct=price>0?
// contrib/price*100:NaN; net=contrib-mkt; netPct=price>0?net/price*100:NaN.
// Tile classes (live): the CONTRIBUTION tile is the key tile —
// "dzc-o key" + " warn" iff contrib<=0. The NET tile is "dzc-o" +
// " good" iff net>0 else " warn" (net==0 warns). No other tile changes
// class. Only the VALUE colour changes (warn #B45309, good #0D9668);
// the key tile keeps its #EFF4FD background in every state. There is no
// dash-specific colour rule on live: a "—" renders in the default blue
// value colour, same as any other value.
// NOTE: Price 0/empty -> the four percentage outputs dash (NaN), while
// contribution -$35 and net profit -$49 keep negative values (empty is
// treated as 0 by g(), so the money outputs stay numeric).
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

function toNum(s: string): number {
  const v = parseFloat(s);
  return Number.isNaN(v) ? 0 : v;
}

export default function Calculator() {
  const [price, setPrice] = useState("80");
  const [cogs, setCogs] = useState("32");
  const [fee, setFee] = useState("2.9");
  const [ship, setShip] = useState("6");
  const [ret, setRet] = useState("8");
  const [mkt, setMkt] = useState("14");

  const out = useMemo(() => {
    const p = toNum(price);
    const c = toNum(cogs);
    const f = toNum(fee);
    const s = toNum(ship);
    const r = toNum(ret) / 100;
    const m = toNum(mkt);

    const fees = p * (f / 100);
    const gross = p - c;
    const grossPct = p > 0 ? (gross / p) * 100 : NaN;
    const markup = c > 0 && p > 0 ? (gross / c) * 100 : NaN;
    const kept = p - c - fees - s;
    const retCost = s + fees;
    const contrib = (1 - r) * kept - r * retCost;
    const contribPct = p > 0 ? (contrib / p) * 100 : NaN;
    const net = contrib - m;
    const netPct = p > 0 ? (net / p) * 100 : NaN;

    const contribCls = contrib <= 0 ? " warn" : "";
    const netCls = net > 0 ? " good" : " warn";

    return {
      grossPct: pct(grossPct),
      contrib: money(contrib),
      contribCls,
      contribPct: pct(contribPct),
      net: money(net),
      netCls,
      netPct: pct(netPct),
      markup: pct(markup),
    };
  }, [price, cogs, fee, ship, ret, mkt]);

  return (
    <div className="tpm-tool">
      <div className="tpm-grid">
        <div className="tpm-f">
          <label htmlFor="tm_price">Selling price</label>
          <span className="tpm-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tm_price"
              value={price}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setPrice(e.target.value)}
            />
          </span>
          <span className="tpm-hint">
            What the customer pays for the item or the typical order,
            excluding tax.
          </span>
        </div>
        <div className="tpm-f">
          <label htmlFor="tm_cogs">Landed cost of goods</label>
          <span className="tpm-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tm_cogs"
              value={cogs}
              step={0.5}
              min={0}
              className="pre"
              onChange={(e) => setCogs(e.target.value)}
            />
          </span>
          <span className="tpm-hint">
            Unit cost plus duty and inbound freight, not the supplier
            invoice on its own.
          </span>
        </div>
        <div className="tpm-f">
          <label htmlFor="tm_fee">Payment and channel fees</label>
          <span className="tpm-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tm_fee"
              value={fee}
              step={0.1}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setFee(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tpm-hint">
            Gateway percentage, or the referral fee if this is a
            marketplace order.
          </span>
        </div>
        <div className="tpm-f">
          <label htmlFor="tm_ship">Pick, pack and delivery</label>
          <span className="tpm-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tm_ship"
              value={ship}
              step={0.5}
              min={0}
              className="pre"
              onChange={(e) => setShip(e.target.value)}
            />
          </span>
          <span className="tpm-hint">
            What fulfilment actually costs you per order, averaged across
            your zones.
          </span>
        </div>
        <div className="tpm-f">
          <label htmlFor="tm_ret">Return rate</label>
          <span className="tpm-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tm_ret"
              value={ret}
              step={0.5}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setRet(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tpm-hint">
            As a share of orders shipped. Leaving this at zero flatters
            every figure below.
          </span>
        </div>
        <div className="tpm-f">
          <label htmlFor="tm_mkt">Marketing cost per order</label>
          <span className="tpm-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tm_mkt"
              value={mkt}
              step={0.5}
              min={0}
              className="pre"
              onChange={(e) => setMkt(e.target.value)}
            />
          </span>
          <span className="tpm-hint">
            Total media and agency cost divided by total orders, not just
            paid orders.
          </span>
        </div>
      </div>
      <div className="tpm-out">
        <div className="tpm-o">
          <span className="tpm-lb">Gross margin</span>
          <b id="tm_out_gm">{out.grossPct}</b>
          <span className="tpm-sb">
            Price minus landed cost, as a share of price
          </span>
        </div>
        <div className={`tpm-o key${out.contribCls}`}>
          <span className="tpm-lb">Contribution per order</span>
          <b id="tm_out_contrib">{out.contrib}</b>
          <span className="tpm-sb">
            What is left to pay for marketing and overheads
          </span>
        </div>
        <div className="tpm-o">
          <span className="tpm-lb">Contribution margin</span>
          <b id="tm_out_cm">{out.contribPct}</b>
          <span className="tpm-sb">
            The number every channel decision should use
          </span>
        </div>
        <div className={`tpm-o${out.netCls}`}>
          <span className="tpm-lb">Net profit per order</span>
          <b id="tm_out_net">{out.net}</b>
          <span className="tpm-sb">
            After marketing, before overheads and tax
          </span>
        </div>
        <div className="tpm-o">
          <span className="tpm-lb">Net margin</span>
          <b id="tm_out_nm">{out.netPct}</b>
          <span className="tpm-sb">Net profit as a share of price</span>
        </div>
        <div className="tpm-o">
          <span className="tpm-lb">Markup on cost</span>
          <b id="tm_out_markup">{out.markup}</b>
          <span className="tpm-sb">
            Not the same as margin, and often confused with it
          </span>
        </div>
      </div>
      <p className="tpm-note">
        <strong>Formula:</strong> gross profit = price − landed cost.
        Contribution = (1 − return rate) × (price − cost − fees −
        delivery) − return rate × (delivery + fees). Net = contribution −
        marketing. Returns are assumed to come back resellable, with the
        outbound delivery and the payment fee lost; if yours are written
        off or cost you to process, add that to cost of goods. Nothing is
        sent anywhere — this runs entirely in your browser.
      </p>
    </div>
  );
}
