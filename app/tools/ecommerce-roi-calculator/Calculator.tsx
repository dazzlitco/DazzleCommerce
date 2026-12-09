"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). pct(): toFixed(1) + "%", "—" when not finite.
// num(): toFixed(d), "—" when not finite.
// contrib = rev*(cm/100); invest = spend+other; net = contrib-invest;
// roi = invest>0 ? net/invest*100 : NaN; roas = spend>0 ? rev/spend : NaN;
// orders = rep>0 ? rep : 1; contrib12 = contrib*orders;
// roi12 = invest>0 ? (contrib12-invest)/invest*100 : NaN.
// Tile classes (live): the ROI tile is the key tile —
// "dzc-o key" + " warn" iff roi finite && roi<=0. The NET tile is
// "dzc-o" + " good" iff net>0 else " warn" (net==0 warns). No other tile
// changes class. Only the VALUE colour changes (warn #B45309, good
// #0D9668); the key tile keeps its #EFF4FD background in every state.
// NOTE: Revenue 0/empty -> no dashes (empty treated as 0 by g()); with
// invest>0 and spend>0 every output stays numeric (e.g. at defaults with
// rev=0: $0 / $12,000 / -$12,000 / -100.0% / 0.00x / -100.0%). ROI -100%
// warns; net -$12,000 warns. 12-month ROI stays blue at -100.0% (its
// tile never warns).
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
  const [rev, setRev] = useState("50000");
  const [spend, setSpend] = useState("10000");
  const [other, setOther] = useState("2000");
  const [cm, setCm] = useState("32");
  const [rep, setRep] = useState("1.4");

  const out = useMemo(() => {
    const r = toNum(rev);
    const s = toNum(spend);
    const o = toNum(other);
    const c = toNum(cm);
    const p = toNum(rep);

    const contrib = r * (c / 100);
    const invest = s + o;
    const net = contrib - invest;
    const roi = invest > 0 ? (net / invest) * 100 : NaN;
    const roas = s > 0 ? r / s : NaN;
    const orders = p > 0 ? p : 1;
    const contrib12 = contrib * orders;
    const roi12 = invest > 0 ? ((contrib12 - invest) / invest) * 100 : NaN;

    const roiCls =
      Number.isFinite(roi) && roi <= 0 ? " warn" : "";
    const netCls = net > 0 ? " good" : " warn";

    return {
      contrib: money(contrib),
      invest: money(invest),
      net: money(net),
      netCls,
      roi: pct(roi),
      roiCls,
      roas: Number.isFinite(roas) ? num(roas, 2) + "x" : DASH,
      roi12: pct(roi12),
    };
  }, [rev, spend, other, cm, rep]);

  return (
    <div className="tri-tool">
      <div className="tri-grid">
        <div className="tri-f">
          <label htmlFor="ti_rev">Revenue generated</label>
          <span className="tri-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ti_rev"
              value={rev}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setRev(e.target.value)}
            />
          </span>
          <span className="tri-hint">
            Revenue you are attributing to this campaign, channel or
            period.
          </span>
        </div>
        <div className="tri-f">
          <label htmlFor="ti_spend">Media spend</label>
          <span className="tri-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ti_spend"
              value={spend}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setSpend(e.target.value)}
            />
          </span>
          <span className="tri-hint">
            What you paid the platforms. Gross, including any
            agency-billed media.
          </span>
        </div>
        <div className="tri-f">
          <label htmlFor="ti_other">Other costs of the investment</label>
          <span className="tri-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="ti_other"
              value={other}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setOther(e.target.value)}
            />
          </span>
          <span className="tri-hint">
            Agency retainer, creative production, tooling and anybody’s
            time you are counting.
          </span>
        </div>
        <div className="tri-f">
          <label htmlFor="ti_cm">Contribution margin</label>
          <span className="tri-ip">
            <input
              type="number"
              inputMode="decimal"
              id="ti_cm"
              value={cm}
              step={1}
              min={0}
              className="sfx"
              onChange={(e) => setCm(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tri-hint">
            What you keep of that revenue after goods, fees, delivery and
            returns.
          </span>
        </div>
        <div className="tri-f">
          <label htmlFor="ti_rep">Orders per customer, 12 months</label>
          <span className="tri-ip">
            <input
              type="number"
              inputMode="decimal"
              id="ti_rep"
              value={rep}
              step={0.1}
              min={0}
              onChange={(e) => setRep(e.target.value)}
            />
          </span>
          <span className="tri-hint">
            Set to 1 to judge the first order alone. Above 1 needs real
            cohort data.
          </span>
        </div>
      </div>
      <div className="tri-out">
        <div className="tri-o">
          <span className="tri-lb">Contribution from revenue</span>
          <b id="ti_out_contrib">{out.contrib}</b>
          <span className="tri-sb">
            What that revenue is actually worth to you
          </span>
        </div>
        <div className="tri-o">
          <span className="tri-lb">Total investment</span>
          <b id="ti_out_invest">{out.invest}</b>
          <span className="tri-sb">
            Media plus everything else you counted
          </span>
        </div>
        <div className={`tri-o${out.netCls}`}>
          <span className="tri-lb">Net return</span>
          <b id="ti_out_net">{out.net}</b>
          <span className="tri-sb">Contribution minus the investment</span>
        </div>
        <div className={`tri-o key${out.roiCls}`}>
          <span className="tri-lb">Return on investment</span>
          <b id="ti_out_roi">{out.roi}</b>
          <span className="tri-sb">
            Net return as a share of what you put in
          </span>
        </div>
        <div className="tri-o">
          <span className="tri-lb">ROAS on the same numbers</span>
          <b id="ti_out_roas">{out.roas}</b>
          <span className="tri-sb">
            Revenue divided by media spend, for contrast
          </span>
        </div>
        <div className="tri-o">
          <span className="tri-lb">12-month ROI</span>
          <b id="ti_out_roi12">{out.roi12}</b>
          <span className="tri-sb">If the repeat rate above holds</span>
        </div>
      </div>
      <p className="tri-note">
        <strong>Formula:</strong> contribution = revenue × contribution
        margin. Investment = media spend + other costs. ROI =
        (contribution − investment) ÷ investment. The twelve-month figure
        multiplies contribution by orders per customer while leaving the
        investment unchanged, which assumes repeat orders carry the same
        margin and cost nothing further to win — use it only if your
        cohort data supports it. Nothing is sent anywhere; this runs
        entirely in your browser.
      </p>
    </div>
  );
}
