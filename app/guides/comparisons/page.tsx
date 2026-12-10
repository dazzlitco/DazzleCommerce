import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Platform & Marketplace Comparisons | Dazzle Commerce",
  description:
    "Side-by-side eCommerce platform and marketplace comparisons that explain how the options really differ, and how to choose between them with confidence.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/comparisons/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/comparisons/",
    siteName: "Dazzle Commerce",
    title: "Platform & Marketplace Comparisons | Dazzle Commerce",
    description:
      "Side-by-side eCommerce platform and marketplace comparisons that explain how the options really differ, and how to choose between them with confidence.",
    modifiedTime: "2026-09-05T21:16:38-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/dzph-9pwlezargc.jpg",
        width: 1200,
        height: 800,
        alt: "Comparing a printed report against a laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Platform & Marketplace Comparisons | Dazzle Commerce",
    description:
      "Side-by-side eCommerce platform and marketplace comparisons that explain how the options really differ, and how to choose between them with confidence.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/dzph-9pwlezargc.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon?: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="cmp-head">
      <p className="cmp-eyebrow">
        {eyebrow.icon ? <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" /> : null}
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="cmp-lead">{lead}</p> : null}
    </div>
  );
}

function CheckList({ items, tone }: { items: string[]; tone: "green" | "blue" }) {
  return (
    <ul className={`cmp-checks cmp-checks-${tone}`}>
      {items.map((item) => (
        <li key={item}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

type CompareCard = {
  status: "Published" | "Planned";
  title: string;
  href?: string;
  img: string;
  imgAlt: string;
  imgW: number;
  imgH: number;
  desc: string;
  bullets?: string[];
};

function CompareCard({ card }: { card: CompareCard }) {
  return (
    <article className="cmp-card">
      <Image
        src={card.img}
        alt={card.imgAlt}
        width={card.imgW}
        height={card.imgH}
        loading="lazy"
      />
      <div className="cmp-status-row">
        <span className={`cmp-status cmp-status-${card.status.toLowerCase()}`}>{card.status}</span>
      </div>
      <h3>
        {card.href ? <Link href={card.href}>{card.title}</Link> : card.title}
      </h3>
      <p className="cmp-card-desc">{card.desc}</p>
      {card.bullets ? <CheckList items={card.bullets} tone="blue" /> : null}
      {card.href ? (
        <p className="cmp-card-link">
          <Link href={card.href}>Read the comparison &rarr;</Link>
        </p>
      ) : (
        <p className="cmp-card-note">In production &mdash; not yet published</p>
      )}
    </article>
  );
}

const platformCards: CompareCard[] = [
  {
    status: "Published",
    title: "Shopify vs WooCommerce",
    href: "/guides/comparisons/shopify-vs-woocommerce/",
    img: "/images/shopify-hero.webp",
    imgAlt: "Person shopping online with a laptop and payment card",
    imgW: 1920,
    imgH: 1280,
    desc: "The most common decision in mid-market eCommerce: a hosted platform with guardrails, or an open system you own outright.",
    bullets: [
      "Total cost of ownership over three years",
      "Speed of change and who has to make it",
      "SEO control, checkout limits and scale",
    ],
  },
  {
    status: "Published",
    title: "Best eCommerce Platform for SEO",
    href: "/guides/comparisons/best-ecommerce-platform-for-seo/",
    img: "/images/bigcommerce-hero.webp",
    imgAlt: "Online store owner checking a parcel beside a laptop and packed orders",
    imgW: 1920,
    imgH: 1280,
    desc: "Six platforms set against the eight technical decisions that actually determine organic performance: URL control, faceted navigation, Core Web Vitals, structured data, international, content, logs and migration risk.",
  },
  {
    status: "Published",
    title: "Etsy SEO Tools Compared",
    href: "/guides/comparisons/etsy-seo-tools/",
    img: "/images/bigcommerce-hero.webp",
    imgAlt: "Online store owner checking a parcel beside a laptop and packed orders",
    imgW: 1920,
    imgH: 1280,
    desc: "Six Etsy SEO tools set against what they actually cost and what each one is good at: eRank, Marmalead, Alura, Sale Samurai, EverBee and eHunt. Prices checked October 2026, no affiliate links.",
  },
  {
    status: "Planned",
    title: "Shopify Plus vs Adobe Commerce",
    img: "/images/adobe-commerce-hero.webp",
    imgAlt: "Interior of a large modern department store with merchandise displays",
    imgW: 1920,
    imgH: 1280,
    desc: "Where the enterprise conversation usually lands, and how the cost profile changes once B2B and complex catalogues enter the picture.",
  },
  {
    status: "Planned",
    title: "WooCommerce vs BigCommerce",
    img: "/images/ecommerce-development-hero.webp",
    imgAlt: "Developer editing code on a laptop screen",
    imgW: 1920,
    imgH: 1280,
    desc: "Open-source control against hosted stability, for teams weighing up who will maintain the store in eighteen months.",
  },
  {
    status: "Planned",
    title: "Wix vs Squarespace for eCommerce",
    img: "/images/squarespace-hero.webp",
    imgAlt: "Two monitors on a wooden desk in a design studio",
    imgW: 1920,
    imgH: 1280,
    desc: "The realistic ceiling of website-builder commerce, and the signals that tell you it is time to move to a dedicated platform.",
  },
];

const marketplaceCards: CompareCard[] = [
  {
    status: "Published",
    title: "Amazon vs Walmart Marketplace",
    href: "/guides/comparisons/amazon-vs-walmart-marketplace/",
    img: "/images/walmart-hero.webp",
    imgAlt: "Retail store aisle with fully stocked shelves",
    imgW: 1920,
    imgH: 1280,
    desc: "The two channels most US-focused brands weigh against each other, compared on demand, fees, advertising and operational load.",
    bullets: [
      "Where the demand actually is, by category",
      "Fee and fulfilment economics side by side",
      "What each channel demands of your team",
    ],
  },
  {
    status: "Planned",
    title: "Shopee vs Lazada",
    img: "/images/shopee-hero.webp",
    imgAlt: "Busy Southeast Asian night market lined with stalls",
    imgW: 1920,
    imgH: 1280,
    desc: "The Southeast Asia decision, where campaign mechanics, live selling and local fulfilment matter more than listing quality alone.",
  },
  {
    status: "Planned",
    title: "Amazon vs Noon for MENA",
    img: "/images/noon-hero.webp",
    imgAlt: "Dubai skyline with the Burj Khalifa and modern towers",
    imgW: 1920,
    imgH: 1280,
    desc: "How a global marketplace and a regional one differ in the Gulf, from Arabic content to cash on delivery and returns behaviour.",
  },
  {
    status: "Planned",
    title: "Best marketplaces for fashion brands",
    img: "/images/fsh-hero.webp",
    imgAlt: "Rails of colourful garments in a fashion boutique",
    imgW: 1920,
    imgH: 1280,
    desc: "Where apparel actually sells, why returns rates change the ranking, and which channels protect brand presentation.",
  },
  {
    status: "Planned",
    title: "Best marketplaces for selling internationally",
    img: "/images/marketplace-management-marketing-hero.webp",
    imgAlt: "Aerial view of colourful shipping containers at a busy port",
    imgW: 1920,
    imgH: 1280,
    desc: "A market-by-market view of which marketplace to enter first when you are expanding beyond your home country.",
  },
];

const methodCards: { title: string; items: string[] }[] = [
  {
    title: "Cost and commercial model",
    items: [
      "Platform or commission fees at realistic trading volume",
      "Apps, extensions and third-party tooling you will genuinely need",
      "Development and maintenance cost over a three-year horizon",
      "Payment costs and how they change as you grow",
    ],
  },
  {
    title: "Catalogue and merchandising",
    items: [
      "How variants, bundles and large catalogues are handled",
      "Control over collection, category and search behaviour",
      "Content and data requirements before you can trade well",
      "How much of the presentation you actually control",
    ],
  },
  {
    title: "Marketing and visibility",
    items: [
      "Organic visibility and how much technical control you get",
      "Advertising formats, targeting and reporting depth",
      "Customer data ownership and retention potential",
      "Promotion mechanics and how campaigns are run",
    ],
  },
  {
    title: "Operations and scale",
    items: [
      "Fulfilment options and what each one commits you to",
      "Integration with ERP, PIM, 3PL and finance systems",
      "Team skills required to run it without agency help",
      "Cost and difficulty of moving away later",
    ],
  },
];

const pathwaySteps: {
  num: string;
  label: string;
  title: string;
  href: string;
  body: string;
  linkText: string;
  linkHref: string;
}[] = [
  {
    num: "01",
    label: "STEP ONE",
    title: "Read the comparison",
    href: "/guides/comparisons/shopify-vs-woocommerce/",
    body: "Understand how the two options differ on cost, control, visibility and operational load before anyone quotes you anything.",
    linkText: "Start comparing →",
    linkHref: "/guides/comparisons/shopify-vs-woocommerce/",
  },
  {
    num: "02",
    label: "STEP TWO",
    title: "Read the platform page",
    href: "/platforms/",
    body: "Once you have narrowed it down, the platform and marketplace pages explain what running that system involves in practice.",
    linkText: "See all platforms →",
    linkHref: "/platforms/",
  },
  {
    num: "03",
    label: "STEP THREE",
    title: "Match it to a service",
    href: "/services/",
    body: "Management, SEO, paid media, CRO, retention and development are documented separately so you can scope only what you need.",
    linkText: "Browse services →",
    linkHref: "/services/",
  },
  {
    num: "04",
    label: "STEP FOUR",
    title: "Pressure-test the decision",
    href: "/ecommerce-audit/",
    body: "A free eCommerce audit reviews your store, channels and data, and tells you whether the platform is genuinely your constraint.",
    linkText: "Request an audit →",
    linkHref: "/ecommerce-audit/",
  },
];

const situationRows: { situation: string; cell: ReactNode }[] = [
  {
    situation: "Launching a first store and choosing a platform",
    cell: (
      <>
        Start with{" "}
        <Link href="/guides/comparisons/shopify-vs-woocommerce/">Shopify vs WooCommerce</Link>. It
        covers the two options most new merchants choose between and is explicit about the total
        cost of each over three years.
      </>
    ),
  },
  {
    situation: "Replatforming an existing store that has outgrown its build",
    cell: (
      <>
        Read the same comparison for the cost model, then the{" "}
        <Link href="/ecommerce-development/">eCommerce development</Link> page for how migrations
        are scoped and sequenced without losing organic visibility.
      </>
    ),
  },
  {
    situation: "Adding a first marketplace channel in the United States",
    cell: (
      <>
        Read{" "}
        <Link href="/guides/comparisons/amazon-vs-walmart-marketplace/">
          Amazon vs Walmart Marketplace
        </Link>
        , which compares demand, fee structures and the operational load each channel adds.
      </>
    ),
  },
  {
    situation: "Already selling on one marketplace and considering a second",
    cell: (
      <>
        The same comparison covers running both in parallel, and the{" "}
        <Link href="/marketplace-management-marketing/">marketplace management</Link> page explains
        how multi-channel accounts are run day to day.
      </>
    ),
  },
  {
    situation: "Expanding into a new country or region",
    cell: (
      <>
        Start with{" "}
        <Link href="/international-ecommerce-expansion/">
          international eCommerce expansion
        </Link>{" "}
        for market selection, then the relevant{" "}
        <Link href="/locations-we-serve/">market page</Link> for local channel and payment
        behaviour.
      </>
    ),
  },
  {
    situation: "Unsure whether the platform is actually the problem",
    cell: (
      <>
        It often is not. A{" "}
        <Link href="/ecommerce-audit/">free eCommerce audit</Link> will tell you whether your
        constraint is the platform, the traffic, the product pages or the retention programme.
      </>
    ),
  },
];

const serviceCards: { title: string; href: string; desc: string }[] = [
  {
    title: "eCommerce management",
    href: "/ecommerce-management/",
    desc: "Day-to-day ownership of the store: catalogue, merchandising, promotions, reporting and the operational rhythm behind them.",
  },
  {
    title: "eCommerce development",
    href: "/ecommerce-development/",
    desc: "Builds, replatforming and migrations, including the redirect and structure work that protects organic traffic through a move.",
  },
  {
    title: "Marketplace management",
    href: "/marketplace-management-marketing/",
    desc: "Listing, content, advertising and account health across Amazon, Walmart and the regional marketplaces that matter to you.",
  },
];

const faqs = [
  {
    q: "Are these comparisons independent, or do you favour one platform?",
    a: (
      <>
        We work across Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix, Squarespace,
        Amazon, Walmart and the regional marketplaces, and we are paid the same regardless of
        which one you choose. Where we hold a partner status, it is disclosed on the{" "}
        <Link href="/partners/">partners</Link> page. Our commercial interest is in the store
        working, not in the platform you land on.
      </>
    ),
  },
  {
    q: "How often are the comparisons updated?",
    a: "Each comparison carries a last-updated date at the top. Platform pricing, marketplace fees and feature sets change regularly, so we review each comparison at least twice a year and after any material pricing or policy change we see in client accounts.",
  },
  {
    q: "Do you always name a winner?",
    a: "We name a winner for each individual dimension, because that is where a real difference usually exists. On the overall decision we describe the type of business each option suits, since the honest answer for most pairs is that the right choice depends on catalogue size, team, budget and growth plans.",
  },
  {
    q: "Where do the figures in the comparisons come from?",
    a: "Fee structures and platform pricing come from the vendors public documentation at the time of writing. Anything described as typical or observed comes from accounts we run, and is labelled as such. We do not present our own engagement data as published industry benchmarks.",
  },
  {
    q: "Can you help me migrate if the comparison changes my mind?",
    a: (
      <>
        Yes. Replatforming is handled by the{" "}
        <Link href="/ecommerce-development/">eCommerce development</Link> team, and migrations are
        scoped with SEO involved from the start so that URL structure, redirects and category
        architecture are planned before anything is rebuilt.
      </>
    ),
  },
  {
    q: "Should I read a comparison or just book an audit?",
    a: (
      <>
        If you are choosing between two options, read the comparison first: it is free, it is
        faster, and it may tell you that you do not need us at all. If your store is already live
        and underperforming, an <Link href="/ecommerce-audit/">audit</Link> is the better starting
        point, because the platform is often not the real constraint.
      </>
    ),
  },
  {
    q: "Do you compare more than two options at a time?",
    a: "The head-to-head format is deliberate, because most real decisions come down to two finalists. Where a category has several credible options, such as marketplaces for a specific vertical, we publish a shortlist format instead and explain how the ranking was built.",
  },
  {
    q: "Can you compare two options that are not listed here?",
    a: (
      <>
        Yes. Tell us the two you are weighing up and the context, and we will give you a direct
        view on the <Link href="/contact/">contact</Link> page rather than waiting for the written
        comparison to be published.
      </>
    ),
  },
];

export default function GuidesComparisonsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="cmp-page cmp-hero" id="cmp-hero">
        <div className="container">
          <nav className="cmp-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>Comparisons</span>
          </nav>
          <div className="cmp-hero-row">
            <div className="cmp-hero-text">
              <p className="cmp-eyebrow">
                <i className="fa-solid fa-scale-balanced" aria-hidden="true" />
                <span>Comparison resources</span>
              </p>
              <h1>eCommerce Platform &amp; Marketplace Comparisons</h1>
              <p className="cmp-hero-intro">
                Choosing a store platform or a marketplace is a decision most brands make once and
                live with for years. These comparisons set the real options side by side, in the
                language of trading rather than feature lists, so you can see which one fits the
                business you actually run.
              </p>
              <CheckList
                tone="green"
                items={[
                  "Written from live client accounts, not vendor marketing pages",
                  "Every comparison ends with a decision, not a shrug",
                  "Each one routes you to the platform, marketplace or service page that follows",
                ]}
              />
              <div className="cmp-hero-btns">
                <Link href="/guides/comparisons/shopify-vs-woocommerce/" className="cmp-btn">
                  <i className="fa-solid fa-scale-balanced" aria-hidden="true" />
                  Shopify vs WooCommerce
                </Link>
                <Link href="/guides/comparisons/amazon-vs-walmart-marketplace/" className="cmp-btn">
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  Amazon vs Walmart
                </Link>
              </div>
            </div>
            <div className="cmp-hero-img-col">
              <Image
                src="/images/gdx-all.webp"
                alt="Comparing a printed report against a laptop"
                width={1792}
                height={1344}
                priority
              />
              <p className="cmp-caption-hero">
                Comparison work starts with your numbers, not a feature checklist.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to use them */}
      <section className="cmp-page section" id="cmp-how">
        <div className="container">
          <SectionHead
            eyebrow={{ text: "How to use them" }}
            h2="A comparison is a decision aid, not a sales page"
            lead="These pages exist to answer a question you are asking before you are ready to talk to anyone. They are deliberately written to be useful whether or not you ever become a client."
          />
          <div className="cmp-split">
            <div className="cmp-split-img">
              <Image
                src="/images/cmp-strategy.webp"
                alt="Planning board covered in notes during an eCommerce growth strategy session"
                width={1600}
                height={1067}
                loading="lazy"
              />
              <p className="cmp-caption">
                Comparison decisions are easier once the criteria are written down and weighted.
              </p>
            </div>
            <div className="cmp-split-text">
              <p>
                Most comparison content online is written by one of the two vendors, or by an
                affiliate paid on sign-ups. Ours is written by the people who run these stores and
                accounts day to day, which means it includes the parts that only show up in year
                two: what maintenance really costs, where the platform starts to fight you, and
                which decisions are expensive to reverse.
              </p>
              <CheckList
                tone="green"
                items={[
                  "We compare on trading outcomes: cost to run, speed to change, ability to scale",
                  "We name a winner for each dimension rather than declaring everything a tie",
                  "We say plainly when the honest answer is that either option would work",
                  "We flag the switching cost, because the cheapest platform is rarely the one you leave",
                  "We link on to the platform or marketplace page if you want the operational detail",
                ]}
              />
              <p>
                If you already know the platform and want help running it, the service pages are
                one click away throughout. If you are still deciding, stay here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Store platforms */}
      <section className="cmp-page section" id="cmp-platforms">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-screwdriver-wrench", text: "Store platforms" }}
            h2="eCommerce platform comparison"
            lead="An eCommerce platform comparison is really a question about operating cost: which system your storefront is built on decides how fast you can trade, what a change costs, and how much of your budget goes to development rather than growth."
          />
          <div className="cmp-grid">
            {platformCards.map((card) => (
              <CompareCard key={card.title} card={card} />
            ))}
          </div>
          <p className="cmp-note">
            Planned comparisons are listed so you can see what is coming. They are not linked
            until they are written.
          </p>
        </div>
      </section>

      {/* Marketplaces */}
      <section className="cmp-page section cmp-bg-soft" id="cmp-markets">
        <div className="container">
          <SectionHead
            eyebrow={{ text: "Marketplaces" }}
            h2="Marketplace comparisons"
            lead="Marketplace choice is a demand decision. The right answer depends on where your category already sells, what the fee structure does to your margin, and how much operational load you can absorb."
          />
          <div className="cmp-grid">
            {marketplaceCards.map((card) => (
              <CompareCard key={card.title} card={card} />
            ))}
          </div>
          <p className="cmp-note">
            Working on an expansion decision now? The{" "}
            <Link href="/international-ecommerce-expansion/">
              international eCommerce expansion
            </Link>{" "}
            page covers market selection in depth.
          </p>
        </div>
      </section>

      {/* Our method */}
      <section className="cmp-page section" id="cmp-method">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-diagram-project", text: "Our method" }}
            h2="What every comparison is judged on"
            lead="The same four lenses are applied to each pair, so two comparisons can be read against one another without recalibrating."
          />
          <div className="cmp-method-grid">
            {methodCards.map((card) => (
              <article className="cmp-method-card" key={card.title}>
                <h3>{card.title}</h3>
                <CheckList items={card.items} tone="blue" />
              </article>
            ))}
          </div>
          <p className="cmp-closing">
            Where a dimension does not apply to a given pair, we say so rather than inventing a
            difference.
          </p>
        </div>
      </section>

      {/* The pathway */}
      <section className="cmp-page section cmp-bg-soft" id="cmp-path">
        <div className="container">
          <SectionHead
            eyebrow={{ text: "The pathway" }}
            h2="From question to decision to delivery"
            lead="Each comparison is written as one step in a sequence. You are welcome to stop at any point in it."
          />
          <div className="cmp-path-grid">
            {pathwaySteps.map((step) => (
              <article className="cmp-step" key={step.num}>
                <div className="cmp-step-top">
                  <span className="cmp-step-num">{step.num}</span>
                  <span className="cmp-step-label">{step.label}</span>
                </div>
                <h3>
                  <Link href={step.href}>{step.title}</Link>
                </h3>
                <p>{step.body}</p>
                <p className="cmp-step-link">
                  <Link href={step.linkHref}>{step.linkText}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Where to start */}
      <section className="cmp-page section" id="cmp-situations">
        <div className="container">
          <SectionHead
            eyebrow={{ text: "Where to start" }}
            h2="Comparisons by business situation"
            lead="If you are not sure which comparison answers your question, start from the situation that sounds most like yours."
          />
          <div className="cmp-table">
            <div className="cmp-table-head">
              <h4>Your situation</h4>
              <h4>Where to start</h4>
            </div>
            {situationRows.map((row) => (
              <div className="cmp-table-row" key={row.situation}>
                <h4>{row.situation}</h4>
                <p>{row.cell}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="cmp-page section cmp-bg-soft cmp-services" id="cmp-services">
        <div className="container">
          <SectionHead
            eyebrow={{ text: "Once you have decided" }}
            h2="Services that follow the decision"
            lead="A comparison ends with a choice. These are the teams that make the choice work."
          />
          <div className="cmp-services-grid">
            {serviceCards.map((card) => (
              <article className="cmp-service-card" key={card.title}>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.desc}</p>
                <p className="cmp-service-link">
                  <Link href={card.href}>Read more &rarr;</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cmp-page section cmp-faq" id="cmp-faqs">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-circle-question", text: "Questions" }}
            h2="Comparison FAQs"
            lead="The questions we are asked most often when a brand is choosing between two options."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Final CTA */}
      <section className="cmp-page section final-cta-blue cmp-cta" id="cmp-cta">
        <div className="container">
          <h2>Still deciding between two options?</h2>
          <p>
            Tell us what you sell, where you sell it and what is not working. We will give you a
            direct answer on which option fits, including the answer that you should stay where you
            are.
          </p>
          <div className="cmp-cta-btns">
            <Link href="/ecommerce-audit/" className="cmp-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Get your free eCommerce audit
            </Link>
            <Link href="/contact/" className="cmp-btn-ghost">
              Talk to our team
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
