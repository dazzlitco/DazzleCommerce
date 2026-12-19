import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Amazon SEO Services & Agency | Dazzle Commerce",
  description: "Amazon SEO services from an agency that runs the whole account: keyword research, listing copywriting, backend terms, A+ and storefronts.",
  alternates: { canonical: "https://dazzlecommerce.com/amazon-seo-services/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/amazon-seo-services/",
    siteName: "Dazzle Commerce",
    title: "Amazon SEO Services & Agency | Dazzle Commerce",
    description: "Amazon SEO services from an agency that runs the whole account: keyword research, listing copywriting, backend terms, A+ and storefronts.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon SEO Services & Agency | Dazzle Commerce",
    description: "Amazon SEO services from an agency that runs the whole account: keyword research, listing copywriting, backend terms, A+ and storefronts.",
  },
};

const heroChecks = [
  "Titles and bullets written for shoppers first, the index second",
  "Backend terms, attributes and variation structure cleaned up properly",
  "SEO and advertising reading the same search-term data",
];

const problems = [
  { title: "Titles written for the warehouse", body: "Internal codes, abbreviations and supplier naming that no shopper types. The listing is indexed for terms nobody searches and absent for the ones they do.", icon: "fa-solid fa-tag" },
  { title: "Keyword stuffing that kills the click", body: "The opposite sin: a title that reads like a search log. Shoppers skip it, click-through falls, and Amazon draws the obvious conclusion about relevance.", icon: "fa-solid fa-align-left" },
  { title: "Empty attributes and filters", body: "Size, material, compatibility and use-case fields left blank, so the product vanishes the moment a shopper filters — which is how most considered purchases are narrowed.", icon: "fa-solid fa-filter" },
  { title: "Fragmented variations", body: "Sizes and colours listed as separate products, splitting reviews, sales history and ranking signals across listings that each look new and unproven.", icon: "fa-solid fa-diagram-project" },
  { title: "Bullets that list features, not answers", body: "Specifications copied from a datasheet while the questions in reviews — will it fit, is it compatible, what is included — go unanswered above the fold.", icon: "fa-solid fa-list-check" },
  { title: "Backend terms wasted", body: "Search terms repeated from the title, filled with brand names you cannot use, or left empty entirely, while genuine synonyms and misspellings go unindexed.", icon: "fa-solid fa-key" },
];

const services = [
  { title: "Amazon Keyword Research", body: "Demand mapped from Amazon search behaviour, competitor listings and your own advertising search-term reports, then sorted by intent and realism. You see which terms are winnable now, which need advertising support, and which belong to entrenched listings not worth chasing yet.", icon: "fa-solid fa-key", img: "/images/ecommerce-creative-content-category-content.webp", imgW: 1920, imgH: 1280, alt: "Category and keyword data reviewed during Amazon SEO research" },
  { title: "Amazon SEO Copywriting", body: "Titles, bullets and descriptions rewritten to carry the terms that matter in language shoppers trust: benefit first, specification where it settles a doubt, and the objections from your reviews answered before they become returns. Compliant with category rules, because a suppressed listing ranks nowhere.", icon: "fa-solid fa-pen-nib", img: "/images/ecommerce-creative-content-infographics.webp", imgW: 1920, imgH: 1280, alt: "Listing infographics being designed alongside Amazon SEO copywriting" },
  { title: "Backend Terms & Attributes", body: "Search terms, subject matter, target audience and every attribute the category offers, completed deliberately. This is where synonyms, use cases and compatibility terms live, and where filter visibility is quietly won or lost.", icon: "fa-solid fa-database", img: "/images/ecommerce-audit-marketplace.webp", imgW: 1920, imgH: 1280, alt: "Warehouse operations behind a clean Amazon catalogue and attributes" },
  { title: "Catalogue & Variation Structure", body: "Parent-child relationships rebuilt so reviews and sales history consolidate, duplicates merged, stranded and suppressed listings resolved, and browse nodes checked so products sit in the categories shoppers and the algorithm expect.", icon: "fa-solid fa-sitemap", img: "/images/amazon-hero.webp", imgW: 1920, imgH: 1280, alt: "Parcels stacked for fulfilment, illustrating Amazon catalogue structure" },
  { title: "A+ Content & Storefront SEO", body: "A+ modules and Brand Store pages that answer comparison questions, cross-sell the range and give advertising somewhere better than a bare listing to land. Written and designed together, not copy poured into a template afterwards.", icon: "fa-solid fa-store", img: "/images/ecommerce-creative-content-buying-guides.webp", imgW: 1920, imgH: 1280, alt: "Buying guide layouts on a monitor for Amazon A+ content" },
  { title: "Ranking, Indexation & Review Monitoring", body: "Indexation checks, position tracking for the terms that matter, and review and question mining that feeds the next round of copy. Listings are living documents; competitors and Amazon both keep moving.", icon: "fa-solid fa-chart-line", img: "/images/mkg-measure.webp", imgW: 1536, imgH: 1024, alt: "Performance charts reviewed while monitoring Amazon SEO rankings" },
];

const processSteps = [
  { num: "01", title: "Catalogue & Listing Audit", body: "Every ASIN reviewed for indexation, suppression, variation structure, attributes, copy and creative, read against sales, advertising and review data." },
  { num: "02", title: "Keyword & Competitor Mapping", body: "Terms mapped to listings by intent and winnability, with the competitors holding each cluster and the reasons — reviews, price, creative or copy — named honestly." },
  { num: "03", title: "Priority Plan", body: "Hero products first, then the long tail in batches. You approve the order and the copy approach before anything changes on a selling listing." },
  { num: "04", title: "Copy, Backend & Structure", body: "Titles, bullets, descriptions, search terms, attributes and variation fixes implemented through flat files or Seller Central, with changes logged." },
  { num: "05", title: "A+, Storefront & Creative Briefs", body: "Enhanced content and store pages built, and image briefs written from the objections the copy uncovered, so creative and words tell one story." },
  { num: "06", title: "Measure & Iterate", body: "Positions, click-through, conversion and sales by listing, reviewed monthly. Terms that advertising proves can convert graduate into the copy." },
];

const scopeGroups = [
  { title: "The Listing", icon: "fa-solid fa-file-lines", items: ["Titles and bullet points", "Product descriptions", "A+ content modules", "Questions and review themes"] },
  { title: "The Index", icon: "fa-solid fa-key", items: ["Backend search terms", "Attributes and filters", "Browse nodes and categories", "Indexation checks"] },
  { title: "The Catalogue", icon: "fa-solid fa-sitemap", items: ["Variation families", "Duplicates and merges", "Suppressed and stranded ASINs", "Brand Store structure"] },
  { title: "The Data", icon: "fa-solid fa-chart-line", items: ["Search-term report mining", "Position tracking", "Click-through and conversion", "Competitor monitoring"] },
];

const whyUs = [
  { title: "Copy shoppers actually buy from", body: "Terms are carried in readable, benefit-led copy. On Amazon, click-through and conversion are ranking inputs, so readability is an SEO tactic, not a compromise.", icon: "fa-solid fa-pen-nib" },
  { title: "Advertising data in the loop", body: "Search terms proven to convert in PPC graduate into titles and bullets; terms that never convert stop taking up space. One team, one dataset.", icon: "fa-solid fa-arrows-rotate" },
  { title: "Catalogue hygiene included", body: "Variations, attributes, nodes and suppressions fixed alongside the copy, because the best title in the category cannot rank a stranded ASIN.", icon: "fa-solid fa-screwdriver-wrench" },
  { title: "Compliance without drama", body: "Category style rules, restricted claims and brand-name discipline respected from the first draft, so listings stay live instead of cycling through suppression.", icon: "fa-solid fa-shield-halved" },
  { title: "No ranking guarantees", body: "Amazon controls the shelf and changes it often. We commit to the work, the reasoning and transparent reporting — not to positions nobody can promise.", icon: "fa-solid fa-handshake" },
  { title: "Whole-account judgement", body: "If the real problem is price, stock-outs or a review profile, we will say so rather than rewriting bullets at a problem copy cannot solve.", icon: "fa-solid fa-scale-balanced" },
];

const scenarios = [
  { label: "KITCHEN BRAND · FRAGMENTED RANGE", title: "Twelve listings where three families belong", situation: "A kitchen range listed size by size over several years, reviews scattered, titles in three different styles, and filters that hide half the products from shoppers who narrow by material.", approach: "Rebuild variation families, standardise titles around the terms shoppers use, complete attributes, and rewrite bullets from the questions reviews keep asking.", img: "/images/ecommerce-creative-content-kitchenary-product.webp", imgW: 1920, imgH: 1280, alt: "Kitchen products styled for a listing, illustrating Amazon SEO for a kitchen brand" },
  { label: "SUPPLEMENTS · CROWDED CATEGORY", title: "Good product, invisible for its best terms", situation: "A supplement brand indexed for its own name and little else, in a category where entrenched listings hold the head terms and claims rules are strict.", approach: "Target winnable intent-led terms first, write compliant copy that answers dosage and routine questions, and let advertising data prove which bigger terms are worth contesting.", img: "/images/case-nutriblend.webp", imgW: 1920, imgH: 1280, alt: "Supplement brand team at a counter, illustrating Amazon SEO in a crowded category" },
  { label: "CONSUMER ELECTRONICS · RETURNS PROBLEM", title: "Ranking, selling, and coming back", situation: "A headphones listing converting well but collecting returns and three-star reviews from buyers who expected compatibility and features the copy implied but never promised.", approach: "Rewrite bullets to settle compatibility plainly, add comparison A+ content, and trade a little broad traffic for buyers who keep the product and review it well.", img: "/images/case-vac-vacuums.webp", imgW: 1920, imgH: 1280, alt: "Headphones on a yellow background, illustrating listing copy that sets expectations" },
];

const engagements = [
  { title: "Listing Audit & Plan", body: "A fixed-scope review of the catalogue with prioritised fixes, if you want the diagnosis before committing or have a team to implement.", icon: "fa-solid fa-magnifying-glass-chart", items: ["ASIN-by-ASIN findings", "Keyword opportunity map", "Prioritised fix list"] },
  { title: "SEO Retainer", body: "Copy, catalogue and monitoring run monthly, hero products first and the long tail in batches, reported by listing.", icon: "fa-solid fa-arrows-rotate", items: ["Implementation included", "Monthly position and sales reporting", "Review-theme mining"] },
  { title: "Inside Amazon Management", body: "SEO alongside advertising, creative and operations, so the listing, the ads and the stock position are managed as one account.", icon: "fa-solid fa-layer-group", items: ["Shared search-term data", "One roadmap and report", "Creative and copy together"] },
];

const faqs = [
  { q: "How is Amazon SEO different from Google SEO?", a: "Amazon shoppers search with buying intent, and the algorithm ranks on relevance plus performance: click-through, conversion, price, stock and reviews all matter alongside the words on the listing. There are no backlinks to build and no blog to write. The craft is keyword coverage in copy that converts, on a catalogue structured correctly." },
  { q: "Will keyword-stuffed titles rank us faster?", a: "They may index you for more terms briefly, then cost you the click. Shoppers compare shelves of near-identical products and skip titles that read like search logs, and weak click-through undermines the position the stuffing bought. We carry the important terms in readable copy and put genuine synonyms in backend terms, where they belong." },
  { q: "How long does Amazon SEO take to work?", a: "Indexation changes can appear within days, but stable position movement usually takes weeks to a few months, because Amazon is also watching how shoppers respond. Advertising can accelerate learning on priority terms. We agree what to watch — impressions, click-through, conversion, sales — and report monthly without dressing up noise as progress." },
  { q: "Do you write the copy, or advise our team?", a: "We write and implement it: titles, bullets, descriptions, backend terms, attributes and A+ content, with changes logged and your approval on hero listings. If you prefer to implement in-house, an audit and plan engagement gives your team the prioritised work and the reasoning behind it." },
  { q: "Can you guarantee page-one rankings?", a: "No, and you should be wary of anyone who does. Amazon controls the results page, competitors move, and price, stock and reviews sit partly outside any agency's control. We commit to sound work, transparent reporting and honest calls about which terms are winnable at your stage." },
  { q: "What about reviews — can SEO fix a weak rating?", a: "Copy cannot manufacture reviews, and we will not touch anything that violates Amazon policy. What good listings do is set accurate expectations, which reduces the returns and disappointed reviews that drag ratings down, while compliant request-a-review and Vine routes are handled as part of account management." },
  { q: "Do we still need advertising if SEO is working?", a: "Usually yes, but less defensively. Advertising launches products, tests terms quickly and holds positions competitors contest, while organic strength lowers what each sale costs overall. Because we run both, search-term data flows between them instead of each channel optimising blind." },
  { q: "Which Amazon marketplaces do you cover?", a: "We work across Amazon's major marketplaces and plan listings per market rather than machine-translating one catalogue: search behaviour, units, claims rules and competitors differ. Tell us where you sell and where you want to, and we will scope the catalogue work market by market." },
];

/**
 * Service + breadcrumb + FAQ structured data, inline because the
 * sitewide StructuredData component only covers platform slugs and
 * FaqAccordion only emits FAQPage on those pages — so nothing here
 * duplicates. No prices, ratings or review counts are claimed.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/amazon-seo-services/#service",
      name: "Amazon SEO Services",
      serviceType: "Amazon listing search optimisation",
      url: "https://dazzlecommerce.com/amazon-seo-services/",
      description: "Amazon SEO services from an agency that runs the whole account: keyword research, listing copywriting, backend terms, A+ and storefronts.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Amazon SEO Services", item: "https://dazzlecommerce.com/amazon-seo-services/" },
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

export default function AmazonSeoServicesPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero amseo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-magnifying-glass">Amazon SEO Agency</Pill>
              <h1>Amazon SEO Services That Make Listings Findable and Clickable</h1>
              <p className="lead">Keyword research, listing copywriting and catalogue hygiene for Amazon's search engine — where relevance gets you indexed, but click-through and conversion decide whether you stay visible.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row amseo-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get an Amazon listing review</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-creative-content-marketplace-listing-images.webp" alt="Designer preparing marketplace listing images for Amazon SEO" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section amseo-page">
        <div className="container">
          <div className="amseo-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Search Inside The Store</Pill>
              <h2 className="amseo-intro-h2">An Amazon SEO agency, not a keyword-stuffing service</h2>
              <p className="amseo-intro-p">Amazon search is not Google with a buy button. Shoppers arrive with intent, the results page is a shelf of near-identical options, and the algorithm cares about what happens after the click as much as the words on the listing. A title stuffed with every synonym may index broadly and convert badly — and on Amazon, converting badly is how visibility is lost. Our <Link href="/amazon-agency/">Amazon agency</Link> team treats SEO as merchandising with data: the right terms, in copy a person would actually buy from, on a catalogue structured the way Amazon expects.</p>
              <p className="amseo-intro-p">That means the unglamorous work gets done too. Attributes filled in completely so filters find you, variations structured so reviews and sales history consolidate instead of fragment, backend search terms used for genuine synonyms rather than repeated title words, and suppressed or stranded listings chased down. It pairs naturally with our <Link href="/amazon-listing-optimization/">Amazon listing optimisation</Link> work on images and A+ content, because the click your keywords earn is won or lost by the main image and price beside them.</p>
              <p className="amseo-intro-p">And because the same team runs <Link href="/amazon-ppc-agency/">Amazon PPC management</Link>, search-term reports from advertising feed the SEO roadmap with terms proven to convert, while stronger organic positions gradually reduce what you must pay to defend. Channels that share data get cheaper; channels that do not, compete.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-creative-content-product-descriptions.webp" alt="Product listing copy being written on a laptop for Amazon SEO services" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft amseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Amazon listings stay invisible</h2>
          <p className="lead">The faults we find most often when a seller says the product is good but nobody sees it.</p>
          <div className="amseo-grid">
            {problems.map((it) => (
              <article className="amseo-card amseo-iconbox-card" key={it.title}>
                <span className="amseo-icon-tile amseo-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section amseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Amazon SEO services</h2>
          <p className="lead">Six workstreams covering the listing, the catalogue behind it and the data that keeps both improving.</p>
          <div className="amseo-serv-grid">
            {services.map((it) => (
              <article className="amseo-card amseo-serv-card" key={it.title}>
                <Image className="amseo-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="amseo-serv-head">
                  <span className="amseo-icon-tile amseo-tile-blue amseo-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="amseo-serv-close">Copy earns the click only if the image does: see <Link href="/amazon-listing-optimization/">Amazon listing optimisation</Link> for the creative side, and <Link href="/ecommerce-seo/">eCommerce SEO</Link> if your own store needs the same discipline on Google.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft amseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How an Amazon SEO engagement runs</h2>
          <p className="lead">Six stages, prioritised by revenue potential rather than ASIN order.</p>
          <div className="amseo-process-grid">
            {processSteps.map((it) => (
              <article className="amseo-card amseo-step-card" key={it.num}>
                <span className="amseo-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section amseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What we optimise on the account</h2>
          <p className="lead">The visible listing and the catalogue machinery behind it.</p>
          <div className="amseo-scope-grid">
            {scopeGroups.map((g) => (
              <article className="amseo-card amseo-scope-card" key={g.title}>
                <div className="amseo-scope-head">
                  <span className="amseo-icon-tile amseo-tile-blue amseo-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft amseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why choose our Amazon SEO agency</h2>
          <p className="lead">Because listings do not rank in isolation from price, stock, reviews and advertising — and we run those too.</p>
          <div className="amseo-why-grid">
            {whyUs.map((it) => (
              <article className="amseo-card amseo-iconbox-card" key={it.title}>
                <span className="amseo-icon-tile amseo-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section amseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Common account situations and our approach to each, without invented results.</p>
          <div className="amseo-proof-grid">
            {scenarios.map((c) => (
              <article className="amseo-card amseo-case-card" key={c.title}>
                <Image className="amseo-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="amseo-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="amseo-case-label">THE SITUATION</h6>
                <p className="amseo-case-problem">{c.situation}</p>
                <h6 className="amseo-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="amseo-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="amseo-proof-disclaimer">These are illustrative scenarios based on the patterns we see most often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own store, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft amseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">Scoped by catalogue size and how much of the account we run. No per-listing price is quoted sight unseen, because listings are not interchangeable.</p>
          <div className="amseo-grid">
            {engagements.map((e) => (
              <article className="amseo-card amseo-iconbox-card" key={e.title}>
                <span className="amseo-icon-tile amseo-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="amseo-serv-close">How scoping works is explained on our <Link href="/pricing/">pricing page</Link>. Send us the storefront through <Link href="/contact/">the contact page</Link> and we will tell you what we see before quoting anything.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section amseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Amazon SEO FAQs</h2>
          <p className="lead">Eight questions sellers ask before handing listings to an agency.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="amseo-faq-guide">The creative half of the listing is covered under <Link href="/amazon-listing-optimization/">Amazon listing optimisation</Link>, and general agency questions live on <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue amseo-page amseo-cta">
        <div className="container">
          <h2>See your listings the way shoppers and the algorithm do</h2>
          <p className="lead">Book a strategy call and we will review your hero listings, the terms you are missing and the catalogue issues behind them — then tell you what we would fix first, and what we would leave alone.</p>
          <div className="btn-row amseo-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
