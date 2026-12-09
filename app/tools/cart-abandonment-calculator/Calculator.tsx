"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). num(n,0): toFixed(0).
// Caps: if(rt>100) rt=100; if(imp>rt) imp=rt.
// aband=st*(rt/100); stake=aband*aov; extra=st*(imp/100);
// recMonth=extra*aov; recYear=recMonth*12; contribYear=recYear*(cm/100).
// tc_out_ab = num(aband,0); tc_out_stake = money(stake);
// tc_out_year = money(recYear); tc_out_contrib = money(contribYear);
// tc_out_orders = num(extra,0).
// Tile classes (live): the RECOVERED-CONTRIBUTION tile is statically
// "dzc-o key"; the other four are plain "dzc-o". The script sets no
// good/warn classes anywhere — no tile ever changes colour. There is no
// green or amber anywhere on this calculator.
// NOTE: Checkouts 0/empty -> all outputs $0/0, no dashes (g() treats
// empty as 0, so money(0) is "$0" and num(0,0) is "0").
function money(v: number): string {
  if (!Number.isFinite(v)) return DASH;
  return v.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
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
  const [st, setSt] = useState("2000");
  const [rt, setRt] = useState("70.22");
  const [aov, setAov] = useState("80");
  const [imp, setImp] = useState("3");
  const [cm, setCm] = useState("35");

  const out = useMemo(() => {
    const stN = toNum(st);
    let rtN = toNum(rt);
    const aovN = toNum(aov);
    let impN = toNum(imp);
    const cmN = toNum(cm);

    if (rtN > 100) rtN = 100;
    if (impN > rtN) impN = rtN;

    const aband = stN * (rtN / 100);
    const stake = aband * aovN;
    const extra = stN * (impN / 100);
    const recMonth = extra * aovN;
    const recYear = recMonth * 12;
    const contribYear = recYear * (cmN / 100);

    return {
      contrib: money(contribYear),
      year: money(recYear),
      ab: num(aband, 0),
      stake: money(stake),
      orders: num(extra, 0),
    };
  }, [st, rt, aov, imp, cm]);

  return (
    <div className="tcb-tool">
      <div className="tcb-grid">
        <div className="tcb-f">
          <label htmlFor="tc_st">Checkouts started per month</label>
          <span className="tcb-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tc_st"
              value={st}
              step={10}
              min={0}
              className="plain"
              onChange={(e) => setSt(e.target.value)}
            />
          </span>
          <span className="tcb-hint">
            Sessions that reach the first checkout step, not sessions that
            add to basket.
          </span>
        </div>
        <div className="tcb-f">
          <label htmlFor="tc_rt">Your abandonment rate</label>
          <span className="tcb-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tc_rt"
              value={rt}
              step={0.1}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setRt(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tcb-hint">
            Defaults to the Baymard average across 49 studies. Replace it
            with yours.
          </span>
        </div>
        <div className="tcb-f">
          <label htmlFor="tc_aov">Average order value</label>
          <span className="tcb-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tc_aov"
              value={aov}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setAov(e.target.value)}
            />
          </span>
          <span className="tcb-hint">
            Your typical completed order total.
          </span>
        </div>
        <div className="tcb-f">
          <label htmlFor="tc_imp">Improvement you expect</label>
          <span className="tcb-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tc_imp"
              value={imp}
              step={0.5}
              min={0}
              className="sfx"
              onChange={(e) => setImp(e.target.value)}
            />
            <i className="sfx">pt</i>
          </span>
          <span className="tcb-hint">
            In percentage points. Three is a realistic year of focused
            work; ten is not.
          </span>
        </div>
        <div className="tcb-f">
          <label htmlFor="tc_cm">Contribution margin</label>
          <span className="tcb-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tc_cm"
              value={cm}
              step={1}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setCm(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tcb-hint">
            After cost of goods, delivery and returns. This is what turns
            revenue into money.
          </span>
        </div>
      </div>
      <div className="tcb-out">
        <div className="tcb-o key">
          <span className="tcb-lb">Recovered contribution per year</span>
          <b id="tc_out_contrib">{out.contrib}</b>
          <span className="tcb-sb">
            The number worth taking to a budget conversation
          </span>
        </div>
        <div className="tcb-o">
          <span className="tcb-lb">Recovered revenue per year</span>
          <b id="tc_out_year">{out.year}</b>
          <span className="tcb-sb">Before cost of goods and delivery</span>
        </div>
        <div className="tcb-o">
          <span className="tcb-lb">Abandoned checkouts per month</span>
          <b id="tc_out_ab">{out.ab}</b>
          <span className="tcb-sb">At your current rate</span>
        </div>
        <div className="tcb-o">
          <span className="tcb-lb">Revenue at stake per month</span>
          <b id="tc_out_stake">{out.stake}</b>
          <span className="tcb-sb">
            Gross value of everything abandoned
          </span>
        </div>
        <div className="tcb-o">
          <span className="tcb-lb">Extra orders per month</span>
          <b id="tc_out_orders">{out.orders}</b>
          <span className="tcb-sb">From the improvement above</span>
        </div>
      </div>
      <p className="tcb-note">
        <strong>Formula:</strong> abandoned = checkouts started ×
        abandonment rate. Extra orders = checkouts started × improvement
        in points. Recovered contribution = extra orders × order value ×
        12 × contribution margin. The revenue-at-stake figure is
        deliberately separated from the recoverable figure, because almost
        none of it is actually recoverable.
      </p>
    </div>
  );
}
