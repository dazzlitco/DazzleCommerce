import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free product page brief template: one brief per page covering copy, a shot list, variant behaviour, proof, search requirements and acceptance criteria.";
const DOWNLOAD = "/downloads/dazzle-product-page-brief-template.docx";

export const metadata: Metadata = {
  title: "Product Page Brief Template (DOCX, free)",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/resources/templates/product-page-brief-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/product-page-brief-template/",
    siteName: "Dazzle Commerce",
    title: "Product Page Brief Template (DOCX, free)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Page Brief Template (DOCX, free)",
    description: DESC,
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

function SectionHead({
  icon,
  eyebrow,
  h2,
  lead,
}: {
  icon: string;
  eyebrow: string;
  h2: string;
  lead?: React.ReactNode;
}) {
  return (
    <div className="tplpb-head">
      <p className="tplpb-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplpb-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplpb-checks${green ? " tplpb-checks-green" : ""}`}>
      {items.map((c) => (
        <li key={c}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{c}</span>
        </li>
      ))}
    </ul>
  );
}

const heroMeta: [string, string][] = [
  ["FORMAT", "DOCX"],
  ["CONTAINS", "10 sections"],
  ["LAST UPDATED", "September 2026"],
  ["LICENCE", "Free, unrestricted"],
];

const whereCards = [
  {
    num: "01",
    label: "BEFORE IT EXISTS",
    title: "Brief the page",
    href: "/resources/templates/product-page-brief-template/",
    body: "This document. Specifies copy, photography, variants, proof and search before anybody starts, and states what the page has to pass to ship.",
    link: "You are here →",
  },
  {
    num: "02",
    label: "WHILE WRITING IT",
    title: "Write the copy",
    href: "/resources/templates/product-description-template/",
    body: "The description itself, with the sections in order, so writing is a filling-in job rather than a blank page.",
    link: "Description template →",
  },
  {
    num: "03",
    label: "AFTER IT SHIPS",
    title: "Audit the page",
    href: "/resources/checklists/product-page-optimization-checklist/",
    body: "Forty-two checks across the buying decision, imagery, copy, variants, reviews and search visibility.",
    link: "Product page checklist →",
  },
  {
    num: "04",
    label: "WANT IT DONE",
    title: "Have us do it",
    href: "/ecommerce-creative-content/",
    body: "Copy, photography and page build run as one job rather than three that meet at the deadline.",
    link: "Creative and content →",
  },
];

const tableRows: [string, string, string][] = [
  ["1. Why this page is being built", "Revenue, what is wrong today, and the one number it is judged on", "Whoever approves the spend"],
  ["2. Who is buying", "What they compare against and the objection most likely to stop them", "The writer, before the first sentence"],
  ["3. The four questions", "What it is, what it costs, when it arrives, what if it is wrong — and where each appears", "The designer and the developer"],
  ["4. Copy requirements", "Seven elements with word counts, including what it is not suitable for", "The writer"],
  ["5. Shot list", "Seven shots, each with what it has to prove rather than what it shows", "The photographer"],
  ["6. Variants, stock and availability", "What a shopper sees when a variant is gone, and what updates when one is chosen", "Merchandising and development"],
  ["7. Proof required", "Reviews, customer photography, certifications, and who holds the evidence for each claim", "Whoever is accountable if a claim is challenged"],
  ["8. Search requirements", "One primary query, title tag, headings, URL, structured data and feed alignment", "The writer and the developer"],
  ["9. Acceptance criteria", "Twelve things that must pass before the page ships", "Everybody, agreed in advance"],
  ["10. Sign-off", "A name against copy, photography, merchandising, development and final", "The brief owner"],
];

const tabs = [
  {
    icon: "fa-circle-question",
    title: "The four questions",
    body: "What it is, what it costs including delivery, when it arrives, and what happens if it is wrong. Each with the answer this page gives and where it appears.",
    checks: [
      "Answered above the fold, on a phone, without scrolling",
      "A blank row means the page is not ready to be built",
    ],
  },
  {
    icon: "fa-camera",
    title: "The shot list",
    body: "Seven rows, each stating what the image has to prove. A shot with no job is a shot that gets cut in the edit.",
    checks: [
      "Lead, scale, texture, in use, every variant, packaging, video",
      "Alt text noted against each row when the shots come back",
    ],
  },
  {
    icon: "fa-magnifying-glass",
    title: "Search requirements",
    body: "Nine rows from primary query to feed alignment, settled before anybody writes a word.",
    checks: [
      "One primary query per page, and the argument happens here",
      "A URL confirmed now so it does not change later",
      "Feed title and image confirmed to match the page",
    ],
  },
  {
    icon: "fa-clipboard-check",
    title: "Acceptance criteria",
    body: "Twelve rows the page must pass to ship, agreed while nobody is under deadline pressure.",
    checks: [
      "Price and delivery visible without scrolling on a phone",
      "Every variant photographed, unavailable ones still visible",
      "Structured data validating and matching the visible page",
      "Largest Contentful Paint under 2.5s on a mid-range phone",
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Decide whether this page deserves a brief",
    body: "Section one asks for the revenue it makes or should make. Brief the pages that carry money. For the long tail, use the description template and the acceptance criteria alone.",
  },
  {
    num: "02",
    title: "Read the last twenty support messages about this product",
    body: "Section two asks what stops people buying, and the support inbox already knows. Three recurring questions is not a support issue, it is a gap in the page.",
  },
  {
    num: "03",
    title: "Fill section three before anything else",
    body: "The four questions. If you cannot say where the delivery date appears, the design is not finished, and everything downstream will be built around a gap.",
  },
  {
    num: "04",
    title: "Write what each shot has to prove, not what it shows",
    body: "A mood board produces beautiful images that answer nothing. A shot list that says this one has to prove scale produces a photograph the returns rate notices.",
  },
  {
    num: "05",
    title: "Settle the primary query with the writer in the room",
    body: "One query per page. Two targets means neither is served, and this is the cheapest moment to have that argument — before the copy is written around both.",
  },
  {
    num: "06",
    title: "Agree the acceptance criteria before the deadline exists",
    body: "Twelve rows. Agreed in advance they are a standard; agreed the day before launch they are an obstacle, and half of them get waived.",
  },
];

const mistakes = [
  {
    icon: "fa-images",
    title: "A mood board instead of a shot list",
    body: "Beautiful photography that proves nothing. The scale shot and the texture shot are the two that reduce returns, and neither survives a brief that only specifies a feeling.",
  },
  {
    icon: "fa-clone",
    title: "Accepting supplier copy",
    body: "It is duplicated across every retailer selling the same item, it answers none of the questions in section two, and it is the reason a product page cannot outrank a marketplace listing of the same product.",
  },
  {
    icon: "fa-share-nodes",
    title: "Two primary queries",
    body: "The copy ends up written around both and ranks for neither. Section eight has one row for a reason.",
  },
  {
    icon: "fa-boxes-stacked",
    title: "Variant behaviour left to whoever builds it",
    body: "It gets set up the way the last product was, which is how a selector ends up changing the price but not the image.",
  },
  {
    icon: "fa-calendar-xmark",
    title: "Acceptance criteria agreed at the deadline",
    body: "At that point they are an obstacle rather than a standard, and half of them get waived by whoever is most tired.",
  },
  {
    icon: "fa-file-lines",
    title: "Briefing everything",
    body: "A brief for every SKU in a catalogue of four thousand is a project nobody finishes. Brief the pages that carry revenue and let the rest run on the template.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "DOCX document"],
  ["SECTIONS", "10, plus a final check"],
  ["TABLES", "8, ready to fill"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "Do I need a brief for every product?",
    a: "No, and trying is how the practice gets abandoned. Brief the pages that carry revenue — usually the top twenty by contribution, plus anything new and expensive. The rest run on the template with the acceptance criteria applied.",
  },
  {
    q: "How is this different from the product description template?",
    a: (
      <>
        The{" "}
        <Link href="/resources/templates/product-description-template/">
          description template
        </Link>{" "}
        is for writing the copy. This briefs the whole page: copy, photography,
        variants, proof, search and the criteria it has to pass. The description is
        section four of it.
      </>
    ),
  },
  {
    q: "How is it different from the product page checklist?",
    a: (
      <>
        The{" "}
        <Link href="/resources/checklists/product-page-optimization-checklist/">
          checklist
        </Link>{" "}
        audits a page that already exists. The brief specifies one that does not. Same
        subject, opposite ends of the process.
      </>
    ),
  },
  {
    q: "Who should own the brief?",
    a: "Whoever is accountable for the revenue of that product, not whoever has capacity. The brief owner chases the four sign-offs in section ten, and that job needs authority rather than time.",
  },
  {
    q: "What if we do not know the revenue figure?",
    a: "Then the page may not need a brief. Section one exists partly as a filter: it is a fast way of finding out whether anybody can justify the hour.",
  },
  {
    q: "Can I use this with an agency or a freelancer?",
    a: "Yes, and it is where it earns most. A freelancer working from a brief with a shot list and acceptance criteria delivers something you can accept or reject on stated grounds rather than on taste.",
  },
  {
    q: "Should acceptance criteria really block a launch?",
    a: "The twelve in section nine are things that cost orders or cause returns, so yes. If you find yourself waiving them regularly, change the list rather than the habit — criteria nobody enforces are worse than none.",
  },
  {
    q: "Can I use it commercially?",
    a: "Yes, with no attribution required and nothing to accept. Rename it, restyle it, put it in front of a client.",
  },
];

const related = [
  {
    img: "/images/tpd-template.webp",
    width: 1920,
    height: 1280,
    alt: "Notepad and pens laid out for drafting product descriptions",
    label: "TEMPLATE",
    title: "Product description template",
    href: "/resources/templates/product-description-template/",
    body: "Section four of this brief, in full: the copy sections in order, so writing is a filling-in job.",
  },
  {
    img: "/images/gdx-pdp.webp",
    width: 1792,
    height: 1344,
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    label: "CHECKLIST",
    title: "Product page optimization checklist",
    href: "/resources/checklists/product-page-optimization-checklist/",
    body: "Forty-two checks for a page that already exists, covering conversion and search together.",
  },
  {
    img: "/images/tcb-cro.webp",
    width: 1200,
    height: 750,
    alt: "Laptop showing an online checkout form during a conversion review",
    label: "CHECKLIST",
    title: "eCommerce CRO checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "What happens after the product page: basket, checkout and confirmation.",
  },
];

export default function ProductPageBriefTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplpb-page tplpb-hero" id="tplpb-hero">
        <div className="container">
          <p className="tplpb-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>Product Page Brief Template</span>
          </p>
          <div className="tplpb-hero-pills">
            <Link href="/resources/templates/" className="tplpb-hero-pill">
              Template
            </Link>
            <Link href="/conversion-rate-optimization/" className="tplpb-hero-pill">
              Conversion
            </Link>
          </div>
          <h1>Product Page Brief Template</h1>
          <p className="tplpb-hero-intro">
            A product page is built by at least four people who rarely speak to each
            other: somebody writes it, somebody photographs it, somebody sets up the
            variants, somebody builds the template. Without a brief they each make
            sensible decisions that do not fit together, and the page that results is the
            one nobody intended.
          </p>
          <div className="tplpb-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplpb-meta-cell" key={label}>
                <p className="tplpb-meta-label">{label}</p>
                <p className="tplpb-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplpb-hero-btns">
            <a href={DOWNLOAD} className="tplpb-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the DOCX
            </a>
            <a href="#tplpb-contents" className="tplpb-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplpb-hero-media">
            <Image
              src="/images/tli-product.webp"
              width={1920}
              height={1280}
              alt="Merchant photographing a product for an online store product page"
              priority
            />
            <p className="tplpb-caption">
              The cheapest place to have the argument is before the photographer is
              booked.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why */}
      <section className="section tplpb-page tplpb-section tplpb-pale" id="tplpb-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="Four people build a product page and none of them meet"
            lead="The brief is the only place their decisions are reconciled before the money is spent."
          />
          <div className="tplpb-why-row">
            <div className="tplpb-why-media">
              <Image
                src="/images/trk-packing.webp"
                width={1920}
                height={1280}
                alt="Customer reviewing a product page on a laptop next to delivered parcels"
              />
            </div>
            <div className="tplpb-why-text">
              <p className="tplpb-body">
                Most product page faults are specification faults, decided before anybody
                opened a camera or an editor.
              </p>
              <p className="tplpb-body">
                The writer works from a product name and a spec sheet. The photographer
                works from a mood board. The merchandiser sets up variants the way the
                last product was set up. The developer builds whatever the design showed.
                Every one of those is a reasonable decision made in isolation, and the
                page that results has a scale problem, an unanswered objection and a
                variant selector that changes the price but not the image.
              </p>
              <p className="tplpb-body">
                A brief costs an hour. Reshooting a product because nobody specified a
                scale reference costs considerably more, and finding out from a returns
                report costs more again.
              </p>
              <Checks
                green
                items={[
                  "Four questions the page must answer above the fold, on a phone",
                  "A shot list stating what each image has to prove",
                  "Variant and stock behaviour decided rather than inherited",
                  "One primary query, agreed before anybody writes",
                  "Twelve acceptance criteria, agreed before the deadline arrives",
                ]}
              />
              <p className="tplpb-closing-left">
                Section one asks for the revenue this page makes or should make. If nobody
                can answer it, the page probably does not deserve a brief — and knowing
                that is useful too.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Where */}
      <section className="section tplpb-page tplpb-section tplpb-white" id="tplpb-where">
        <div className="container">
          <SectionHead
            icon="fa-globe"
            eyebrow="Where this sits"
            h2="Three product page resources, three moments"
            lead="Which one you need depends on whether the page exists yet."
          />
          <div className="tplpb-where-grid">
            {whereCards.map((c) => (
              <article className="tplpb-where-card" key={c.num}>
                <p className="tplpb-step-num">{c.num}</p>
                <p className="tplpb-where-label">{c.label}</p>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p className="tplpb-where-body">{c.body}</p>
                <Link href={c.href} className="tplpb-where-link">
                  {c.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §4 The brief */}
      <section className="section tplpb-page tplpb-section tplpb-white" id="tplpb-structure">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The brief"
            h2="Ten sections, in this order"
            lead="Commercial justification first, sign-off last. Everything between is a decision somebody would otherwise make alone."
          />
          <div className="tplpb-table">
            <div className="tplpb-table-row tplpb-table-head">
              <div className="tplpb-table-cell tplpb-cell-first">Section</div>
              <div className="tplpb-table-cell">What it settles</div>
              <div className="tplpb-table-cell">Who needs it</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tplpb-table-row" key={a}>
                <div className="tplpb-table-cell tplpb-cell-first">{a}</div>
                <div className="tplpb-table-cell">{b}</div>
                <div className="tplpb-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tplpb-table-note">
            A role with no name against it in section ten is the part of the page that
            will be wrong.
          </p>
        </div>
      </section>

      {/* §5 What is inside */}
      <section className="section tplpb-page tplpb-section tplpb-white" id="tplpb-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="The tables that do the work"
            lead="Eight of them. These four are where most briefs are won or lost."
          />
          <div className="tplpb-tabs-grid">
            {tabs.map((t) => (
              <article className="tplpb-tab-card" key={t.title}>
                <div className="tplpb-icon-head">
                  <span className="tplpb-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
          <p className="tplpb-footer-line">
            One brief per product page. Duplicate the file rather than trying to cover a
            catalogue in one document.
          </p>
        </div>
      </section>

      {/* §6 How */}
      <section className="section tplpb-page tplpb-section tplpb-pale" id="tplpb-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="Filling it in without it becoming paperwork"
            lead="About an hour for a page worth briefing. Considerably less than a reshoot."
          />
          <div className="tplpb-steps-grid">
            {steps.map((s) => (
              <article className="tplpb-step-card" key={s.num}>
                <p className="tplpb-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tplpb-footer-line tplpb-footer-line-lg">
            Keep the completed brief. When the page underperforms in six months, it tells
            you what was specified and what was assumed.
          </p>
        </div>
      </section>

      {/* §7 Getting it wrong */}
      <section className="section tplpb-page tplpb-section tplpb-white" id="tplpb-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways product page briefs fail"
            lead="Five of these are the brief being too vague. The sixth is it being too long."
          />
          <div className="tplpb-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplpb-mistake-card" key={m.title}>
                <div className="tplpb-icon-head">
                  <span className="tplpb-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplpb-footer-line">
            If your last product launch had a reshoot in it, the fix is almost always
            section five rather than a better photographer.
          </p>
        </div>
      </section>

      {/* §8 Download */}
      <section className="section tplpb-page tplpb-section tplpb-white" id="tplpb-download">
        <div className="container">
          <div className="tplpb-download-panel">
            <p className="tplpb-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplpb-download-h2">Product Page Brief — DOCX</h2>
            <p className="tplpb-download-body">
              Ten sections, eight tables, a shot list that states what each image has to
              prove, twelve acceptance criteria the page must pass before it ships, and a
              sign-off block with a name against every role.
            </p>
            <div className="tplpb-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplpb-meta-cell" key={label}>
                  <p className="tplpb-meta-label">{label}</p>
                  <p className="tplpb-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplpb-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the DOCX
              </a>
            </div>
            <p className="tplpb-download-note">
              No email address, no sign-up and no watermark. One brief per product page —
              duplicate the file rather than trying to cover a catalogue in one.
            </p>
          </div>
        </div>
      </section>

      {/* §9 FAQ */}
      <section
        className="section tplpb-page tplpb-section tplpb-white tplpb-faq"
        id="tplpb-faqs"
      >
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Product page brief FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §10 Related */}
      <section className="section tplpb-page tplpb-section tplpb-white" id="tplpb-related">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Keep going"
            h2="Related templates and checklists"
          />
          <div className="tplpb-related-grid">
            {related.map((r) => (
              <article className="tplpb-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplpb-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplpb-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplpb-related-btn">
            <Link href="/guides/" className="tplpb-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §11 Final CTA */}
      <section className="section final-cta-blue tplpb-page tplpb-section tplpb-cta">
        <div className="container">
          <div className="tplpb-head tplpb-cta-head">
            <h2>Briefed it and need it built?</h2>
            <p className="tplpb-lead tplpb-cta-lead">
              Copy, photography and page build run as one job rather than three that meet
              at the deadline, against the acceptance criteria you set rather than against
              taste.
            </p>
            <div className="tplpb-cta-btns">
              <Link href="/ecommerce-creative-content/" className="tplpb-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> See Creative
                and Content
              </Link>
              <Link href="/book-a-strategy-call/" className="tplpb-cta-btn-ghost">
                Book a Strategy Call{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
