"use client";

import { useEffect, useRef, useState } from "react";

// Port of the live generator script (inline in the served HTML, elementor
// page 2262). Deterministic template — no AI, no server calls. All logic,
// strings and limits are taken from that script verbatim, including the
// "change"-event semantics: text fields regenerate when they lose focus,
// selects regenerate on selection, and the Generate button regenerates on
// click. Typing alone does not regenerate until blur or Generate.

const DASH = String.fromCharCode(8212);

function cap(s: string): string {
  if (!s) return s;
  const c = s.charAt(0);
  const d = s.charAt(1);
  if (d && d >= "A" && d <= "Z") return s;
  return c >= "a" && c <= "z" ? c.toUpperCase() + s.slice(1) : s;
}

function tidy(s: string): string {
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:?])/g, "$1")
    .replace(/([.;:]){2,}/g, "$1")
    .replace(/\.\s*\./g, ".")
    .trim();
}

function px(s: string): number {
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (
      c === 105 ||
      c === 108 ||
      c === 106 ||
      c === 116 ||
      c === 102 ||
      c === 114 ||
      c === 46 ||
      c === 44 ||
      c === 39 ||
      c === 33 ||
      c === 58 ||
      c === 59 ||
      c === 124 ||
      c === 32
    )
      w += 4.2;
    else if (c >= 65 && c <= 90) w += 9.1;
    else if (c === 109 || c === 119) w += 10.5;
    else w += 7.6;
  }
  return Math.round(w);
}

const PAT: Record<string, string[]> = {
  product: [
    "{Kc} {FROM}. {Hc}. {P}{C}",
    "{Hc} " + DASH + " that is what you get with our {k}. {P}{C}",
    "Shopping for {k}? Ours are {h}, which is the part most listings leave out. {P}{C}",
    "{Kc} {FROM}, {h}. Full specifications, real photography and honest stock levels. {P}{C}",
    "Everything we list under {k} is {h}. No marketing language, just what it is made of. {P}{C}",
  ],
  category: [
    "Browse {k} {FROM}. Everything here is {h}, filtered by what actually matters. {P}{C}",
    "{Kc} compared in one place, so you can judge them on specification rather than photography. {P}{C}",
    "Our full range of {k}. {Hc}, with the detail you need to choose properly. {P}{C}",
    "{Kc} {FROM} " + DASH + " {h}. Filter by the attributes that change the decision. {P}{C}",
    "Everything in our {k} range is {h}. Sizes, materials and stock shown honestly. {P}{C}",
  ],
  service: [
    "{Kc} {FROM}. {Hc}, and reporting you can check yourself. {P}{C}",
    "{Hc}. That is the whole basis of how we run {k}, and what you are paying for. {P}{C}",
    "{Kc} run by the senior people who scoped it, not handed to a junior pod. {Hc}. {P}{C}",
    "Need {k}? {Hc}. We will tell you plainly if it is not the right thing to buy. {P}{C}",
    "{Kc} {FROM} " + DASH + " {h}, scoped to what the business needs this quarter. {P}{C}",
  ],
  home: [
    "{BOR} {k} that is {h}. Specifications, pricing and availability without the noise. {P}{C}",
    "{Kc} {FROM}. {Hc}, and we will say so plainly rather than dress it up. {P}{C}",
    "{Hc}. {BOR} {k} built around that single idea. {P}{C}",
    "{BOR} {k} " + DASH + " {h}. Everything we sell is here, priced openly. {P}{C}",
    "We do one thing properly: {k}. {Hc}. {P}{C}",
  ],
  blog: [
    "{Kc} explained without the filler: what works, what does not, and why. {Hc}. {P}{C}",
    "A practical guide to {k}, written from running it rather than reading about it. {Hc}. {P}{C}",
    "{Kc} " + DASH + " the method we use ourselves, including the parts that failed. {Hc}. {P}{C}",
    "Everything worth knowing about {k} in one place. {Hc}, with the workings shown. {P}{C}",
    "What actually moves the needle on {k}, and what is sold to you as though it does. {P}{C}",
  ],
  location: [
    "{Kc} {FROM} " + DASH + " {h}. Local knowledge, honest timelines, no retainer you cannot leave. {P}{C}",
    "Looking for {k} nearby? {Hc}, from a team that knows how this market behaves. {P}{C}",
    "{Kc} {FROM}. {Hc}, and we work to the delivery realities of the area. {P}{C}",
    "{Kc} for businesses in the area. {Hc}, scoped honestly before you commit. {P}{C}",
    "{Kc} " + DASH + " {h}. We will tell you if you do not need us. {P}{C}",
  ],
};

type Inputs = {
  type: string;
  kw: string;
  brand: string;
  hook: string;
  proof: string;
  cta: string;
};

function build(p: string, d: Inputs): string {
  let s = p;
  s = s.split("{Kc}").join(cap(d.kw));
  s = s.split("{k}").join(d.kw);
  s = s.split("{Hc}").join(cap(d.hook));
  s = s.split("{h}").join(d.hook);
  s = s.split("{FROM}").join(d.brand ? "from " + d.brand : "");
  s = s.split("{BOR}").join(d.brand ? d.brand + ":" : "Independent");
  s = s.split("{P}").join(d.proof ? cap(d.proof) + ". " : "");
  s = s.split("{C}").join(d.cta || "");
  s = tidy(s);
  if (s.length < 138) {
    if (d.proof && s.indexOf(d.proof) === -1)
      s = tidy(s + " " + cap(d.proof) + ".");
    if (s.length < 138 && d.cta && s.indexOf(d.cta) === -1)
      s = tidy(s + " " + d.cta);
  }
  if (s.length > 155 && d.cta && s.indexOf(d.cta) !== -1) {
    s = tidy(s.split(d.cta).join(""));
  }
  if (s.length > 155 && d.proof) {
    s = tidy(
      s
        .split(cap(d.proof) + ".")
        .join("")
        .split(cap(d.proof))
        .join("")
        .split(d.proof)
        .join(""),
    );
  }
  if (s.length > 155) {
    const p1 = s.lastIndexOf(". ", 154);
    const p2 = s.lastIndexOf("? ", 154);
    const cut = Math.max(p1, p2);
    if (cut > 90) {
      s = tidy(s.slice(0, cut + 1));
    } else {
      const cc = s.lastIndexOf(", ", 152);
      if (cc > 90) {
        s = tidy(s.slice(0, cc)) + ".";
      } else {
        const ws = s.lastIndexOf(" ", 152);
        if (ws > 90) {
          s =
            tidy(s.slice(0, ws))
              .replace(
                /[\s,;:]*\b(and|or|the|a|an|of|to|with|for|by|in|that|which|what)$/i,
                "",
              )
              .replace(/[\s,;:]+$/, "") + ".";
        }
      }
    }
  }
  return s;
}

function slugify(k: string): string {
  return k
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function score(n: number): number {
  return n >= 120 && n <= 155 ? 200 - Math.abs(140 - n) : -Math.abs(140 - n);
}

function bestIndex(texts: string[]): number {
  let best = 0;
  let bestScore = -1e9;
  for (let j = 0; j < texts.length; j++) {
    const sc = score(texts[j].length);
    if (sc > bestScore) {
      bestScore = sc;
      best = j;
    }
  }
  return best;
}

type Draft = {
  text: string;
  n: number;
  w: number;
  ok: boolean;
  warns: string[];
};

function draftsOf(d: Inputs): Draft[] {
  const hook = d.hook.trim() ? d.hook : "made properly and described honestly";
  const dd: Inputs = { ...d, hook };
  const pats = PAT[d.type] || PAT.product;
  return pats.map((p) => {
    const s = build(p, dd);
    const n = s.length;
    const w = px(s);
    const ok = n >= 120 && n <= 155 && w <= 920;
    const warns: string[] = [];
    if (n < 120) warns.push("short, " + (120 - n) + " characters of unused space");
    if (n > 155) warns.push("long, likely truncated");
    if (w > 920 && n <= 155) warns.push("wide, pixel width may truncate");
    return { text: s, n, w, ok, warns };
  });
}

const DEFAULTS: Inputs = {
  type: "product",
  kw: "merino wool socks",
  brand: "",
  hook: "ethically sourced, 5-year guarantee",
  proof: "",
  cta: "Shop now.",
};

const PLACEHOLDER = "Generate options above to preview one here.";

const DEFAULT_DRAFTS = draftsOf(DEFAULTS);

const DEFAULT_PREVIEW = {
  desc: DEFAULT_DRAFTS[bestIndex(DEFAULT_DRAFTS.map((d) => d.text))].text,
  title: "Merino wool socks",
  slug: "merino-wool-socks",
};

function copyText(s: string, done: () => void): void {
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
  // `inputs` is what the user is typing; `committed` is what the tool has
  // generated from — updated on blur (text fields), on selection (dropdowns)
  // and on Generate, exactly like the live script's "change" listeners.
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS);
  const [committed, setCommitted] = useState<Inputs>(DEFAULTS);
  const [cleared, setCleared] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [preview, setPreview] = useState(DEFAULT_PREVIEW);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const empty = !committed.kw.trim();
  const drafts: Draft[] | "error" | null = cleared
    ? null
    : empty
      ? "error"
      : draftsOf(committed);

  // The live script calls usePreview(best+1) after every generation; on an
  // empty keyword it returns early and the preview keeps its previous
  // description; Clear resets only the description, keeping title and slug.
  useEffect(() => {
    if (cleared) {
      setPreview((p) => ({ ...p, desc: PLACEHOLDER }));
      return;
    }
    if (empty || !drafts || drafts === "error") return;
    const best = bestIndex(drafts.map((d) => d.text));
    setPreview({
      desc: drafts[best].text,
      title:
        cap(committed.kw) +
        (committed.brand ? " | " + committed.brand : ""),
      slug: slugify(committed.kw),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [committed, cleared]);

  function commit() {
    setCommitted(inputs);
    setCleared(false);
  }

  function commitSelect<K extends keyof Inputs>(key: K, value: Inputs[K]) {
    const next = { ...inputs, [key]: value };
    setInputs(next);
    setCommitted(next);
    setCleared(false);
  }

  function handleCopy(i: number, text: string) {
    copyText(text, () => {
      setCopied(i);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 1400);
    });
  }

  function handleUsePreview(i: number) {
    if (!drafts || drafts === "error") return;
    setPreview({
      desc: drafts[i].text,
      title:
        cap(inputs.kw) + (inputs.brand ? " | " + inputs.brand : ""),
      slug: slugify(inputs.kw),
    });
  }

  // Clear per the live script: removes the outputs only — fields and
  // dropdowns keep their values.
  function handleClear() {
    setCleared(true);
    setCopied(null);
  }

  return (
    <div className="tmd-tool">
      <div className="tmd-grid">
        <div className="tmd-f">
          <label htmlFor="tmd-type">Page type</label>
          <select
            id="tmd-type"
            value={inputs.type}
            onChange={(e) => commitSelect("type", e.target.value)}
          >
            <option value="product">Product page</option>
            <option value="category">Category or collection page</option>
            <option value="service">Service page</option>
            <option value="home">Homepage</option>
            <option value="blog">Blog post or guide</option>
            <option value="location">Location page</option>
          </select>
          <span className="tmd-hint">
            Changes the pattern, because a product page and a guide need
            different openings.
          </span>
        </div>
        <div className="tmd-f">
          <label htmlFor="tmd-kw">Primary keyword</label>
          <input
            id="tmd-kw"
            type="text"
            value={inputs.kw}
            maxLength={70}
            onChange={(e) => setInputs({ ...inputs, kw: e.target.value })}
            onBlur={commit}
          />
          <span className="tmd-hint">
            The phrase you want this page to rank for. Keep it exactly as
            people search it.
          </span>
        </div>
        <div className="tmd-f">
          <label htmlFor="tmd-brand">Brand or site name</label>
          <input
            id="tmd-brand"
            type="text"
            value={inputs.brand}
            placeholder="Optional"
            maxLength={40}
            onChange={(e) => setInputs({ ...inputs, brand: e.target.value })}
            onBlur={commit}
          />
          <span className="tmd-hint">
            Leave blank if your brand is not a reason to click.
          </span>
        </div>
        <div className="tmd-f">
          <label htmlFor="tmd-hook">Your one differentiator</label>
          <input
            id="tmd-hook"
            type="text"
            value={inputs.hook}
            maxLength={80}
            onChange={(e) => setInputs({ ...inputs, hook: e.target.value })}
            onBlur={commit}
          />
          <span className="tmd-hint">
            The single most persuasive true thing. Not a slogan.
          </span>
        </div>
        <div className="tmd-f">
          <label htmlFor="tmd-proof">A number or proof point</label>
          <input
            id="tmd-proof"
            type="text"
            value={inputs.proof}
            placeholder="Optional, e.g. 2,400 reviews"
            maxLength={40}
            onChange={(e) => setInputs({ ...inputs, proof: e.target.value })}
            onBlur={commit}
          />
          <span className="tmd-hint">
            Specifics outperform adjectives. Only use one you can stand behind.
          </span>
        </div>
        <div className="tmd-f">
          <label htmlFor="tmd-cta">Call to action</label>
          <select
            id="tmd-cta"
            value={inputs.cta}
            onChange={(e) => commitSelect("cta", e.target.value)}
          >
            <option value="Shop now.">Shop now</option>
            <option value="Browse the range.">Browse the range</option>
            <option value="Free delivery over 50.">Free delivery over 50</option>
            <option value="See prices.">See prices</option>
            <option value="Book a call.">Book a call</option>
            <option value="Read the guide.">Read the guide</option>
            <option value="">None — use the space for substance</option>
          </select>
          <span className="tmd-hint">
            Only worth the characters if it tells the searcher something.
          </span>
        </div>
      </div>
      <div className="tmd-btns">
        <button type="button" onClick={commit}>
          Generate five options
        </button>
        <button type="button" className="tmd-alt" onClick={handleClear}>
          Clear
        </button>
      </div>
      <div className="tmd-res" id="tmd-out">
        {drafts === null ? null : drafts === "error" ? (
          <div className="tmd-out-card">
            <div className="tmd-out-bd">
              Add a primary keyword to generate options.
            </div>
          </div>
        ) : (
          drafts.map((d, i) => (
            <div className="tmd-out-card" key={i}>
              <div className="tmd-out-top">
                <span className="tmd-out-nm">Option {i + 1}</span>
                <span className="tmd-out-mt">
                  <b className={d.ok ? "ok" : "no"}>{d.n}</b> characters,
                  about {d.w}px
                </span>
              </div>
              <div className="tmd-out-bd">{d.text}</div>
              <div className="tmd-out-ac">
                <button type="button" onClick={() => handleCopy(i, d.text)}>
                  {copied === i ? "Copied" : "Copy"}
                </button>
                <button type="button" onClick={() => handleUsePreview(i)}>
                  Use in preview
                </button>
                {d.warns.length ? (
                  <span className="tmd-out-note">{d.warns.join("; ")}</span>
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>
      <div className="tmd-prev">
        <div className="tmd-prev-lb">How the best one looks in Google</div>
        <div className="tmd-prev-url">
          www.yoursite.com › <span>{preview.slug}</span>
        </div>
        <div className="tmd-prev-ttl">{preview.title}</div>
        <div className="tmd-prev-dsc">{preview.desc}</div>
      </div>
      <p className="tmd-note">
        <strong>Why 155 characters.</strong> Google sets no limit on the tag
        itself and truncates the snippet to fit the device, so this ceiling is
        a display limit rather than a rule. Around 150 to 160 characters
        survives on desktop and nearer 120 on mobile, so anything critical
        belongs in the first 120. Google also replaces the description with
        its own text for most results — Portent measured 68% on desktop and
        71% on mobile across 30,000 keywords — usually when yours does not
        answer the query, so a description that earns its place is specific
        enough that rewriting it would lose information. Nothing here is sent
        anywhere; it all runs in your browser.
      </p>
    </div>
  );
}
