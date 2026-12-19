import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/amazon-listing-optimization/";

export const metadata: Metadata = {
  title: "Amazon Listing Optimization Services | Dazzle Commerce",
  description: "Amazon listing optimization services for titles, images, bullets, A+ Content and backend keywords, built to earn the click and convert it.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "Amazon Listing Optimization Services | Dazzle Commerce",
    description: "Amazon listing optimization services for titles, images, bullets, A+ Content and backend keywords, built to earn the click and convert it.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon Listing Optimization Services | Dazzle Commerce",
    description: "Amazon listing optimization services for titles, images, bullets, A+ Content and backend keywords, built to earn the click and convert it.",
  },
};

const heroFocus = [
  {
    "value": "Titles",
    "label": "Relevance first, readability kept",
    "icon": "fa-solid fa-heading"
  },
  {
    "value": "Images",
    "label": "Main image and infographic set",
    "icon": "fa-solid fa-image"
  },
  {
    "value": "A+",
    "label": "A+ Content and Brand Store",
    "icon": "fa-solid fa-layer-group"
  },
  {
    "value": "Testing",
    "label": "Staged changes, measured results",
    "icon": "fa-solid fa-flask"
  }
];
const heroChecks = [
  "Titles, bullets and backend terms mapped to real search demand, not stuffed from a keyword tool export",
  "Main image, infographics and A+ Content planned as one visual argument, in the order shoppers swipe",
  "Changes staged and measured against click-through and conversion, not shipped all at once and hoped for"
];
const intro = [
  "Amazon product listing optimization is often sold as keyword insertion. That framing is why so many listings read like a search query wearing a product name: every synonym crammed into the title, bullets written for an indexer, and a main image chosen because it was the one the supplier sent. Relevance may improve on paper while the shopper scrolls straight past, because on a results page you are not competing with an algorithm. You are competing with the listing above and below you.",
  "We start from the other end. Which searches should this ASIN realistically win, what does the shopper typing them already believe, and what would they need to see in the first image, the first line of the title and the first bullet to stop comparing? Keyword research, review mining and competitor teardowns answer those questions before anyone writes a word. Then the copy, images, A+ Content and backend fields are built as one system, each field doing the job it is actually indexed and read for."
];
const problems = [
  {
    "title": "Titles written for the indexer",
    "body": "Synonyms stacked until the brand, size and actual product disappear. The listing may match more queries while giving a shopper no reason to click it over a cleaner competitor.",
    "icon": "fa-solid fa-heading"
  },
  {
    "title": "A main image that blends in",
    "body": "Supplier photography on white, at the same angle as everyone else, small in the frame. On mobile the main image is most of your advertisement, and sameness is invisible.",
    "icon": "fa-solid fa-image"
  },
  {
    "title": "Bullets that list features, not answers",
    "body": "Specifications copied from a datasheet while reviews and questions show buyers asking about fit, compatibility, care and what is in the box. Unanswered questions become returns.",
    "icon": "fa-solid fa-list-ul"
  },
  {
    "title": "Empty backend and attribute fields",
    "body": "Search terms, subject matter, target audience and item attributes left blank or duplicated from the title. That is free relevance handed back, and it also weakens filters and browse placement.",
    "icon": "fa-solid fa-database"
  },
  {
    "title": "Variations working against each other",
    "body": "Sizes and colours split across orphan ASINs, reviews fragmented, the best seller hidden behind a variation nobody buys. Structure quietly caps every listing in the family.",
    "icon": "fa-solid fa-diagram-project"
  },
  {
    "title": "Everything changed at once",
    "body": "New title, images, price and coupons in the same week, then no way to tell what helped. Without staging, listing work becomes opinion with a publish button.",
    "icon": "fa-solid fa-shuffle"
  }
];
const included = [
  {
    "title": "Keyword and competitor research",
    "body": "Search demand, competitor ASINs, review themes and your own search-term reports combined into a target list per listing: what to win now, what to support, and what is not worth chasing.",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Analyst reviewing Amazon keyword and competitor research"
  },
  {
    "title": "Title optimization",
    "body": "Brand, product, key differentiator and size in an order a shopper can scan, carrying the highest-value terms without reading like a keyword dump or breaking category rules.",
    "img": "/images/ecommerce-creative-content-product-descriptions.webp",
    "alt": "Product copy being written and edited for a marketplace listing"
  },
  {
    "title": "Bullet points and description",
    "body": "Benefits first, specifications where buyers look for them, and the recurring objections from reviews answered before they become a question, a return or a lost sale.",
    "img": "/images/ecommerce-creative-content-category-content.webp",
    "alt": "Structured product content planned across a catalog"
  },
  {
    "title": "Main image and infographics",
    "body": "A main image that reads at thumbnail size, then a swipe sequence covering scale, use, contents, comparison and care. Each image answers one question instead of repeating the bullets.",
    "img": "/images/ecommerce-creative-content-marketplace-listing-images.webp",
    "alt": "Marketplace listing image set with product infographics"
  },
  {
    "title": "A+ Content and Brand Store",
    "body": "Comparison charts, brand story and modules that cross-sell the range rather than decorate the page, built within Amazon's content rules for registered brands.",
    "img": "/images/ecommerce-creative-content-landing-page-creative.webp",
    "alt": "Branded A+ style content layout for a product range"
  },
  {
    "title": "Backend keywords and attributes",
    "body": "Search terms, attributes and catalog fields completed properly, without repeating the visible copy, so filters, browse nodes and long-tail queries can actually find you.",
    "img": "/images/ecommerce-growth-assessment-checklist.webp",
    "alt": "Catalog data checklist being worked through field by field"
  },
  {
    "title": "Variation and catalog structure",
    "body": "Parent-child families rebuilt so reviews consolidate, the right child leads, and sizes or colours are selectable instead of scattered across duplicate listings.",
    "img": "/images/ecommerce-growth-assessment-stock-check.webp",
    "alt": "Product variations and stock being checked in a warehouse"
  },
  {
    "title": "Testing and iteration",
    "body": "Staged changes and, where eligible, Amazon's own experiments, judged on click-through, conversion and return reasons. Winners roll across the catalog; losers get reverted.",
    "img": "/images/ecommerce-audit-conversion.webp",
    "alt": "Conversion data reviewed after a listing change"
  }
];
const processSteps = [
  {
    "num": "01",
    "title": "Listing and catalog audit",
    "body": "Every ASIN scored on relevance, creative, completeness and structure, then ranked by revenue at stake. You get the short list worth fixing first, not a generic health score."
  },
  {
    "num": "02",
    "title": "Demand and review research",
    "body": "Keyword demand, competitor listings, review mining and search-term reports. This is where we learn what buyers call the product and what disappoints them about rivals."
  },
  {
    "num": "03",
    "title": "Copy and catalog data",
    "body": "Titles, bullets, descriptions, backend terms and attributes written together so no field repeats another, and checked against category and claims rules before upload."
  },
  {
    "num": "04",
    "title": "Creative production",
    "body": "Main image direction, infographics, A+ modules and video briefs where they earn their place. Designed for a phone screen first, because that is where the swipe happens."
  },
  {
    "num": "05",
    "title": "Staged publishing",
    "body": "Changes go live in an order we can learn from, with flat-file or Seller Central uploads verified on the detail page afterwards. Suppressed or overwritten fields get chased down."
  },
  {
    "num": "06",
    "title": "Measure and iterate",
    "body": "Click-through, conversion, unit session percentage and return reasons reviewed against the pre-change baseline. The next round follows the evidence, not a calendar."
  }
];
const whyUs = [
  {
    "title": "Search and persuasion in one team",
    "body": "The people mapping keywords sit with the people designing infographics, so the title never promises what the images fail to show.",
    "icon": "fa-solid fa-people-group"
  },
  {
    "title": "Catalog data, not just visible copy",
    "body": "Attributes, browse nodes and variation structure are where quiet relevance lives. We work in flat files comfortably, not only in the listing editor.",
    "icon": "fa-solid fa-table"
  },
  {
    "title": "Claims discipline",
    "body": "No invented certifications, medical claims or competitor comparisons that invite suppression. A listing that gets flagged earns nothing, however clever the copy.",
    "icon": "fa-solid fa-shield-halved"
  },
  {
    "title": "Advertising-aware listings",
    "body": "Listings are built knowing Sponsored Products will send paid clicks to them. Conversion work here is usually the cheapest PPC improvement available.",
    "icon": "fa-solid fa-bullseye"
  },
  {
    "title": "Patterns that scale",
    "body": "Hero ASINs get hand-built treatment; the long tail gets templates driven by your attribute data, so quality does not stop at the top ten products.",
    "icon": "fa-solid fa-layer-group"
  },
  {
    "title": "Honest measurement",
    "body": "Baselines recorded before changes, results reported including the tests that did nothing. If price or reviews are the real ceiling, we will say so.",
    "icon": "fa-solid fa-file-invoice"
  }
];
const scenarios = [
  {
    "title": "The invisible best seller",
    "meta": "Consumer goods · Strong reviews, weak visibility",
    "img": "/images/ecommerce-creative-content-kitchenary-product.webp",
    "alt": "Home product photographed for an Amazon listing",
    "problem": "A well-reviewed product ranking for its brand name and little else. The title leads with an internal model name, backend terms are empty, and the category attributes that drive filters were never completed.",
    "strategy": "Rebuild the title around how buyers search, complete attributes and backend fields, and align the bullets with the use cases reviews keep praising. No creative spend until relevance is fixed.",
    "watch": [
      "Impressions on non-brand searches",
      "Click-through from search results",
      "Filter and browse placement"
    ]
  },
  {
    "title": "Plenty of clicks, few orders",
    "meta": "Home and kitchen · Paid traffic converting poorly",
    "img": "/images/ecommerce-creative-content-infographics.webp",
    "alt": "Product infographic explaining size and contents",
    "problem": "Sponsored Products delivers traffic that does not buy. Images show the product but never its scale, bullets bury compatibility, and questions on the page ask the same three things.",
    "strategy": "Reshoot the sequence around scale, contents and fit, move compatibility into the first bullets, and add a comparison module. Stage image and copy changes separately so each can be judged.",
    "watch": [
      "Unit session percentage",
      "Advertising conversion rate",
      "Return reasons mentioning size or fit"
    ]
  },
  {
    "title": "A family split across ASINs",
    "meta": "Beauty and personal care · Fragmented variations",
    "img": "/images/ecommerce-creative-content-nutriblend-product.webp",
    "alt": "Product range with multiple sizes and variants",
    "problem": "Sizes and scents listed as separate products over the years, each with its own thin review count, while a competitor's single family page looks established by comparison.",
    "strategy": "Consolidate into a proper parent-child family where policy allows, lead with the variation buyers choose most, and standardise copy and imagery so switching size never feels like starting again.",
    "watch": [
      "Reviews visible on the family page",
      "Conversion by variation",
      "Suppressed or duplicate listings"
    ]
  }
];
const engagement = [
  {
    "title": "Single-listing rebuild",
    "icon": "fa-solid fa-box-open",
    "items": [
      "One hero ASIN or family",
      "Research, copy and creative direction",
      "Backend and attribute cleanup",
      "Baseline and post-change review"
    ]
  },
  {
    "title": "Catalog programme",
    "icon": "fa-solid fa-layer-group",
    "items": [
      "ASINs prioritised by revenue at stake",
      "Templates for the long tail",
      "Variation and structure fixes",
      "Rolling A+ Content production"
    ]
  },
  {
    "title": "Ongoing testing",
    "icon": "fa-solid fa-flask",
    "items": [
      "Staged title and image tests",
      "Review and returns monitoring",
      "Seasonal content updates",
      "Monthly reporting against baseline"
    ]
  },
  {
    "title": "Inside full management",
    "icon": "fa-solid fa-store",
    "items": [
      "Listings, PPC and operations together",
      "One team accountable for the account",
      "Creative shared across channels",
      "Scoped in the wider engagement"
    ]
  }
];
const relatedLinks = [
  {
    "href": "/amazon-agency/",
    "label": "Amazon agency"
  },
  {
    "href": "/amazon-seo-services/",
    "label": "Amazon SEO services"
  },
  {
    "href": "/amazon-ppc-agency/",
    "label": "Amazon PPC agency"
  },
  {
    "href": "/ecommerce-creative-content/",
    "label": "Creative and content"
  },
  {
    "href": "/marketplace-management-marketing/",
    "label": "Marketplace management"
  }
];
const faqs: Faq[] = [
  {
    "q": "What does Amazon listing optimization actually include?",
    "a": "The whole detail page and the data behind it: keyword research, title, bullets, description, backend search terms, attributes, main image and infographics, A+ Content where you are eligible, and the variation structure. Optimizing only the visible copy leaves most of the relevance and most of the persuasion untouched, which is why copy-only services often disappoint."
  },
  {
    "q": "How is this different from Amazon SEO services?",
    "a": "There is overlap, and anyone pretending otherwise is selling you two invoices. Amazon SEO is the wider visibility programme across the account: which searches to target, catalog architecture, indexing and how advertising supports organic rank. Listing optimization is the detail-page craft itself, including the creative and conversion work SEO alone does not cover. Many clients do both with one team."
  },
  {
    "q": "Will you rewrite listings that are already selling?",
    "a": "Carefully, and sometimes not at all. A listing with strong rank and conversion has something to lose, so changes there are small, staged and reversible, with the original copy and images archived. Usually the money is in the listings just below your best sellers, where demand exists and the page is letting it leak."
  },
  {
    "q": "Do we need Brand Registry for this work?",
    "a": "No, but it helps. Titles, bullets, images, backend terms and structure can all be improved without it. Brand Registry unlocks A+ Content, a Brand Store, richer experiments and better protection of your detail pages, so if you own the brand and are not registered, we will usually recommend fixing that early."
  },
  {
    "q": "Can you produce the images and A+ Content too?",
    "a": "Yes. We direct and produce main images, infographics and A+ modules, working from your photography where it is good enough and telling you plainly where it is not. If a reshoot is needed we brief it shot by shot, so you are not paying a photographer to guess what a listing needs."
  },
  {
    "q": "How long before we see whether changes worked?",
    "a": "Indexing changes can show in impressions quickly; judging conversion needs enough sessions to mean something, which depends on your traffic rather than a promise we make in advance. We record baselines first, stage the changes, and report when the data can support a conclusion, including when that conclusion is that a test did nothing."
  },
  {
    "q": "What about listings in other Amazon marketplaces?",
    "a": "Copy should be localised, not machine-translated and pasted. Search behaviour, units, claims rules and even what the product is called differ by marketplace. We adapt the research per market and keep catalog data consistent, so a listing that works in one country is rebuilt properly rather than copied hopefully."
  },
  {
    "q": "How is listing optimization priced?",
    "a": "By scope: how many ASINs, whether creative production is included, and how much structural cleanup the catalog needs. We quote after an audit rather than publishing a per-listing price that assumes every product needs identical work. If the audit shows price, stock or reviews are your real ceiling, we will say so before taking the project."
  }
];

// Service + Breadcrumb + FAQPage for this non-platform page. The root
// StructuredData component emits only the Organization here, and
// FaqAccordion emits FAQPage only on platform pages, so nothing is
// duplicated. No prices, ratings, partner status or results are claimed.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Amazon listing optimization services",
      serviceType: "Amazon product listing optimization",
      url: PAGE_URL,
      description: "Amazon listing optimization services for titles, images, bullets, A+ Content and backend keywords, built to earn the click and convert it.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Amazon listing optimization services", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      url: PAGE_URL,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a as string },
      })),
    },
  ],
};

export default function AmazonListingOptimizationPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero amzlo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-list-check">Amazon Listing Optimization</Pill>
              <h1>Amazon Listing Optimization That Earns the Click, Then the Sale</h1>
              <p className="lead">A listing has two jobs: get found for the searches buyers actually type, and then convince a shopper comparing you against a grid of near-identical options. Our Amazon listing optimization services rebuild both halves together, so relevance and persuasion stop fighting each other.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row amzlo-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a listing review
                </Link>
                <Link className="btn btn-outline" href="/amazon-agency/">
                  Our Amazon agency <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="amzlo-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/amazon-hero.webp" alt="Amazon seller workspace with product listings and parcels ready for fulfilment" width={1920} height={1280} priority />
              </div>
              <div className="amzlo-hero-stats">
                {heroFocus.map((s) => (
                  <div className="amzlo-hero-stat" key={s.label}>
                    <span className="amzlo-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span>
                    <div><strong>{s.value}</strong><span>{s.label}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro and the problem */}
      <section className="section amzlo-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why good products sit on page three</h2>
          <p className="lead">Most underperforming listings are not bad products. They are incomplete arguments: hard to find, easy to skip, and silent on the questions that decide the purchase.</p>
          <div className="amzlo-prose">{intro.map((t) => (<p key={t.slice(0, 40)}>{t}</p>))}</div>
          <div className="amzlo-grid">
            {problems.map((x) => (
              <article className="amzlo-card amzlo-iconbox-card" key={x.title}>
                <span className="amzlo-icon-tile amzlo-tile-orange"><i className={x.icon} aria-hidden="true" /></span>
                <h3>{x.title}</h3><p>{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What is included */}
      <section className="section section-soft amzlo-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>What our Amazon listing optimization services include</h2>
          <p className="lead">Eight workstreams covering the full detail page and the catalog data behind it. As an Amazon listing optimization agency we scope to the listings that carry your revenue first, then roll the patterns across the catalog.</p>
          <div className="amzlo-incl-grid">
            {included.map((x) => (
              <article className="amzlo-card amzlo-incl-card" key={x.title}>
                <Image src={x.img} alt={x.alt} width={1920} height={1280} />
                <div className="amzlo-incl-body"><h3>{x.title}</h3><p>{x.body}</p></div>
              </article>
            ))}
          </div>
          <p className="amzlo-related">
            Listing work usually sits alongside:{" "}
            {relatedLinks.map((l, i) => (
              <span key={l.href}>{i > 0 ? " · " : ""}<Link href={l.href}>{l.label}</Link></span>
            ))}
          </p>
        </div>
      </section>

      {/* 4. Process */}
      <section className="section amzlo-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How we optimize an Amazon product listing</h2>
          <p className="lead">Six stages, in an order that matters: research before copy, copy before creative, and measurement before anyone declares victory.</p>
          <div className="amzlo-process-grid">
            {processSteps.map((s) => (
              <article className="amzlo-card amzlo-step-card" key={s.num}>
                <span className="amzlo-step-num">{s.num}</span><h3>{s.title}</h3><p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why us */}
      <section className="section section-soft amzlo-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why use a listing optimization agency instead of a copywriter</h2>
          <p className="lead">Copy is only one layer of a listing. The catalog data, creative, variations and advertising around it decide whether good copy ever gets read.</p>
          <div className="amzlo-why-grid">
            {whyUs.map((x) => (
              <article className="amzlo-card amzlo-iconbox-card" key={x.title}>
                <span className="amzlo-icon-tile amzlo-tile-blue"><i className={x.icon} aria-hidden="true" /></span>
                <h3>{x.title}</h3><p>{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Illustrative scenarios — no invented clients or statistics */}
      <section className="section amzlo-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>How It Plays Out</Pill>
          <h2>Three listing problems, and how we would approach them</h2>
          <p className="lead">Illustrative scenarios rather than borrowed screenshots. The situations are the ones we see repeatedly; the numbers on your account are the only ones that count.</p>
          <div className="amzlo-proof-grid">
            {scenarios.map((c) => (
              <article className="amzlo-card amzlo-case-card" key={c.title}>
                <Image className="amzlo-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h6 className="amzlo-case-label">ILLUSTRATIVE SCENARIO</h6>
                <h3>{c.title}</h3>
                <p className="amzlo-case-sector">{c.meta}</p>
                <h6 className="amzlo-case-label">SITUATION</h6>
                <p className="amzlo-case-problem">{c.problem}</p>
                <h6 className="amzlo-case-label">WHAT WE WOULD DO</h6>
                <p className="amzlo-case-strategy">{c.strategy}</p>
                <h6 className="amzlo-case-label">WHAT WE WOULD WATCH</h6>
                <ul className="check-list check-list-blue amzlo-watch">
                  {c.watch.map((w) => (<li key={w}>{w}</li>))}
                </ul>
              </article>
            ))}
          </div>
          <p className="amzlo-proof-disclaimer">These are illustrative scenarios, not client case studies, and we do not publish invented uplift figures. Listing outcomes depend on price, reviews, stock and category competition as much as on the detail page itself; we will give you an honest read on your listings before proposing work.</p>
        </div>
      </section>

      {/* 7. Engagement guidance */}
      <section className="section section-soft amzlo-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Engagement</Pill>
          <h2>How an engagement is usually scoped</h2>
          <p className="lead">Scope follows catalog size, how much creative exists already, and whether you need a one-time rebuild or ongoing testing. No catalogue of fixed packages pretending every ASIN needs the same work.</p>
          <div className="amzlo-scope-grid">
            {engagement.map((g) => (
              <article className="amzlo-card amzlo-scope-card" key={g.title}>
                <div className="amzlo-scope-head">
                  <span className="amzlo-icon-tile amzlo-tile-blue amzlo-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="amzlo-note">We quote after seeing the catalog, because a listing needing copy and a listing needing photography, A+ Content and restructuring are different jobs. Dazzle Commerce is an independent agency and is not affiliated with, sponsored by or endorsed by Amazon.</p>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="section amzlo-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Amazon listing optimization FAQs</h2>
          <p className="lead">Eight questions sellers ask before handing over their detail pages. More on <Link href="/faqs/">our full FAQ page</Link>, or <Link href="/contact/">contact us</Link> directly.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="section final-cta final-cta-blue amzlo-page amzlo-cta">
        <div className="container">
          <h2>See what your listings are leaving on the table</h2>
          <p className="lead">Book a strategy call and we will review your highest-value ASINs first: where relevance is missing, where the creative loses the click, and which fixes are worth doing before any more advertising spend.</p>
          <div className="btn-row amzlo-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call
            </Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>
              Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
