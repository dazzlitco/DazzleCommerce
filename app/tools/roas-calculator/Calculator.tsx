"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. money(): USD currency style,
// no decimals, "—" when not finite (live uses toLocaleString(undefined,
// ...) — the browser default; "en-US" here is the same rendering and is
// deterministic under SSR). pct(): toFixed(1) + "%", "—" when not finite.
// num(): toFixed(d), "—" when not finite.
// roasA = sa>0 ? ra/sa : NaN; roasB = sb>0 ? rb/sb : NaN;
// spend = sa+sb; paidRev = ra+rb;
// combined = spend>0 ? paidRev/spend : NaN;
// blended = spend>0 && tot>0 ? tot/spend : NaN;
// share = tot>0 ? paidRev/tot*100 : NaN;
// maxSpend = tgt>0 ? paidRev/tgt : NaN.
// Tile classes (live): the COMBINED tile is the key tile —
// "dzc-o key" + " warn" iff combined finite && tgt finite && tgt>0 &&
// combined<tgt. The SHARE tile is "dzc-o" + " warn" iff share finite &&
// share>100. No green class is set by this script. Only the VALUE colour
// changes (warn #B45309); the key tile keeps its #EFF4FD background in
// every state.
// NOTE: Channel A spend 0/empty -> Channel A ROAS "—" only; Combined
// inflates (paidRev over Channel B spend alone) and Blended inflates
// (total over Channel B spend alone); share and maxSpend keep values.
// NOTE: empty target -> maxSpend "—" and Combined stays key without warn.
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
  const [sa, setSa] = useState("12000");
  const [ra, setRa] = useState("48000");
  const [sb, setSb] = useState("6000");
  const [rb, setRb] = useState("15000");
  const [tot, setTot] = useState("90000");
  const [tgt, setTgt] = useState("4");

  const out = useMemo(() => {
    const a = toNum(sa);
    const b = toNum(ra);
    const c = toNum(sb);
    const d = toNum(rb);
    const t = toNum(tot);
    const g = toNum(tgt);

    const roasA = a > 0 ? b / a : NaN;
    const roasB = c > 0 ? d / c : NaN;
    const spend = a + c;
    const paidRev = b + d;
    const combined = spend > 0 ? paidRev / spend : NaN;
    const blended = spend > 0 && t > 0 ? t / spend : NaN;
    const share = t > 0 ? (paidRev / t) * 100 : NaN;
    const maxSpend = g > 0 ? paidRev / g : NaN;

    const combinedCls =
      Number.isFinite(combined) &&
      Number.isFinite(g) &&
      g > 0 &&
      combined < g
        ? " warn"
        : "";
    const shareCls =
      Number.isFinite(share) && share > 100 ? " warn" : "";

    return {
      roasA: Number.isFinite(roasA) ? num(roasA, 2) + "x" : DASH,
      roasB: Number.isFinite(roasB) ? num(roasB, 2) + "x" : DASH,
      combined: Number.isFinite(combined) ? num(combined, 2) + "x" : DASH,
      combinedCls,
      blended: Number.isFinite(blended) ? num(blended, 2) + "x" : DASH,
      share: pct(share),
      shareCls,
      maxSpend: money(maxSpend),
    };
  }, [sa, ra, sb, rb, tot, tgt]);

  return (
    <div className="tro-tool">
      <div className="tro-grid">
        <div className="tro-f">
          <label htmlFor="tz_sa">Channel A spend</label>
          <span className="tro-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tz_sa"
              value={sa}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setSa(e.target.value)}
            />
          </span>
          <span className="tro-hint">
            Search and Shopping, for example. Gross media cost for the
            period.
          </span>
        </div>
        <div className="tro-f">
          <label htmlFor="tz_ra">Channel A reported revenue</label>
          <span className="tro-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tz_ra"
              value={ra}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setRa(e.target.value)}
            />
          </span>
          <span className="tro-hint">
            As the platform reports it, for the same period.
          </span>
        </div>
        <div className="tro-f">
          <label htmlFor="tz_sb">Channel B spend</label>
          <span className="tro-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tz_sb"
              value={sb}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setSb(e.target.value)}
            />
          </span>
          <span className="tro-hint">
            Paid social, for example. Set to zero if you only run one
            channel.
          </span>
        </div>
        <div className="tro-f">
          <label htmlFor="tz_rb">Channel B reported revenue</label>
          <span className="tro-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tz_rb"
              value={rb}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setRb(e.target.value)}
            />
          </span>
          <span className="tro-hint">
            As that platform reports it, for the same period.
          </span>
        </div>
        <div className="tro-f">
          <label htmlFor="tz_tot">Total store revenue</label>
          <span className="tro-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tz_tot"
              value={tot}
              step={100}
              min={0}
              className="pre"
              onChange={(e) => setTot(e.target.value)}
            />
          </span>
          <span className="tro-hint">
            Everything the business took in the period, from your own back
            office.
          </span>
        </div>
        <div className="tro-f">
          <label htmlFor="tz_tgt">Target ROAS</label>
          <span className="tro-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tz_tgt"
              value={tgt}
              step={0.1}
              min={0}
              className="sfx"
              onChange={(e) => setTgt(e.target.value)}
            />
            <i className="sfx">x</i>
          </span>
          <span className="tro-hint">
            The number the account is optimising toward. Use your
            break-even plus profit.
          </span>
        </div>
      </div>
      <div className="tro-out">
        <div className="tro-o">
          <span className="tro-lb">Channel A ROAS</span>
          <b id="tz_out_a">{out.roasA}</b>
          <span className="tro-sb">
            Reported revenue divided by that channel’s spend
          </span>
        </div>
        <div className="tro-o">
          <span className="tro-lb">Channel B ROAS</span>
          <b id="tz_out_b">{out.roasB}</b>
          <span className="tro-sb">
            Reported revenue divided by that channel’s spend
          </span>
        </div>
        <div className={`tro-o key${out.combinedCls}`}>
          <span className="tro-lb">Combined paid ROAS</span>
          <b id="tz_out_comb">{out.combined}</b>
          <span className="tro-sb">
            All reported revenue over all media spend
          </span>
        </div>
        <div className="tro-o">
          <span className="tro-lb">Blended ROAS (MER)</span>
          <b id="tz_out_blend">{out.blended}</b>
          <span className="tro-sb">
            Total store revenue over total media spend
          </span>
        </div>
        <div className={`tro-o${out.shareCls}`}>
          <span className="tro-lb">Paid share of store revenue</span>
          <b id="tz_out_share">{out.share}</b>
          <span className="tro-sb">
            Over 100% means the channels claim more than the store took
          </span>
        </div>
        <div className="tro-o">
          <span className="tro-lb">Spend allowed at target</span>
          <b id="tz_out_max">{out.maxSpend}</b>
          <span className="tro-sb">
            What you could spend and still hit the target on this revenue
          </span>
        </div>
      </div>
      <p className="tro-note">
        <strong>Formula:</strong> channel ROAS = reported revenue ÷ that
        channel’s spend. Combined paid ROAS = all reported revenue ÷ all
        spend. Blended ROAS, sometimes called MER, = total store revenue ÷
        total media spend. Paid share = reported revenue ÷ total store
        revenue. Spend allowed at target = reported revenue ÷ target.
        Nothing is sent anywhere — this runs entirely in your browser.
      </p>
    </div>
  );
}
