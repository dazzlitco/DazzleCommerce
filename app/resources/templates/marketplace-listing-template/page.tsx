import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free marketplace listing template with live character checks against Amazon, eBay, Walmart and Etsy limits. One row per listing per marketplace.";
const DOWNLOAD =
  "/downloads/dazzle-marketplace-listing-template.xlsx";

export const metadata: Metadata = {
  title: "Marketplace Listing Template (XLSX, free)",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/templates/marketplace-listing-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/marketplace-listing-template/",
    siteName: "Dazzle Commerce",
    title: "Marketplace Listing Template (XLSX, free)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketplace Listing Template (XLSX, free)",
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
  lead?: string;
}) {
  return (
    <div className="tplml-head">
      <p className="tplml-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplml-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplml-checks${green ? " tplml-checks-green" : ""}`}>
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
  ["FORMAT", "XLSX"],
  ["CONTAINS", "4 tabs"],
  ["LAST UPDATED", "September 2026"],
  ["LICENCE", "Free, unrestricted"],
];

const where = [
  {
    num: "01",
    label: "WRITING IT",
    title: "Draft the copy",
    href: "/resources/templates/marketplace-listing-template/",
    body: "This sheet. Title, five bullets, description and backend keywords, with every limit checked as you type.",
    link: "You are here →",
  },
  {
    num: "02",
    label: "CHECKING IT",
    title: "Audit a live listing",
    href: "/resources/checklists/amazon-listing-checklist/",
    body: "Compliance, content and conversion checks on a listing that already exists, written from live seller accounts.",
    link: "Amazon listing checklist →",
  },
  {
    num: "03",
    label: "BEFORE A NEW MARKETPLACE",
    title: "Decide whether to be there at all",
    href: "/blog/marketplace-expansion-checklist/",
    body: "A realistic checklist for launching on Walmart, eBay or Etsy, including the operational cost nobody budgets for.",
    link: "Expansion checklist →",
  },
  {
    num: "04",
    label: "WANT IT RUN",
    title: "Have us do it",
    href: "/marketplace-management-marketing/",
    body: "Listings, advertising and account health across the marketplaces you sell on, with the accounts staying in your name.",
    link: "Marketplace management →",
  },
];

const tableRows: [string, string, string][] = [
  [
    "Title",
    "Win the click and carry the search terms",
    "Product type first, then the defining attribute, then size or quantity. Leave the brand off where the marketplace adds it. Front-load, because mobile truncates.",
  ],
  [
    "Bullet 1",
    "Answer the question that stops people buying",
    "Read the support inbox. Whatever is asked most often about this product goes first, not the feature you are proudest of.",
  ],
  [
    "Bullet 2",
    "Establish fit, size or compatibility",
    "The commonest cause of a return is something that could have been one sentence here.",
  ],
  [
    "Bullet 3",
    "Prove the quality claim",
    "A specific detail beats an adjective. Tri-ply base beats premium quality, every time.",
  ],
  [
    "Bullet 4",
    "Handle the comparison",
    "The shopper has three listings open. Say the thing that is true of yours and not of the other two.",
  ],
  [
    "Bullet 5",
    "State what it is not for",
    "It costs a few unsuitable orders and prevents a larger number of returns and one-star reviews.",
  ],
  [
    "Description",
    "Sell to the reader who is still undecided",
    "Most shoppers never reach it. Write it for the ones who do, which means detail rather than a restatement of the bullets.",
  ],
  [
    "Backend keywords",
    "Cover what the visible copy cannot",
    "Synonyms, common misspellings, regional terms. No repeats of words already in the title, no competitor brands, no punctuation.",
  ],
];

const tabs = [
  {
    icon: "fa-circle-info",
    title: "Read me",
    body: "Seven counters, ending with the only one that matters before an upload.",
    checks: [
      "Listings drafted, and how many are ready to upload",
      "Titles over the limit, and bullet sets incomplete or too long",
      "Descriptions and backend keywords over the limit",
      "Rows with no marketplace set, where no check is running at all",
    ],
  },
  {
    icon: "fa-table-list",
    title: "Listings",
    body: "Twenty rows, twenty-six columns, fourteen of them calculated. Choose a marketplace and the limits arrive with it.",
    checks: [
      "Title with a live count and an Over by N message",
      "Five bullets, each counted, plus a completeness check",
      "Description and backend keywords measured against the platform",
      "One fully worked example listing to delete",
    ],
  },
  {
    icon: "fa-ruler",
    title: "Limits",
    body: "Amazon, eBay, Walmart, Etsy and a conservative generic default, with a note on each about where the real constraint sits.",
    checks: [
      "Title, bullet, description, backend and image figures",
      "Editable, because limits change and vary by category",
      "A caution on bytes against characters for backend terms",
    ],
  },
  {
    icon: "fa-pen-nib",
    title: "Writing",
    body: "What each field has to achieve and how to write it, plus three rules that apply on every marketplace.",
    checks: [
      "Never paste the same copy across marketplaces",
      "Never paste supplier copy",
      "Write the listing before you advertise it",
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Correct the Limits tab first",
    body: "Check the two or three marketplaces you actually sell on against their current documentation, and overwrite anything that has moved. Category rules are tighter than platform maximums, and the platform maximum is the number everyone quotes.",
  },
  {
    num: "02",
    title: "Write the title for the phone, not the box",
    body: "Product type, defining attribute, size. The text box shows you the whole thing; the search result shows the first forty or so characters. Front-load accordingly.",
  },
  {
    num: "03",
    title: "Give each bullet its own job",
    body: "The Writing tab assigns one to each of the five. Two bullets doing the same job means an objection nobody answered, and it is usually fit or compatibility.",
  },
  {
    num: "04",
    title: "Write the description for the minority who read it",
    body: "Most shoppers never scroll that far. The ones who do are the undecided ones, and repeating the bullets at them tells them nothing new.",
  },
  {
    num: "05",
    title: "Use backend keywords for what the copy cannot say",
    body: "Synonyms, misspellings, regional terms. Repeating words already in the title wastes the allowance, and everything past the limit is ignored without a warning.",
  },
  {
    num: "06",
    title: "Check the Ready to upload counter before you touch the marketplace",
    body: "Title, bullets and description all within limits. It is the last thing the sheet does and the reason to draft here rather than in the platform.",
  },
];

const mistakes = [
  {
    icon: "fa-clone",
    title: "One set of copy pasted everywhere",
    body: "Each marketplace ranks on different signals and truncates at a different point. An eBay title that reads like a truncated Amazon title is the most common symptom.",
  },
  {
    icon: "fa-file-import",
    title: "Supplier copy",
    body: "It is on every competing listing, it answers none of your customers questions, and it is the reason a brand loses its own listing to a reseller.",
  },
  {
    icon: "fa-scissors",
    title: "Titles written for the desktop box",
    body: "The box shows two hundred characters. The search result shows a fraction of that. Everything that matters belongs in the first forty.",
  },
  {
    icon: "fa-repeat",
    title: "Backend keywords repeating the title",
    body: "The allowance is small and the repetition buys nothing. Use it for synonyms, misspellings and the words customers use that you would not.",
  },
  {
    icon: "fa-list",
    title: "Three bullets instead of five",
    body: "Two unanswered objections, and the sheet counts them for you. It is the single most common gap we find on otherwise decent listings.",
  },
  {
    icon: "fa-bullhorn",
    title: "Advertising before the listing converts",
    body: "Paid traffic to a listing that does not convert is an expensive way to discover it does not convert. The order is always copy first, then ads.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Listings, Limits, Writing"],
  ["FORMULAS", "287, all working"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "Are the character limits accurate?",
    a: "They were accurate to the platform documentation when the file was written, and they are on their own editable tab precisely because they change and because category rules are tighter than platform maximums. Check the categories you sell in and overwrite the numbers; every check reads from that tab.",
  },
  {
    q: "Why one row per marketplace rather than one per product?",
    a: "Because the copy should differ. Each marketplace ranks on different signals and truncates at a different point, so a shared row would force a shared title, which is the mistake the sheet exists to prevent.",
  },
  {
    q: "How is this different from the Amazon listing checklist?",
    a: (
      <>
        The{" "}
        <Link href="/resources/checklists/amazon-listing-checklist/">checklist</Link>{" "}
        audits a listing that already exists, across compliance, content and
        conversion. This drafts one that does not. Same subject, opposite ends of the
        process.
      </>
    ),
  },
  {
    q: "Does it count backend keywords in bytes?",
    a: "No, it counts characters, and the Limits tab says so. For plain English the two are identical. For accented or non-Latin characters you will have less room than the sheet suggests, so leave a margin.",
  },
  {
    q: "Should my title use the full character allowance?",
    a: "Rarely. Several marketplaces recommend far shorter titles than they permit, and Amazon suppresses over-long titles in search in many categories. Treat the limit as a ceiling and the first forty characters as the real estate.",
  },
  {
    q: "Can I use it for marketplaces not in the list?",
    a: "Yes. Use the Generic row, which carries conservative defaults, or add a row of your own to the Limits tab. The lookups will pick it up without any other change.",
  },
  {
    q: "Does it upload to the marketplace?",
    a: "No. It is a drafting and checking sheet, not an integration. Copy the finished fields across, or paste them into whatever flat file or listing tool you already use.",
  },
  {
    q: "Does it work in Google Sheets?",
    a: "Yes. VLOOKUP, IFERROR, LEN, MAX and COUNT all behave identically. Upload the XLSX to Drive and open it with Sheets.",
  },
];

const related = [
  {
    img: "/images/alibaba-tile-custom.webp",
    width: 1920,
    height: 1280,
    alt: "A labelled shipping box",
    label: "CHECKLIST",
    title: "Amazon listing checklist",
    href: "/resources/checklists/amazon-listing-checklist/",
    body: "Compliance, content and conversion checks for a listing that is already live.",
  },
  {
    img: "/images/tpd-template.webp",
    width: 1920,
    height: 1280,
    alt: "Notepad and pens laid out for drafting product descriptions",
    label: "TEMPLATE",
    title: "Product description template",
    href: "/resources/templates/product-description-template/",
    body: "For the same copy on your own store, where the constraints are different and the description matters more.",
  },
  {
    img: "/images/resx-feed.webp",
    width: 1536,
    height: 1024,
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
    label: "SERVICE",
    title: "Marketplace management",
    href: "/marketplace-management-marketing/",
    body: "Listings, advertising and account health across the marketplaces you sell on.",
  },
];

export default function MarketplaceListingTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplml-page tplml-hero" id="tplml-hero">
        <div className="container">
          <p className="tplml-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>Marketplace Listing Template</span>
          </p>
          <div className="tplml-hero-pills">
            <Link href="/resources/templates/" className="tplml-hero-pill">
              Template
            </Link>
            <Link href="/marketplace-management-marketing/" className="tplml-hero-pill">
              Marketplaces
            </Link>
          </div>
          <h1>Marketplace Listing Template</h1>
          <p className="tplml-hero-intro">
            Marketplace listing copy is written in a text box that gives you no character
            count, no preview of where it truncates, and no warning when the last forty
            words of your backend keywords are being silently ignored. This is the sheet
            to write it in first, with every limit checked as you type.
          </p>
          <div className="tplml-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplml-meta-cell" key={label}>
                <p className="tplml-meta-label">{label}</p>
                <p className="tplml-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplml-hero-btns">
            <a href={DOWNLOAD} className="tplml-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplml-contents" className="tplml-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplml-hero-media">
            <Image
              src="/images/gdx-mkt.webp"
              width={1792}
              height={1344}
              alt="Warehouse team preparing marketplace orders for dispatch"
              priority
            />
            <p className="tplml-caption">
              The same product needs different copy on every marketplace. Pasting one
              into another is the commonest mistake in this work.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplml-page tplml-section tplml-pale" id="tplml-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="The limits are invisible until you have already broken them"
            lead="And the penalty for breaking them is usually silence rather than an error."
          />
          <div className="tplml-why-row">
            <div className="tplml-why-media">
              <Image
                src="/images/tvv-warehouse.webp"
                width={1920}
                height={1280}
                alt="Operations worker checking catalogue details against a clipboard beside packed cartons"
              />
            </div>
            <div className="tplml-why-text">
              <p className="tplml-body">
                A listing that breaks a limit is not rejected. It is quietly truncated,
                which is worse, because nobody tells you.
              </p>
              <p className="tplml-body">
                Marketplace text boxes do not count characters, do not show you where a
                title truncates on a phone, and do not tell you that everything past the
                two hundred and fiftieth byte of your backend keywords is being ignored.
                You find out weeks later, from a listing that never ranked and never
                explained why.
              </p>
              <p className="tplml-body">
                So the checks happen while you write. Pick the marketplace and the limits
                fill themselves in; the title check reads OK or Over by seventeen; the
                bullet check tells you that you have written three of five. Nothing is
                hard-coded, so when a marketplace moves a figure you change it once on
                the Limits tab and every row updates.
              </p>
              <Checks
                green
                items={[
                  "Fourteen checks per listing, live as you type",
                  "Limits for Amazon, eBay, Walmart, Etsy and a conservative default",
                  "Every limit editable in one place, because they change",
                  "A bullet check that counts completeness as well as length",
                  "A writing tab that says what each of the five bullets is for",
                ]}
              />
              <p className="tplml-closing-left">
                One row per listing per marketplace, always. The same product needs
                different copy on Amazon and on eBay, and the sheet is laid out to make
                that the easy path rather than the disciplined one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Where this sits */}
      <section className="section tplml-page tplml-section tplml-white" id="tplml-where">
        <div className="container">
          <SectionHead
            icon="fa-globe"
            eyebrow="Where this sits"
            h2="Write it here, check it there"
            lead="This drafts the copy. The checklist audits the listing once it exists."
          />
          <div className="tplml-where-grid">
            {where.map((w) => (
              <article className="tplml-where-card" key={w.num}>
                <p className="tplml-step-num">{w.num}</p>
                <p className="tplml-where-label">{w.label}</p>
                <h3>
                  <Link href={w.href}>{w.title}</Link>
                </h3>
                <p className="tplml-where-body">{w.body}</p>
                <Link href={w.href} className="tplml-where-link">
                  {w.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §4 The fields */}
      <section className="section tplml-page tplml-section tplml-white" id="tplml-structure">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The fields"
            h2="What each one is actually for"
            lead="Five bullets is not five chances to list features. It is five specific jobs."
          />
          <div className="tplml-table">
            <div className="tplml-table-row tplml-table-head">
              <div className="tplml-table-cell tplml-cell-first">Field</div>
              <div className="tplml-table-cell">The job it does</div>
              <div className="tplml-table-cell">How to write it</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tplml-table-row" key={a}>
                <div className="tplml-table-cell tplml-cell-first">{a}</div>
                <div className="tplml-table-cell">{b}</div>
                <div className="tplml-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tplml-table-note">
            The Writing tab in the file carries this same table, so whoever drafts the
            listing has it beside them rather than on a browser tab.
          </p>
        </div>
      </section>

      {/* §5 What is inside */}
      <section className="section tplml-page tplml-section tplml-white" id="tplml-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs"
            lead="One drafts, one defines the rules, one explains the craft, one summarises."
          />
          <div className="tplml-tabs-grid">
            {tabs.map((t) => (
              <article className="tplml-tab-card" key={t.title}>
                <div className="tplml-icon-head">
                  <span className="tplml-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
          <p className="tplml-footer-line">
            Check the Limits tab against your own categories before you rely on it.
            Marketplace documentation moves, and category rules are tighter than platform
            maximums.
          </p>
        </div>
      </section>

      {/* §6 How to use it */}
      <section className="section tplml-page tplml-section tplml-pale" id="tplml-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="One listing, properly"
            lead="Twenty minutes for a product that matters, against an afternoon of rework when a title is truncated in search."
          />
          <div className="tplml-steps-grid">
            {steps.map((s) => (
              <article className="tplml-step-card" key={s.num}>
                <p className="tplml-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tplml-footer-line tplml-footer-line-lg">
            Keep the sheet after upload. When a marketplace changes a limit, you have
            every listing in one place to re-check rather than a hundred text boxes.
          </p>
        </div>
      </section>

      {/* §7 Getting it wrong */}
      <section className="section tplml-page tplml-section tplml-white" id="tplml-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways listings quietly underperform"
            lead="None of these produce an error message. That is what makes them expensive."
          />
          <div className="tplml-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplml-mistake-card" key={m.title}>
                <div className="tplml-icon-head">
                  <span className="tplml-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplml-footer-line">
            If you only fix one, fix the bullets. Five specific jobs, five specific
            answers, and the return rate usually notices before the conversion rate does.
          </p>
        </div>
      </section>

      {/* §8 Download */}
      <section className="section tplml-page tplml-section tplml-white" id="tplml-download">
        <div className="container">
          <div className="tplml-download-panel">
            <p className="tplml-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplml-download-h2">Marketplace Listing Sheet — XLSX</h2>
            <p className="tplml-download-body">
              Twenty listing rows across twenty-six columns, with fourteen checks per
              row: title length against the marketplace limit, five bullets counted and
              completeness-checked, description and backend keywords measured. Every
              limit lives on its own tab and every check reads from it.
            </p>
            <div className="tplml-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplml-meta-cell" key={label}>
                  <p className="tplml-meta-label">{label}</p>
                  <p className="tplml-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplml-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplml-download-note">
              No email address, no sign-up and no watermark. One fully worked example
              listing sits at the top of the Listings tab and should be deleted before
              you start.
            </p>
          </div>
        </div>
      </section>

      {/* §9 FAQ */}
      <section className="section tplml-page tplml-section tplml-white tplml-faq" id="tplml-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Marketplace listing FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §10 Related */}
      <section className="section tplml-page tplml-section tplml-white" id="tplml-related">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Keep going"
            h2="Related checklists and templates"
          />
          <div className="tplml-related-grid">
            {related.map((r) => (
              <article className="tplml-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplml-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplml-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplml-related-btn">
            <Link href="/guides/" className="tplml-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §11 Final CTA */}
      <section className="section final-cta-blue tplml-page tplml-section tplml-cta">
        <div className="container">
          <div className="tplml-head tplml-cta-head">
            <h2>A catalogue of listings and no time to rewrite them?</h2>
            <p className="tplml-lead tplml-cta-lead">
              Start with the twenty products that carry the revenue. If that is still
              more than you can absorb, that is a conversation worth having before the
              next peak.
            </p>
            <div className="tplml-cta-btns">
              <Link href="/marketplace-management-marketing/" className="tplml-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> See
                Marketplace Management
              </Link>
              <Link href="/ecommerce-audit/" className="tplml-cta-btn-ghost">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" /> Request the
                Free Audit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
