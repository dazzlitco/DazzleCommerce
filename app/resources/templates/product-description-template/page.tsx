import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free product description template structured in the order shoppers read, with a specification table, objection section and SEO fields. Working DOCX.";
const DOWNLOAD = "/downloads/dazzle-product-description-template.docx";

export const metadata: Metadata = {
  title: "Product Description Template (Free DOCX) | Dazzle Commerce",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/resources/templates/product-description-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/product-description-template/",
    siteName: "Dazzle Commerce",
    title: "Product Description Template (Free DOCX) | Dazzle Commerce",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Description Template (Free DOCX) | Dazzle Commerce",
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
    <div className="tpldesc-head">
      <p className="tpldesc-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tpldesc-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tpldesc-checks${green ? " tpldesc-checks-green" : ""}`}>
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
  ["CONTAINS", "9 sections"],
  ["LAST UPDATED", "September 2026"],
  ["LICENCE", "Free, unrestricted"],
];

const sections = [
  {
    icon: "fa-clipboard-question",
    title: "Before you write",
    body: "Three questions to answer in one sentence each. If you cannot, the description will not land because you are still guessing what the customer needs.",
    checks: [
      "Who it is for, and who it is not for",
      "The one question that stops people buying",
      "What the returns and reviews already tell you",
    ],
  },
  {
    icon: "fa-heading",
    title: "Title and opening line",
    body: "The two pieces of copy most people read and most brands write last. The template has you write the opening line after everything else.",
    checks: [
      "Title formula: product, defining attribute, variant",
      "One sentence stating what it is and who it suits",
    ],
  },
  {
    icon: "fa-table-list",
    title: "Specification table",
    body: "Eight attribute rows, each with a note on why a shopper cares. Blank specification fields remove you from filters and comparisons.",
    checks: [
      "Dimensions, weight, material, capacity",
      "Compatibility, care, warranty, origin",
      "A reason attached to each, for internal buy-in",
    ],
  },
  {
    icon: "fa-circle-exclamation",
    title: "The objection section",
    body: "A dedicated place to answer the doubt most descriptions avoid. Addressing it directly converts better than pretending it is not there.",
    checks: [
      "State the objection plainly",
      "Answer it without marketing language",
      "Usually the highest-value paragraph on the page",
    ],
  },
  {
    icon: "fa-truck",
    title: "Delivery and returns",
    body: "Three fields, placed near the buying decision rather than buried in a policy page.",
    checks: ["Delivery window and cost or threshold", "Returns window and conditions"],
  },
  {
    icon: "fa-magnifying-glass",
    title: "SEO fields and final check",
    body: "Five SEO fields with guidance, then a five-point check to run before publishing.",
    checks: [
      "Primary keyword, meta title, meta description",
      "Image alt text and URL slug",
      "A pre-publish check written for a phone screen",
    ],
  },
];

const tableRows: [string, string, string][] = [
  ["Before you write", "Three sentences of positioning", "Merchandiser or owner"],
  ["Product title", "The title, in a repeatable format", "Copywriter"],
  ["Opening line", "One sentence doing the work of the page", "Copywriter, written last"],
  ["Benefit paragraph", "Claims with evidence attached", "Copywriter"],
  ["Specification", "A complete attribute table", "Product or buying team"],
  ["What is in the box", "A contents list", "Product team"],
  ["Objection section", "A direct answer to the main doubt", "Whoever reads the support inbox"],
  ["Delivery and returns", "Three factual fields", "Operations"],
  ["SEO fields", "Keyword, meta, alt text and slug", "SEO or copywriter"],
];

const mistakes = [
  {
    icon: "fa-clone",
    title: "Publishing supplier copy unchanged",
    body: "If your description also appears on forty other retailers, you are asking a search engine to choose between identical pages and a shopper to choose on price. Rewriting the top hundred products is usually worth more than any technical SEO project.",
  },
  {
    icon: "fa-quote-left",
    title: "Adjectives without evidence",
    body: "Premium, durable and high quality are claims a shopper discounts automatically. The same sentence with a number in it — a thickness, a capacity, a test standard — is persuasive and checkable.",
  },
  {
    icon: "fa-ruler",
    title: "Leaving out the boring attributes",
    body: "Dimensions, weight and compatibility feel like data rather than copy, which is why they get cut. They are also the most common reason a product is returned, and the most common question in support inboxes.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "DOCX document"],
  ["SECTIONS", "9, plus a pre-publish check"],
  ["TABLES", "Specification and SEO fields"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "How long should a product description be?",
    a: "Long enough to answer the questions that stop somebody buying, and no longer. In practice that is shorter for a simple consumable and considerably longer for a considered purchase. Length is an output of the template rather than a target you set beforehand.",
  },
  {
    q: "Can I use this for marketplace listings?",
    a: (
      <>
        The thinking transfers and the format does not, because marketplaces impose their
        own structures and character limits. Use the{" "}
        <Link href="/resources/checklists/amazon-listing-checklist/">
          Amazon listing checklist
        </Link>{" "}
        for that, and this template for your own store.
      </>
    ),
  },
  {
    q: "Should the same person fill in every section?",
    a: "Usually not, and the template is laid out so it can be split. Specification data belongs with the product or buying team, the objection section belongs with whoever reads the support inbox, and the copy belongs with a writer.",
  },
  {
    q: "What about AI-written product descriptions?",
    a: "They are fine for a first draft of the benefit paragraph and unreliable for specification, because a model will confidently invent a dimension. The sections in this template that carry facts should come from your product data, whoever or whatever writes the prose around them.",
  },
  {
    q: "Does unique copy really matter for SEO?",
    a: "It matters most where you compete against other retailers selling the identical product. When forty listings share the same supplier text, the copy is not what differentiates you, and the page with genuinely unique content and better structured data is the one with an argument for ranking.",
  },
  {
    q: "Will it open in Google Docs?",
    a: "Yes. It is a standard DOCX with no macros, so Word, Google Docs, Pages and LibreOffice all open it with the tables and headings intact.",
  },
  {
    q: "How many products should we rewrite?",
    a: "Start with the products that already get traffic and convert badly, then the ones that get traffic and no conversions. Rewriting a whole catalogue alphabetically is how these projects stall in the Bs.",
  },
  {
    q: "Can you write these for us?",
    a: (
      <>
        Yes, product copy at catalogue scale is part of{" "}
        <Link href="/ecommerce-creative-content/">creative and content</Link>, and the
        briefs we work from are a fuller version of this document.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/gdx-pdp.webp",
    width: 1792,
    height: 1344,
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    label: "INSIGHT",
    title: "Nine product page elements that move conversion",
    href: "/blog/nine-product-page-elements-that-move-conversion/",
    body: "What the page around the description has to do, and the four elements that get attention without earning it.",
  },
  {
    img: "/images/tcb-cro.webp",
    width: 1200,
    height: 750,
    alt: "Laptop showing an online checkout form during a conversion review",
    label: "CHECKLIST",
    title: "eCommerce CRO Checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "Forty checks on product page, basket and checkout, ordered by where revenue usually leaks.",
  },
  {
    img: "/images/chkx-howto.webp",
    width: 1920,
    height: 1280,
    alt: "Writing notes beside a laptop while working through keyword research",
    label: "TEMPLATE",
    title: "Keyword Research Template",
    href: "/resources/templates/keyword-research-template/",
    body: "Decide which keyword each product page should own before writing the copy for it.",
  },
];

export default function ProductDescriptionTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tpldesc-page tpldesc-hero" id="tpldesc-hero">
        <div className="container">
          <p className="tpldesc-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>Product Description Template</span>
          </p>
          <div className="tpldesc-hero-pills">
            <Link href="/resources/templates/" className="tpldesc-hero-pill">
              Template
            </Link>
            <Link href="/ecommerce-creative-content/" className="tpldesc-hero-pill">
              Content
            </Link>
          </div>
          <h1>Product Description Template</h1>
          <p className="tpldesc-hero-intro">
            A structured document rather than a set of writing tips. It is ordered the way
            a shopper reads a product page — what it is, whether it suits them, whether it
            will fit, and what happens after they buy — which is rarely the order brands
            write in.
          </p>
          <div className="tpldesc-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tpldesc-meta-cell" key={label}>
                <p className="tpldesc-meta-label">{label}</p>
                <p className="tpldesc-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tpldesc-hero-btns">
            <a href={DOWNLOAD} className="tpldesc-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the DOCX
            </a>
            <a href="#tpldesc-contents" className="tpldesc-btn-outline">
              See the structure <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tpldesc-hero-media">
            <Image
              src="/images/tpd-template.webp"
              width={1920}
              height={1280}
              alt="Notepad and pens laid out for drafting product descriptions"
              priority
            />
            <p className="tpldesc-caption">
              Product copy works when every claim has its evidence attached.
            </p>
          </div>
        </div>
      </section>

      {/* §2 The thinking */}
      <section className="section tpldesc-page tpldesc-section tpldesc-pale" id="tpldesc-why">
        <div className="container">
          <SectionHead
            icon="fa-lightbulb"
            eyebrow="The thinking"
            h2="Write in the order the shopper reads, not the order you think"
            lead="Most product copy opens with brand story and arrives at dimensions somewhere near the bottom, if at all. Shoppers do the opposite."
          />
          <div className="tpldesc-why-row">
            <div className="tpldesc-why-text">
              <p className="tpldesc-body">
                They want to know what it is, whether it suits them, whether it will fit,
                and what happens if it does not. Brand story matters, but it lands after
                those questions are answered rather than instead of them. This template is
                sequenced accordingly.
              </p>
              <Checks
                green
                items={[
                  "Opens with what the product is and who it suits",
                  "Puts the specification in a table rather than a paragraph",
                  "Has a section for the objection most copy avoids",
                  "States delivery and returns near the buying decision",
                  "Ends with the SEO fields, so nothing is written twice",
                ]}
              />
              <p className="tpldesc-closing-left">
                The pre-writing section asks for your return reasons. They are the cheapest
                product research available and they name precisely what your current copy
                fails to explain.
              </p>
            </div>
            <div className="tpldesc-why-media">
              <Image
                src="/images/tli-product.webp"
                width={1920}
                height={1280}
                alt="Merchant photographing a product for an online store product page"
              />
              <p className="tpldesc-caption">
                A description that answers the return reasons pays for itself twice: once
                in conversion, once in returns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 What is inside */}
      <section
        className="section tpldesc-page tpldesc-section tpldesc-white"
        id="tpldesc-contents"
      >
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Nine sections, in reading order"
            lead={
              <>
                Each has bracketed prompts to replace and a line of italic guidance to
                delete once you have used it. Once the brief is filled in, the{" "}
                <Link href="/tools/product-description-generator/">
                  product description generator
                </Link>{" "}
                will turn its facts into a listing title, bullet points and two description
                lengths.
              </>
            }
          />
          <div className="tpldesc-tabs-grid">
            {sections.map((t) => (
              <article className="tpldesc-tab-card" key={t.title}>
                <div className="tpldesc-icon-head">
                  <span className="tpldesc-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §4 The structure */}
      <section
        className="section tpldesc-page tpldesc-section tpldesc-white"
        id="tpldesc-structure"
      >
        <div className="container">
          <SectionHead
            icon="fa-diagram-project"
            eyebrow="The structure"
            h2="The nine sections in order"
            lead="So you can judge whether it matches your process before downloading."
          />
          <div className="tpldesc-table">
            <div className="tpldesc-table-row tpldesc-table-head">
              <div className="tpldesc-table-cell tpldesc-cell-first">Section</div>
              <div className="tpldesc-table-cell">What it produces</div>
              <div className="tpldesc-table-cell">Who usually fills it in</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tpldesc-table-row" key={a}>
                <div className="tpldesc-table-cell tpldesc-cell-first">{a}</div>
                <div className="tpldesc-table-cell">{b}</div>
                <div className="tpldesc-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tpldesc-table-note">
            Splitting the document across roles is deliberate. Specification data written
            by a copywriter guessing is where most catalogue errors begin.
          </p>
        </div>
      </section>

      {/* §5 Common mistakes */}
      <section
        className="section tpldesc-page tpldesc-section tpldesc-white"
        id="tpldesc-mistakes"
      >
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Common mistakes"
            h2="What goes wrong with product copy"
            lead="Three patterns that appear in almost every catalogue audit we run."
          />
          <div className="tpldesc-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tpldesc-mistake-card" key={m.title}>
                <div className="tpldesc-icon-head">
                  <span className="tpldesc-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tpldesc-footer-line">
            Write the description a shopper needs, then check it against your return
            reasons. The gap between the two is your next revision.
          </p>
        </div>
      </section>

      {/* §6 Download */}
      <section
        className="section tpldesc-page tpldesc-section tpldesc-pale"
        id="tpldesc-download"
      >
        <div className="container">
          <div className="tpldesc-download-panel">
            <p className="tpldesc-download-eyebrow">DOWNLOAD</p>
            <h2 className="tpldesc-download-h2">Product Description Template — DOCX</h2>
            <p className="tpldesc-download-body">
              Nine sections with bracketed prompts to replace, a specification table that
              explains why each attribute matters, and the SEO fields most briefs forget.
              Opens in Word, Google Docs and Pages.
            </p>
            <div className="tpldesc-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tpldesc-meta-cell" key={label}>
                  <p className="tpldesc-meta-label">{label}</p>
                  <p className="tpldesc-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tpldesc-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the DOCX
              </a>
            </div>
            <p className="tpldesc-download-note">
              No email address, no sign-up and no watermark. The italic guidance is meant
              to be deleted as you fill each section in.
            </p>
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section
        className="section tpldesc-page tpldesc-section tpldesc-white tpldesc-faq"
        id="tpldesc-faqs"
      >
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Product description template FAQs"
            lead="What people ask before and after downloading."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related */}
      <section
        className="section tpldesc-page tpldesc-section tpldesc-white"
        id="tpldesc-related"
      >
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go next once the copy is written."
          />
          <div className="tpldesc-related-grid">
            {related.map((r) => (
              <article className="tpldesc-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tpldesc-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tpldesc-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tpldesc-related-btn">
            <Link href="/guides/" className="tpldesc-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue tpldesc-page tpldesc-section tpldesc-cta">
        <div className="container">
          <div className="tpldesc-head tpldesc-cta-head">
            <h2>A catalogue of supplier copy?</h2>
            <p className="tpldesc-lead tpldesc-cta-lead">
              A free eCommerce audit tells you how much of your catalogue is duplicated
              across other retailers, which products it is costing you on, and where
              rewriting would pay first.
            </p>
            <div className="tpldesc-cta-btns">
              <Link href="/ecommerce-audit/" className="tpldesc-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get your free
                eCommerce audit
              </Link>
              <Link href="/ecommerce-creative-content/" className="tpldesc-cta-btn-ghost">
                See creative &amp; content{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
