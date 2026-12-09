"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). num(): toFixed(d), "—" when not finite.
// blended = cust>0 ? tot/cust : NaN; paidCac = pcust>0 ? paid/pcust : NaN;
// orders = rep>0 ? rep : 1; be1 = contrib; be12 = contrib*orders;
// headroom = isFinite(blended) ? be12-blended : NaN;
// payback = contrib>0 && isFinite(blended) ? blended/contrib : NaN.
// Tile classes (live): blended tile is "dzc-o key" + " warn" iff finite
// headroom && headroom<0. Headroom tile is "dzc-o" + " good" iff finite
// headroom>0, " warn" iff finite headroom<=0, plain iff headroom is NaN
// (i.e. blended is "—"). Only the VALUE colour changes (warn #B45309,
// good #0D9668); the key tile keeps its #EFF4FD background in every state.
// NOTE: new customers 0/empty -> blended "—", headroom "—", payback "—";
// paid CAC and both break-evens keep their values (they do not depend on
// cust). NOTE: rep 0/empty -> orders falls back to 1, so be12 == be1.
function money(v: number): string {
  if (!Number.isFinite(v)) return DASH;
  return v.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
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
  const [tot, setTot] = useState("18000");
  const [cust, setCust] = useState("420");
  const [paid, setPaid] = useState("12000");
  const [pcust, setPcust] = useState("260");
  const [contrib, setContrib] = useState("26");
  const [rep, setRep] = useState("1.4");

  const out = useMemo(() => {
    const t = toNum(tot);
    const c = toNum(cust);
    const p = toNum(paid);
    const pc = toNum(pcust);
    const co = toNum(contrib);
    const r = toNum(rep);

    const blended = c > 0 ? t / c : NaN;
    const paidCac = pc > 0 ? p / pc : NaN;
    const orders = r > 0 ? r : 1;
    const be1 = co;
    const be12 = co * orders;
    const headroom = Number.isFinite(blended) ? be12 - blended : NaN;
    const payback = co > 0 && Number.isFinite(blended) ? blended / co : NaN;

    const blendedCls =
      Number.isFinite(headroom) && headroom < 0 ? " warn" : "";
    const headroomCls = Number.isFinite(headroom)
      ? headroom > 0
        ? " good"
        : " warn"
      : "";

    return {
      blended: money(blended),
      blendedCls,
      paidCac: money(paidCac),
      be1: money(be1),
      be12: money(be12),
      headroom: money(headroom),
      headroomCls,
      payback: num(payback, 2),
    };
  }, [tot, cust, paid, pcust, contrib, rep]);

  return (
    <div className="tca-tool">
      <div className="tca-grid">
        <div className="tca-f">
          <label htmlFor="tc_tot">Total marketing cost</label>
          <span className="tca-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tc_tot"
              value={tot}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setTot(e.target.value)}
            />
          </span>
          <span className="tca-hint">
            Media, agency fees, creative and tooling for the period.
            Everything, not just ads.
          </span>
        </div>
        <div className="tca-f">
          <label htmlFor="tc_cust">New customers acquired</label>
          <span className="tca-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tc_cust"
              value={cust}
              step={1}
              min={0}
              className="plain"
              onChange={(e) => setCust(e.target.value)}
            />
          </span>
          <span className="tca-hint">
            First-time buyers in the same period, from every source
            including organic.
          </span>
        </div>
        <div className="tca-f">
          <label htmlFor="tc_paid">Paid media spend only</label>
          <span className="tca-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tc_paid"
              value={paid}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setPaid(e.target.value)}
            />
          </span>
          <span className="tca-hint">
            The media subset of the figure above. Used for the paid CAC
            comparison.
          </span>
        </div>
        <div className="tca-f">
          <label htmlFor="tc_pcust">New customers from paid</label>
          <span className="tca-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tc_pcust"
              value={pcust}
              step={1}
              min={0}
              className="plain"
              onChange={(e) => setPcust(e.target.value)}
            />
          </span>
          <span className="tca-hint">
            As the platforms report them. Expect this to be generous.
          </span>
        </div>
        <div className="tca-f">
          <label htmlFor="tc_contrib">Contribution per order</label>
          <span className="tca-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tc_contrib"
              value={contrib}
              step={0.5}
              min={0}
              className="pre"
              onChange={(e) => setContrib(e.target.value)}
            />
          </span>
          <span className="tca-hint">
            After goods, fees, delivery and returns. Not gross profit.
          </span>
        </div>
        <div className="tca-f">
          <label htmlFor="tc_rep">Orders per customer, 12 months</label>
          <span className="tca-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tc_rep"
              value={rep}
              step={0.1}
              min={0}
              className="plain"
              onChange={(e) => setRep(e.target.value)}
            />
          </span>
          <span className="tca-hint">
            Set to 1 to judge the first order alone. Above 1 needs cohort
            data.
          </span>
        </div>
      </div>
      <div className="tca-out">
        <div className={`tca-o key${out.blendedCls}`}>
          <span className="tca-lb">Blended CAC</span>
          <b id="tc_out_blended">{out.blended}</b>
          <span className="tca-sb">
            Every marketing cost over every new customer
          </span>
        </div>
        <div className="tca-o">
          <span className="tca-lb">Paid CAC</span>
          <b id="tc_out_paid">{out.paidCac}</b>
          <span className="tca-sb">
            Media spend over platform-attributed new customers
          </span>
        </div>
        <div className="tca-o">
          <span className="tca-lb">Break-even CAC, first order</span>
          <b id="tc_out_be1">{out.be1}</b>
          <span className="tca-sb">
            The most you can pay and not lose money on one sale
          </span>
        </div>
        <div className="tca-o">
          <span className="tca-lb">Break-even CAC, 12 months</span>
          <b id="tc_out_be12">{out.be12}</b>
          <span className="tca-sb">
            With the repeat rate above, if you can finance the wait
          </span>
        </div>
        <div className={`tca-o${out.headroomCls}`}>
          <span className="tca-lb">Headroom on blended CAC</span>
          <b id="tc_out_head">{out.headroom}</b>
          <span className="tca-sb">
            Twelve-month break-even minus what you actually pay
          </span>
        </div>
        <div className="tca-o">
          <span className="tca-lb">Orders to pay back CAC</span>
          <b id="tc_out_pay">{out.payback}</b>
          <span className="tca-sb">
            How many purchases before the customer is in profit
          </span>
        </div>
      </div>
      <p className="tca-note">
        <strong>Formula:</strong> blended CAC = total marketing cost ÷ new
        customers. Paid CAC = media spend ÷ paid-attributed new customers.
        Break-even CAC on the first order is simply your contribution per
        order; over twelve months it is contribution × orders per customer.
        Headroom is the twelve-month break-even minus blended CAC, and
        orders to pay back is blended CAC ÷ contribution. Nothing is sent
        anywhere — this runs entirely in your browser.
      </p>
    </div>
  );
}
