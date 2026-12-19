import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sabaa Beauty Case Study | Noon & Arabic SEO, Gulf",
  description:
    "How Sabaa Beauty rebuilt its Arabic experience as a first-class store, earned organic visibility in Arabic, and shifted the payment mix from cash on delivery to prepaid.",
  alternates: {
    canonical: "https://dazzlecommerce.com/sabaa-beauty-noon-seo-gcc/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Sabaa Beauty Case Study | Noon & Arabic SEO, Gulf",
    description:
      "How Sabaa Beauty rebuilt its Arabic experience as a first-class store, earned organic visibility in Arabic, and shifted the payment mix from cash on delivery to prepaid.",
    url: "https://dazzlecommerce.com/sabaa-beauty-noon-seo-gcc/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-11T10:36:28-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabaa Beauty Case Study | Noon & Arabic SEO, Gulf",
    description: "How Sabaa Beauty rebuilt its Arabic experience as a first-class store, earned organic visibility in Arabic, and shifted the payment mix from cash on delivery to prepaid.",
  },
};

const heroMeta: { label: string; links: { text: string; href: string }[] }[] = [
  {
    label: "SERVICE",
    links: [
      { text: "eCommerce SEO", href: "/ecommerce-seo/" },
      { text: "Marketplace Management", href: "/marketplace-management-marketing/" },
      { text: "Creative & Content", href: "/ecommerce-creative-content/" },
      { text: "eCommerce Development", href: "/ecommerce-development/" },
    ],
  },
  {
    label: "PLATFORM",
    links: [
      { text: "Noon", href: "/noon-seller-management/" },
      { text: "Amazon", href: "/amazon-agency/" },
    ],
  },
  {
    label: "INDUSTRY",
    links: [{ text: "Beauty & Cosmetics", href: "/beauty-ecommerce-agency/" }],
  },
  {
    label: "MARKET",
    links: [
      { text: "Gulf & UAE", href: "/ecommerce-agency-dubai/" },
      { text: "MENA", href: "/international-ecommerce-expansion/" },
    ],
  },
];

const snapshotStats = [
  { value: "2.4x", label: "Organic revenue", caption: "Arabic and English combined" },
  { value: "+38pt", label: "Prepaid share", caption: "Moved away from cash on delivery" },
  { value: "-26%", label: "COD refusal rate", caption: "On orders still placed as COD" },
  { value: "12 wks", label: "To payback", caption: "On the engagement fee" },
];

const clientFacts = [
  "Direct storefront plus Noon and Amazon in the UAE and Saudi Arabia",
  "Skincare, colour cosmetics and a growing fragrance range",
  "An Arabic toggle covering navigation only",
  "A cash-on-delivery share well above half of all orders",
];

const challengeBullets = [
  "Almost no organic visibility for Arabic search terms",
  "Product content, checkout and support in English behind an Arabic menu",
  "Cash on delivery above half of all orders",
  "Refused deliveries counted as returns rather than as lost acquisition cost",
];

const analysisBullets = [
  "Substantial Arabic search demand with no corresponding content",
  "Arabic terms not mapping word-for-word from the English keyword set",
  "Refusal rates highest among Arabic-language first-time buyers",
  "Thin product information correlating directly with refused deliveries",
];

const strategyCards = [
  {
    icon: "fa-solid fa-language",
    title: "Make Arabic a first-class experience",
    bullets: [
      "Right-to-left handled at template level, not patched in",
      "Product content written in Arabic rather than translated",
      "Support and returns available in the language advertised",
    ],
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Earn visibility in both languages",
    bullets: [
      "Arabic keyword research done natively",
      "Category and product pages built for the terms found",
      "Correct architecture so the two languages stop competing",
    ],
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Make prepaid the comfortable choice",
    bullets: [
      "Trust signals placed before the payment step",
      "Prepaid incentives sized against the real cost of a refusal",
      "Verification on the highest-risk cash orders",
    ],
  },
];

const workCards = [
  {
    img: "/images/ecommerce-development-hero.webp",
    alt: "Developer editing code on a laptop screen",
    eyebrow: "DEVELOPMENT",
    title: "Rebuilt right-to-left at the template level",
    href: "/ecommerce-development/",
    body: "The previous Arabic mode was a stylesheet override that broke on filters, cart and checkout. Rebuilding it properly fixed the places customers actually abandoned.",
    bullets: [
      "RTL handled in templates rather than CSS overrides",
      "Filters, cart and checkout rebuilt for both directions",
      "Correct hreflang so the languages stop cannibalising",
    ],
  },
  {
    img: "/images/ecommerce-seo-hero.webp",
    alt: "Search analytics charts on a laptop screen",
    eyebrow: "SEARCH",
    title: "Built visibility on Arabic demand",
    href: "/ecommerce-seo/",
    body: "Native Arabic keyword research produced a content plan the English site had never suggested, including three categories with real demand and no page behind them.",
    bullets: [
      "Native Arabic keyword research, not translated terms",
      "Three new category pages built on found demand",
      "Product pages rewritten for the language they rank in",
    ],
  },
  {
    img: "/images/ecommerce-creative-content-hero.webp",
    alt: "Photographer setting up studio lighting for product photography",
    eyebrow: "CONTENT",
    title: "Wrote product information that answers doubt",
    href: "/ecommerce-creative-content/",
    body: "Ingredients, skin-type suitability, shade context and usage guidance written in both languages — the detail that decides whether a first-time buyer trusts a beauty purchase.",
    bullets: [
      "Ingredient and suitability detail in both languages",
      "Shade and texture context shown rather than described",
      "Usage guidance produced for the categories driving refusals",
    ],
  },
  {
    img: "/images/noon-hero.webp",
    alt: "Dubai skyline with the Burj Khalifa and modern towers",
    eyebrow: "MARKETPLACE",
    title: "Aligned Noon and Amazon with the store",
    href: "/noon-seller-management/",
    body: "Marketplace listings rebuilt in Arabic to the same standard, so a shopper comparing the brand across channels met one coherent experience.",
    bullets: [
      "Noon and Amazon listings rebuilt in Arabic",
      "One pricing policy across marketplaces and the store",
      "Ratings and question response handled weekly",
    ],
  },
];

const implSteps = [
  {
    weeks: "WEEKS 1-4",
    title: "Research and rebuild",
    body: "Native Arabic keyword research alongside the template-level RTL rebuild. No traffic work until the destination was worth arriving at.",
  },
  {
    weeks: "WEEKS 5-10",
    title: "Content in both languages",
    body: "Category and product content written in Arabic, with ingredient and suitability detail prioritised on the categories with the highest refusal rates.",
  },
  {
    weeks: "WEEKS 11-15",
    title: "Marketplace alignment",
    body: "Noon and Amazon listings rebuilt to the same standard so the brand read consistently wherever it was compared.",
  },
  {
    weeks: "WEEKS 16-20",
    title: "Shift the payment mix",
    body: "Trust signals, prepaid incentives and verification on high-risk cash orders, introduced only once the experience justified the confidence.",
  },
];

const kpiRows = [
  { metric: "Organic revenue (both languages)", before: "baseline", after: "2.4x", change: "+140%" },
  { metric: "Arabic organic sessions", before: "9%", after: "46%", change: "+37pt" },
  { metric: "Prepaid share of orders", before: "41%", after: "79%", change: "+38pt" },
  { metric: "COD refusal rate", before: "18.6%", after: "13.8%", change: "-26%" },
  { metric: "Kept-order contribution margin", before: "11.2%", after: "19.7%", change: "+76%" },
  { metric: "Arabic pages indexed", before: "12", after: "184", change: "+1433%" },
  { metric: "Repeat rate (180-day)", before: "17%", after: "24%", change: "+7pt" },
];

const beforeBullets = [
  "An Arabic toggle covering navigation, with English product content beneath it",
  "Right-to-left applied as a stylesheet override, breaking on cart and checkout",
  "Keyword strategy translated from the English list",
  "Support and returns handled in English only",
  "Refused deliveries logged as returns rather than as lost acquisition cost",
];

const afterBullets = [
  "Arabic product content written natively, end to end",
  "Right-to-left handled at template level across the whole path",
  "Native Arabic keyword research driving the content plan",
  "Support and returns available in the language the store advertises in",
  "Refusals reported separately, with acquisition cost attached",
];

const whySubs = [
  {
    title: "Arabic became a first-class experience",
    body: "The previous right-to-left mode was a stylesheet override that broke on filters, cart and checkout — precisely the places customers abandoned. Rebuilding it at template level fixed the experience where the decision was being made, not where it was being advertised.",
  },
  {
    title: "Demand was researched in Arabic, not translated",
    body: "Shoppers search skincare in Arabic using terms that do not map word for word from English. Native keyword research surfaced three categories with real demand and no page behind them, which is visibility the translated keyword list could never have found.",
  },
  {
    title: "Prepaid was earned before it was incentivised",
    body: "Refusal rates were highest exactly where the experience was weakest. Once the Arabic journey and the product information were fixed, prepaid became the comfortable choice on its own, and incentives were introduced late and sized against the cost of a refusal rather than the value of an order.",
  },
];

const servicesUsed = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    body: "Native Arabic keyword research and the content plan it produced — the change that mattered most here.",
  },
  {
    icon: "fa-solid fa-code",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    body: "Right-to-left rebuilt at template level, including the filters, cart and checkout that had been breaking.",
  },
  {
    icon: "fa-solid fa-palette",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Ingredient, suitability and usage content written in both languages.",
  },
  {
    icon: "fa-solid fa-shop",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    body: "Noon and Amazon listings rebuilt to match the store, in Arabic and English.",
  },
];

const taxonomyGroups = [
  {
    title: "Platforms & marketplaces",
    desc: "Where the store and the listings actually live.",
    label: "PLATFORM",
    links: [
      { text: "Noon", href: "/noon-seller-management/" },
      { text: "Amazon", href: "/amazon-agency/" },
    ],
  },
  {
    title: "Industry",
    desc: "The category practice whose economics apply here.",
    label: "INDUSTRY",
    links: [{ text: "Beauty & Cosmetics", href: "/beauty-ecommerce-agency/" }],
  },
  {
    title: "Market",
    desc: "The geography this engagement was run for.",
    label: "MARKET",
    links: [
      { text: "Gulf & UAE", href: "/ecommerce-agency-dubai/" },
      { text: "MENA", href: "/international-ecommerce-expansion/" },
    ],
  },
];

const relatedCards = [
  {
    img: "/images/cs-vac-hero.webp",
    alt: "Vacuum cleaner being used in a living room",
    shares: "SHARES: SEO + MARKETPLACE",
    title: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    stat: "+44%",
    statLabel: "buy-box share",
  },
  {
    img: "/images/cs-nutriblend-hero.webp",
    alt: "Supplement capsules and powder arranged for product photography",
    shares: "SHARES: RETENTION + CREATIVE",
    title: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    stat: "+29%",
    statLabel: "subscriber lifetime value",
  },
  {
    img: "/images/cs-kit-hero.webp",
    alt: "Modern stainless steel kitchenware set styled for an online store",
    shares: "SHARES: MARKETPLACE MANAGEMENT",
    title: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    stat: "+38%",
    statLabel: "contribution margin",
  },
];

export default function SabaaBeautyCaseStudyPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section hero csb-page" id="cs-sab-hero">
        <div className="container">
          <div className="csb-hero-grid">
            <div className="csb-hero-text">
              <Pill icon="fa-solid fa-chart-line">Case study · Beauty &amp; Cosmetics</Pill>
              <h1>Sabaa Beauty: what happened when the Arabic site stopped being a translation</h1>
              <p className="csb-hero-lead">
                A Gulf beauty brand with a half-built Arabic experience, a high cash-on-delivery share
                and no organic visibility in the language most of its customers search in. Read it as an
                eCommerce SEO case study in which the ranking problem and the payment problem turned out
                to have one cause.
              </p>
              <div className="csb-hero-meta">
                {heroMeta.map((group) => (
                  <div className="csb-meta-group" key={group.label}>
                    <p className="csb-meta-label">
                      <strong>{group.label}</strong>
                    </p>
                    <div className="csb-meta-chips">
                      {group.links.map((link) => (
                        <span className="csb-meta-chip" key={link.href}>
                          <Link href={link.href}>{link.text}</Link>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="csb-hero-btns">
                <Link href="/contact/" className="btn">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a growth call
                </Link>
                <Link href="/case-studies/" className="btn btn-white">
                  All case studies <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="csb-hero-imgcol">
              <Image
                src="/images/cs-sabaa-hero.webp"
                alt="Luxury skincare products arranged for a beauty campaign"
                width={1920}
                height={1280}
                className="csb-hero-img"
                priority
              />
              <p className="csb-hero-caption">
                Sabaa&rsquo;s core skincare range — strong products, and product pages that read as
                though they had been written somewhere else.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Results snapshot */}
      <section className="section csb-page" id="cs-sab-snapshot">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results snapshot
            </Pill>
            <h2>What changed in three quarters</h2>
            <p className="csb-lead">
              Organic visibility in Arabic did most of the work. Shifting the payment mix is what made
              it profitable.
            </p>
          </div>
          <div className="csb-stat-grid">
            {snapshotStats.map((s) => (
              <div className="csb-stat-card" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.caption}</p>
              </div>
            ))}
          </div>
          <p className="csb-close">
            Revenue here counts kept orders only. On a Gulf account, counting placed orders overstates
            almost everything.
          </p>
        </div>
      </section>

      {/* §3 About the client */}
      <section className="section section-soft csb-page" id="cs-sab-client">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-users" center>
              About the client
            </Pill>
            <h2>A Gulf skincare and cosmetics brand</h2>
            <p className="csb-lead">
              Sabaa Beauty sells skincare and colour cosmetics across the UAE and Saudi Arabia, direct
              and through Noon and Amazon.
            </p>
          </div>
          <div className="csb-split">
            <div className="csb-split-text">
              <p className="csb-split-body">
                Sabaa launched with a strong product range and a clear point of view, and grew quickly
                on paid social and marketplace placement. The founders are bilingual and the
                brand&rsquo;s own communication had always been in both languages.
              </p>
              <p className="csb-split-body">
                The website had not followed. It had an Arabic toggle, added late, that translated
                navigation and left product content, checkout and support in English. Around two thirds
                of the brand&rsquo;s customers were searching and buying in Arabic.
              </p>
              <ul className="csb-facts">
                {clientFacts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="csb-split-img">
              <Image
                src="/images/cs-sab-client.webp"
                alt="Makeup brushes and cosmetics arranged on a neutral background"
                width={1920}
                height={1280}
                className="csb-split-img-el"
              />
            </div>
          </div>
        </div>
      </section>

      {/* §4 The challenge */}
      <section className="section csb-page" id="cs-sab-challenge">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The challenge
            </Pill>
            <h2>Invisible in Arabic, and unpaid on delivery</h2>
            <p className="csb-lead">Two problems that compounded each other.</p>
          </div>
          <div className="csb-split">
            <div className="csb-split-img">
              <Image
                src="/images/cs-sab-challenge.webp"
                alt="Delivery courier receiving a cash-on-delivery payment at the door"
                width={1920}
                height={1280}
                className="csb-split-img-el"
              />
            </div>
            <div className="csb-split-text">
              <p className="csb-split-body">
                The brand ranked for almost nothing in Arabic. The half-translated experience meant
                search engines had little Arabic content to index, and shoppers who did land on a page
                found English product descriptions under an Arabic menu — which reads as less
                trustworthy, not more.
              </p>
              <p className="csb-split-body">
                That distrust showed up directly in the payment mix. Customers who are unsure about a
                store choose cash on delivery, and a meaningful share of those orders were refused at
                the door. The brand was paying to acquire, pick, pack and ship orders that never became
                revenue.
              </p>
              <ul className="check-list csb-checks-orange csb-split-checks">
                {challengeBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* §5 Our analysis */}
      <section className="section section-soft csb-page" id="cs-sab-analysis">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Our analysis
            </Pill>
            <h2>Trust was the variable underneath both problems</h2>
            <p className="csb-lead">The keyword gap and the refusal rate turned out to be the same signal.</p>
          </div>
          <div className="csb-split">
            <div className="csb-split-text">
              <p className="csb-split-body">
                Arabic keyword research — done properly, not translated from the English list — found a
                large body of demand the brand had no content for. Shoppers search skincare in Arabic
                using terms that do not map word-for-word from English, and several of the
                brand&rsquo;s best categories had no Arabic page at all.
              </p>
              <p className="csb-split-body">
                Segmenting the refusal data made the second link explicit. Refusal rates were highest
                exactly where the experience was weakest: Arabic-language sessions, first-time
                customers, and the categories with the thinnest product information.
              </p>
              <ul className="check-list check-list-blue csb-split-checks">
                {analysisBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csb-split-img">
              <Image
                src="/images/cs-sab-analysis.webp"
                alt="Team mapping bilingual keyword research on a whiteboard"
                width={1920}
                height={1280}
                className="csb-split-img-el"
              />
              <p className="csb-split-caption">
                Removing cash on delivery would have removed the orders. Earning enough trust to make
                prepaid the easier choice removed the refusals instead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §6 Strategy */}
      <section className="section csb-page" id="cs-sab-strategy">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-lightbulb" center>
              Strategy
            </Pill>
            <h2>Build the Arabic experience properly, then earn prepaid</h2>
            <p className="csb-lead">Three commitments, in the order they had to happen.</p>
          </div>
          <div className="csb-strategy-grid">
            {strategyCards.map((card) => (
              <div className="csb-strategy-col" key={card.title}>
                <span className="csb-icon-tile-sm csb-tile-blue">
                  <i className={card.icon} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <ul className="check-list check-list-blue csb-card-checks">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="csb-close">
            The order matters. Incentivising prepaid on a store that does not feel trustworthy just
            makes the discount expensive.
          </p>
        </div>
      </section>

      {/* §7 What we did */}
      <section className="section section-soft csb-page" id="cs-sab-work">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we did
            </Pill>
            <h2>The work, service by service</h2>
            <p className="csb-lead">Four service lines, one team, one shared plan.</p>
          </div>
          <div className="csb-work-grid">
            {workCards.map((card) => (
              <div className="csb-work-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csb-work-img"
                />
                <h4>{card.eyebrow}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
                <ul className="check-list check-list-blue csb-card-checks">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §8 Implementation */}
      <section className="section csb-page" id="cs-sab-execution">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Implementation
            </Pill>
            <h2>How it was sequenced</h2>
            <p className="csb-lead">
              Twenty weeks, ordered so the experience was trustworthy before anything tried to drive
              traffic to it.
            </p>
          </div>
          <div className="csb-impl-grid">
            {implSteps.map((step) => (
              <div className="csb-impl-card" key={step.title}>
                <p className="csb-weeks">{step.weeks}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <p className="csb-close">
            Twenty weeks is longer than most of our engagements take to show results. Arabic content
            built properly does not compress well, and building it badly would have been worse than not
            building it.
          </p>
        </div>
      </section>

      {/* §9 Results */}
      <section className="section section-soft csb-page" id="cs-sab-kpis">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>The KPI breakdown</h2>
            <p className="csb-lead">Measured over 180 days, against the same period a year earlier. Kept orders only.</p>
          </div>
          <div className="csb-kpi-table">
            <div className="csb-kpi-row csb-kpi-head">
              <h4>Metric</h4>
              <h4>Before</h4>
              <h4>After</h4>
              <h4>Change</h4>
            </div>
            {kpiRows.map((row) => (
              <div className="csb-kpi-row" key={row.metric}>
                <h4>{row.metric}</h4>
                <p>{row.before}</p>
                <p>{row.after}</p>
                <p className="csb-kpi-change">{row.change}</p>
              </div>
            ))}
          </div>
          <p className="csb-close">
            The prepaid shift was not driven by discounting. Incentives were introduced late and sized
            against the cost of a refusal, not the value of an order.
          </p>
        </div>
      </section>

      {/* §10 Supporting evidence */}
      <section className="section csb-page" id="cs-sab-evidence">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-headset" center>
              Supporting evidence
            </Pill>
            <h2>Before and after, side by side</h2>
            <p className="csb-lead">The operating changes behind the numbers above.</p>
          </div>
          <div className="csb-evidence-row">
            <div className="csb-evidence-cols">
              <div className="csb-evidence-card">
                <h3 className="csb-before">BEFORE</h3>
                {beforeBullets.map((b) => (
                  <p className="csb-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
              <div className="csb-evidence-card">
                <h3 className="csb-after">AFTER</h3>
                {afterBullets.map((b) => (
                  <p className="csb-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
            </div>
            <div className="csb-evidence-imgcol">
              <Image
                src="/images/cs-sab-evidence.webp"
                alt="Cosmetics and creams photographed on a dark background"
                width={1920}
                height={1280}
                className="csb-evidence-img"
              />
            </div>
          </div>
          <p className="csb-close">
            Almost none of this was a marketing change. It was making the store credible to the
            customers it already had.
          </p>
        </div>
      </section>

      {/* §11 Why it worked */}
      <section className="section csb-page" id="cs-sab-why">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-award" center>
              Why it worked
            </Pill>
            <h2>Why trust had to come before the payment mix</h2>
            <p className="csb-lead">
              The keyword gap and the refusal rate were the same signal read two different ways. Both
              resolved once the Arabic experience stopped feeling like an afterthought.
            </p>
          </div>
          <div className="csb-why-grid">
            {whySubs.map((sub) => (
              <div className="csb-why-sub" key={sub.title}>
                <h3>{sub.title}</h3>
                <p>{sub.body}</p>
              </div>
            ))}
          </div>
          <div className="csb-wwnhw-callout">
            <p className="csb-wwnhw-label">WHAT WOULD NOT HAVE WORKED</p>
            <p>
              Removing cash on delivery, which was the first suggestion on the table. It would have
              eliminated the refusals and a large share of the orders with them, because the refusals
              were a symptom of distrust rather than a property of the payment method. Discounting
              prepaid on a store that still felt unfinished would simply have made that distrust
              expensive.
            </p>
          </div>
        </div>
      </section>

      {/* §12 Testimonial */}
      <section className="section section-soft csb-page" id="cs-sab-testimonial">
        <div className="container">
          <div className="csb-quote-band">
            <span className="csb-quote-icon">
              <i className="fa-solid fa-quote-left" aria-hidden="true" />
            </span>
            <h2>
              We thought we had an Arabic site. We had an Arabic menu. Once the product pages were
              actually written in Arabic, people started paying up front without being asked to.
            </h2>
            <p className="csb-quote-attr">
              <strong>Managing Director</strong>
              <br />
              Sabaa Beauty
            </p>
            <p className="csb-quote-link">
              <Link href="/testimonials/sabaa-beauty-review/">
                Read Shams Al-Gharbi&rsquo;s full review of this engagement
              </Link>{" "}
              — why they went looking for an agency, what they had already tried, and what they would
              change.
            </p>
          </div>
        </div>
      </section>

      {/* §13 Services used */}
      <section className="section csb-page" id="cs-sab-services">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Services used
            </Pill>
            <h2>The service lines behind this engagement</h2>
            <p className="csb-lead">
              Four of our nine service lines worked on this account, under a single plan and a single
              owner.
            </p>
          </div>
          <div className="csb-svc-grid">
            {servicesUsed.map((svc) => (
              <div className="csb-svc-card" key={svc.title}>
                <span className="csb-icon-tile-sm csb-tile-blue">
                  <i className={svc.icon} aria-hidden="true" />
                </span>
                <h3>
                  <Link href={svc.href}>{svc.title}</Link>
                </h3>
                <p>{svc.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §14 Classification */}
      <section className="section section-soft csb-page" id="cs-sab-taxonomy">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Classification
            </Pill>
            <h2>Platform, industry and market</h2>
            <p className="csb-lead">
              Every case study on this site is classified on four axes so you can find the one that
              matches your situation.
            </p>
          </div>
          <div className="csb-tax-grid">
            {taxonomyGroups.map((group) => (
              <div className="csb-tax-col" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.desc}</p>
                <p className="csb-meta-label">
                  <strong>{group.label}</strong>
                </p>
                <div className="csb-meta-chips">
                  {group.links.map((link) => (
                    <span className="csb-meta-chip" key={link.href}>
                      <Link href={link.href}>{link.text}</Link>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="csb-close">
            This engagement is filed as{" "}
            <strong>eCommerce SEO + Noon + Beauty &amp; Cosmetics + Gulf</strong>. It appears on each
            of those pages, and on our wider MENA page.
          </p>
        </div>
      </section>

      {/* §15 Related work */}
      <section className="section csb-page" id="cs-sab-related">
        <div className="container">
          <div className="csb-head">
            <Pill icon="fa-solid fa-signs-post" center>
              Related work
            </Pill>
            <h2>Other case studies worth reading</h2>
            <p className="csb-lead">Matched on shared services, platform or market.</p>
          </div>
          <div className="csb-related-grid">
            {relatedCards.map((card) => (
              <div className="csb-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csb-related-img"
                />
                <h4>{card.shares}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>
                  <strong>{card.stat}</strong>&nbsp;{card.statLabel}
                </p>
              </div>
            ))}
          </div>
          <div className="csb-related-btns">
            <Link href="/case-studies/" className="btn">
              See all case studies <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link href="/portfolio/" className="btn btn-outline">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §16 Final CTA */}
      <section className="section final-cta-blue csb-page csb-cta">
        <div className="container">
          <div className="csb-head">
            <h2>Is your Arabic experience a translation or a build?</h2>
            <p className="csb-lead">
              If product content, checkout and support are not all in the language your menu promises,
              the gap is showing up in your payment mix. Tell us what you sell and we will show you
              where.
            </p>
          </div>
          <div className="csb-cta-btns">
            <Link href="/contact/" className="btn btn-light">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a growth call
            </Link>
            <Link href="/pricing/" className="btn">
              See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
