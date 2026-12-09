"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). pct(): toFixed(1) + "%", "—" when not finite.
// fee=pr*(rf/100); contrib=(pr-cg-fee-fb)*(1-(rt/100));
// be=pr>0?(contrib/pr)*100:0; t25=be*0.75; share=org>100?100:org;
// tacos=be*(1-(share/100)).
// ta_out_be = contrib>0 ? pct(be) : "loss at $0 ads"
// ta_out_contrib = money(contrib)
// ta_out_fee = money(fee+fb)
// ta_out_t25 = contrib>0 ? pct(t25) : "n/a"
// ta_out_tacos = contrib>0 ? pct(tacos) : "n/a"
// Tile classes (live): the BREAK-EVEN tile is the key tile — its parent
// className is set to "dzc-o key" + " warn" iff contrib<=0 (the whole
// className is replaced). No other tile ever gets good/warn; there is no
// green anywhere. Only the VALUE colour changes (warn #B45309); the key
// tile keeps its #EFF4FD background in every state. There is no
// dash-specific colour rule on live: a "—" renders in the default blue
// value colour, same as any other value.
// NOTE: Price 0/empty -> be shows "loss at $0 ads", t25/tacos "n/a",
// while contribution -$22 and fees $4 keep negative/numeric values
// (empty is treated as 0 by g(), so the money outputs stay numeric).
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
  const [price, setPrice] = useState("40");
  const [cogs, setCogs] = useState("14");
  const [refFee, setRefFee] = useState("15");
  const [fulfil, setFulfil] = useState("5.5");
  const [ret, setRet] = useState("6");
  const [org, setOrg] = useState("60");

  const out = useMemo(() => {
    const pr = toNum(price);
    const cg = toNum(cogs);
    const rf = toNum(refFee);
    const fb = toNum(fulfil);
    const rt = toNum(ret);
    const orgN = toNum(org);

    const fee = pr * (rf / 100);
    const contrib = (pr - cg - fee - fb) * (1 - rt / 100);
    const be = pr > 0 ? (contrib / pr) * 100 : 0;
    const t25 = be * 0.75;
    const share = orgN > 100 ? 100 : orgN;
    const tacos = be * (1 - share / 100);

    const beCls = contrib <= 0 ? " warn" : "";

    return {
      be: contrib > 0 ? pct(be) : "loss at $0 ads",
      beCls,
      t25: contrib > 0 ? pct(t25) : "n/a",
      contrib: money(contrib),
      fee: money(fee + fb),
      tacos: contrib > 0 ? pct(tacos) : "n/a",
    };
  }, [price, cogs, refFee, fulfil, ret, org]);

  return (
    <div className="tba-tool">
      <div className="tba-grid">
        <div className="tba-f">
          <label htmlFor="ta_pr">Selling price</label>
          <span className="tba-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ta_pr"
              value={price}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setPrice(e.target.value)}
            />
          </span>
          <span className="tba-hint">
            The price the customer pays, excluding tax.
          </span>
        </div>
        <div className="tba-f">
          <label htmlFor="ta_cg">Landed cost of goods</label>
          <span className="tba-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ta_cg"
              value={cogs}
              step={0.5}
              min={0}
              className="pre"
              onChange={(e) => setCogs(e.target.value)}
            />
          </span>
          <span className="tba-hint">
            Unit cost including duty and inbound freight to the fulfilment
            centre.
          </span>
        </div>
        <div className="tba-f">
          <label htmlFor="ta_rf">Referral fee</label>
          <span className="tba-ip">
            <input
              type="number"
              inputMode="decimal"
              id="ta_rf"
              value={refFee}
              step={0.5}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setRefFee(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tba-hint">
            Category referral fee. Fifteen per cent covers most categories.
          </span>
        </div>
        <div className="tba-f">
          <label htmlFor="ta_fb">Fulfilment fee per unit</label>
          <span className="tba-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ta_fb"
              value={fulfil}
              step={0.25}
              min={0}
              className="pre"
              onChange={(e) => setFulfil(e.target.value)}
            />
          </span>
          <span className="tba-hint">
            FBA pick, pack and weight handling, or your own cost if you
            fulfil.
          </span>
        </div>
        <div className="tba-f">
          <label htmlFor="ta_rt">Return rate</label>
          <span className="tba-ip">
            <input
              type="number"
              inputMode="decimal"
              id="ta_rt"
              value={ret}
              step={0.5}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setRet(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tba-hint">
            As a share of units shipped. Include the fees you do not get
            back.
          </span>
        </div>
        <div className="tba-f">
          <label htmlFor="ta_org">Organic share of sales</label>
          <span className="tba-ip">
            <input
              type="number"
              inputMode="decimal"
              id="ta_org"
              value={org}
              step={1}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setOrg(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tba-hint">
            Sales not attributed to ads. Used for the TACoS figure only.
          </span>
        </div>
      </div>
      <div className="tba-out">
        <div className={`tba-o key${out.beCls}`}>
          <span className="tba-lb">Break-even ACoS</span>
          <b id="ta_out_be">{out.be}</b>
          <span className="tba-sb">
            Above this, the ad spend exceeds what the sale earns
          </span>
        </div>
        <div className="tba-o">
          <span className="tba-lb">Target for 25% profit</span>
          <b id="ta_out_t25">{out.t25}</b>
          <span className="tba-sb">
            Leaving a quarter of contribution as profit
          </span>
        </div>
        <div className="tba-o">
          <span className="tba-lb">Contribution per unit</span>
          <b id="ta_out_contrib">{out.contrib}</b>
          <span className="tba-sb">
            After fees, cost and returns, before advertising
          </span>
        </div>
        <div className="tba-o">
          <span className="tba-lb">Amazon fees per unit</span>
          <b id="ta_out_fee">{out.fee}</b>
          <span className="tba-sb">Referral plus fulfilment</span>
        </div>
        <div className="tba-o">
          <span className="tba-lb">Equivalent break-even TACoS</span>
          <b id="ta_out_tacos">{out.tacos}</b>
          <span className="tba-sb">
            Across total sales at your organic share
          </span>
        </div>
      </div>
      <p className="tba-note">
        <strong>Formula:</strong> contribution = (price − cost − referral
        fee − fulfilment) × (1 − return rate). Break-even ACoS =
        contribution ÷ price. Break-even TACoS = break-even ACoS × (1 −
        organic share), because TACoS measures ad spend against{" "}
        <em>all</em> sales rather than only attributed ones.
      </p>
    </div>
  );
}
