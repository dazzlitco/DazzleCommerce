"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML, post-2183).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). pct(): toFixed(1)+"%", "—" when not finite.
// num(): toFixed(d), "—" when not finite.
// cm=aov*mg/100; ok=(rr>=0&&rr<1&&pl>0); n=pl>0?hz/pl:NaN;
// ordersH=(ok&&isFinite(n)&&n>=0)?(1-Math.pow(rr,n))/(1-rr):NaN;
// ordersInf=ok?1/(1-rr):NaN; ltvH=isFinite(ordersH)?cm*ordersH:NaN;
// ltvInf=isFinite(ordersInf)?cm*ordersInf:NaN;
// share=(isFinite(ltvH)&&ltvInf>0)?ltvH/ltvInf*100:NaN;
// ratio=(cac>0&&isFinite(ltvH))?ltvH/cac:NaN;
// half=(rr>0&&rr<1&&pl>0)?Math.log(0.5)/Math.log(rr)*pl:NaN.
// Tile classes (live): LTV tile "dzc-o key" + " warn" iff ratio finite
// and <1; ratio tile "dzc-o" + " good" iff ratio>=3, " warn" iff ratio<1,
// else plain (the 1:1–3:1 band, incl. the default 2.36:1, gets NO class);
// share tile "dzc-o" + " good" iff share>=80, " warn" iff share<50,
// else plain. At defaults share 90.8% is good (green), ratio is plain.
// NOTE: AOV empty/0 does NOT dash everything. cm=0 -> ltvH=$0, ltvInf=$0,
// ordersH unchanged (it does not depend on AOV), share "—" (ltvInf is 0,
// not >0), ratio 0.00:1 (ltvH/cac = 0/30), half unchanged.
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
  const [aov, setAov] = useState("70");
  const [margin, setMargin] = useState("40");
  const [rate, setRate] = useState("55");
  const [period, setPeriod] = useState("3");
  const [horizon, setHorizon] = useState("12");
  const [cac, setCac] = useState("24");

  const out = useMemo(() => {
    const av = toNum(aov);
    const mg = toNum(margin);
    const rr = toNum(rate) / 100;
    const pl = toNum(period);
    const hz = toNum(horizon);
    const cc = toNum(cac);

    const cm = (av * mg) / 100;
    const ok = rr >= 0 && rr < 1 && pl > 0;
    const n = pl > 0 ? hz / pl : NaN;
    const ordersH =
      ok && Number.isFinite(n) && n >= 0
        ? (1 - Math.pow(rr, n)) / (1 - rr)
        : NaN;
    const ordersInf = ok ? 1 / (1 - rr) : NaN;
    const ltvH = Number.isFinite(ordersH) ? cm * ordersH : NaN;
    const ltvInf = Number.isFinite(ordersInf) ? cm * ordersInf : NaN;
    const share =
      Number.isFinite(ltvH) && ltvInf > 0 ? (ltvH / ltvInf) * 100 : NaN;
    const ratio = cc > 0 && Number.isFinite(ltvH) ? ltvH / cc : NaN;
    const half =
      rr > 0 && rr < 1 && pl > 0 ? (Math.log(0.5) / Math.log(rr)) * pl : NaN;

    const ltvCls =
      Number.isFinite(ratio) && ratio < 1 ? " warn" : "";
    const ratioCls = Number.isFinite(ratio)
      ? ratio >= 3
        ? " good"
        : ratio < 1
          ? " warn"
          : ""
      : "";
    const shareCls = Number.isFinite(share)
      ? share >= 80
        ? " good"
        : share < 50
          ? " warn"
          : ""
      : "";

    return {
      ltv: money(ltvH),
      ltvCls,
      orders: Number.isFinite(ordersH) ? num(ordersH, 2) : DASH,
      full: money(ltvInf),
      share: pct(share),
      shareCls,
      ratio: Number.isFinite(ratio) ? num(ratio, 2) + ":1" : DASH,
      ratioCls,
      half: Number.isFinite(half) ? num(half, 1) + " mo" : DASH,
    };
  }, [aov, margin, rate, period, horizon, cac]);

  return (
    <div className="tlv-tool">
      <div className="tlv-grid">
        <div className="tlv-f">
          <label htmlFor="lv_aov">Average order value</label>
          <span className="tlv-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="lv_aov"
              value={aov}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setAov(e.target.value)}
            />
          </span>
          <span className="tlv-hint">
            Revenue divided by orders, before tax and shipping.
          </span>
        </div>
        <div className="tlv-f">
          <label htmlFor="lv_margin">Contribution margin</label>
          <span className="tlv-ip">
            <input
              type="number"
              inputMode="decimal"
              id="lv_margin"
              value={margin}
              step={1}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setMargin(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tlv-hint">
            After cost of goods, fees, pick and pack and delivery. Not gross
            margin.
          </span>
        </div>
        <div className="tlv-f">
          <label htmlFor="lv_rate">Repeat rate per period</label>
          <span className="tlv-ip">
            <input
              type="number"
              inputMode="decimal"
              id="lv_rate"
              value={rate}
              step={1}
              min={0}
              max={99}
              className="sfx"
              onChange={(e) => setRate(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tlv-hint">
            Of the customers who ordered this period, the share who order
            again next period.
          </span>
        </div>
        <div className="tlv-f">
          <label htmlFor="lv_period">Period length</label>
          <span className="tlv-ip">
            <input
              type="number"
              inputMode="decimal"
              id="lv_period"
              value={period}
              step={1}
              min={0.5}
              className="sfx"
              onChange={(e) => setPeriod(e.target.value)}
            />
            <i className="sfx">mo</i>
          </span>
          <span className="tlv-hint">
            Months between typical repeat orders. Use your median gap, not
            the average.
          </span>
        </div>
        <div className="tlv-f">
          <label htmlFor="lv_horizon">Horizon</label>
          <span className="tlv-ip">
            <input
              type="number"
              inputMode="decimal"
              id="lv_horizon"
              value={horizon}
              step={3}
              min={0}
              className="sfx"
              onChange={(e) => setHorizon(e.target.value)}
            />
            <i className="sfx">mo</i>
          </span>
          <span className="tlv-hint">
            How far ahead you are willing to count value. Twelve months is
            the usual finance answer.
          </span>
        </div>
        <div className="tlv-f">
          <label htmlFor="lv_cac">Customer acquisition cost</label>
          <span className="tlv-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="lv_cac"
              value={cac}
              step={1}
              min={0}
              className="pre"
              onChange={(e) => setCac(e.target.value)}
            />
          </span>
          <span className="tlv-hint">
            What it costs to acquire one new customer, blended across
            channels.
          </span>
        </div>
      </div>
      <div className="tlv-out">
        <div className={`tlv-o key${out.ltvCls}`}>
          <span className="tlv-lb">LTV inside your horizon</span>
          <b id="lv_out_ltv">{out.ltv}</b>
          <span className="tlv-sb">
            Contribution you can expect to collect by then.
          </span>
        </div>
        <div className="tlv-o">
          <span className="tlv-lb">Expected orders by then</span>
          <b id="lv_out_orders">{out.orders}</b>
          <span className="tlv-sb">
            Including the first one. Derived from the repeat rate.
          </span>
        </div>
        <div className="tlv-o">
          <span className="tlv-lb">LTV if the curve runs out</span>
          <b id="lv_out_full">{out.full}</b>
          <span className="tlv-sb">
            The whole geometric series, however long it takes.
          </span>
        </div>
        <div className={`tlv-o${out.shareCls}`}>
          <span className="tlv-lb">Share collected in the horizon</span>
          <b id="lv_out_share">{out.share}</b>
          <span className="tlv-sb">
            How much of the full figure lands inside it.
          </span>
        </div>
        <div className={`tlv-o${out.ratioCls}`}>
          <span className="tlv-lb">LTV to CAC in the horizon</span>
          <b id="lv_out_ratio">{out.ratio}</b>
          <span className="tlv-sb">
            Green at 3:1 or better, amber below 1:1.
          </span>
        </div>
        <div className="tlv-o">
          <span className="tlv-lb">Half the value is in by</span>
          <b id="lv_out_half">{out.half}</b>
          <span className="tlv-sb">
            Months until half of lifetime contribution has arrived.
          </span>
        </div>
      </div>
      <p className="tlv-note">
        With a repeat rate <em>r</em> per period, the expected number of
        orders after <em>n</em> periods is (1 − r<sup>n</sup>) ÷ (1 − r),
        and over an unlimited horizon it is simply 1 ÷ (1 − r). Multiply by
        contribution per order and you have lifetime value without ever
        assuming a lifespan.{" "}
        <strong>Half the value is in by</strong> solves log(0.5) ÷ log(r)
        for the number of periods. This is a constant-rate model: it assumes
        the share who reorder stays the same period to period, which is
        close enough for planning but slightly pessimistic in the tail,
        because customers who have already reordered several times tend to
        keep going. No discount rate is applied here — the{" "}
        <a href="/tools/customer-lifetime-value-calculator/">
          customer lifetime value calculator
        </a>{" "}
        handles present value if you need it.
      </p>
    </div>
  );
}
