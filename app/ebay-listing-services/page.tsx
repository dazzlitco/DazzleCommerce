import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "eBay Listing Services & Optimisation | Dazzle Commerce",
  description: "eBay listing optimization services: titles, item specifics, photos and seller standards improved so your listings surface in eBay search.",
  alternates: { canonical: "https://dazzlecommerce.com/ebay-listing-services/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ebay-listing-services/",
    siteName: "Dazzle Commerce",
    title: "eBay Listing Services & Optimisation | Dazzle Commerce",
    description: "eBay listing optimization services: titles, item specifics, photos and seller standards improved so your listings surface in eBay search.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eBay Listing Services & Optimisation | Dazzle Commerce",
    description: "eBay listing optimization services: titles, item specifics, photos and seller standards improved so your listings surface in eBay search.",
  },
};

const heroChecks = [
  "Titles written for eBay search, not copied from another channel",
  "Item specifics completed so filters stop hiding your stock",
  "Postage, returns and standards treated as ranking inputs",
];

const problems = [
  { title: "Item specifics left blank", body: "Brand, size, model, compatibility and material missing, so every filtered search removes you. The commonest and quietest visibility loss on eBay, and entirely fixable.", icon: "fa-solid fa-list-check" },
  { title: "Titles copied from elsewhere", body: "Amazon-length titles, supplier codes first, or keyword spam that says everything and matches nothing cleanly. eBay buyers search differently and scan fast.", icon: "fa-solid fa-copy" },
  { title: "Postage losing the comparison", body: "A fair item price with slow, expensive postage, ranked and judged on the total. Competitors with fast, included delivery win Best Match and the buyer together.", icon: "fa-solid fa-truck-fast" },
  { title: "Photos that hide condition", body: "Stock images for used items, one dark photo, no scale or detail. Buyers assume the worst, conversion falls, and the returns that follow damage standards.", icon: "fa-solid fa-camera" },
  { title: "Wrong categories and duplicates", body: "Products in near-miss categories, variations split across duplicate listings, sales history scattered. Each listing looks weaker than the product actually is.", icon: "fa-solid fa-sitemap" },
  { title: "Standards quietly slipping", body: "Late dispatch, unresolved cases and defect rates creeping up. Seller performance feeds visibility, so operations problems present as SEO problems.", icon: "fa-solid fa-triangle-exclamation" },
];

const services = [
  { title: "Listing & Account Audit", body: "Titles, specifics, categories, photos, postage, returns and seller standards read against the listings winning your searches, including sold-listing evidence of what buyers actually pay. A prioritised fix list, with reasoning, not a tool export.", icon: "fa-solid fa-clipboard-check", img: "/images/ecommerce-audit-marketplace.webp", imgW: 1920, imgH: 1280, alt: "eBay listings being audited against competitor sold listings" },
  { title: "Title & Keyword Optimisation", body: "Research into how eBay buyers search your category — model numbers, compatibility, sizes, condition terms — then titles rebuilt to match and to scan, every character earning its place and no spam wasting them.", icon: "fa-solid fa-key", img: "/images/ebay-tile-detail.webp", imgW: 1920, imgH: 1280, alt: "Product detail photographed for an optimised eBay listing" },
  { title: "Item Specifics & Categories", body: "Specifics completed systematically by category, product identifiers added where they help, categories corrected and variation listings built so sizes and colours pool their history instead of competing with each other.", icon: "fa-solid fa-list-check", img: "/images/ebay-tile-swatches.webp", imgW: 1920, imgH: 1280, alt: "Product variations and swatches organised for eBay listings" },
  { title: "Photos & Descriptions", body: "Image sets briefed for the results page and for trust: actual item, condition, scale, labels and what is included. Descriptions that answer compatibility, condition and postage questions before they become messages or returns.", icon: "fa-solid fa-images", img: "/images/ebay-tile-lifestyle.webp", imgW: 1920, imgH: 1280, alt: "Lifestyle product photo for an eBay listing" },
  { title: "Offer, Postage & Promotions", body: "Total price checked against sold evidence, postage and dispatch tightened, returns settings reviewed, and eBay promotions or Promoted Listings assessed honestly where margin allows — never as a substitute for a listing that converts.", icon: "fa-solid fa-tag", img: "/images/ebay-tile-promo.webp", imgW: 1920, imgH: 1280, alt: "Promotional product image prepared for eBay" },
  { title: "Standards, Testing & Reporting", body: "Seller standards and defect causes monitored, listing changes tested one variable at a time, and monthly reporting on impressions, click-through, conversion and sales by listing group.", icon: "fa-solid fa-chart-line", img: "/images/mpg-measure.webp", imgW: 1536, imgH: 1024, alt: "eBay listing performance data being reviewed" },
];

const processSteps = [
  { num: "01", title: "Audit & Sold Evidence", body: "Listings, specifics, offers and standards reviewed against competitors and sold listings, so pricing and keyword decisions start from what buyers demonstrably do." },
  { num: "02", title: "Keyword & Category Mapping", body: "Buyer phrases, model numbers and filter specifics mapped to your stock: what each listing should surface for, and which listings cannibalise each other." },
  { num: "03", title: "Roadmap You Approve", body: "Listings sequenced by revenue potential, sample titles and specifics shown first, and operational fixes — postage, dispatch — separated and costed plainly." },
  { num: "04", title: "Optimise in Rounds", body: "Titles, specifics, categories, photos and descriptions shipped in prioritised rounds, changes logged, proven sellers treated conservatively." },
  { num: "05", title: "Offer & Conversion", body: "Total price, postage and promotions tested against click-through and sell-through, because Best Match keeps showing what sells." },
  { num: "06", title: "Measure & Iterate", body: "Monthly reporting on impressions, conversion, standards and sales, stale listings diagnosed rather than endlessly relisted, next round prioritised." },
];

const scopeGroups = [
  { title: "Relevance", icon: "fa-solid fa-key", items: ["Titles and keywords", "Item specifics, complete", "Categories and identifiers", "Variation listings"] },
  { title: "Trust", icon: "fa-solid fa-camera", items: ["Actual-item photos", "Condition honesty", "Scale and labels", "What is included, clearly"] },
  { title: "Offer", icon: "fa-solid fa-truck-fast", items: ["Total price vs sold data", "Postage and dispatch", "Returns settings", "Promotions where margin allows"] },
  { title: "Account", icon: "fa-solid fa-shield-halved", items: ["Seller standards", "Defect cause fixes", "Stale listing diagnosis", "Monthly reporting"] },
];

const whyUs = [
  { title: "Sold data, not opinion", body: "Pricing and keyword decisions start from what eBay buyers have actually paid and searched, not from another channel's assumptions.", icon: "fa-solid fa-chart-line" },
  { title: "Specifics taken seriously", body: "The unglamorous fieldwork most sellers skip is where filtered visibility is won. We complete it systematically, by category.", icon: "fa-solid fa-list-check" },
  { title: "Honest condition, fewer returns", body: "Photos and descriptions that show the real item convert better and come back less. Trust is a ranking strategy on eBay, not a slogan.", icon: "fa-solid fa-handshake" },
  { title: "Standards protected", body: "Dispatch, cases and defects monitored as visibility inputs. We will tell you when the warehouse, not the title, is the problem.", icon: "fa-solid fa-shield-halved" },
  { title: "Long-tail judgement", body: "Discontinued, refurbished, parts and compatibility-led stock is eBay's home turf. We know which lines belong here and which do not.", icon: "fa-solid fa-boxes-stacked" },
  { title: "No policy shortcuts", body: "No duplicate listings, no keyword spam, no feedback manipulation. Your account standing is the asset; we treat it that way.", icon: "fa-solid fa-scale-balanced" },
];

const scenarios = [
  { label: "PARTS & COMPATIBILITY · MODEL-LED", title: "Found by nobody searching the model number", situation: "A parts seller whose titles carry internal SKUs while buyers search appliance model numbers and part references. Compatibility specifics are blank, so filtered searches miss exact matches.", approach: "Rebuild titles around model and part references, complete compatibility specifics systematically, and photograph labels and connectors so buyers can confirm fit without messaging.", img: "/images/ebay-case-vac.webp", imgW: 1920, imgH: 1280, alt: "Appliance and parts products listed on eBay" },
  { label: "REFURBISHED & OPEN-BOX", title: "Good stock, suspicious listings", situation: "Refurbished lines listed with stock photos and vague condition notes. Buyers assume the worst, conversion lags new-item competitors, and returns cite surprises the listing never mentioned.", approach: "Actual-item photography, graded condition descriptions, what-is-included clarity and returns settings that build confidence — honesty doing the work discounts were doing badly.", img: "/images/ebay-tile-infographic.webp", imgW: 1920, imgH: 1280, alt: "Infographic explaining product condition for an eBay listing" },
  { label: "RETAILER CLEARANCE · LONG TAIL", title: "Discontinued lines gathering dust", situation: "A retailer with discontinued and seasonal stock that no longer fits the main store, listed on eBay in bulk with copied titles and uncompetitive postage, selling slowly if at all.", approach: "Prioritise by sold evidence, fix specifics and postage architecture, bundle where buyers actually buy that way, and treat eBay as a deliberate long-tail channel rather than a skip.", img: "/images/ebay-case-kitchenary.webp", imgW: 1920, imgH: 1280, alt: "Kitchen products prepared for eBay long-tail listings" },
];

const engagements = [
  { title: "Audit & Roadmap", body: "A fixed-scope listing and account diagnosis with sold evidence and prioritised fixes, for your team or ours to implement.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Listing and standards audit", "Prioritised roadmap", "Walkthrough call"] },
  { title: "Ongoing Listing Optimisation", body: "Listings rebuilt and tested in monthly rounds, standards monitored, reported against the baseline we set together.", icon: "fa-solid fa-arrows-rotate", items: ["Implementation included", "Standards monitoring", "Monthly reporting"] },
  { title: "Inside eBay Management", body: "Listings with pricing, promotions, messages and operations run together when you want the account handled end to end.", icon: "fa-solid fa-layer-group", items: ["One team for the account", "One roadmap, one report", "Promotions and SEO aligned"] },
];

const faqs = [
  { q: "How does eBay Best Match ranking work?", a: "It combines relevance — title keywords, category and item specifics — with the likelihood of a successful sale: total price including postage, dispatch speed, returns, seller standards, and how listings like yours have performed. That is why we never optimise titles in isolation; a perfect title on a slow, expensive offer still loses." },
  { q: "Do item specifics really matter that much?", a: "Yes. Specifics power filters and much of eBay's understanding of what an item is. A missing brand, size, model or compatibility value removes you from every narrowed search, however strong the title. Completing them systematically is usually the highest-return work in the first round." },
  { q: "Should we use Promoted Listings instead of SEO?", a: "Promoted Listings amplify a listing; they do not repair one. Spent on blank specifics, weak photos and uncompetitive postage, promotion buys expensive evidence of the same problems. Fix the listing first, then promote where margin and sell-through justify it — we will show you that maths plainly." },
  { q: "Can you list new products as well as optimise existing ones?", a: "Yes. New listings are built from the same templates — titles, specifics, categories, photos and offers done correctly first time — and ongoing catalog upkeep can sit with our management or assistant teams. Tell us your listing volume on the call and we will scope it honestly." },
  { q: "What about used, refurbished and open-box stock?", a: "That is some of eBay's best territory, provided condition is handled honestly: actual-item photos, clear grading, what is included, and returns settings that give buyers confidence. Done well, trust converts better than deeper discounts and protects your standards from avoidable returns." },
  { q: "How long does eBay listing optimisation take to show results?", a: "Specifics and category fixes can change impressions quickly; sell-through and standards build over weeks and months. We baseline impressions, click-through, conversion and sales at the start and report monthly, including what did not move, rather than promising Best Match positions by a date." },
  { q: "Will you relist or duplicate listings to game search?", a: "No. Duplicate listings and manipulative relisting risk policy action and scatter your sales history. Stale listings get diagnosed — price, postage, photos, specifics or simply no demand — and fixed or retired on evidence. Your account standing is worth more than a short-term bump." },
  { q: "What do eBay listing services cost?", a: "It depends on listing count, category complexity and whether photography briefs or operational fixes are in scope, so we quote after the audit. Our pricing page explains how engagements are scoped, and an audit-first start is available if you want the diagnosis before a retainer." },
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
      "@id": "https://dazzlecommerce.com/ebay-listing-services/#service",
      name: "eBay Listing Services",
      serviceType: "eBay listing optimisation",
      url: "https://dazzlecommerce.com/ebay-listing-services/",
      description: "eBay listing optimization services: titles, item specifics, photos and seller standards improved so your listings surface in eBay search.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "eBay Listing Services", item: "https://dazzlecommerce.com/ebay-listing-services/" },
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

export default function EbayListingServicesPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero ebylst-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-tags">eBay Listing Services</Pill>
              <h1>eBay Listing Services That Surface in Best Match</h1>
              <p className="lead">eBay listing optimization services built around how eBay actually ranks: keyword-matched titles, complete item specifics, honest photos, competitive postage and seller standards that hold up. Implemented in your account, reported monthly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row ebylst-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get an eBay listing review</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ebay-hero.webp" alt="Products being prepared for eBay listing services" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section ebylst-page">
        <div className="container">
          <div className="ebylst-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Best Match, Understood</Pill>
              <h2 className="ebylst-intro-h2">eBay rewards complete listings from reliable sellers</h2>
              <p className="ebylst-intro-p">eBay search is often treated as a lottery, usually by sellers whose listings are missing half their item specifics. Best Match weighs relevance — title keywords, category, item specifics — together with the likelihood of a successful transaction: price and postage together, dispatch speed, returns, seller standards, and how similar listings have actually sold. That combination is why two identical products can sit pages apart, and why rewriting a title while leaving slow, expensive postage and blank specifics in place so rarely changes anything.</p>
              <p className="ebylst-intro-p">Our eBay listing services work the whole listing. Titles carry the words buyers type, in the order they scan, without the keyword spam that wastes characters and trust. Item specifics are completed properly because filters are search: brand, size, compatibility, material and condition decide whether you exist in a narrowed result. Photos show the actual item, its condition and its scale — especially for used and refurbished stock, where honesty is both a conversion tactic and a returns policy. Categories, variation listings and product identifiers are fixed where they are scattering your sales history.</p>
              <p className="ebylst-intro-p">eBay also plays a distinct role in a channel mix: long-tail and discontinued lines, refurbished and open-box stock, parts and compatibility-led products, and buyers who search by model number. We plan it inside our <Link href="/marketplace-seo/">marketplace SEO</Link> practice so it complements <Link href="/amazon-seo-services/">Amazon</Link> and <Link href="/etsy-seo-services/">Etsy</Link> rather than duplicating them, and our <Link href="/ebay-store-management/">eBay store management</Link> service runs the whole account when listings are only part of the problem.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ebay-tile-main.webp" alt="Main product photo prepared for an eBay listing" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft ebylst-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why eBay listings sink in search</h2>
          <p className="lead">Rarely one dramatic error. Usually blank specifics, copied titles and an offer that loses the comparison.</p>
          <div className="ebylst-grid">
            {problems.map((it) => (
              <article className="ebylst-card ebylst-iconbox-card" key={it.title}>
                <span className="ebylst-icon-tile ebylst-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section ebylst-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our eBay listing optimization services</h2>
          <p className="lead">Six workstreams, sequenced by revenue potential. Most accounts need specifics and offers fixed before anything clever.</p>
          <div className="ebylst-serv-grid">
            {services.map((it) => (
              <article className="ebylst-card ebylst-serv-card" key={it.title}>
                <Image className="ebylst-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="ebylst-serv-head">
                  <span className="ebylst-icon-tile ebylst-tile-blue ebylst-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="ebylst-serv-close">Listings compound when the account behind them is run well — see <Link href="/ebay-store-management/">eBay store management</Link> — and when eBay's long tail sits deliberately alongside <Link href="/walmart-marketplace-seo/">Walmart</Link> and your own store.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft ebylst-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How an eBay listing engagement runs</h2>
          <p className="lead">Six stages, starting with sold evidence and standards rather than opinions about titles.</p>
          <div className="ebylst-process-grid">
            {processSteps.map((it) => (
              <article className="ebylst-card ebylst-step-card" key={it.num}>
                <span className="ebylst-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section ebylst-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What we actually optimise on eBay</h2>
          <p className="lead">The fields Best Match reads, plus the offer and standards around them.</p>
          <div className="ebylst-scope-grid">
            {scopeGroups.map((g) => (
              <article className="ebylst-card ebylst-scope-card" key={g.title}>
                <div className="ebylst-scope-head">
                  <span className="ebylst-icon-tile ebylst-tile-blue ebylst-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft ebylst-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why specialists for eBay listings</h2>
          <p className="lead">Because eBay's buyers, filters and standards are their own system. Copied marketplace habits are visible from the first audit.</p>
          <div className="ebylst-why-grid">
            {whyUs.map((it) => (
              <article className="ebylst-card ebylst-iconbox-card" key={it.title}>
                <span className="ebylst-icon-tile ebylst-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section ebylst-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="ebylst-proof-grid">
            {scenarios.map((c) => (
              <article className="ebylst-card ebylst-case-card" key={c.title}>
                <Image className="ebylst-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="ebylst-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="ebylst-case-label">THE SITUATION</h6>
                <p className="ebylst-case-problem">{c.situation}</p>
                <h6 className="ebylst-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="ebylst-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="ebylst-proof-disclaimer">These are illustrative scenarios based on the patterns we see most often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own business, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft ebylst-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">Scoped by listing count, category and how much photography or operational work is involved. No price is quoted here because a number without an audit would be invented.</p>
          <div className="ebylst-grid">
            {engagements.map((e) => (
              <article className="ebylst-card ebylst-iconbox-card" key={e.title}>
                <span className="ebylst-icon-tile ebylst-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="ebylst-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the business</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section ebylst-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>eBay listing services FAQs</h2>
          <p className="lead">Eight questions sellers ask before handing eBay listings to a specialist.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="ebylst-faq-guide">Running several shelves? See <Link href="/marketplace-seo/">marketplace SEO</Link> and <Link href="/ebay-store-management/">eBay store management</Link>, plus <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue ebylst-page ebylst-cta">
        <div className="container">
          <h2>Find out why Best Match is burying your listings</h2>
          <p className="lead">Book a strategy call and we will look at specifics, titles, postage and standards against the listings actually selling in your category — then tell you plainly what to fix first.</p>
          <div className="btn-row ebylst-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
