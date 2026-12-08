"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// aov=ord>0?rev/ord:NaN; upt=ord>0?items/ord:NaN; price=items>0?rev/items:NaN;
// gap=(isFinite(aov)&&th>0)?th-aov:NaN; newAov=isFinite(aov)?aov*(1+up/100):NaN;
// extra=(isFinite(newAov)&&ord>0)?ord*(newAov-aov)*mg/100:NaN;
// money(): USD, no decimals, "—" when not finite. upt/price: 2 decimals.
// Gap tile: "good" when ratio = gap/aov*100 is 8–25% inclusive, "warn" when
// finite but outside the band, plain when not finite. Extra tile: "good"
// when extra is finite and > 0. Orders 0/empty dashes five outputs but the
// average item price keeps its value (revenue ÷ items, not orders).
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
  const [rev, setRev] = useState("148000");
  const [orders, setOrders] = useState("1850");
  const [items, setItems] = useState("3330");
  const [margin, setMargin] = useState("38");
  const [thresh, setThresh] = useState("75");
  const [uplift, setUplift] = useState("10");

  const out = useMemo(() => {
    const r = toNum(rev);
    const o = toNum(orders);
    const it = toNum(items);
    const mg = toNum(margin);
    const th = toNum(thresh);
    const up = toNum(uplift);

    const aov = o > 0 ? r / o : NaN;
    const upt = o > 0 ? it / o : NaN;
    const price = it > 0 ? r / it : NaN;
    const gap = Number.isFinite(aov) && th > 0 ? th - aov : NaN;
    const newAov = Number.isFinite(aov) ? aov * (1 + up / 100) : NaN;
    const extra =
      Number.isFinite(newAov) && o > 0 ? o * (newAov - aov) * (mg / 100) : NaN;

    const ratio = Number.isFinite(gap) ? (gap / aov) * 100 : NaN;
    const gapCls = Number.isFinite(ratio)
      ? ratio >= 8 && ratio <= 25
        ? " good"
        : " warn"
      : "";
    const extraCls =
      Number.isFinite(extra) && extra > 0 ? " good" : "";

    return {
      aov: money(aov),
      upt: num(upt, 2),
      price: Number.isFinite(price) ? "$" + num(price, 2) : DASH,
      gap: money(gap),
      gapCls,
      newAov: money(newAov),
      extra: money(extra),
      extraCls,
    };
  }, [rev, orders, items, margin, thresh, uplift]);

  return (
    <div className="tav-tool">
      <div className="tav-grid">
        <div className="tav-f">
          <label htmlFor="av_rev">Revenue in the period</label>
          <span className="tav-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="av_rev"
              value={rev}
              step={1000}
              min={0}
              className="pre"
              onChange={(e) => setRev(e.target.value)}
            />
          </span>
          <span className="tav-hint">
            Net of discounts and returns, before tax and delivery income.
          </span>
        </div>
        <div className="tav-f">
          <label htmlFor="av_orders">Orders in the period</label>
          <span className="tav-ip">
            <input
              type="number"
              inputMode="decimal"
              id="av_orders"
              value={orders}
              step={10}
              min={0}
              className="plain"
              onChange={(e) => setOrders(e.target.value)}
            />
          </span>
          <span className="tav-hint">
            Completed orders over exactly the same date range.
          </span>
        </div>
        <div className="tav-f">
          <label htmlFor="av_items">Items sold</label>
          <span className="tav-ip">
            <input
              type="number"
              inputMode="decimal"
              id="av_items"
              value={items}
              step={10}
              min={0}
              className="plain"
              onChange={(e) => setItems(e.target.value)}
            />
          </span>
          <span className="tav-hint">
            Total units across those orders, not distinct products.
          </span>
        </div>
        <div className="tav-f">
          <label htmlFor="av_margin">Contribution margin</label>
          <span className="tav-ip">
            <input
              type="number"
              inputMode="decimal"
              id="av_margin"
              value={margin}
              step={1}
              min={0}
              max={100}
              className="sfx"
              onChange={(e) => setMargin(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tav-hint">
            After cost of goods, fees and delivery. Not gross margin.
          </span>
        </div>
        <div className="tav-f">
          <label htmlFor="av_thresh">Free delivery threshold</label>
          <span className="tav-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="av_thresh"
              value={thresh}
              step={5}
              min={0}
              className="pre"
              onChange={(e) => setThresh(e.target.value)}
            />
          </span>
          <span className="tav-hint">
            The basket value at which delivery becomes free. Enter 0 if you
            have none.
          </span>
        </div>
        <div className="tav-f">
          <label htmlFor="av_uplift">Uplift to test</label>
          <span className="tav-ip">
            <input
              type="number"
              inputMode="decimal"
              id="av_uplift"
              value={uplift}
              step={1}
              min={0}
              className="sfx"
              onChange={(e) => setUplift(e.target.value)}
            />
            <i className="sfx">%</i>
          </span>
          <span className="tav-hint">
            A relative increase in average order value you want to price.
          </span>
        </div>
      </div>
      <div className="tav-out">
        <div className="tav-o key">
          <span className="tav-lb">Average order value</span>
          <b id="av_out_aov">{out.aov}</b>
          <span className="tav-sb">Revenue ÷ orders. The headline number.</span>
        </div>
        <div className="tav-o">
          <span className="tav-lb">Items per order</span>
          <b id="av_out_upt">{out.upt}</b>
          <span className="tav-sb">Lever one: how many things go in a basket.</span>
        </div>
        <div className="tav-o">
          <span className="tav-lb">Average item price</span>
          <b id="av_out_price">{out.price}</b>
          <span className="tav-sb">Lever two: what each of those things costs.</span>
        </div>
        <div className={`tav-o${out.gapCls}`}>
          <span className="tav-lb">Threshold gap</span>
          <b id="av_out_gap">{out.gap}</b>
          <span className="tav-sb">
            Threshold minus AOV. Green when it sits 8–25% above.
          </span>
        </div>
        <div className="tav-o">
          <span className="tav-lb">AOV at your uplift</span>
          <b id="av_out_new">{out.newAov}</b>
          <span className="tav-sb">What the target would actually look like.</span>
        </div>
        <div className={`tav-o${out.extraCls}`}>
          <span className="tav-lb">Extra contribution</span>
          <b id="av_out_extra">{out.extra}</b>
          <span className="tav-sb">
            What that uplift adds per period at your margin.
          </span>
        </div>
      </div>
      <p className="tav-note">
        Average order value = revenue ÷ orders. It is the product of two
        things you can act on separately: items per order (orders ÷ items
        inverted) and average item price. Raising AOV means moving one of
        them, and they respond to completely different work — basket size to
        bundling, thresholds and cross-sells; item price to range architecture
        and merchandising. <strong>Threshold gap</strong> is your free
        delivery threshold minus your AOV: a threshold at or below AOV is
        already cleared by most baskets and pulls nothing, while one placed
        roughly 8–25% above gives a large share of customers a reason to add
        an item. The extra contribution figure deliberately uses contribution
        rather than revenue, because a basket grown with discounted add-ons
        can raise AOV while lowering profit.
      </p>
    </div>
  );
}
