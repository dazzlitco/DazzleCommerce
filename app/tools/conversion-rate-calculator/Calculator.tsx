"use client";

import { useMemo, useState } from "react";

const DASH = "—";

// Ported 1:1 from the live page's inline script (served HTML).
// g(): parseFloat, empty/non-numeric -> 0. pct(): toFixed(1)+"%",
// "—" when not finite. money(): locale USD, 0 fraction digits, "—"
// when not finite.
// cvr=sess>0?orders/sess*100:NaN; viewRate=sess>0?views/sess*100:NaN;
// cartRate=views>0?carts/views*100:NaN;
// startRate=carts>0?check/carts*100:NaN;
// completeRate=check>0?orders/check*100:NaN;
// lift=(orders>0&&aov>0)?orders*0.1*aov:NaN.
// Tile colours are FIXED classes in the served HTML, NOT value-driven:
// Conversion rate "dzc-o key" (blue, 35px); Reached a product / Added to
// cart / Began checkout plain "dzc-o" (blue, 29px); Finished checkout
// "dzc-o good" (green #0D9668); Value of a 10% lift "dzc-o warn" (amber
// #B45309). The script never toggles classes.
// NOTE: sessions 0/empty does NOT dash everything: Conversion rate and
// Reached a product dash (both divide by sessions), but Added to cart,
// Began checkout, Finished checkout and the lift KEEP their values
// (their denominators are the other session counts, not sessions).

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
  const [sess, setSess] = useState("120000");
  const [views, setViews] = useState("54000");
  const [carts, setCarts] = useState("9800");
  const [check, setCheck] = useState("5200");
  const [orders, setOrders] = useState("2160");
  const [aov, setAov] = useState("80");

  const out = useMemo(() => {
    const s = toNum(sess);
    const vw = toNum(views);
    const ca = toNum(carts);
    const ch = toNum(check);
    const od = toNum(orders);
    const av = toNum(aov);

    const cvr = s > 0 ? (od / s) * 100 : NaN;
    const viewRate = s > 0 ? (vw / s) * 100 : NaN;
    const cartRate = vw > 0 ? (ca / vw) * 100 : NaN;
    const startRate = ca > 0 ? (ch / ca) * 100 : NaN;
    const completeRate = ch > 0 ? (od / ch) * 100 : NaN;
    const lift = od > 0 && av > 0 ? od * 0.1 * av : NaN;

    return {
      cvr: pct(cvr),
      viewRate: pct(viewRate),
      cartRate: pct(cartRate),
      startRate: pct(startRate),
      completeRate: pct(completeRate),
      lift: money(lift),
    };
  }, [sess, views, carts, check, orders, aov]);

  return (
    <div className="tcn-tool">
      <div className="tcn-grid">
        <div className="tcn-f">
          <label htmlFor="tn_sess">Sessions</label>
          <span className="tcn-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tn_sess"
              value={sess}
              step={1000}
              min={0}
              onChange={(e) => setSess(e.target.value)}
            />
          </span>
          <span className="tcn-hint">
            Total sessions in the period, all devices and channels.
          </span>
        </div>
        <div className="tcn-f">
          <label htmlFor="tn_views">Sessions with a product view</label>
          <span className="tcn-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tn_views"
              value={views}
              step={1000}
              min={0}
              onChange={(e) => setViews(e.target.value)}
            />
          </span>
          <span className="tcn-hint">
            Sessions that reached at least one product detail page.
          </span>
        </div>
        <div className="tcn-f">
          <label htmlFor="tn_carts">Sessions with an add to cart</label>
          <span className="tcn-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tn_carts"
              value={carts}
              step={100}
              min={0}
              onChange={(e) => setCarts(e.target.value)}
            />
          </span>
          <span className="tcn-hint">
            Sessions where at least one item was added to the cart.
          </span>
        </div>
        <div className="tcn-f">
          <label htmlFor="tn_check">Sessions that began checkout</label>
          <span className="tcn-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tn_check"
              value={check}
              step={100}
              min={0}
              onChange={(e) => setCheck(e.target.value)}
            />
          </span>
          <span className="tcn-hint">
            Sessions that reached the first checkout step.
          </span>
        </div>
        <div className="tcn-f">
          <label htmlFor="tn_orders">Orders</label>
          <span className="tcn-ip">
            <input
              type="number"
              inputMode="decimal"
              id="tn_orders"
              value={orders}
              step={10}
              min={0}
              onChange={(e) => setOrders(e.target.value)}
            />
          </span>
          <span className="tcn-hint">
            Completed orders in the same period.
          </span>
        </div>
        <div className="tcn-f">
          <label htmlFor="tn_aov">Average order value</label>
          <span className="tcn-ip">
            <i>$</i>
            <input
              type="number"
              inputMode="decimal"
              id="tn_aov"
              value={aov}
              step={5}
              min={0}
              className="pre"
              onChange={(e) => setAov(e.target.value)}
            />
          </span>
          <span className="tcn-hint">
            Revenue divided by orders, before tax and shipping.
          </span>
        </div>
      </div>
      <div className="tcn-out">
        <div className="tcn-o key">
          <span className="tcn-lb">Conversion rate</span>
          <b id="tn_out_cvr">{out.cvr}</b>
          <span className="tcn-sb">
            Orders ÷ sessions. The headline number.
          </span>
        </div>
        <div className="tcn-o">
          <span className="tcn-lb">Reached a product</span>
          <b id="tn_out_view">{out.viewRate}</b>
          <span className="tcn-sb">
            Product-view sessions ÷ sessions.
          </span>
        </div>
        <div className="tcn-o">
          <span className="tcn-lb">Added to cart</span>
          <b id="tn_out_cart">{out.cartRate}</b>
          <span className="tcn-sb">
            Add-to-cart sessions ÷ product-view sessions.
          </span>
        </div>
        <div className="tcn-o">
          <span className="tcn-lb">Began checkout</span>
          <b id="tn_out_start">{out.startRate}</b>
          <span className="tcn-sb">
            Checkout starts ÷ add-to-cart sessions.
          </span>
        </div>
        <div className="tcn-o good">
          <span className="tcn-lb">Finished checkout</span>
          <b id="tn_out_complete">{out.completeRate}</b>
          <span className="tcn-sb">Orders ÷ checkout starts.</span>
        </div>
        <div className="tcn-o warn">
          <span className="tcn-lb">Value of a 10% lift</span>
          <b id="tn_out_lift">{out.lift}</b>
          <span className="tcn-sb">
            Extra revenue per period if the rate rose a tenth.
          </span>
        </div>
      </div>
      <p className="tcn-note">
        Conversion rate = orders ÷ sessions × 100. Each step rate divides
        the sessions that reached that step by the sessions that reached the
        one before it, so the four multiply back to the headline rate. The
        lift figure is orders × 0.1 × average order value — a ten per cent
        relative improvement, not ten percentage points.
      </p>
    </div>
  );
}
