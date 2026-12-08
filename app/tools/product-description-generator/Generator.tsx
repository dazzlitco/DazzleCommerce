"use client";

import { useMemo, useRef, useState } from "react";

// Port of the live generator script (inline in the served HTML, elementor
// page 2266). Deterministic template — no AI, no server calls. All logic,
// strings and limits are taken from that script verbatim.

const DASH = String.fromCharCode(8212);

function tidy(s: string): string {
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:?])/g, "$1")
    .replace(/([.;:,]){2,}/g, "$1")
    .replace(/\.\s*\./g, ".")
    .replace(/\s+$/, "")
    .trim();
}

function stop(s: string): string {
  s = tidy(s);
  if (!s) return "";
  return /[.!?]$/.test(s) ? s : s + ".";
}

function cap(s: string): string {
  if (!s) return s;
  const c = s.charAt(0);
  const d = s.charAt(1);
  if (d && d >= "A" && d <= "Z") return s;
  return c >= "a" && c <= "z" ? c.toUpperCase() + s.slice(1) : s;
}

function low(s: string): string {
  if (!s) return s;
  const a = s.charAt(0);
  const b = s.charAt(1);
  if (b && b >= "A" && b <= "Z") return s;
  return a >= "A" && a <= "Z" ? a.toLowerCase() + s.slice(1) : s;
}

function words(s: string): number {
  const t = s.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return t ? t.split(" ").length : 0;
}

function cut(s: string, n: number): string {
  if (s.length <= n) return s;
  let p = s.lastIndexOf(" ", n);
  if (p < Math.floor(n * 0.6)) p = n;
  return tidy(s.slice(0, p)).replace(/[\s,;:\-]+$/, "");
}

function art(s: string): string {
  return /^[aeiou]/i.test(s) ? "an" : "a";
}

function hasArt(s: string): boolean {
  return /^(the|a|an)\s+/i.test(s);
}

function deart(s: string): string {
  return s.replace(/^(the|a|an)\s+/i, "");
}

type Inputs = {
  name: string;
  type: string;
  spec: string;
  forWho: string;
  kw: string;
  brand: string;
  tone: string;
  len: string;
  mkt: string;
  feat: string;
};

function featuresOf(feat: string): string[] {
  const out: string[] = [];
  for (const line of feat.split(/\r?\n/)) {
    const x = tidy(line);
    if (x) out.push(x);
  }
  return out.slice(0, 5);
}

function subj(d: Inputs): string {
  if (!d.name) return "";
  return hasArt(d.name) ? d.name : "The " + d.name;
}

function titleOf(d: Inputs, lim: number): string {
  const parts: string[] = [];
  const nm = d.name || "";
  if (d.brand && nm.toLowerCase().indexOf(d.brand.toLowerCase()) !== 0)
    parts.push(d.brand);
  if (nm) parts.push(nm);
  const head = parts.join(" ");
  let tail = d.type || "";
  if (
    d.kw &&
    (head + " " + tail).toLowerCase().indexOf(d.kw.toLowerCase()) === -1
  )
    tail = tail ? tail + ", " + d.kw : d.kw;
  let out = tidy(head ? (tail ? head + " " + DASH + " " + tail : head) : tail);
  if (d.spec) {
    const sp = tidy(d.spec.split(",")[0]);
    if (sp && out.toLowerCase().indexOf(sp.toLowerCase()) === -1) {
      const cand = out + ", " + sp;
      if (cand.length <= lim) out = cand;
    }
  }
  return cut(out, lim);
}

function bulletsOf(d: Inputs, f: string[]): string[] {
  const o: string[] = [];
  for (let i = 0; i < f.length; i++) o.push(stop(cap(f[i])));
  if (d.spec && o.length < 5) o.push(stop("Specification: " + d.spec));
  if (d.forWho && o.length < 5) o.push(stop("Made for " + low(d.forWho)));
  return o.slice(0, 5);
}

function openers(d: Inputs): [string, string] {
  const who = d.forWho ? " for " + low(d.forWho) : "";
  const ty = low(d.type || "");
  const specS = d.spec ? stop(cap(d.spec)) : "";
  const s = subj(d);
  if (d.tone === "tech") {
    const a = s
      ? stop(deart(d.name) + (ty ? " " + DASH + " " + ty : "") + who)
      : ty
        ? stop(cap(ty) + who)
        : "";
    return [a, specS];
  }
  if (d.tone === "conv") {
    let b = ty ? stop("Looking for " + art(ty) + " " + ty + "?") : "";
    if (d.name) b = tidy(b + " " + stop("This is the " + deart(d.name)));
    if (who) b = tidy(b + " " + stop("Made" + who));
    return [b, specS];
  }
  const c = s
    ? ty
      ? stop(s + " is " + art(ty) + " " + ty + who)
      : stop(s + who)
    : ty
      ? stop("This is " + art(ty) + " " + ty + who)
      : "";
  return [c, specS];
}

function para(parts: string[]): string {
  const o: string[] = [];
  for (const p of parts) if (p) o.push(p);
  return tidy(o.join(" "));
}

type Built = {
  t: string;
  b: string[];
  s: string;
  f: string;
  n: number;
};

function build(d: Inputs): Built {
  const f = featuresOf(d.feat);
  const op = openers(d);
  const nShort = d.len === "s" ? 0 : d.len === "l" ? 2 : 1;
  const sent: string[] = [];
  for (let i = 0; i < f.length && i < nShort; i++) sent.push(stop(cap(f[i])));
  const shortT = para([op[0], op[1]].concat(sent));
  const rest: string[] = [];
  for (let j = nShort; j < f.length; j++) rest.push(stop(cap(f[j])));
  if (d.forWho && shortT.toLowerCase().indexOf(low(d.forWho)) === -1)
    rest.push(stop("It suits " + low(d.forWho)));
  const p2 = para(rest);
  const full = p2 ? shortT + "\n\n" + p2 : shortT;
  return {
    t: titleOf(d, parseInt(d.mkt, 10) || 70),
    b: bulletsOf(d, f),
    s: shortT,
    f: full,
    n: f.length,
  };
}

const DEFAULTS: Inputs = {
  name: "Alder Chef Knife",
  type: "20cm carbon steel chef knife",
  spec: "hand-forged carbon steel, 20cm blade, full tang",
  forWho: "home cooks who sharpen their own knives",
  kw: "carbon steel chef knife",
  brand: "",
  tone: "plain",
  len: "m",
  mkt: "70",
  feat: "Forged in one piece, so the blade cannot work loose from the handle\nTakes a 15-degree edge and holds it through a week of prep\nPatinas with use, which protects the steel\nSupplied with a saya and a sharpening guide",
};

function copyText(
  s: string,
  done: () => void,
): void {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(s).then(done, () => fallbackCopy(s, done));
  } else {
    fallbackCopy(s, done);
  }
}

function fallbackCopy(s: string, done: () => void): void {
  const ta = document.createElement("textarea");
  ta.value = s;
  ta.setAttribute("readonly", "");
  ta.style.position = "absolute";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    done();
  } catch {
    /* clipboard unavailable */
  }
  document.body.removeChild(ta);
}

export default function Generator() {
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS);
  const [cleared, setCleared] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const result = useMemo<Built | null>(() => {
    if (cleared) return null;
    return build(inputs);
  }, [inputs, cleared]);

  const lim = parseInt(inputs.mkt, 10) || 70;

  function set<K extends keyof Inputs>(key: K, value: Inputs[K]) {
    setCleared(false);
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  function handleCopy(key: string, text: string) {
    copyText(text, () => {
      setCopied(key);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 1400);
    });
  }

  // Clear per the live script: removes the outputs only — fields and
  // dropdowns keep their values.
  function handleClear() {
    setCleared(true);
    setCopied(null);
  }

  const fields: {
    key: "name" | "type" | "spec" | "forWho" | "kw" | "brand";
    label: string;
    hint: string;
    placeholder?: string;
    maxLength: number;
  }[] = [
    {
      key: "name",
      label: "Product name",
      hint: "Exactly as it appears on the product, without marketing words.",
      maxLength: 70,
    },
    {
      key: "type",
      label: "Product type",
      hint: "What the thing is, in the words a buyer would use.",
      maxLength: 70,
    },
    {
      key: "spec",
      label: "Materials, size or key spec",
      hint: "Only what you can verify from the product sheet.",
      maxLength: 90,
    },
    {
      key: "forWho",
      label: "Who it is for",
      hint: "Leave blank rather than guessing.",
      placeholder: "Optional",
      maxLength: 70,
    },
    {
      key: "kw",
      label: "Target keyword",
      hint: "Used once, in the first sentence, if it is not already there.",
      placeholder: "Optional",
      maxLength: 60,
    },
    {
      key: "brand",
      label: "Brand",
      hint: "Only if buyers search for it.",
      placeholder: "Optional",
      maxLength: 40,
    },
  ];

  const empty = !inputs.name.trim() && !inputs.type.trim();

  return (
    <div className="tpd-tool">
      <div className="tpd-grid">
        {fields.map((f) => (
          <div className="tpd-f" key={f.key}>
            <label htmlFor={`tpd-${f.key}`}>{f.label}</label>
            <input
              id={`tpd-${f.key}`}
              type="text"
              value={inputs[f.key]}
              placeholder={f.placeholder}
              maxLength={f.maxLength}
              onChange={(e) => set(f.key, e.target.value)}
            />
            <span className="tpd-hint">{f.hint}</span>
          </div>
        ))}
        <div className="tpd-f">
          <label htmlFor="tpd-tone">Register</label>
          <select
            id="tpd-tone"
            value={inputs.tone}
            onChange={(e) => set("tone", e.target.value)}
          >
            <option value="plain">Plain</option>
            <option value="tech">Specification-led</option>
            <option value="conv">Conversational</option>
          </select>
          <span className="tpd-hint">
            Changes sentence shape only. It never adds a claim you did not type.
          </span>
        </div>
        <div className="tpd-f">
          <label htmlFor="tpd-len">Short description detail</label>
          <select
            id="tpd-len"
            value={inputs.len}
            onChange={(e) => set("len", e.target.value)}
          >
            <option value="s">Setup only</option>
            <option value="m">Setup plus one feature</option>
            <option value="l">Setup plus two features</option>
          </select>
          <span className="tpd-hint">
            The full description always uses every line you give it. Nothing is
            padded.
          </span>
        </div>
        <div className="tpd-f">
          <label htmlFor="tpd-mkt">Title measured against</label>
          <select
            id="tpd-mkt"
            value={inputs.mkt}
            onChange={(e) => set("mkt", e.target.value)}
          >
            <option value="75">Amazon — 75 characters</option>
            <option value="140">Etsy — 140 characters</option>
            <option value="80">eBay — 80 characters</option>
            <option value="70">Your own store — 70 guide</option>
          </select>
          <span className="tpd-hint">Limits are listed under the tool.</span>
        </div>
        <div className="tpd-f tpd-wide">
          <label htmlFor="tpd-feat">Features and benefits, one per line</label>
          <textarea
            id="tpd-feat"
            value={inputs.feat}
            maxLength={700}
            onChange={(e) => set("feat", e.target.value)}
          />
          <span className="tpd-hint">
            Up to five lines. Write them as facts; the tool turns them into
            sentences and bullets without embellishing them.
          </span>
        </div>
      </div>
      <div className="tpd-btns">
        <button
          type="button"
          onClick={() => {
            setCleared(false);
            setInputs((prev) => ({ ...prev }));
          }}
        >
          Generate the copy
        </button>
        <button type="button" className="tpd-alt" onClick={handleClear}>
          Clear
        </button>
      </div>
      <div className="tpd-res" id="tpd-out">
        {result === null ? null : empty ? (
          <div className="tpd-out-card">
            <div className="tpd-out-bd">
              Add a product name or a product type to generate copy.
            </div>
          </div>
        ) : (
          <>
            <div className="tpd-out-card">
              <div className="tpd-out-top">
                <span className="tpd-out-nm">Listing title</span>
                <span className="tpd-out-mt">
                  <b
                    className={
                      result.t.length >= Math.round(lim * 0.5) &&
                      result.t.length <= lim
                        ? "ok"
                        : "no"
                    }
                  >
                    {result.t.length}
                  </b>{" "}
                  of {lim} characters
                </span>
              </div>
              <div className="tpd-out-bd">{result.t}</div>
              <div className="tpd-out-ac">
                <button
                  type="button"
                  onClick={() => handleCopy("title", result.t)}
                >
                  {copied === "title" ? "Copied" : "Copy"}
                </button>
                {result.t.length >= lim ? (
                  <span className="tpd-out-note">
                    trimmed to fit; shorten the product name or type to keep more
                    of the keyword
                  </span>
                ) : null}
              </div>
            </div>
            <div className="tpd-out-card">
              <div className="tpd-out-top">
                <span className="tpd-out-nm">Bullet points</span>
                <span className="tpd-out-mt">
                  <b
                    className={
                      result.b.length >= 3 && result.b.length <= 5 ? "ok" : "no"
                    }
                  >
                    {result.b.length}
                  </b>{" "}
                  bullets
                </span>
              </div>
              <div className="tpd-out-bd">
                {result.b.length ? (
                  <ul>
                    {result.b.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                ) : (
                  "Add one feature per line above to generate bullet points."
                )}
              </div>
              <div className="tpd-out-ac">
                <button
                  type="button"
                  onClick={() => handleCopy("bullets", result.b.join("\n"))}
                >
                  {copied === "bullets" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
            <div className="tpd-out-card">
              <div className="tpd-out-top">
                <span className="tpd-out-nm">Short description</span>
                <span className="tpd-out-mt">
                  <b
                    className={
                      words(result.s) >= 25 && words(result.s) <= 60
                        ? "ok"
                        : "no"
                    }
                  >
                    {words(result.s)}
                  </b>{" "}
                  words
                </span>
              </div>
              <div className="tpd-out-bd">
                <p>{result.s}</p>
              </div>
              <div className="tpd-out-ac">
                <button
                  type="button"
                  onClick={() => handleCopy("short", result.s)}
                >
                  {copied === "short" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
            <div className="tpd-out-card">
              <div className="tpd-out-top">
                <span className="tpd-out-nm">Full description</span>
                <span className="tpd-out-mt">
                  <b
                    className={
                      words(result.f) >= 70 && words(result.f) <= 200
                        ? "ok"
                        : "no"
                    }
                  >
                    {words(result.f)}
                  </b>{" "}
                  words
                </span>
              </div>
              <div className="tpd-out-bd">
                {result.f.split("\n\n").map((paraText, i) => (
                  <p key={i}>{paraText}</p>
                ))}
              </div>
              <div className="tpd-out-ac">
                <button
                  type="button"
                  onClick={() => handleCopy("full", result.f)}
                >
                  {copied === "full" ? "Copied" : "Copy"}
                </button>
                {result.n < 3 ? (
                  <span className="tpd-out-note">
                    add more lines to the features box for a fuller description
                  </span>
                ) : result.f === result.s && result.n > 0 ? (
                  <span className="tpd-out-note">
                    identical to the short version until you add more feature
                    lines
                  </span>
                ) : null}
              </div>
            </div>
          </>
        )}
      </div>
      <p className="tpd-note">
        <strong>What this does and does not do.</strong> It rearranges the words
        you typed into a title, bullet points and two description lengths. It
        invents nothing: if a claim is not in your inputs it will not appear in
        the output, which is why the register setting changes sentence shape
        rather than adding adjectives. Title limits: Amazon tightened product
        titles to 75 characters from 27 July 2026, and over-length titles are
        rewritten by Amazon rather than rejected, so confirm your own category
        template in Seller Central; Etsy allows up to 140 characters; eBay allows
        80, with an optional paid 55-character subtitle. The 70-character guide
        for your own store is a display guide for search results, not a limit.
        Everything runs in your browser and nothing is sent anywhere.
      </p>
    </div>
  );
}
