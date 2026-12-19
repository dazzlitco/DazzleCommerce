import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Marketplace SEO Services | Dazzle Commerce",
  description: "Marketplace SEO for Amazon, Walmart, Etsy and eBay: keyword research, listing optimisation and conversion work tuned to each search engine.",
  alternates: { canonical: "https://dazzlecommerce.com/marketplace-seo/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/marketplace-seo/",
    siteName: "Dazzle Commerce",
    title: "Marketplace SEO Services | Dazzle Commerce",
    description: "Marketplace SEO for Amazon, Walmart, Etsy and eBay: keyword research, listing optimisation and conversion work tuned to each search engine.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketplace SEO Services | Dazzle Commerce",
    description: "Marketplace SEO for Amazon, Walmart, Etsy and eBay: keyword research, listing optimisation and conversion work tuned to each search engine.",
  },
};

const heroChecks = [
  "Keyword research from marketplace demand, not just Google tools",
  "Relevance and conversion worked together, because these engines rank sales",
  "One team across channels, so listings stop contradicting each other",
];

const problems = [
  { title: "One feed copied everywhere", body: "The same title, bullets and attributes pushed to every marketplace. Each engine reads different fields, truncates at different lengths and rewards different behaviour, so the copy is wrong everywhere in a different way.", icon: "fa-solid fa-copy" },
  { title: "Keywords from the wrong engine", body: "Google search volume used to title an Amazon listing. Marketplace buyers search shorter, more transactional phrases, often with sizes, counts and use cases Google tools barely register.", icon: "fa-solid fa-key" },
  { title: "Relevance without conversion", body: "Indexed for the right terms, then a weak main image, vague bullets and no size guidance waste the click. The engine learns the listing does not sell and shows it less.", icon: "fa-solid fa-arrow-trend-down" },
  { title: "Attributes left blank", body: "Filters are search. A missing material, size system or compatibility attribute removes you from every filtered result, however good the title is — the quietest way to lose a category.", icon: "fa-solid fa-filter" },
  { title: "Stock and delivery ignored", body: "Out-of-stock days, slow dispatch and uncompetitive shipping suppress visibility on every major marketplace. SEO reports that never mention operations are describing half the ranking system.", icon: "fa-solid fa-truck-fast" },
  { title: "Listings launched, never revisited", body: "Competitors test images, prices and titles monthly. A listing written two years ago is competing against this quarter's evidence with last decade's assumptions.", icon: "fa-solid fa-clock-rotate-left" },
];

const services = [
  { title: "Marketplace Keyword Research", body: "Demand mapped inside each marketplace: the phrases buyers type, the attributes they filter by, and the competitors holding the first page. Every term is assigned a home — title, bullets, attributes, backend fields or tags — so nothing important is left to chance.", icon: "fa-solid fa-magnifying-glass-chart", img: "/images/mpg-measure.webp", imgW: 1536, imgH: 1024, alt: "Keyword and sales data being analysed for marketplace SEO" },
  { title: "Listing Optimisation, Per Engine", body: "Titles, bullets, descriptions and backend fields rewritten to each channel's rules and character limits, in language a buyer would trust. Readable first, indexed completely — because conversion is a ranking signal, not a separate department.", icon: "fa-solid fa-pen-nib", img: "/images/mpg-listing.webp", imgW: 1536, imgH: 1024, alt: "Product listing being optimised for a marketplace search engine" },
  { title: "Attributes, Categories & Filters", body: "Category placement checked, attributes and item specifics completed, variation structures fixed so reviews and sales history pool correctly instead of scattering across near-duplicate listings that compete with each other.", icon: "fa-solid fa-sitemap", img: "/images/gdx-mkt.webp", imgW: 1792, imgH: 1344, alt: "Catalog structure and categories being organised for marketplaces" },
  { title: "Images & Conversion Assets", body: "Main images that survive a crowded results page, plus infographics, scale and lifestyle shots that answer the questions causing returns. Where a channel allows video or enhanced content, we plan it around objections, not decoration.", icon: "fa-solid fa-images", img: "/images/ecommerce-creative-content-marketplace-listing-images.webp", imgW: 1920, imgH: 1280, alt: "Marketplace listing images being designed and reviewed" },
  { title: "Reviews, Price & Offer Health", body: "Review patterns read for fixable causes, pricing and shipping checked against the offers you actually compete with, and promotions planned so visibility gains are not bought at a margin you cannot repeat.", icon: "fa-solid fa-star", img: "/images/cs-vac-marketplace.webp", imgW: 1920, imgH: 1280, alt: "Marketplace product page and reviews under review" },
  { title: "Ongoing Testing & Reporting", body: "Positions, click-through, conversion and sales tracked by channel and listing group, with tests run one variable at a time. You see what moved, what did not, and what we are changing next — not a screenshot of one keyword.", icon: "fa-solid fa-chart-line", img: "/images/gdx-mpg.webp", imgW: 1792, imgH: 1344, alt: "Marketplace performance charts reviewed by an SEO team" },
];

const processSteps = [
  { num: "01", title: "Catalog & Channel Audit", body: "Listings, attributes, categories, reviews, pricing and fulfilment checked channel by channel, against the competitors holding the positions you want." },
  { num: "02", title: "Demand Mapping", body: "Marketplace keyword and filter research mapped to listings: what each product should rank for, and which products are currently cannibalising each other." },
  { num: "03", title: "Prioritised Roadmap", body: "Listings sequenced by revenue potential and effort, with operational blockers — stock, shipping, variation messes — named plainly before copy work begins." },
  { num: "04", title: "Optimise & Publish", body: "Copy, attributes and images shipped per channel rules, changes logged, and indexing checked rather than assumed once listings are live." },
  { num: "05", title: "Convert the Click", body: "Images, bullets, price and offer tested against click-through and conversion, because holding a position depends on selling from it." },
  { num: "06", title: "Measure & Iterate", body: "Monthly reporting by channel and listing group, tests reviewed honestly, and the next round of listings prioritised from evidence." },
];

const scopeGroups = [
  { title: "Relevance", icon: "fa-solid fa-key", items: ["Titles and backend terms", "Tags and attributes", "Categories and filters", "Variation structures"] },
  { title: "Conversion", icon: "fa-solid fa-images", items: ["Main and supporting images", "Bullets that answer objections", "Video and enhanced content", "Size and compatibility clarity"] },
  { title: "Offer", icon: "fa-solid fa-tag", items: ["Price and shipping checks", "Stock and dispatch signals", "Promotions with margin intact", "Review cause analysis"] },
  { title: "Evidence", icon: "fa-solid fa-chart-line", items: ["Position and CTR tracking", "Conversion by listing group", "One-variable tests", "Monthly channel reporting"] },
];

const whyUs = [
  { title: "Engine-specific, not generic", body: "We work in these seller centres weekly and know which fields each engine indexes, which limits matter, and which tactics stopped working two updates ago.", icon: "fa-solid fa-gears" },
  { title: "Conversion included", body: "Images, bullets, price and reviews are in scope, because a ranking you cannot convert from is a ranking you are about to lose.", icon: "fa-solid fa-cart-shopping" },
  { title: "Operations named plainly", body: "If stock or dispatch is suppressing you, we say so instead of selling more copy. Some visibility problems are warehouse problems wearing an SEO costume.", icon: "fa-solid fa-boxes-stacked" },
  { title: "No policy shortcuts", body: "No bought reviews, no keyword stuffing that risks suppression, no duplicate listings. Marketplace accounts are livelihoods; we treat the rules that way.", icon: "fa-solid fa-shield-halved" },
  { title: "Store and shelf together", body: "Marketplace work is planned alongside your own store, so brand demand, pricing and content reinforce each other instead of competing.", icon: "fa-solid fa-store" },
  { title: "Revenue reporting", body: "Sales and conversion by channel and listing group against a baseline. Positions are diagnostics; orders are the point.", icon: "fa-solid fa-chart-line" },
];

const scenarios = [
  { label: "AMAZON-LED BRAND · EXPANDING", title: "Strong on Amazon, invisible on Walmart", situation: "A brand that ranks well on Amazon copies its feed to Walmart and waits. Attributes Walmart filters on are blank, delivery promises are uncompetitive, and titles written for one engine truncate badly in another.", approach: "Rebuild the Walmart expression of the catalog properly — attributes, listing quality, shipping — while keeping one source of product truth, and sequence channels by realistic revenue rather than enthusiasm.", img: "/images/usa-bigtwo-walmart.webp", imgW: 1920, imgH: 1280, alt: "Large retail store aisle illustrating Walmart Marketplace expansion" },
  { label: "HANDMADE + WHOLESALE · ETSY AND EBAY", title: "The same product, two different buyers", situation: "A maker sells personalised work on Etsy and standard lines on eBay, using identical titles for both. Etsy buyers search occasions and gifts; eBay buyers search specifications and condition.", approach: "Split the keyword strategy by buyer intent, complete tags and item specifics properly on each side, and let images do different jobs — story and scale on Etsy, clarity and condition on eBay.", img: "/images/etsy-tile-process.webp", imgW: 1920, imgH: 1280, alt: "Maker at work in a studio, illustrating Etsy and eBay selling" },
  { label: "LARGE CATALOG · FEED-DRIVEN", title: "Thousands of listings, a fraction selling", situation: "A broad catalog syndicated by feed, with supplier titles, missing attributes and variations scattered across duplicates. A small share of listings carries the revenue; the rest is invisible rather than unwanted.", approach: "Prioritise by demand and margin, fix structure before copy, build templates so new stock arrives closer to publishable, and work down the catalog in evidenced rounds.", img: "/images/mpg-ops.webp", imgW: 1536, imgH: 1024, alt: "Marketplace operations team managing a large product catalog" },
];

const engagements = [
  { title: "Audit & Roadmap", body: "A fixed-scope diagnosis across your channels, with listings prioritised and operational blockers named, for your team or ours to implement.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Channel-by-channel audit", "Prioritised listing roadmap", "Walkthrough call"] },
  { title: "Ongoing Marketplace SEO", body: "The usual engagement: listings optimised and tested in monthly rounds, reported by channel against the baseline we set together.", icon: "fa-solid fa-arrows-rotate", items: ["Implementation included", "Testing and reporting", "Roadmap revised as data lands"] },
  { title: "Inside Marketplace Management", body: "SEO run with advertising, operations and expansion when you want one team accountable for the whole marketplace P&L.", icon: "fa-solid fa-layer-group", items: ["Shared targets across channels", "One roadmap, one report", "Operations and SEO aligned"] },
];

const faqs = [
  { q: "How is marketplace SEO different from Google SEO?", a: "Google ranks the best answer; a marketplace ranks the listing most likely to sell and stay sold. Keywords and attributes get you considered, but click-through, conversion, price, stock, delivery and reviews decide whether you keep the position. That is why our work always pairs relevance with the offer and the listing's ability to convert." },
  { q: "Can the same listing copy work on Amazon, Walmart, Etsy and eBay?", a: "The product facts should come from one source, but the expression must differ. Field limits, indexed fields, filter attributes and buyer language vary by engine — Etsy tags and eBay item specifics have no equivalent in an Amazon backend field. Copied feeds are the most common reason a strong product is invisible on a second channel." },
  { q: "Which marketplace should we optimise first?", a: "The one where demand, margin and your fulfilment already line up, which the audit establishes with evidence rather than opinion. Sometimes that is fixing the channel you are on; sometimes a less crowded marketplace returns money faster. We sequence by realistic revenue, not by which logo is biggest." },
  { q: "Do reviews and stock really affect rankings?", a: "Yes, on every major marketplace, because the engine is predicting a successful order. Persistent stockouts, slow dispatch and deteriorating reviews suppress visibility however good the copy is. We flag those blockers plainly and help fix the causes we can — listing clarity, expectations, packaging notes — rather than pretending keywords outrank operations." },
  { q: "Will you buy reviews or use other shortcuts?", a: "No. Bought reviews, duplicate listings and manipulative tactics risk suppression or account loss, and an account is a livelihood. We work within each marketplace's policies: better relevance, better conversion, legitimate review request mechanisms where the channel provides them, and fixing the causes of bad reviews." },
  { q: "How long does marketplace SEO take?", a: "Indexing and attribute fixes can change visibility within days or weeks; holding competitive positions takes longer because conversion and sales history have to accumulate. Anyone promising the top spot by a date is guessing. We agree a baseline and report monthly on positions, conversion and sales, including the disappointing months." },
  { q: "Do you also run marketplace advertising?", a: "Yes, within marketplace management, and the two inform each other: advertising search term data shows what buyers actually type and buy, and a listing that converts organically converts paid clicks more cheaply. If you only want SEO, we will still read your ad data where you share it." },
  { q: "What does marketplace SEO cost?", a: "It depends on channel count, catalog size and how competitive your categories are, so we quote after the audit rather than publishing a number that fits nobody. Our pricing page explains how engagements are scoped, and an audit-first start is available if you want the diagnosis before a retainer." },
];

/**
 * Service + breadcrumb + FAQ structured data, inline because the
 * sitewide StructuredData component only covers platform slugs and
 * FaqAccordion only emits FAQPage on those pages — so nothing here
 * duplicates. No phone, address, prices, ratings or partner claims.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/marketplace-seo/#service",
      name: "Marketplace SEO Services",
      serviceType: "Marketplace search engine optimisation",
      url: "https://dazzlecommerce.com/marketplace-seo/",
      description: "Marketplace SEO for Amazon, Walmart, Etsy and eBay: keyword research, listing optimisation and conversion work tuned to each search engine.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Marketplace SEO Services", item: "https://dazzlecommerce.com/marketplace-seo/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function MarketplaceSeoPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero mktseo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-magnifying-glass">Marketplace SEO</Pill>
              <h1>Marketplace SEO for Every Search Box You Sell In</h1>
              <p className="lead">Amazon, Walmart, Etsy and eBay each run their own search engine, with their own rules about relevance, conversion and fulfilment. We optimise listings for the engine they actually live in — one catalog, tuned channel by channel, instead of one feed copied everywhere.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row mktseo-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a marketplace SEO review</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/mpg-hero.webp" alt="Marketplace SEO specialist reviewing product listings across channels" width={1536} height={1024} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section mktseo-page">
        <div className="container">
          <div className="mktseo-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Four Engines, One Catalog</Pill>
              <h2 className="mktseo-intro-h2">SEO for marketplaces is not Google SEO with shorter titles</h2>
              <p className="mktseo-intro-p">A marketplace search engine has a different job from Google. Google wants the best answer; Amazon, Walmart, Etsy and eBay want the listing most likely to become a completed, unreturned order. That is why relevance alone never holds a position: click-through from the results page, conversion on the listing, price competitiveness, stock, delivery speed and review quality all feed back into where you appear next week. Marketplace SEO that only stuffs keywords into titles is optimising the first half of the system and ignoring the half that decides whether you stay.</p>
              <p className="mktseo-intro-p">Each engine also weights its signals differently, which is why this page sits above our channel services rather than replacing them. <Link href="/amazon-seo-services/">Amazon marketplace SEO</Link> turns on indexing, backend terms and sales velocity; <Link href="/walmart-marketplace-seo/">Walmart Marketplace SEO</Link> on listing quality, attributes and delivery promise; our <Link href="/etsy-seo-services/">Etsy SEO services</Link> on tags, attributes and the handmade context buyers search in; and <Link href="/ebay-listing-services/">eBay listing services</Link> on item specifics and seller standards. The catalog underneath should be one source of truth — the expression of it must differ.</p>
              <p className="mktseo-intro-p">Marketplace SEO also has to coexist with your own store. Done carelessly, channels cannibalise brand searches and undercut each other's pricing; done deliberately, marketplaces harvest demand you could never reach and your <Link href="/ecommerce-seo/">eCommerce SEO</Link> builds the asset you own. We plan both together, inside our wider <Link href="/marketplace-management-marketing/">marketplace management</Link> practice when you want one team accountable for the whole shelf.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-audit-marketplace.webp" alt="Marketplace listings being audited for search visibility on a laptop" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft mktseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why good products stay invisible on marketplaces</h2>
          <p className="lead">Usually not one big mistake — a feed built for one channel, copied to four, then left alone while competitors iterate.</p>
          <div className="mktseo-grid">
            {problems.map((it) => (
              <article className="mktseo-card mktseo-iconbox-card" key={it.title}>
                <span className="mktseo-icon-tile mktseo-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section mktseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our marketplace SEO services</h2>
          <p className="lead">Six workstreams applied per channel, prioritised by where the revenue actually is rather than spread evenly out of fairness.</p>
          <div className="mktseo-serv-grid">
            {services.map((it) => (
              <article className="mktseo-card mktseo-serv-card" key={it.title}>
                <Image className="mktseo-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="mktseo-serv-head">
                  <span className="mktseo-icon-tile mktseo-tile-blue mktseo-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="mktseo-serv-close">Channel depth lives on the dedicated pages: <Link href="/amazon-seo-services/">Amazon SEO</Link>, <Link href="/walmart-marketplace-seo/">Walmart Marketplace SEO</Link>, <Link href="/etsy-seo-services/">Etsy SEO</Link> and <Link href="/ebay-listing-services/">eBay listing optimisation</Link>. This hub is where they are planned as one catalog.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft mktseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a marketplace SEO engagement runs</h2>
          <p className="lead">Six stages, repeated per channel in revenue order.</p>
          <div className="mktseo-process-grid">
            {processSteps.map((it) => (
              <article className="mktseo-card mktseo-step-card" key={it.num}>
                <span className="mktseo-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section mktseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What we actually optimise</h2>
          <p className="lead">The fields each engine reads, plus the offer signals that decide whether relevance survives.</p>
          <div className="mktseo-scope-grid">
            {scopeGroups.map((g) => (
              <article className="mktseo-card mktseo-scope-card" key={g.title}>
                <div className="mktseo-scope-head">
                  <span className="mktseo-icon-tile mktseo-tile-blue mktseo-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft mktseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why one team across your marketplaces</h2>
          <p className="lead">Because the catalog is one asset. Four freelancers optimising four copies of it is how contradictions and cannibalisation happen.</p>
          <div className="mktseo-why-grid">
            {whyUs.map((it) => (
              <article className="mktseo-card mktseo-iconbox-card" key={it.title}>
                <span className="mktseo-icon-tile mktseo-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section mktseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="mktseo-proof-grid">
            {scenarios.map((c) => (
              <article className="mktseo-card mktseo-case-card" key={c.title}>
                <Image className="mktseo-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="mktseo-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="mktseo-case-label">THE SITUATION</h6>
                <p className="mktseo-case-problem">{c.situation}</p>
                <h6 className="mktseo-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="mktseo-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="mktseo-proof-disclaimer">These are illustrative scenarios based on the patterns we see most often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own business, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft mktseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">Scoped by channel count, catalog size and competitiveness. No price is quoted here because a number without an audit would be invented.</p>
          <div className="mktseo-grid">
            {engagements.map((e) => (
              <article className="mktseo-card mktseo-iconbox-card" key={e.title}>
                <span className="mktseo-icon-tile mktseo-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="mktseo-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the business</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section mktseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Marketplace SEO FAQs</h2>
          <p className="lead">Eight questions sellers ask before handing the shelf to an agency.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="mktseo-faq-guide">Prefer the channel detail? Start with <Link href="/amazon-seo-services/">Amazon SEO services</Link> or <Link href="/etsy-seo-services/">Etsy SEO services</Link>, and see <Link href="/faqs/">the full FAQ page</Link> for general questions.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue mktseo-page mktseo-cta">
        <div className="container">
          <h2>Find out why the shelf is not showing your products</h2>
          <p className="lead">Book a strategy call and we will look at your listings, the competitors holding your searches and the operational signals underneath — then tell you plainly which channel to fix first, and what we would do.</p>
          <div className="btn-row mktseo-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
