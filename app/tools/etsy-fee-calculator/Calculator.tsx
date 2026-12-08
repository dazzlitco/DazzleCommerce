"use client";

import { useState } from "react";

// Port of the live calculator script (inline in the served HTML, elementor
// page 2260). Fully live — no calculate button, no validation: outputs
// recalculate on every input/change, and an empty or zero item price is
// silently treated as 0. All formulas, strings, limits and class toggles are
// taken from that script verbatim.

const DASH = String.fromCharCode(8212);

function g(v: string): number {
  const n = parseFloat(v);
  return isFinite(n) ? n : 0;
}

function n2(v: number): string {
  return isFinite(v)
    ? v < 0
      ? "-" + Math.abs(v).toFixed(2)
      : v.toFixed(2)
    : DASH;
}

function pct(v: number): string {
  return isFinite(v) ? v.toFixed(1) + "%" : DASH;
}

type Country = { label: string; value: string };

const COUNTRIES: Country[] = [
  { label: "United States — 3% + 0.25", value: "3|0.25|0" },
  { label: "United Kingdom — 4% + 0.20", value: "4|0.20|0.48" },
  { label: "Canada, domestic or US orders — 3% + 0.25", value: "3|0.25|0.50" },
  { label: "Canada, international orders — 4% + 0.25", value: "4|0.25|0.50" },
  { label: "Australia, domestic orders — 3% + 0.25", value: "3|0.25|0" },
  { label: "Australia, international orders — 4% + 0.25", value: "4|0.25|0" },
  { label: "New Zealand, domestic orders — 3% + 0.30", value: "3|0.30|0" },
  { label: "New Zealand, international orders — 4% + 0.30", value: "4|0.30|0" },
  {
    label:
      "Ireland, Germany, Netherlands, Austria, Belgium, Portugal or Finland — 4% + 0.30",
    value: "4|0.30|0",
  },
  { label: "France — 4% + 0.30", value: "4|0.30|1.14" },
  { label: "Italy — 4% + 0.30", value: "4|0.30|0.80" },
  { label: "Spain — 4% + 0.30", value: "4|0.30|0.88" },
  { label: "Hungary — 4% + 0.30", value: "4|0.30|1.97" },
  { label: "Poland or another eurozone country — 4% + 0.30", value: "4|0.30|0" },
  { label: "India — 5% + 25 INR", value: "5|25|0.05" },
  { label: "Türkiye — 6.5% + 14 TRY", value: "6.5|14|1.67" },
  { label: "Vietnam — 4.5% + 11,500 VND", value: "4.5|11500|1.24" },
  { label: "Singapore — 4.4% + 0.35", value: "4.4|0.35|0" },
  { label: "Hong Kong — 4.4% + 2.00", value: "4.4|2|0" },
  { label: "Switzerland — 4% + 0.50", value: "4|0.50|0" },
  { label: "Sweden — 4% + 3.00", value: "4|3|0" },
  { label: "Norway or Denmark — 4% + 2.50", value: "4|2.50|0" },
  { label: "Mexico or South Africa — 4.5% + 8", value: "4.5|8|0" },
  { label: "Israel — 4.5% + 2", value: "4.5|2|0" },
  { label: "Japan — 6% + 0.30 USD", value: "6|0.30|0" },
  { label: "Elsewhere — 6.5% + 0.30 USD", value: "6.5|0.30|0" },
];

export default function Calculator() {
  const [price, setPrice] = useState("30");
  const [ship, setShip] = useState("6");
  const [country, setCountry] = useState("3|0.25|0");
  const [offsite, setOffsite] = useState("0");
  const [cogs, setCogs] = useState("9");
  const [shipcost, setShipcost] = useState("7");
  const [other, setOther] = useState("1.20");
  const [fx, setFx] = useState(false);

  const p = g(price);
  const s = g(ship);
  const cg = g(cogs);
  const sc = g(shipcost);
  const ot = g(other);

  const parts = (country || "3|0.25|0").split("|");
  const ppPct = parseFloat(parts[0]) || 0;
  const ppFlat = parseFloat(parts[1]) || 0;
  const regPct = parseFloat(parts[2]) || 0;
  const offPct = parseFloat(offsite) || 0;
  const fxPct = fx ? 2.5 : 0;

  const LIST = 0.2;
  const TXN = 6.5;
  const CAP = 100;
  const base = p + s;
  const fList = LIST;
  const fTxn = (base * TXN) / 100;
  const fPP = (base * ppPct) / 100 + ppFlat;
  const fReg = (base * regPct) / 100;
  const fFx = (base * fxPct) / 100;
  const fOff = Math.min((base * offPct) / 100, CAP);
  const total = fList + fTxn + fPP + fReg + fFx + fOff;
  const net = base - total;
  const profit = net - cg - sc - ot;
  const share = base > 0 ? (total / base) * 100 : NaN;
  const margin = base > 0 ? (profit / base) * 100 : NaN;
  const r = (TXN + ppPct + regPct + fxPct + offPct) / 100;
  const beBase =
    r < 1 ? (LIST + ppFlat + cg + sc + ot) / (1 - r) : NaN;
  const be = isFinite(beBase) ? beBase - s : NaN;

  const profitCls =
    "tef-o key" +
    (isFinite(profit) ? (profit <= 0 ? " warn" : " good") : "");
  const marginCls =
    "tef-o" +
    (isFinite(margin)
      ? margin < 10
        ? " warn"
        : margin >= 25
          ? " good"
          : ""
      : "");
  const shareCls =
    "tef-o" + (isFinite(share) && share > 25 ? " warn" : "");

  const dPP = ppPct + "% of " + n2(base) + " plus " + n2(ppFlat) + " fixed";
  const dReg =
    regPct > 0 ? regPct + "% of item price plus shipping" : "Not charged in your country";
  const dFx = fxPct > 0 ? "2.5% of the sale amount" : "Not applicable — same currency";
  const dOff =
    offPct > 0 ? offPct + "% of the order, capped at 100" : "Not an attributed order";

  return (
    <div className="tef-tool">
      <div className="tef-grid">
        <div className="tef-f">
          <label htmlFor="et_price">Item price</label>
          <span className="tef-ip">
            <input
              id="et_price"
              inputMode="decimal"
              min={0}
              step={1}
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </span>
          <span className="tef-hint">
            What the buyer pays for the item, in your shop currency.
          </span>
        </div>
        <div className="tef-f">
          <label htmlFor="et_ship">Shipping you charge</label>
          <span className="tef-ip">
            <input
              id="et_ship"
              inputMode="decimal"
              min={0}
              step={0.5}
              type="number"
              value={ship}
              onChange={(e) => setShip(e.target.value)}
            />
          </span>
          <span className="tef-hint">
            Include gift wrap and personalisation charges here — Etsy&apos;s
            fees apply to them too.
          </span>
        </div>
        <div className="tef-f">
          <label htmlFor="et_country">Your bank account country</label>
          <select
            id="et_country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            {COUNTRIES.map((c) => (
              <option key={c.value + c.label} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <span className="tef-hint">
            Sets your payment processing fee and any regulatory operating fee.
          </span>
        </div>
        <div className="tef-f">
          <label htmlFor="et_offsite">Offsite Ads on this order</label>
          <select
            id="et_offsite"
            value={offsite}
            onChange={(e) => setOffsite(e.target.value)}
          >
            <option value="0">No — not an attributed order</option>
            <option value="15">Yes, 15% — under $10k in sales</option>
            <option value="12">Yes, 12% — past $10k in sales</option>
          </select>
          <span className="tef-hint">
            Only charged when a buyer reaches you through an Etsy-bought ad
            within 30 days.
          </span>
        </div>
        <div className="tef-f">
          <label htmlFor="et_cogs">Cost to make or buy it</label>
          <span className="tef-ip">
            <input
              id="et_cogs"
              inputMode="decimal"
              min={0}
              step={0.5}
              type="number"
              value={cogs}
              onChange={(e) => setCogs(e.target.value)}
            />
          </span>
          <span className="tef-hint">
            Materials, blanks or wholesale cost, plus freight in.
          </span>
        </div>
        <div className="tef-f">
          <label htmlFor="et_shipcost">What shipping costs you</label>
          <span className="tef-ip">
            <input
              id="et_shipcost"
              inputMode="decimal"
              min={0}
              step={0.5}
              type="number"
              value={shipcost}
              onChange={(e) => setShipcost(e.target.value)}
            />
          </span>
          <span className="tef-hint">
            The label you actually buy, which is often more than you charged.
          </span>
        </div>
        <div className="tef-f">
          <label htmlFor="et_other">Other cost per order</label>
          <span className="tef-ip">
            <input
              id="et_other"
              inputMode="decimal"
              min={0}
              step={0.25}
              type="number"
              value={other}
              onChange={(e) => setOther(e.target.value)}
            />
          </span>
          <span className="tef-hint">
            Packaging, inserts, card, your own time if you cost it.
          </span>
        </div>
      </div>
      <label className="tef-chk">
        <input
          id="et_fx"
          type="checkbox"
          checked={fx}
          onChange={(e) => setFx(e.target.checked)}
        />
        <span>
          My listing currency is different from my payment account currency,
          so Etsy adds a 2.5% currency conversion fee.
        </span>
      </label>
      <div className="tef-out">
        <div className="tef-o key">
          <b>{n2(total)}</b>
          <span className="tef-lb">Total Etsy fees</span>
          <span className="tef-sb">Everything Etsy takes from this order</span>
        </div>
        <div className={shareCls}>
          <b>{pct(share)}</b>
          <span className="tef-lb">Fees as a share</span>
          <span className="tef-sb">Of what the buyer paid you</span>
        </div>
        <div className="tef-o">
          <b>{n2(net)}</b>
          <span className="tef-lb">You keep</span>
          <span className="tef-sb">After fees, before your own costs</span>
        </div>
        <div className={profitCls}>
          <b>{n2(profit)}</b>
          <span className="tef-lb">Profit</span>
          <span className="tef-sb">
            After fees, goods, shipping and other costs
          </span>
        </div>
        <div className={marginCls}>
          <b>{pct(margin)}</b>
          <span className="tef-lb">Margin</span>
          <span className="tef-sb">Profit over what the buyer paid</span>
        </div>
        <div className="tef-o">
          <b>{n2(be)}</b>
          <span className="tef-lb">Break-even price</span>
          <span className="tef-sb">The item price that leaves you nothing</span>
        </div>
      </div>
      <div className="tef-brk">
        <table>
          <thead>
            <tr>
              <th>Fee</th>
              <th>How it is worked out</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Listing fee</td>
              <td>0.20 per listing, charged whether or not it sells</td>
              <td>{n2(fList)}</td>
            </tr>
            <tr>
              <td>Transaction fee</td>
              <td>6.5% of item price plus shipping</td>
              <td>{n2(fTxn)}</td>
            </tr>
            <tr>
              <td>Payment processing</td>
              <td>{dPP}</td>
              <td>{n2(fPP)}</td>
            </tr>
            <tr>
              <td>Regulatory operating fee</td>
              <td>{dReg}</td>
              <td>{regPct > 0 ? n2(fReg) : "0.00"}</td>
            </tr>
            <tr>
              <td>Currency conversion</td>
              <td>{dFx}</td>
              <td>{fxPct > 0 ? n2(fFx) : "0.00"}</td>
            </tr>
            <tr>
              <td>Offsite Ads</td>
              <td>{dOff}</td>
              <td>{offPct > 0 ? n2(fOff) : "0.00"}</td>
            </tr>
            <tr>
              <td>Total</td>
              <td>What Etsy takes from this order</td>
              <td>{n2(total)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="tef-note">
        <strong>Rates checked 11 October 2026</strong> against Etsy&apos;s own
        fee pages. Etsy changes these, so confirm anything that matters on{" "}
        <a
          href="https://www.etsy.com/legal/fees/"
          rel="nofollow noopener"
          target="_blank"
        >
          Etsy&apos;s fee page
        </a>{" "}
        before you price a product on it. All amounts are in your own shop
        currency, except the few countries where Etsy states the fixed part of
        the processing fee in USD. This does not include Etsy Ads, shipping
        label purchases, Etsy Plus at $10 a month, Pattern at $15 a month, or
        any sales tax or VAT on fees, because those sit outside a single order.
      </p>
    </div>
  );
}
