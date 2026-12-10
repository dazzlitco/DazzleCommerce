import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "eCommerce Conversion Rate Optimization Guide | Dazzle",
  description:
    "An eight-chapter eCommerce CRO guide: what a point of conversion is worth, where funnels leak, category, product, cart and checkout, testing and cadence.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/ecommerce-cro/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/ecommerce-cro/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Conversion Rate Optimization Guide | Dazzle",
    description:
      "An eight-chapter eCommerce CRO guide: what a point of conversion is worth, where funnels leak, category, product, cart and checkout, testing and cadence.",
    modifiedTime: "2026-09-19T02:02:29-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/crg-hero.jpg",
        width: 1600,
        height: 901,
        alt: "Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Conversion Rate Optimization Guide | Dazzle",
    description:
      "An eight-chapter eCommerce CRO guide: what a point of conversion is worth, where funnels leak, category, product, cart and checkout, testing and cadence.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/crg-hero.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="crg-head">
      <p className="crg-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="crg-lead">{lead}</p> : null}
    </div>
  );
}

function Takeaway({ children }: { children: string }) {
  return (
    <div className="crg-takeaway">
      <p className="crg-takeaway-label">KEY TAKEAWAY</p>
      <p>{children}</p>
    </div>
  );
}

function Bullets({ items }: { items: { lead: string; rest: string }[] }) {
  return (
    <ul className="crg-bullets">
      {items.map((item) => (
        <li key={item.lead}>
          <strong>{item.lead}</strong> {item.rest}
        </li>
      ))}
    </ul>
  );
}

function Steps({
  items,
  ordered = false,
}: {
  items: { lead: string; rest: string }[];
  ordered?: boolean;
}) {
  const Tag = ordered ? "ol" : "div";
  return (
    <Tag className="crg-steps">
      {items.map((item, i) => (
        <div className="crg-step" key={item.lead}>
          <p className="crg-step-num">{i + 1}</p>
          <p className="crg-step-text">
            <strong>{item.lead}</strong> {item.rest}
          </p>
        </div>
      ))}
    </Tag>
  );
}

function DivTable({
  head,
  rows,
}: {
  head: [string, string, string];
  rows: [string, string, string][];
}) {
  return (
    <div className="crg-table">
      <div className="crg-trow crg-thead">
        <p>{head[0]}</p>
        <p>{head[1]}</p>
        <p>{head[2]}</p>
      </div>
      {rows.map((row) => (
        <div className="crg-trow" key={row[0]}>
          <p>{row[0]}</p>
          <p>{row[1]}</p>
          <p>{row[2]}</p>
        </div>
      ))}
    </div>
  );
}

const contentsEntries = [
  {
    num: "01",
    anchor: "#ch-arithmetic",
    title: "What a point of conversion is actually worth",
    desc: "Before choosing anything to fix, put the prize in pounds. On most stores it is larger than the media budget being debated.",
    time: "4 min",
  },
  {
    num: "02",
    anchor: "#ch-diagnose",
    title: "Finding where the funnel actually leaks",
    desc: "Five steps, measured per device, compared against each other rather than against a benchmark. The biggest relative drop is the work.",
    time: "5 min",
  },
  {
    num: "03",
    anchor: "#ch-category",
    title: "Category pages and internal search",
    desc: "The page that decides which product gets seen is usually the least-optimised page on the store.",
    time: "4 min",
  },
  {
    num: "04",
    anchor: "#ch-product",
    title: "The product page, in order of impact",
    desc: "The remaining wins are rarely in layout. They are in answering the question that is stopping this particular buyer.",
    time: "5 min",
  },
  {
    num: "05",
    anchor: "#ch-checkout",
    title: "Cart and checkout: policy before design",
    desc: "The highest concentration of lost revenue on the site, and most of the fixes are decisions rather than designs.",
    time: "5 min",
  },
  {
    num: "06",
    anchor: "#ch-speed",
    title: "Speed, mobile and the silent failures",
    desc: "The losses nobody in the office experiences, because they happen on a mid-range phone on a real network.",
    time: "4 min",
  },
  {
    num: "07",
    anchor: "#ch-testing",
    title: "Testing without fooling yourself",
    desc: "At realistic eCommerce traffic most tests cannot detect the effects people claim. Size it first, or the result is noise with a p-value.",
    time: "6 min",
  },
  {
    num: "08",
    anchor: "#ch-programme",
    title: "Running CRO as a programme",
    desc: "The compounding comes from cadence and a log that survives handover, not from any single winning test.",
    time: "4 min",
  },
];

const summaryItems = [
  "Work out what one point of conversion rate is worth on your numbers before doing anything else. It is usually larger than the media budget being argued over.",
  "Most stores lose people on the category page and in checkout, and optimise the product page anyway because that is where the tooling points.",
  "Unexpected cost at checkout is a policy decision, not a design problem. No amount of testing fixes a shipping threshold that is wrong.",
  "At realistic eCommerce traffic, most tests cannot detect the effect sizes people claim. Size the test before running it or the result is noise with a p-value.",
  "CRO is a programme, not a project. The value comes from a standing cadence of sized tests and a log that survives handover.",
];

const indexEntries = [
  { num: "01", anchor: "#ch-arithmetic", title: "What a point of conversion is actually worth" },
  { num: "02", anchor: "#ch-diagnose", title: "Finding where the funnel actually leaks" },
  { num: "03", anchor: "#ch-category", title: "Category pages and internal search" },
  { num: "04", anchor: "#ch-product", title: "The product page, in order of impact" },
  { num: "05", anchor: "#ch-checkout", title: "Cart and checkout: policy before design" },
  { num: "06", anchor: "#ch-speed", title: "Speed, mobile and the silent failures" },
  { num: "07", anchor: "#ch-testing", title: "Testing without fooling yourself" },
  { num: "08", anchor: "#ch-programme", title: "Running CRO as a programme" },
];

const audienceCards = [
  {
    icon: "fa-user-tie",
    title: "Founders and heads of eCommerce",
    desc: "You want to know whether conversion is your constraint at all, and what a realistic improvement looks like on your traffic.",
  },
  {
    icon: "fa-flask",
    title: "In-house CRO and UX teams",
    desc: "You have a backlog of ideas and want a way to rank them that survives a conversation with finance.",
  },
  {
    icon: "fa-cart-shopping",
    title: "Merchandisers and store managers",
    desc: "You control sort order, filters, imagery and copy — the levers this guide spends most of its length on.",
  },
];

const statCards = [
  {
    h4: "Monthly sessions",
    label: "120,000",
    note: "Across all channels",
  },
  {
    h4: "Conversion rate",
    label: "1.80%",
    note: "2,160 orders",
  },
  {
    h4: "After a 10% relative lift",
    label: "1.98%",
    note: "2,376 orders — 216 more",
  },
  {
    h4: "At £26 contribution",
    label: "£5,616 a month",
    note: "£67,392 a year, with no extra media spend",
  },
];

const funnelRows: [string, string, string][] = [
  ["Landing", "Sessions reaching a category or product page", "Paid traffic landing on the home page rather than the page it was promised"],
  ["Product view", "Sessions that open at least one product", "Category page too thin to help anybody choose"],
  ["Add to cart", "Sessions adding an item", "Missing size, delivery or specification information at the decision point"],
  ["Checkout start", "Sessions beginning checkout", "Cart page that makes the total look worse than expected"],
  ["Purchase", "Completed orders", "Unexpected cost, forced account creation, payment method missing"],
];

const productRows: [string, string, string][] = [
  ["Imagery", "Is this actually what I think it is?", "Too few images, no scale reference, no detail shots"],
  ["Specification completeness", "Will it fit, work, last?", "Marketing adjectives where dimensions should be"],
  ["Delivery and returns on the page", "When does it arrive and what if it is wrong?", "Buried two clicks away in a policy page"],
  ["Variant selection", "Which one do I need?", "Unavailable variants shown as selectable"],
  ["Social proof", "Did people like me regret this?", "Five-star wall with no detail, which reads as fake"],
  ["Questions answered", "The thing I am still unsure about", "Invented FAQs rather than real support tickets"],
];

const testRows: [string, string, string][] = [
  ["Checkout step removal", "Large", "Testable on most stores"],
  ["Delivery messaging on product pages", "Medium to large", "Testable; run it site-wide if not"],
  ["Category default sort order", "Medium to large", "Testable, and often the biggest single win"],
  ["Button colour or copy tweak", "Very small", "Not testable. Do not spend a month finding out."],
  ["Full template redesign", "Large but confounded", "Ship it and measure before and after, honestly labelled"],
];

const triageRows: [string, string, string][] = [
  ["Just fix it", "A defect, a policy problem, or an obviously correct change", "Ship it. Measure before and after, labelled as such."],
  ["Test it", "Plausible either way, and your traffic can detect the effect", "Sized in advance, read once, logged whatever it says"],
  ["Park it", "Effect too small for your traffic to ever resolve", "Not tested. Revisit if traffic grows materially."],
];

const averageBullets = [
  {
    lead: "Blended conversion rate hides everything.",
    rest: "Branded traffic converts several times better than cold paid social. A blended number moves when your channel mix moves, not when your store improves.",
  },
  {
    lead: "Device changes the answer.",
    rest: "Mobile is usually half the desktop rate and most of the sessions. An average across both describes neither.",
  },
  {
    lead: "New and returning are different businesses.",
    rest: "Returning customers convert on trust you already earned; new visitors convert on what the page says.",
  },
  {
    lead: "Category matters more than any benchmark.",
    rest: "A considered purchase at £900 will never convert like a £12 consumable, and comparing them is how sensible teams get told they are failing.",
  },
];

const sourcesBullets = [
  {
    lead: "Session recordings on the leaking step.",
    rest: "Twenty on mobile is usually enough to see the problem; you are looking for hesitation, repeated scrolling and rage clicks, not for a statistic.",
  },
  {
    lead: "Support tickets and pre-purchase questions.",
    rest: "Every repeated question is an unanswered objection sitting on a template.",
  },
  {
    lead: "Returns reasons.",
    rest: "They tell you which expectation the page is setting wrongly — a conversion problem that shows up as a logistics cost.",
  },
  {
    lead: "One on-site question,",
    rest: "asked on the leaking page: what nearly stopped you buying today. Short, unbranded and answered more honestly than any survey panel.",
  },
];

const categoryBullets = [
  {
    lead: "Default sort order.",
    rest: "The single highest-leverage setting on the page, and on most stores it is whatever the platform shipped. In stock, in margin, and proven to sell beats newest.",
  },
  {
    lead: "In-stock products in the first row.",
    rest: "An out-of-stock hero product at the top of a grid is a silent, daily conversion tax.",
  },
  {
    lead: "Filters that match how buyers decide,",
    rest: "not how the catalogue is structured. Size, fit, compatibility and use case beat a tag taxonomy nobody outside the business understands.",
  },
  {
    lead: "Enough information on the card",
    rest: "to shortlist without clicking: price, key attribute, availability, and a second image on hover or swipe.",
  },
  {
    lead: "A short orienting paragraph",
    rest: "for people who have arrived from search and do not yet know what makes one of these better than another.",
  },
];

const searchSteps = [
  {
    lead: "Read the top fifty search terms monthly.",
    rest: "They are the most honest statement of demand your store produces.",
  },
  {
    lead: "Fix zero-result terms first.",
    rest: "Usually synonyms, misspellings or a product you sell under a different name. Each one is a customer who wanted to buy.",
  },
  {
    lead: "Never show an empty page.",
    rest: "Show the nearest category, the closest matches and a way to ask.",
  },
  {
    lead: "Watch for terms you do not stock.",
    rest: "A ranked list of products your customers expect you to sell is a merchandising brief, free of charge.",
  },
];

const policyBullets = [
  {
    lead: "Unexpected cost.",
    rest: "Consistently the most cited reason for abandoning a cart. Show delivery cost before checkout, or set a threshold and say so on every page.",
  },
  {
    lead: "Forced account creation.",
    rest: "Guest checkout is not a feature request; it is the removal of a barrier you chose to add. Offer the account after the order instead.",
  },
  {
    lead: "Delivery speed and choice.",
    rest: "If the only option is five to seven days in a category where two is standard, that is a fulfilment decision showing up as a conversion number.",
  },
  {
    lead: "Returns terms.",
    rest: "A short, plainly stated policy converts better than a generous one nobody can find.",
  },
];

const mechanicsSteps = [
  {
    lead: "Cut fields to what you need to ship and bill.",
    rest: "Every optional field is a small tax paid by every customer.",
  },
  {
    lead: "Use address lookup and card scanning.",
    rest: "Mobile typing is the single biggest friction in checkout and both are cheap to add.",
  },
  {
    lead: "Offer the wallets your customers use.",
    rest: "Express payment methods skip most of the form and most of the failure modes with it.",
  },
  {
    lead: "Keep the order summary visible.",
    rest: "Hiding the total does not reduce abandonment; it relocates it to the confirmation step.",
  },
  {
    lead: "Show errors inline, in plain words,",
    rest: "and never clear the form. A declined payment with a wiped basket is a customer lost permanently.",
  },
];

const speedBullets = [
  {
    lead: "Test category and product, not the home page.",
    rest: "The home page is the page your team looks at and the page your customers spend least time on.",
  },
  {
    lead: "Use a mid-range phone on a real network.",
    rest: "A flagship device on office wifi will tell you everything is fine.",
  },
  {
    lead: "Identify what the largest element actually is.",
    rest: "On most product templates it is the hero image, and it is usually larger than it needs to be.",
  },
  {
    lead: "Audit apps and tags against the pages that use them.",
    rest: "A review widget loading on checkout is pure cost. Unowned tags accumulate in every account we inherit.",
  },
];

const failuresBullets = [
  {
    lead: "Payment or address validation failing for one country or card type.",
    rest: "Invisible in aggregate, total for the customers affected.",
  },
  {
    lead: "A discount code field that rejects valid codes",
    rest: "— or advertises that codes exist to people who do not have one.",
  },
  {
    lead: "Out-of-stock variants still selectable,",
    rest: "producing an error only after the customer has committed.",
  },
  {
    lead: "Cookie and consent banners covering the add-to-cart button",
    rest: "on small screens. More common than it sounds, and it costs every mobile session.",
  },
  {
    lead: "A broken step in one browser.",
    rest: "Check the two or three that actually appear in your analytics, including in-app browsers.",
  },
];

const honestyBullets = [
  {
    lead: "Run whole business cycles.",
    rest: "At least two full weeks, so weekday and weekend behaviour are both represented.",
  },
  {
    lead: "One change per test",
    rest: "unless you are deliberately testing a whole concept and will accept not knowing which part worked.",
  },
  {
    lead: "Log everything, including losers.",
    rest: "Losing tests are the cheapest information you own and the first thing lost at handover.",
  },
  {
    lead: "Re-check winners after a quarter.",
    rest: "Novelty effects fade, and some winners quietly stop winning.",
  },
  {
    lead: "Report in contribution, not conversion rate.",
    rest: "A lift that shifts people to a lower-margin product is not a win.",
  },
];

const cadenceSteps = [
  {
    lead: "Monthly: read the funnel.",
    rest: "Five steps, by device. Note what moved and what did not.",
  },
  {
    lead: "Monthly: groom the backlog.",
    rest: "Each item carries an expected effect, the traffic needed, and the evidence behind it.",
  },
  {
    lead: "Continuously: one or two tests in flight.",
    rest: "More than that on eCommerce traffic means interference and slower reads.",
  },
  {
    lead: "Quarterly: ship the unfixable-by-test items.",
    rest: "Policy changes, speed work, silent-failure fixes — measured before and after.",
  },
  {
    lead: "Quarterly: re-check last quarter’s winners.",
    rest: "Cheap, and it catches the ones that faded.",
  },
];

const logBullets = [
  {
    lead: "The hypothesis in one sentence,",
    rest: "naming the evidence that prompted it.",
  },
  {
    lead: "The sample you planned for",
    rest: "and the sample you actually got.",
  },
  {
    lead: "The result, including the losers and the inconclusive ones.",
    rest: "An organisation that only records winners learns nothing and repeats itself.",
  },
  {
    lead: "What you shipped as a result,",
    rest: "which is not always what you tested.",
  },
];

const prioritySteps = [
  {
    lead: "Measurement integrity.",
    rest: "Funnel steps tracked per device, revenue reconciled to the platform. Nothing below can be judged without it.",
  },
  {
    lead: "Silent failures.",
    rest: "Broken payment paths, unselectable variants, banners over buttons. Pure loss, free to fix.",
  },
  {
    lead: "Policy.",
    rest: "Delivery cost, thresholds, guest checkout, returns. Decisions rather than designs, and usually the largest single lever.",
  },
  {
    lead: "Merchandising defaults.",
    rest: "Sort order, stock in the first row, filters that match how buyers decide.",
  },
  {
    lead: "Content at the decision point.",
    rest: "Imagery, specification, delivery date, real answers to real questions.",
  },
  {
    lead: "Speed on revenue templates.",
    rest: "Measured on a mid-range phone, on the pages that carry the money.",
  },
  {
    lead: "Testing.",
    rest: "Last, not first — on a store where the six above are already true.",
  },
];

const takeawayItems = [
  "Calculate what a 10% relative lift is worth in contribution before deciding whether this work deserves a quarter.",
  "Never judge a blended conversion rate. Split by channel, device and visitor type, because the gap between segments is the finding.",
  "Measure five funnel steps against each other rather than against a benchmark. The biggest relative drop is your constraint.",
  "The category page decides which product is ever seen, and its default sort order is the highest-leverage setting most stores have never chosen.",
  "State delivery cost, delivery date and returns terms on the product page. It is a content change and one of the most reliable improvements available.",
  "Four of the five biggest checkout problems are policy decisions. No test fixes a shipping threshold that is wrong.",
  "Size every test before running it, read it once, and record the losers. An underpowered test presented as evidence is worse than no test.",
  "CRO compounds through cadence and a written log, not through any single winning experiment.",
];

const checklistCards = [
  {
    icon: "fa-magnifying-glass-chart",
    h3: "Diagnose, once a quarter",
    sub: "An afternoon with analytics and a phone.",
    items: [
      "Value of a 10% relative lift calculated in contribution",
      "Five funnel steps measured separately on mobile and desktop",
      "Conversion split by channel, device and new versus returning",
      "Twenty session recordings watched on the leaking step",
      "Top fifty internal search terms read, zero-result terms listed",
      "Repeated pre-purchase questions and returns reasons collected",
    ],
  },
  {
    icon: "fa-bolt",
    h3: "Fix before testing",
    sub: "Changes that need a decision, not an experiment.",
    items: [
      "Category default sort order chosen deliberately",
      "First row of every top category in stock",
      "Delivery cost and date stated on the product page",
      "Returns terms stated in plain words on the page",
      "Guest checkout available",
      "Unavailable variants not selectable",
    ],
  },
  {
    icon: "fa-mobile-screen",
    h3: "Monthly on a real phone",
    sub: "Twenty minutes, mid-range device, cellular data.",
    items: [
      "Category and product templates measured, not the home page",
      "Largest element on the product template identified",
      "Consent banner not covering add to cart on small screens",
      "Checkout completed end to end with a real card",
      "Apps and tags audited against the pages that use them",
      "One full purchase attempted in the second most-used browser",
    ],
  },
];

const exampleCards = [
  {
    label: "MERCHANDISING",
    h3: "The default sort nobody chose",
    before: "Category pages sorted by newest, first row frequently out of stock",
    after: "Sorted by a blend of availability, margin and proven sell-through",
    outcome:
      "The setting applied to every session on every category page and had never been a decision. It was a five-minute change that beat the tests queued behind it.",
  },
  {
    label: "CHECKOUT",
    h3: "Shipping cost revealed at the last step",
    before: "Delivery charge first shown on the payment step",
    after: "Threshold stated in the header, cost shown on the product page and in the cart",
    outcome:
      "The abandonment was not caused by the charge but by the surprise. Nothing about the policy changed; only when the customer learned about it did.",
  },
  {
    label: "TESTING",
    h3: "A winner that was not one",
    before: "Test stopped on day four at 96% confidence, rolled out site-wide",
    after: "Test resized, run for two full weeks, and recorded as inconclusive",
    outcome:
      "Stopping a test when it looks good is not measurement. The honest verdict freed a month of roadmap that would have been spent defending a lift that was not there.",
  },
];

const serviceCards = [
  {
    icon: "fa-flask",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    desc: "Funnel measurement, sized testing and the template work that moves conversion on the pages carrying your revenue.",
  },
  {
    icon: "fa-code",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    desc: "Checkout, theme and performance work — the fixes from chapters five and six that need engineering rather than an experiment.",
  },
  {
    icon: "fa-clipboard-check",
    title: "Free eCommerce Audit",
    href: "/ecommerce-audit/",
    desc: "A review of your store, ad accounts and funnel with findings ranked by revenue impact rather than severity.",
  },
];

const relatedCards = [
  {
    img: "/images/gdx-mkg.webp",
    alt: "eCommerce marketing team reviewing channel performance charts in a planning meeting",
    time: "Complete guide · 37 min",
    title: "The Complete Guide to eCommerce Marketing",
    href: "/guides/ecommerce-marketing/",
    desc: "Where conversion sits in the wider mix, and how to tell whether it is your binding constraint.",
    w: 1792,
    h: 1344,
  },
  {
    img: "/images/ret-hero.webp",
    alt: "Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace",
    time: "Complete guide · 38 min",
    title: "eCommerce Customer Retention & Email Marketing Guide",
    href: "/guides/customer-retention/",
    desc: "The other multiplier: what happens after the order, and why it changes what you can pay for traffic.",
    w: 1536,
    h: 1024,
  },
  {
    img: "/images/gdx-ecs.webp",
    alt: "Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win",
    time: "Complete guide · 38 min",
    title: "The Complete Guide to eCommerce SEO",
    href: "/guides/ecommerce-seo/",
    desc: "The category pages from chapter three, treated as an organic search problem as well.",
    w: 1792,
    h: 1344,
  },
];

export default function EcommerceCroGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="crg-page crg-hero" id="crg-hero">
        <div className="container">
          <nav className="crg-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>Conversion Rate Optimization</span>
          </nav>
          <div className="crg-pills">
            <Link href="/guides/" className="crg-pill">
              Complete guide
            </Link>
            <Link href="/conversion-rate-optimization/" className="crg-pill">
              Conversion Optimization
            </Link>
          </div>
          <h1>eCommerce Conversion Rate Optimization Guide</h1>
          <p className="crg-hero-intro">
            Conversion rate is the only lever that improves every channel at once. If you came here
            asking how to increase conversion rate, eCommerce makes that a template question rather
            than a button-colour question. This guide covers what a single point of eCommerce
            conversion rate is worth on your numbers, where stores actually lose people, the four
            fixes that move it most, and how to run a test programme on traffic you realistically
            have rather than traffic a case study had.
          </p>
          <div className="crg-meta">
            <div className="crg-meta-item">
              <p className="crg-meta-label">CHAPTERS</p>
              <p className="crg-meta-value">8 chapters</p>
            </div>
            <div className="crg-meta-item">
              <p className="crg-meta-label">READING TIME</p>
              <p className="crg-meta-value">37 min read</p>
            </div>
            <div className="crg-meta-item">
              <p className="crg-meta-label">LAST UPDATED</p>
              <p className="crg-meta-value">19 September 2026</p>
            </div>
            <div className="crg-meta-item">
              <p className="crg-meta-label">LEVEL</p>
              <p className="crg-meta-value">Intermediate</p>
            </div>
          </div>
          <div className="crg-hero-btns">
            <Link href="#ch-arithmetic" className="crg-btn">
              <i className="fa-solid fa-book-open" aria-hidden="true" />
              Start reading
            </Link>
            <Link href="#crg-checklists" className="crg-btn-outline">
              Jump to the checklists
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="crg-hero-img">
            <Image
              src="/images/crg-hero.webp"
              alt="Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost"
              width={1600}
              height={900}
              priority
            />
            <p className="crg-caption">
              The cheapest revenue in most accounts is already on the site. It is leaving at a step
              nobody has measured.
            </p>
          </div>
        </div>
      </section>

      {/* Executive summary */}
      <section className="crg-page section" id="crg-summary">
        <div className="container">
          <div className="crg-summary-card">
            <p className="crg-plain-eyebrow">EXECUTIVE SUMMARY</p>
            <h2>What this guide argues, in five points</h2>
            <p className="crg-summary-intro">
              Conversion optimisation has a reputation problem. It is associated with button colours
              and pop-ups because that is what is easy to sell, and the easy things do not move a
              business. Conversion rate optimization for online stores is unglamorous work: measuring
              properly, fixing the templates that carry the revenue, and being honest about what a
              test can and cannot tell you at your traffic.
            </p>
            <ul className="crg-summary-list">
              {summaryItems.map((item) => (
                <li key={item.slice(0, 24)}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="crg-summary-close">
              The eight chapters below are the detail behind those five points, in the order we work
              through them when we take conversion on for a store.
            </p>
          </div>
        </div>
      </section>

      {/* Contents */}
      <section className="crg-page section" id="crg-contents">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-camera", text: "Contents" }}
            h2="Eight chapters"
            lead="Read it in order the first time. After that, the chapter index is the useful part. Treat this eCommerce CRO guide as a working document rather than an article."
          />
          <div className="crg-contents-grid">
            {contentsEntries.map((entry) => (
              <div className="crg-contents-card" key={entry.num}>
                <div className="crg-contents-row">
                  <p className="crg-contents-num">{entry.num}</p>
                  <div className="crg-contents-text">
                    <h3>
                      <Link href={entry.anchor}>{entry.title}</Link>
                    </h3>
                    <p className="crg-contents-desc">{entry.desc}</p>
                    <p className="crg-contents-time">{entry.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="crg-page section" id="crg-audience">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Who this guide is for"
            lead="Written for the people who own the conversion number, whether or not they build the pages."
          />
          <div className="crg-audience-grid">
            {audienceCards.map((card) => (
              <div className="crg-audience-card" key={card.title}>
                <div className="crg-audience-head">
                  <span className="crg-audience-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="crg-not-for">
            <p className="crg-not-for-label">NOT WRITTEN FOR</p>
            <p>
              People looking for a list of psychological tricks. Urgency banners and fake scarcity
              move a number for a fortnight and cost trust permanently. Nothing in this guide depends
              on misleading anybody.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="crg-page section" id="crg-chapters">
        <div className="container">
          <div className="crg-chapters-row">
            <div className="crg-index">
              <div className="crg-index-card">
                <p className="crg-index-label">CHAPTERS</p>
                <ul>
                  {indexEntries.map((entry) => (
                    <li key={entry.num}>
                      <Link href={entry.anchor}>
                        <strong>{entry.num}</strong> {entry.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="crg-chapters-col">
              {/* Chapter 01 */}
              <article className="crg-chapter" id="ch-arithmetic">
                <p className="crg-chapter-eyebrow">
                  <span>CHAPTER 01</span>
                  <span className="crg-chapter-time">4 min</span>
                </p>
                <h2>What a point of conversion is actually worth</h2>
                <p className="crg-standfirst">
                  Before choosing anything to fix, put the prize in pounds. On most stores it is
                  larger than the media budget being debated, which is why the question of how to
                  increase eCommerce conversion rate is worth answering before the next budget round.
                  If you want to know first whether your rate is unusual at all, the{" "}
                  <Link href="/resources/statistics/ecommerce-conversion-rate/">
                    benchmarks by industry and device
                  </Link>{" "}
                  are published with their sources.
                </p>
                <p>
                  Start by making the prize concrete. A relative improvement of ten per cent in
                  conversion rate — from 1.8% to 1.98% — is not a rounding error; it is ten per cent
                  more orders from traffic you have already paid for, across every channel
                  simultaneously. Write that number down in pounds before deciding whether this work
                  deserves a quarter.
                </p>
                <div className="crg-table-block">
                  <div className="crg-stack-grid">
                    {statCards.map((card) => (
                      <div className="crg-stack-card" key={card.h4}>
                        <h4>{card.h4}</h4>
                        <p className="crg-stack-label">{card.label}</p>
                        <p className="crg-stack-note">{card.note}</p>
                      </div>
                    ))}
                  </div>
                  <p className="crg-after-para">
                    Run this on your own numbers. It takes four minutes and it settles most arguments
                    about where the next quarter goes.
                  </p>
                </div>
                <Takeaway>
                  Conversion rate is the only lever that improves search, paid, email and marketplaces
                  at the same time. That is why it is usually cheaper per additional order than the
                  next increment of traffic.
                </Takeaway>
                <h3>Why the average is the wrong number</h3>
                <Bullets items={averageBullets} />
                <p>
                  Segment by channel, device and visitor type before you form a view. The gap between
                  two segments is usually the finding; the average is usually the thing that hid it.
                </p>
              </article>

              {/* Chapter 02 */}
              <article className="crg-chapter" id="ch-diagnose">
                <p className="crg-chapter-eyebrow">
                  <span>CHAPTER 02</span>
                  <span className="crg-chapter-time">5 min</span>
                </p>
                <h2>Finding where the funnel actually leaks</h2>
                <p className="crg-standfirst">
                  Five steps, measured per device, compared against each other rather than against a
                  benchmark. The biggest relative drop is the work. Measure it properly before you
                  change anything: the eCommerce conversion rate Google Analytics shows by default is
                  session-based, which flatters desktop and hides the mobile problem you are usually
                  looking for. Everything you then do to improve eCommerce conversion rate depends on
                  having that measurement right first.
                </p>
                <p>
                  Every store has a funnel, and every funnel leaks at one step more than the others.
                  Finding that step takes an afternoon and saves a quarter, because the alternative is
                  a backlog of improvements distributed evenly across a journey where only one part is
                  broken.
                </p>
                <h3>The five-step measurement</h3>
                <div className="crg-table-block">
                  <DivTable
                    head={["Step", "What to measure", "Where it usually goes wrong"]}
                    rows={funnelRows}
                  />
                  <p className="crg-after-para">
                    Do this per device. The mobile column is where the answer usually is, and it is
                    almost never the same answer as desktop.
                  </p>
                </div>
                <Takeaway>
                  Compare each step against the step above it, not against a benchmark. The biggest
                  relative drop is your constraint, whatever an industry average says the number should
                  be.
                </Takeaway>
                <h3>What the numbers will not tell you</h3>
                <p>
                  Analytics tells you where people leave. It does not tell you why, and guessing the
                  why is how teams end up testing button colours. Three cheap sources close that gap
                  and none of them needs a research budget.
                </p>
                <Bullets items={sourcesBullets} />
                <div className="crg-link-row">
                  <p>
                    Our 40-check CRO checklist is the systematic version of this chapter, run against
                    a live store.
                  </p>
                  <Link
                    href="/resources/checklists/ecommerce-cro-checklist/"
                    className="crg-btn-outline"
                  >
                    Open the CRO checklist
                  </Link>
                </div>
              </article>

              {/* Chapter 03 */}
              <article className="crg-chapter" id="ch-category">
                <p className="crg-chapter-eyebrow">
                  <span>CHAPTER 03</span>
                  <span className="crg-chapter-time">4 min</span>
                </p>
                <h2>Category pages and internal search</h2>
                <p className="crg-standfirst">
                  The page that decides which product gets seen is usually the least-optimised page on
                  the store.
                </p>
                <p>
                  The category page is the most under-optimised template on most stores and the one
                  that decides which product a customer ever sees. Its job is not to display inventory.
                  Its job is to get somebody from “I want one of these” to “that one” in as few
                  decisions as possible.
                </p>
                <div className="crg-chapter-img">
                  <Image
                    src="/images/crg-browse.webp"
                    alt="Customer browsing an online store category page before reaching a product page"
                    width={1536}
                    height={1024}
                  />
                  <p className="crg-caption">
                    If a customer cannot narrow a hundred products to three, the product page never
                    gets a chance.
                  </p>
                </div>
                <h3>What moves conversion on a category page</h3>
                <Bullets items={categoryBullets} />
                <Takeaway>
                  Fix the default sort order before testing anything else on a category page. It is a
                  five-minute change that applies to every session and it is almost never deliberate.
                </Takeaway>
                <h3>Internal search, the forgotten template</h3>
                <p>
                  Visitors who use internal search convert at several times the site average, because
                  they arrived already knowing what they want. They are also the easiest people to
                  lose, because a no-results page is a dead end with no recovery path.
                </p>
                <Steps items={searchSteps} />
              </article>

              {/* Chapter 04 */}
              <article className="crg-chapter" id="ch-product">
                <p className="crg-chapter-eyebrow">
                  <span>CHAPTER 04</span>
                  <span className="crg-chapter-time">5 min</span>
                </p>
                <h2>The product page, in order of impact</h2>
                <p className="crg-standfirst">
                  The remaining wins are rarely in layout. They are in answering the question that is
                  stopping this particular buyer.
                </p>
                <p>
                  The product page is where the decision is actually made, and it is the template most
                  teams have already been over. The remaining wins are rarely in layout. They are in
                  answering the specific question that is stopping this particular buyer, which is a
                  research problem before it is a design one.
                </p>
                <h3>The order in which things matter</h3>
                <div className="crg-table-block">
                  <DivTable
                    head={["Element", "What it resolves", "Typical failure"]}
                    rows={productRows}
                  />
                  <p className="crg-after-para">
                    Roughly in order of impact across the stores we have worked on. Your category may
                    reorder the middle; imagery is first almost everywhere, which is why{" "}
                    <Link href="/ecommerce-product-photography/">product photography</Link> is usually
                    the cheapest conversion work available.
                  </p>
                </div>
                <Takeaway>
                  Stating delivery date and returns terms on the product page is one of the most
                  reliable conversion improvements available, and it is a content change rather than a
                  test.
                </Takeaway>
                <h3>Reviews, honestly</h3>
                <p>
                  Reviews work because they are credible, and they stop working the moment they look
                  managed. A page of identical five-star sentences converts worse than a page with a
                  handful of three-star reviews that name a real trade-off and get a reply. Show the
                  distribution, keep the critical ones, and answer them.
                </p>
                <div className="crg-link-row">
                  <p>
                    Our short guide on the nine product page elements that move conversion — and the
                    four that rarely do — is the scoring version of this chapter.
                  </p>
                  <Link
                    href="/blog/nine-product-page-elements-that-move-conversion/"
                    className="crg-btn-outline"
                  >
                    Read the product page standard
                  </Link>
                </div>
              </article>

              {/* Chapter 05 */}
              <article className="crg-chapter" id="ch-checkout">
                <p className="crg-chapter-eyebrow">
                  <span>CHAPTER 05</span>
                  <span className="crg-chapter-time">5 min</span>
                </p>
                <h2>Cart and checkout: policy before design</h2>
                <p className="crg-standfirst">
                  The highest concentration of lost revenue on the site, and most of the fixes are
                  decisions rather than designs.
                </p>
                <p>
                  Checkout is the step with the highest concentration of lost revenue and the lowest
                  concentration of creative opinion, which makes it the most reliable place to work. It
                  is also where the most important fixes are not design changes at all but decisions
                  somebody in the business has to make.
                </p>
                <div className="crg-chapter-img">
                  <Image
                    src="/images/crg-checkout.webp"
                    alt="Hands holding a payment card while completing an online store checkout on a laptop"
                    width={1536}
                    height={1024}
                  />
                  <p className="crg-caption">
                    Most abandonment at this step was decided earlier, by a shipping policy rather than
                    a layout.
                  </p>
                </div>
                <h3>The policy problems, first</h3>
                <Bullets items={policyBullets} />
                <Takeaway>
                  No amount of testing fixes a shipping threshold that is wrong. Four of the five
                  biggest checkout problems on most stores are policy decisions, and they are free to
                  change.
                </Takeaway>
                <h3>Then the mechanics</h3>
                <Steps items={mechanicsSteps} />
                <p>
                  On a hosted platform, checkout is often the part you control least. Where that is
                  true, the work moves upstream: the cart page, the delivery messaging and the
                  expectations set on the product page, all of which you do control.
                </p>
              </article>

              {/* Chapter 06 */}
              <article className="crg-chapter" id="ch-speed">
                <p className="crg-chapter-eyebrow">
                  <span>CHAPTER 06</span>
                  <span className="crg-chapter-time">4 min</span>
                </p>
                <h2>Speed, mobile and the silent failures</h2>
                <p className="crg-standfirst">
                  The losses nobody in the office experiences, because they happen on a mid-range phone
                  on a real network.
                </p>
                <p>
                  Some conversion losses never appear as a design problem because nobody experiences
                  them in the office. They happen on a mid-range phone on a patchy connection, or on a
                  page where an app failed quietly, and they are invisible until somebody goes looking
                  on the right device.
                </p>
                <h3>Measure the templates that carry revenue</h3>
                <Bullets items={speedBullets} />
                <Takeaway>
                  Speed is not a ranking checkbox. It is a conversion input, and the relationship is
                  steepest exactly where most of your sessions are: mobile, over cellular, on a
                  mid-range device.
                </Takeaway>
                <h3>The quiet failures worth checking monthly</h3>
                <Bullets items={failuresBullets} />
              </article>

              {/* Chapter 07 */}
              <article className="crg-chapter" id="ch-testing">
                <p className="crg-chapter-eyebrow">
                  <span>CHAPTER 07</span>
                  <span className="crg-chapter-time">6 min</span>
                </p>
                <h2>Testing without fooling yourself</h2>
                <p className="crg-standfirst">
                  At realistic eCommerce traffic most tests cannot detect the effects people claim.
                  Size it first, or the result is noise with a p-value. This chapter is the eCommerce
                  AB testing guide the rest of the programme depends on.
                </p>
                <p>
                  Most eCommerce stores do not have the traffic to run a clean A/B test on anything
                  except their highest-volume templates. That is not an argument against testing. It is
                  an argument for testing fewer, larger things, and for being honest about what a
                  result means when the sample is small.
                </p>
                <div className="crg-chapter-img">
                  <Image
                    src="/images/crg-test.webp"
                    alt="Analyst reviewing experiment results on a laptop during a conversion test readout"
                    width={1536}
                    height={1024}
                  />
                  <p className="crg-caption">
                    A verdict should be arithmetic. If the test was underpowered, that is the finding,
                    whatever the p-value says.
                  </p>
                </div>
                <h3>Size the test before you run it</h3>
                <p>
                  The sample needed to detect an effect scales with the inverse square of the effect
                  size. Detecting a 10% relative lift takes roughly four times as many sessions as
                  detecting a 20% one. A rough approximation is enough to decide whether a test is
                  worth starting: at a 2% baseline, detecting a 10% relative change needs somewhere
                  near thirty thousand sessions per variant.
                </p>
                <div className="crg-table-block">
                  <DivTable
                    head={["What you are testing", "Realistic effect", "What to do at low traffic"]}
                    rows={testRows}
                  />
                  <p className="crg-after-para">
                    Where a test is not viable, a before-and-after with a stated caveat is more honest
                    than an underpowered test presented as evidence.
                  </p>
                </div>
                <Takeaway>
                  Peeking at a running test and stopping when it looks good is the most common way
                  teams convince themselves of a lift that is not there. Set the duration before you
                  start and read it once.
                </Takeaway>
                <h3>Rules that keep a programme honest</h3>
                <Bullets items={honestyBullets} />
                <div className="crg-link-row">
                  <p>
                    Our CRO testing template carries the sizing approximation and the significance
                    calculation, so a verdict comes out of the spreadsheet rather than a meeting.
                  </p>
                  <Link
                    href="/resources/templates/cro-testing-template/"
                    className="crg-btn-outline"
                  >
                    Open the CRO testing template
                  </Link>
                </div>
              </article>

              {/* Chapter 08 */}
              <article className="crg-chapter" id="ch-programme">
                <p className="crg-chapter-eyebrow">
                  <span>CHAPTER 08</span>
                  <span className="crg-chapter-time">4 min</span>
                </p>
                <h2>Running CRO as a programme</h2>
                <p className="crg-standfirst">
                  The compounding comes from cadence and a log that survives handover, not from any
                  single winning test.
                </p>
                <p>
                  The stores that compound conversion improvements are not the ones with the best
                  ideas. They are the ones with a standing cadence: a prioritised backlog, a fixed
                  number of tests in flight, a readout everybody attends, and a log that survives the
                  person who started it.
                </p>
                <h3>A cadence that works at most sizes</h3>
                <Steps items={cadenceSteps} />
                <Takeaway>
                  Prioritise by expected contribution divided by effort, not by how interesting the
                  idea is. The dull items win this calculation almost every time, which is why they
                  are still undone.
                </Takeaway>
                <h3>What the log should hold</h3>
                <Bullets items={logBullets} />
              </article>

              {/* Expert View (after chapter 08, inside the chapter column) */}
              <div className="crg-expert">
                <p className="crg-expert-label">EXPERT VIEW</p>
                <p className="crg-expert-quote">
                  “The most valuable artefact a conversion programme produces is not a lift. It is a
                  written record of what did not work on this store, so the next person does not spend
                  a quarter rediscovering it.”
                </p>
                <p className="crg-expert-attr">
                  <strong>Dazzle Commerce</strong> · Conversion team
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Worked examples */}
      <section className="crg-page section" id="crg-examples">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Worked examples" }}
            h2="Three decisions, before and after"
            lead="The three arguments that come up on almost every store we take conversion on."
          />
          <div className="crg-examples-grid">
            {exampleCards.map((card) => (
              <div className="crg-example-card" key={card.h3}>
                <p className="crg-example-label">{card.label}</p>
                <h3>{card.h3}</h3>
                <div className="crg-before-after">
                  <p className="crg-example-pair">
                    <strong>Before</strong>
                    <br />
                    {card.before}
                  </p>
                  <p className="crg-example-pair">
                    <strong>After</strong>
                    <br />
                    {card.after}
                  </p>
                </div>
                <p className="crg-example-outcome">{card.outcome}</p>
              </div>
            ))}
          </div>
          <p className="crg-section-footnote">
            Anonymised from stores we manage. The shapes recur; the numbers will not match yours
            exactly.
          </p>
        </div>
      </section>

      {/* Checklists */}
      <section className="crg-page section" id="crg-checklists">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Take these with you" }}
            h2="Three checklists"
            lead="Written to be worked through rather than read. Nothing here needs a tool you do not already have."
          />
          <div className="crg-checklist-grid">
            {checklistCards.map((card) => (
              <div className="crg-checklist-card" key={card.h3}>
                <div className="crg-checklist-head">
                  <span className="crg-checklist-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <div className="crg-checklist-text">
                    <h3>{card.h3}</h3>
                    <p className="crg-checklist-sub">{card.sub}</p>
                  </div>
                </div>
                <ul className="crg-checklist">
                  {card.items.map((item) => (
                    <li key={item}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="crg-section-footnote">
            Copy these into your own tracker. There is no download form and no email wall.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="crg-page section" id="crg-frameworks">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Frameworks" }}
            h2="Two frameworks worth keeping"
            lead="The two decisions that get reargued every quarter, written down so they stop being reargued."
          />
          <div className="crg-frameworks">
            <div className="crg-framework-card">
              <p className="crg-framework-label">FRAMEWORK ONE</p>
              <h3>The testability triage</h3>
              <p className="crg-framework-intro">
                Before an idea joins the backlog, decide which of three routes it takes. Most
                disagreements about CRO are really disagreements about which row an item belongs in,
                and naming the row ends the argument.
              </p>
              <div className="crg-table-block">
                <DivTable
                  head={["Route", "When it applies", "How it is judged"]}
                  rows={triageRows}
                />
                <p className="crg-fw-note">
                  The third row is the one teams skip, and it is where most testing budget quietly
                  goes.
                </p>
                <p className="crg-framework-close">
                  A change that is obviously right does not need a test to justify it. A test is for
                  when reasonable people disagree.
                </p>
              </div>
            </div>
            <div className="crg-framework-card">
              <p className="crg-framework-label">FRAMEWORK TWO</p>
              <h3>The conversion priority order</h3>
              <p className="crg-framework-intro">
                When everything needs doing, the order matters more than the list. Each step assumes
                the one above it has cleared, because a test at step six is unreadable while step one
                is wrong.
              </p>
              <Steps items={prioritySteps} ordered />
              <p className="crg-framework-close">
                Teams that start at step seven produce a year of inconclusive tests on a store with an
                unmeasured funnel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key takeaways */}
      <section className="crg-page section" id="crg-takeaways">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Key takeaways"
            lead="Eight sentences you could hand to somebody who is not going to read the guide."
          />
          <div className="crg-takeaways-card">
            <ol className="crg-steps">
              {takeawayItems.map((item, i) => (
                <div className="crg-step" key={item.slice(0, 24)}>
                  <p className="crg-step-num">{i + 1}</p>
                  <p className="crg-step-text">{item}</p>
                </div>
              ))}
            </ol>
          </div>
          <p className="crg-takeaways-close">
            If you want a single first action: open your top category page on a mid-range phone and
            try to buy something.
          </p>
        </div>
      </section>

      {/* Go deeper */}
      <section className="crg-page section" id="crg-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Go deeper" }}
            h2="Where this work sits in the practice"
            lead="Three services that pick up the chapters above."
          />
          <div className="crg-services-grid">
            {serviceCards.map((card) => (
              <div className="crg-service-card" key={card.title}>
                <div className="crg-service-head">
                  <span className="crg-service-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p>{card.desc}</p>
                <Link href={card.href} className="crg-service-link">
                  Read more <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="crg-page section" id="crg-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides"
            lead={
              <>
                The rest of the guide library, all published in full — and the{" "}
                <Link href="/tools/conversion-rate-calculator/">conversion rate calculator</Link> if
                you want the arithmetic in this guide done for you.
              </>
            }
          />
          <div className="crg-related-grid">
            {relatedCards.map((card) => (
              <div className="crg-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={card.w}
                  height={card.h}
                  className="crg-related-img"
                />
                <div className="crg-related-body">
                  <p className="crg-related-time">{card.time}</p>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                  <p className="crg-related-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="crg-related-cta">
            <Link href="/guides/" className="crg-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="crg-page section final-cta-blue crg-cta" id="crg-cta">
        <div className="container">
          <h2>Want this run on your store rather than read about it?</h2>
          <p>
            Our conversion engagements open by measuring the funnel step by step, then sizing the
            tests that your traffic can actually settle.
          </p>
          <div className="crg-cta-btns">
            <Link href="/contact/" className="crg-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request a conversion review
            </Link>
            <Link href="/conversion-rate-optimization/" className="crg-btn-ghost">
              How our CRO works
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
