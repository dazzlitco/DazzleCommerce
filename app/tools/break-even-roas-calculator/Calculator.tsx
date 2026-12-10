"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). pct(n): toFixed(1)+"%", "—" when not finite.
// num(n,2): toFixed(2), "—" when not finite.
// gross=aov*(gm/100); net=(gross-ship)*(1-(ret/100));
// netPct=aov>0?(net/aov)*100:0; be=net>0?aov/net:Infinity;
// t30=net>0?aov/(net*0.7):Infinity.
// tr_out_be = isFinite(be)?num(be,2)+"x":"no margin";
// tr_out_net = money(net); tr_out_pct = pct(netPct);
// tr_out_t30 = isFinite(t30)?num(t30,2)+"x":"n/a".
// Key tile class (live): "dzc-o key"+(net<=0?" warn":"") — the script
// sets no "good" class anywhere; there is no green state. The warn
// state colours the key value #B45309 (amber/brown).
// NOTE: AOV 0/empty (with 60/10/5) -> net=(0-10)*0.95=-9.5, money -> -$10;
// netPct 0 -> "0.0%"; be Infinity -> "no margin"; t30 Infinity -> "n/a".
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

function num(v: number, d: number): string {
  if (!Number.isFinite(v)) return DASH;
  return v.toFixed(d);
}

function toNum(s: string): number {
  const v = parseFloat(s);
  return Number.isNaN(v) ? 0 : v;
}

export default function Calculator() {
  const [aov, setAov] = useState("80");
  const [gm, setGm] = useState("45");
  const [ship, setShip] = useState("6");
  const [ret, setRet] = useState("8");

  const out = useMemo(() => {
    const aovN = toNum(aov);
    const gmN = toNum(gm);
    const shipN = toNum(ship);
    const retN = toNum(ret);

    const gross = aovN * (gmN / 100);
    const net = (gross - shipN) * (1 - retN / 100);
    const netPct = aovN > 0 ? (net / aovN) * 100 : 0;
    const be = net > 0 ? aovN / net : Infinity;
    const t30 = net > 0 ? aovN / (net * 0.7) : Infinity;

    return {
      be: Number.isFinite(be) ? num(be, 2) + "x" : "no margin",
      net: money(net),
      pct: pct(netPct),
      t30: Number.isFinite(t30) ? num(t30, 2) + "x" : "n/a",
      warn: net <= 0,
    };
  }, [aov, gm, ship, ret]);

  return (
    <div className="tbr-tool">
      <div className="tbr-grid">
        <div className="tbr-f">
          <label htmlFor="tr_aov">Average order value</label>
          <span className="tbr-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tr_aov"
              value={aov}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setAov(e.target.value)}
            />
          </span>
          <span className="tbr-hint">
            Your typical order total, before tax and delivery charged.
          </span>
        </div>
        <div className="tbr-f">
          <label htmlFor="tr_gm">Gross margin</label>
          <span className="tbr-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tr_gm"
              value={gm}
              step={1}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setGm(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tbr-hint">
            Price minus landed cost, including duty, inbound freight and
            payment fees.
          </span>
        </div>
        <div className="tbr-f">
          <label htmlFor="tr_ship">Delivery and packing cost per order</label>
          <span className="tbr-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tr_ship"
              value={ship}
              step={0.5}
              min={0}
              className="pre"
              onChange={(e) => setShip(e.target.value)}
            />
          </span>
          <span className="tbr-hint">
            What it really costs you, averaged across the zones you ship
            to.
          </span>
        </div>
        <div className="tbr-f">
          <label htmlFor="tr_ret">Return or refund rate</label>
          <span className="tbr-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tr_ret"
              value={ret}
              step={0.5}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setRet(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tbr-hint">
            As a share of units shipped. Leaving this at zero flatters
            the result.
          </span>
        </div>
      </div>
      <div className="tbr-out">
        <div className={`tbr-o key${out.warn ? " warn" : ""}`}>
          <span className="tbr-lb">Break-even ROAS</span>
          <b id="tr_out_be">{out.be}</b>
          <span className="tbr-sb">
            Below this, the campaign loses money on the sale
          </span>
        </div>
        <div className="tbr-o">
          <span className="tbr-lb">Contribution per order</span>
          <b id="tr_out_net">{out.net}</b>
          <span className="tbr-sb">What is left to pay for advertising</span>
        </div>
        <div className="tbr-o">
          <span className="tbr-lb">Contribution margin</span>
          <b id="tr_out_pct">{out.pct}</b>
          <span className="tbr-sb">As a share of order value</span>
        </div>
        <div className="tbr-o">
          <span className="tbr-lb">ROAS for 30% profit</span>
          <b id="tr_out_t30">{out.t30}</b>
          <span className="tbr-sb">
            Target leaving 30% of contribution as profit
          </span>
        </div>
      </div>
      <p className="tbr-note">
        <strong>Formula:</strong> contribution = (order value × gross
        margin − delivery cost) × (1 − return rate). Break-even ROAS =
        order value ÷ contribution. Nothing is sent anywhere; this runs
        entirely in your browser.
      </p>
    </div>
  );
}
