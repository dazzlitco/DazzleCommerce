import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Best eCommerce Platform for SEO: 6 Compared (2026)",
  description:
    "Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and headless compared on URL control, facets, speed and migration risk. Which fits your catalogue.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/guides/comparisons/best-ecommerce-platform-for-seo/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/comparisons/best-ecommerce-platform-for-seo/",
    siteName: "Dazzle Commerce",
    title: "Best eCommerce Platform for SEO: 6 Compared (2026)",
    description:
      "Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and headless compared on URL control, facets, speed and migration risk. Which fits your catalogue.",
    modifiedTime: "2026-10-26T06:58:34-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/ecs-measure.jpg",
        width: 1024,
        height: 658,
        alt: "Analytics dashboard open on a laptop showing organic landing page performance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best eCommerce Platform for SEO: 6 Compared (2026)",
    description:
      "Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and headless compared on URL control, facets, speed and migration risk. Which fits your catalogue.",
    images: [
      "https://dazzlecommerce.com/wp-content/uploads/2026/09/ecs-measure.jpg",
    ],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="cmpseo-section-head">
      <div className="cmpseo-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </div>
      <h2>{h2}</h2>
      {lead ? <p className="cmpseo-section-intro">{lead}</p> : null}
    </div>
  );
}

function DivTable({
  head,
  rows,
  note,
}: {
  head: [string, string, string];
  rows: [string, string, string][];
  note?: string;
}) {
  return (
    <div className="cmpseo-table-wrap">
      <div className="cmpseo-table">
        <div className="cmpseo-trow cmpseo-thead">
          <p>{head[0]}</p>
          <p>{head[1]}</p>
          <p>{head[2]}</p>
        </div>
        {rows.map(([a, b, c]) => (
          <div className="cmpseo-trow" key={a}>
            <p>{a}</p>
            <p>{b}</p>
            <p>{c}</p>
          </div>
        ))}
      </div>
      {note ? <p className="cmpseo-table-note">{note}</p> : null}
    </div>
  );
}

function IconList({ items }: { items: string[] }) {
  return (
    <ul className="cmpseo-icon-list">
      {items.map((item) => (
        <li key={item}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Edge({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="cmpseo-edge">
      <p className="cmpseo-edge-label">{label}</p>
      <p>{children}</p>
    </div>
  );
}

const matrixHead: [string, string, string] = [
  "SEO decision",
  "Most control",
  "Tightest ceiling",
];

const matrixRows: [string, string, string][] = [
  ["URL structure", "WooCommerce and Adobe Commerce: any structure you can justify", "Shopify: forced /products/ and /collections/ path prefixes"],
  ["Category and listing templates", "Adobe Commerce and BigCommerce: template-level control of listings", "Wix and Squarespace: very little template control at all"],
  ["Faceted navigation and indexation", "Adobe Commerce and WooCommerce: facets can be real, indexable URLs", "Shopify: filters are query strings you cannot promote to pages"],
  ["Core Web Vitals ceiling", "Shopify and BigCommerce: managed hosting and a CDN by default", "WooCommerce: only ever as fast as the host and the plugin stack"],
  ["Structured data", "WooCommerce and Adobe Commerce: emitted from templates you control", "Shopify and Wix: theme-dependent, usually needs an app"],
  ["International and hreflang", "Adobe Commerce and Shopify Markets: multi-store and multi-locale are native", "Squarespace: no serious multi-market model"],
  ["Content system", "WooCommerce: WordPress is still the strongest content system in commerce", "Shopify: the blog is workable, not a content platform"],
  ["Log files and crawl data", "Any self-hosted build: raw server logs, your own crawl rules", "Every hosted platform: no server log access, so crawl budget is guesswork"],
  ["Catalogue scale", "Adobe Commerce and BigCommerce: built for large, attribute-heavy catalogues", "Wix and Squarespace: strained well before a few thousand SKUs"],
  ["Migration risk", "WooCommerce and Adobe Commerce: you own the database and the URLs", "Shopify, Wix and Squarespace: content and templates do not travel with you"],
];

const tocEntries = [
  { num: "01", anchor: "#seo-shopify", title: "Shopify and Shopify Plus" },
  { num: "02", anchor: "#seo-woocommerce", title: "WooCommerce" },
  { num: "03", anchor: "#seo-bigcommerce", title: "BigCommerce" },
  { num: "04", anchor: "#seo-adobe", title: "Adobe Commerce (Magento)" },
  { num: "05", anchor: "#seo-wix-squarespace", title: "Wix and Squarespace" },
  { num: "06", anchor: "#seo-headless", title: "Headless and custom builds" },
  { num: "07", anchor: "#seo-decides", title: "The three things that actually decide it" },
  { num: "08", anchor: "#seo-migration", title: "Migration: what SEO costs when you move" },
];

const frameworkHead: [string, string, string] = [
  "If this is true of you",
  "How heavily to weight it",
  "Which way it points",
];

const frameworkRows: [string, string, string][] = [
  ["No developer, and no budget to retain one", "Decisive", "Shopify or BigCommerce"],
  ["Your top non-brand queries name two or more product attributes", "Decisive", "Adobe Commerce, BigCommerce or WooCommerce"],
  ["You need to be trading within a quarter", "High", "Shopify"],
  ["Content and editorial are central to how you acquire customers", "High", "WooCommerce"],
  ["You sell into several countries and languages", "High", "Adobe Commerce or Shopify Markets"],
  ["More than ten thousand SKUs with deep attribute sets", "High", "Adobe Commerce"],
  ["Fewer than a few hundred SKUs, mostly local demand", "Medium", "Wix, Squarespace or Shopify"],
  ["You expect to replatform again within two years", "Medium", "WooCommerce or Adobe Commerce"],
];

const faqs = [
  {
    q: "Which eCommerce platform is best for SEO?",
    a: "There is no single answer, which is why this page compares six rather than crowning one. If you need the shortest version: Adobe Commerce has the highest ceiling, WooCommerce has the best balance of control and cost, BigCommerce is the best hosted platform for category SEO, Shopify is the best choice for everyone who does not want to own infrastructure, and Wix or Squarespace are fine for a small catalogue. Which eCommerce platform is best for SEO in your case depends on whether your demand lives in filter combinations and who will own the technical work.",
  },
  {
    q: "Is Shopify bad for SEO?",
    a: "No. Shopify handles hosting, TLS, CDN and crawlable templates better than most self-managed stores ever achieve, and plenty of Shopify stores dominate competitive categories. What it is, is constrained: forced URL prefixes, filters that can only be query parameters, and no server logs. Those constraints cap a programme at the top end; they do not stop a store ranking.",
  },
  {
    q: "Is WordPress and WooCommerce really better for SEO?",
    a: "It has the higher ceiling, which is not the same thing. WordPress gives you any URL structure you want, indexable facets, template-level structured data and the strongest content system in commerce. It also gives you a performance floor set entirely by your host and plugin stack, and an unmanaged WooCommerce store loses to a well-run Shopify store every time. The control is worth having only if somebody is paid to use it.",
  },
  {
    q: "Does the platform matter more than the content?",
    a: "For most stores, yes — by a wide margin. In the audits we run, the constraint is almost always thin category copy, product pages that answer no questions, or internal linking that does not exist. Platform constraints become the binding limit only after that work is done, which for most brands is two or three years into a serious programme. Choosing a platform to fix a content problem is the most expensive mistake on this page.",
  },
  {
    q: "Which platform is fastest for Core Web Vitals?",
    a: "Shopify and BigCommerce are fast more reliably, because hosting, caching and the CDN are handled for you. A well-engineered headless build beats both. A well-built WooCommerce store on good hosting matches them; a typical WooCommerce store carrying a page builder and thirty plugins does not. Treat speed as a given on hosted platforms and as a build decision everywhere else.",
  },
  {
    q: "Can I build indexable filter pages on Shopify?",
    a: "Not properly. Shopify filters are query parameters, and you cannot promote a filter combination to an indexable, internally linked page with its own title and copy. Apps that claim to do this generally create collections manually, which works for a handful of combinations and does not scale. If attribute-combination demand is central to your catalogue, that is the clearest argument on this page for BigCommerce, Adobe Commerce or WooCommerce.",
  },
  {
    q: "Do you have a preference as an agency?",
    a: (
      <>
        No, and we run all of them. Our commercial interest is in the store performing, not
        in which platform it sits on. Where we hold partner status it is listed on the{" "}
        <Link href="/partners/">partners</Link> page, and it does not change what we
        recommend. The only platform we routinely argue against is the one a client has
        chosen for a catalogue it cannot carry.
      </>
    ),
  },
  {
    q: "Should I replatform to fix an SEO problem?",
    a: (
      <>
        Almost never. Replatforming puts every ranking you have at risk, costs months, and
        in most of the stores we review would not have addressed the actual constraint. Get
        a <Link href="/ecommerce-audit/">free eCommerce audit</Link> first: if the finding
        is thin category pages or missing internal linking, the platform was never the
        problem. If the finding genuinely is a platform ceiling, the audit gives you the
        redirect-map scope before you commit.
      </>
    ),
  },
];

const nextCards = [
  {
    num: "01",
    label: "IF YOU CHOSE SHOPIFY",
    title: "Shopify agency services",
    href: "/shopify-agency/",
    desc: "How we build, run and grow Shopify and Shopify Plus stores, including the collection-page and canonical work the platform makes permanent.",
    linkText: "See Shopify services →",
  },
  {
    num: "02",
    label: "IF YOU CHOSE WOOCOMMERCE",
    title: "WooCommerce agency services",
    href: "/woocommerce-agency/",
    desc: "Store management, performance, taxonomy design and facet governance for WooCommerce stores on WordPress.",
    linkText: "See WooCommerce services →",
  },
  {
    num: "03",
    label: "IF YOU CHOSE BIGCOMMERCE OR ADOBE COMMERCE",
    title: "BigCommerce & Adobe Commerce",
    href: "/bigcommerce-agency/",
    desc: "Facet governance, layered-navigation rules and category architecture on the two platforms built for attribute-heavy catalogues.",
    linkText: "See BigCommerce services →",
    linkText2: "· Adobe Commerce →",
    href2: "/adobe-commerce-agency/",
  },
  {
    num: "04",
    label: "IF YOU ARE STILL UNSURE",
    title: "Free eCommerce audit",
    href: "/ecommerce-audit/",
    desc: "We review your store, your query data and your catalogue, and tell you whether the platform is genuinely the constraint on organic growth. Usually it is not.",
    linkText: "Request an audit →",
  },
];

const serviceCards = [
  {
    icon: "fa-brands fa-shopify",
    title: "Shopify agency",
    href: "/shopify-agency/",
    desc: "Theme development, collection-page work, merchandising and growth for Shopify and Shopify Plus stores.",
  },
  {
    icon: "fa-brands fa-wordpress",
    title: "WooCommerce agency",
    href: "/woocommerce-agency/",
    desc: "Hosting, performance, taxonomy design, extension management and growth work for WooCommerce on WordPress.",
  },
  {
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    desc: "Category architecture, facet governance, product page content and the technical work that applies on any platform here.",
  },
];

const relatedCards = [
  {
    label: "GUIDE",
    title: "The Complete Guide to eCommerce SEO",
    href: "/guides/ecommerce-seo/",
    img: "/images/cmpseo-related-seo.webp",
    imgAlt: "Printed analytics sheets and a laptop used for an eCommerce SEO review",
    imgW: 2288,
    imgH: 1088,
    body: "The architecture decisions behind every row of the matrix above, including the facet and indexation work that decides most platform arguments.",
  },
  {
    label: "GUIDE",
    title: "The Complete Guide to Shopify SEO",
    href: "/guides/shopify-seo/",
    img: "/images/cmpseo-related-shopify.webp",
    imgAlt: "Store owner managing orders and product data for an online Shopify store",
    imgW: 2288,
    imgH: 1088,
    body: "What to do about the URL prefixes, filter parameters and duplicate collection paths described in the Shopify section.",
  },
  {
    label: "INSIGHT",
    title: "Why Most eCommerce Audits Find the Wrong Problem",
    href: "/blog/why-ecommerce-audits-find-the-wrong-problem/",
    img: "/images/ecommerce-audit-hero.webp",
    imgAlt: "Strategists reviewing charts and spreadsheets during an eCommerce audit",
    imgW: 1920,
    imgH: 1280,
    body: "How to work out whether the platform is genuinely your constraint, before you spend a replatforming budget finding out that it was not.",
  },
];

export default function BestEcommercePlatformForSeoPage() {
  return (
    <main>
      {/* Hero */}
      <section className="cmpseo-page cmpseo-hero" id="cmpseo-hero">
        <div className="container">
          <nav className="cmpseo-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/comparisons/">Comparisons</Link>
            <span aria-hidden="true">›</span>
            <span>Best eCommerce Platform for SEO</span>
          </nav>
          <div className="cmpseo-pills">
            <Link href="/guides/comparisons/" className="cmpseo-pill">
              Comparison
            </Link>
            <Link href="/platforms/" className="cmpseo-pill">
              Store platforms
            </Link>
          </div>
          <h1>Best eCommerce Platform for SEO: What Each One Lets You Control</h1>
          <p className="cmpseo-hero-intro">
            Searches for the best eCommerce for SEO assume a single answer exists. It does not.
            Every platform on this page can rank. They differ in how much of the work they let
            you do, and in exactly where they stop you. This comparison sets six platforms
            against the eight technical decisions that actually determine organic performance,
            so you can judge which eCommerce platform is best for SEO given the team, catalogue
            and timeline you actually have.
          </p>
          <div className="cmpseo-meta">
            <div className="cmpseo-meta-item">
              <p className="cmpseo-meta-label">PLATFORMS COMPARED</p>
              <p className="cmpseo-meta-value">6 platforms, 8 factors</p>
            </div>
            <div className="cmpseo-meta-item">
              <p className="cmpseo-meta-label">READING TIME</p>
              <p className="cmpseo-meta-value">14 min read</p>
            </div>
            <div className="cmpseo-meta-item">
              <p className="cmpseo-meta-label">LAST UPDATED</p>
              <p className="cmpseo-meta-value">October 2026</p>
            </div>
            <div className="cmpseo-meta-item">
              <p className="cmpseo-meta-label">WRITTEN FOR</p>
              <p className="cmpseo-meta-value">Founders &amp; SEO leads</p>
            </div>
          </div>
          <div className="cmpseo-hero-btns">
            <Link href="#cmpseo-verdict" className="cmpseo-btn-blue">
              <i className="fa-solid fa-scale-balanced" aria-hidden="true" />
              Jump to the short answer
            </Link>
            <Link href="#cmpseo-matrix" className="cmpseo-btn-white">
              See the control matrix
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="cmpseo-hero-img">
            <Image
              src="/images/ecs-measure.webp"
              alt="Analytics dashboard open on a laptop showing organic landing page performance"
              width={1536}
              height={1024}
              priority
            />
          </div>
          <p className="cmpseo-caption">
            The platform does not rank your store. It decides how much of the ranking work you
            are allowed to do.
          </p>
        </div>
      </section>

      {/* Short answer */}
      <section className="cmpseo-page section cmpseo-sa" id="cmpseo-verdict">
        <div className="container">
          <p className="cmpseo-eyebrow-plain">THE SHORT ANSWER</p>
          <h2>There is no single best SEO eCommerce platform. There is a best one for the ceiling you keep hitting.</h2>
          <p className="cmpseo-sa-intro">
            Two questions decide this, and neither of them is about features. First: does
            organic search carry your acquisition, or merely support it? Second: who will own
            the technical work — an in-house developer, a retained agency, or nobody? Answer
            those two honestly and the shortlist usually has one or two names on it. Almost
            every brand we audit recognises itself in one of the lists below inside a minute.
          </p>
          <div className="cmpseo-sa-grid">
            <div className="cmpseo-sa-card">
              <div className="cmpseo-sa-card-head">
                <h3>Pick for control if</h3>
                <span className="cmpseo-chip cmpseo-chip-green">Highest ceiling</span>
              </div>
              <p className="cmpseo-sa-card-intro">
                You want to own URL structure, templates, crawl rules and hosting — and you
                have, or will buy, the capacity to look after them properly.
              </p>
              <IconList
                items={[
                  "Organic search is your largest or fastest-growing acquisition channel",
                  "Faceted navigation is a real part of how customers browse your catalogue",
                  "You need URL structures that match how your market actually searches",
                  "You publish enough content that the CMS matters as much as the cart",
                  "You want server logs, full template access and no forced path prefixes",
                  "You have an in-house developer or a retained agency who owns performance",
                ]}
              />
              <p className="cmpseo-sa-link">
                <Link href="/woocommerce-agency/">How we run WooCommerce stores →</Link>
              </p>
            </div>
            <div className="cmpseo-sa-card">
              <div className="cmpseo-sa-card-head">
                <h3>Pick for speed if</h3>
                <span className="cmpseo-chip cmpseo-chip-purple">Least overhead</span>
              </div>
              <p className="cmpseo-sa-card-intro">
                You want the platform to be a solved problem, and you would rather spend the
                budget on category and content work than on infrastructure.
              </p>
              <IconList
                items={[
                  "You have no in-house developer and no plan to hire one",
                  "Your catalogue is straightforward: products, variants, a handful of bundles",
                  "You need to launch or replatform in weeks rather than months",
                  "Core Web Vitals matter to you but nobody internally wants to own them",
                  "Paid media and marketplaces carry as much weight as organic search",
                  "You would rather accept fixed URL prefixes than manage a server",
                ]}
              />
              <p className="cmpseo-sa-link">
                <Link href="/shopify-agency/">How we run Shopify stores →</Link>
              </p>
            </div>
          </div>
          <p className="cmpseo-sa-close">
            If both lists sound like you, the tie-breaker is almost always faceted navigation.
            Read the BigCommerce and Adobe Commerce sections before you decide.
          </p>
        </div>
      </section>

      {/* Control matrix */}
      <section className="cmpseo-page section cmpseo-matrix" id="cmpseo-matrix">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Control matrix" }}
            h2="Every SEO decision, and which platform lets you make it"
            lead={
              <>
                Eight technical decisions that determine organic performance on a store, with the
                platform that gives you the most room on each and the one that constrains you
                most. There is no best eCommerce SEO platform in the abstract — the best SEO
                eCommerce platform is the one whose constraints you can live with for the next
                three years. Every row is argued in full in the platform sections below.
              </>
            }
          />
          <DivTable
            head={matrixHead}
            rows={matrixRows}
            note="Summary only, and deliberately blunt. Every row has a workaround on every platform; the question is what the workaround costs and who has to maintain it."
          />
        </div>
      </section>

      {/* Platforms wrapper: TOC + six platform sections */}
      <section className="cmpseo-page section cmpseo-platforms" id="cmpseo-platforms">
        <div className="container">
          <div className="cmpseo-platforms-row">
            <div className="cmpseo-toc-col">
              <div className="cmpseo-toc">
                <p className="cmpseo-toc-label">IN THIS COMPARISON</p>
                <ol className="cmpseo-toc-list">
                  {tocEntries.map((entry) => (
                    <li key={entry.anchor}>
                      <span className="cmpseo-toc-num">{entry.num}</span>
                      <Link href={entry.anchor}>{entry.title}</Link>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="cmpseo-content-col">
              {/* 01 Shopify */}
              <article className="cmpseo-platform" id="seo-shopify">
                <p className="cmpseo-platform-eyebrow">
                  <span>PLATFORM 01</span>
                  <span className="cmpseo-platform-time">3 min</span>
                </p>
                <h2>Shopify and Shopify Plus</h2>
                <p className="cmpseo-platform-intro">
                  Shopify is the easiest platform on which to do competent SEO and one of the
                  hardest on which to do exceptional SEO. Everything technical that most stores
                  get wrong — hosting, TLS, CDN, mobile rendering, crawlable templates — is
                  handled before you log in. Everything that separates a good organic programme
                  from a great one is behind a wall you cannot move.
                </p>
                <div className="cmpseo-fig">
                  <Image
                    src="/images/cmpseo-shopify.webp"
                    alt="Shopper browsing a collection grid on an online store using a laptop"
                    width={2288}
                    height={1088}
                    loading="lazy"
                  />
                  <p className="cmpseo-caption">
                    Shopify removes the technical floor and installs a technical ceiling. For most
                    stores the floor matters more.
                  </p>
                </div>
                <div className="cmpseo-cols">
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-blue">What Shopify gives you</h3>
                    <IconList
                      items={[
                        "Fast managed hosting and a global CDN, so Core Web Vitals start from a good place",
                        "Clean, crawlable templates out of the box with no indexation accidents",
                        "Collection pages that can carry real commercial demand once you write them properly",
                        "Shopify Markets handles multi-currency, multi-language and hreflang natively",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Worth knowing:</strong> most Shopify stores that underperform in
                      organic search are losing on thin collection copy and unmanaged variant
                      pages, not on anything the platform did.
                    </p>
                  </div>
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-purple">Where Shopify stops you</h3>
                    <IconList
                      items={[
                        "Forced /products/ and /collections/ path prefixes you cannot remove",
                        "Filters are query parameters: you cannot promote a facet combination to an indexable page",
                        "Every product is reachable from more than one collection, so canonical discipline is permanent work",
                        "No server log access, so crawl-budget decisions are inference rather than evidence",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Watch out:</strong> if your category demand genuinely lives in
                      filter combinations — size, colour, material, fit — this is the constraint
                      that will cap the programme, and no app removes it.
                    </p>
                  </div>
                </div>
                <DivTable
                  head={["SEO lever", "Shopify", "Shopify Plus"]}
                  rows={[
                    ["URL structure", "Forced /products/ and /collections/ prefixes", "Identical — Plus changes nothing here"],
                    ["Faceted navigation", "Query parameters only, never indexable pages", "The same, unless you rebuild the front end headless"],
                    ["Structured data", "Theme-dependent, usually patched with an app", "Custom theme work makes it reliable and auditable"],
                    ["International and hreflang", "Shopify Markets handles currency, language and hreflang", "Markets, plus separate stores per region where that is cleaner"],
                    ["Template access", "Liquid themes, with no server layer beneath them", "Liquid plus checkout extensibility and scripts"],
                    ["Server logs", "None", "None"],
                  ]}
                  note="What the upgrade changes, and what it does not. Plus buys checkout control, support and scale headroom — it does not buy URL control."
                />
                <Edge label="THE EDGE — SHOPIFY ON FLOOR, NOT CEILING">
                  If organic search supports your acquisition rather than carrying it, Shopify is
                  almost certainly the right answer and the constraints above will never bind.
                  If organic search is the channel the business depends on, and your demand sits
                  in filter combinations, read the Adobe Commerce and BigCommerce sections
                  before committing.
                </Edge>
              </article>
              <hr className="cmpseo-divider" />

              {/* 02 WooCommerce */}
              <article className="cmpseo-platform" id="seo-woocommerce">
                <p className="cmpseo-platform-eyebrow">
                  <span>PLATFORM 02</span>
                  <span className="cmpseo-platform-time">2 min</span>
                </p>
                <h2>WooCommerce</h2>
                <p className="cmpseo-platform-intro">
                  WooCommerce has the highest SEO ceiling of any mainstream platform and the
                  least protection against your own mistakes. Everything the other platforms
                  withhold is available here: URL structure, taxonomy design, indexable facets,
                  template-level structured data, server logs. All of it is also yours to
                  maintain, and the usual reason a WooCommerce store underperforms is that
                  nobody was resourced to do that.
                </p>
                <div className="cmpseo-fig">
                  <Image
                    src="/images/ecs-technical.webp"
                    alt="Laptop showing code and a crawl data dashboard during a WooCommerce technical SEO review"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <p className="cmpseo-caption">
                    The highest ceiling in commerce SEO, and the only platform where the floor is
                    also your problem.
                  </p>
                </div>
                <div className="cmpseo-cols">
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-blue">What WooCommerce gives you</h3>
                    <IconList
                      items={[
                        "Any URL structure you can justify, including a flat taxonomy with no forced prefixes",
                        "Facet combinations can be promoted to real, indexable, internally linked pages",
                        "WordPress remains the strongest content system in commerce, which matters for topical depth",
                        "Server logs, full template control and mature SEO plugins that expose everything",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Worth knowing:</strong> the control is only an advantage if
                      somebody is using it. An unmanaged WooCommerce store will lose to a
                      well-run Shopify store every time.
                    </p>
                  </div>
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-purple">Where WooCommerce stops you</h3>
                    <IconList
                      items={[
                        "Core Web Vitals are only ever as good as your host and your plugin stack",
                        "Indexable facets are the fastest way to generate millions of near-duplicate URLs",
                        "WordPress core, WooCommerce and every plugin need updating, and conflicts break pages",
                        "Large, attribute-heavy catalogues need real engineering before they perform",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Watch out:</strong> plugin conflicts after an update are the most
                      common cause of unplanned WooCommerce downtime we see, and downtime during
                      a crawl is expensive.
                    </p>
                  </div>
                </div>
                <Edge label="THE EDGE — WOOCOMMERCE ON CEILING">
                  If organic search is the channel the business is built on, and you have
                  reliable technical ownership in-house or contracted, WooCommerce gives an
                  experienced team more to work with than anything else at this price. Without
                  that ownership it is the riskiest choice on the page.
                </Edge>
              </article>
              <hr className="cmpseo-divider" />

              {/* 03 BigCommerce */}
              <article className="cmpseo-platform" id="seo-bigcommerce">
                <p className="cmpseo-platform-eyebrow">
                  <span>PLATFORM 03</span>
                  <span className="cmpseo-platform-time">2 min</span>
                </p>
                <h2>BigCommerce</h2>
                <p className="cmpseo-platform-intro">
                  BigCommerce is the hosted platform that behaves most like a self-hosted one. It
                  is the only major SaaS option that lets you change URL structure and build
                  indexable faceted pages, which makes it the pragmatic answer for a brand that
                  needs real category SEO without taking on servers.
                </p>
                <div className="cmpseo-fig">
                  <Image
                    src="/images/ecs-hero.webp"
                    alt="Shopper browsing an online store category page on a laptop"
                    width={1792}
                    height={1120}
                    loading="lazy"
                  />
                  <p className="cmpseo-caption">
                    The compromise candidate: hosted convenience with most of the technical
                    surface still exposed.
                  </p>
                </div>
                <div className="cmpseo-cols">
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-blue">What BigCommerce gives you</h3>
                    <IconList
                      items={[
                        "Editable URL structure, including removing category path prefixes",
                        "Faceted search can produce crawlable, indexable, canonical-controlled URLs",
                        "Handles large, attribute-heavy catalogues without extra engineering",
                        "Managed hosting and CDN, so the performance floor is close to Shopify",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Worth knowing:</strong> this is the single most under-considered
                      platform in SEO-led platform decisions, largely because its market share
                      makes it invisible in comparison articles.
                    </p>
                  </div>
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-purple">Where BigCommerce stops you</h3>
                    <IconList
                      items={[
                        "A much smaller app and agency ecosystem than Shopify or WordPress",
                        "The content side is weak: the blog is an afterthought, not a publishing system",
                        "No server log access, so crawl-budget work is still inference",
                        "Theme and template work needs a developer who already knows Stencil",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Watch out:</strong> indexable facets are a loaded gun on any
                      platform. The ability to create them is only an advantage if somebody
                      decides, facet by facet, which ones represent real demand.
                    </p>
                  </div>
                </div>
                <Edge label="THE EDGE — BIGCOMMERCE ON FACETS">
                  If your category demand lives in filter combinations but you have no appetite
                  for managing infrastructure, BigCommerce is the only hosted platform that
                  solves both problems at once. Weigh that against a thinner ecosystem and a
                  weaker content system.
                </Edge>
              </article>
              <hr className="cmpseo-divider" />

              {/* 04 Adobe Commerce */}
              <article className="cmpseo-platform" id="seo-adobe">
                <p className="cmpseo-platform-eyebrow">
                  <span>PLATFORM 04</span>
                  <span className="cmpseo-platform-time">3 min</span>
                </p>
                <h2>Adobe Commerce (Magento)</h2>
                <p className="cmpseo-platform-intro">
                  Adobe Commerce has the highest technical ceiling in this comparison and the
                  highest cost of entry. It was built for catalogues with thousands of SKUs, deep
                  attribute sets and several markets, and its layered navigation was designed to
                  produce indexable category pages rather than query strings. Almost nothing
                  about it is appropriate for a small store.
                </p>
                <div className="cmpseo-fig">
                  <Image
                    src="/images/gdx-feed.webp"
                    alt="Flat lay of consumer products and packaging representing an eCommerce product catalogue"
                    width={1408}
                    height={938}
                    loading="lazy"
                  />
                  <p className="cmpseo-caption">
                    The right answer for large catalogues and several markets. Overkill, and
                    expensive, for anything else.
                  </p>
                </div>
                <div className="cmpseo-cols">
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-blue">What Adobe Commerce gives you</h3>
                    <IconList
                      items={[
                        "Layered navigation designed from the start to produce indexable category URLs",
                        "Full URL rewrite control, including a managed rewrite table for migrations",
                        "Native multi-store, multi-locale and multi-currency, so hreflang is structural",
                        "Attribute-driven category pages that scale to very large catalogues",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Worth knowing:</strong> the rewrite table is the reason large
                      replatforms to Adobe Commerce lose less organic traffic than equivalent
                      moves to hosted platforms.
                    </p>
                  </div>
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-purple">Where Adobe Commerce stops you</h3>
                    <IconList
                      items={[
                        "Total cost of ownership is several times any other platform on this page",
                        "Core Web Vitals need deliberate engineering: caching, image handling, a fast front end",
                        "Layered navigation generates near-infinite URL space unless it is governed per attribute",
                        "You need developers who know Magento specifically, and they are scarce and expensive",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Watch out:</strong> an ungoverned layered navigation is the
                      largest crawl-waste problem we encounter anywhere. The platform will
                      happily generate hundreds of thousands of filter URLs and index every one.
                    </p>
                  </div>
                </div>
                <div className="cmpseo-info">
                  <p className="cmpseo-info-label">WORTH KNOWING</p>
                  <p>
                    Platform choice is rarely the reason a store does not rank. Thin category
                    pages, weak product content and no internal linking are. Our{" "}
                    <Link href="/guides/ecommerce-seo/">complete guide to eCommerce SEO</Link>{" "}
                    works through the architecture decisions in detail, and the{" "}
                    <Link href="/guides/shopify-seo/">Shopify SEO guide</Link> covers the
                    constrained case specifically.
                  </p>
                </div>
                <Edge label="THE EDGE — ADOBE COMMERCE ON CEILING">
                  Above roughly ten thousand SKUs, several markets, or genuine B2B pricing
                  complexity, this is the platform that stops fighting you. Below that, you are
                  paying for a ceiling you will never reach.
                </Edge>
              </article>
              <hr className="cmpseo-divider" />

              {/* 05 Wix and Squarespace */}
              <article className="cmpseo-platform" id="seo-wix-squarespace">
                <p className="cmpseo-platform-eyebrow">
                  <span>PLATFORM 05</span>
                  <span className="cmpseo-platform-time">2 min</span>
                </p>
                <h2>Wix and Squarespace</h2>
                <p className="cmpseo-platform-intro">
                  Both have improved substantially and both are now technically sound for a small
                  store: fast hosting, clean markup, valid sitemaps, editable titles and meta
                  descriptions. Neither is built for a catalogue, and that is the constraint
                  that matters. If organic search is meant to carry growth, you will outgrow
                  them.
                </p>
                <div className="cmpseo-fig">
                  <Image
                    src="/images/grw-stage.webp"
                    alt="Two founders planning a store launch at a table with a laptop and shipping boxes"
                    width={1920}
                    height={1280}
                    loading="lazy"
                  />
                  <p className="cmpseo-caption">
                    Fine for a small store that needs to be found. Not a platform for a
                    catalogue SEO programme.
                  </p>
                </div>
                <div className="cmpseo-cols">
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-blue">What they give you</h3>
                    <IconList
                      items={[
                        "Genuinely fast managed hosting with no configuration required",
                        "Editable titles, meta descriptions, alt text, sitemaps and redirects",
                        "Clean enough markup and defaults that nothing is actively broken",
                        "A non-technical team can publish and optimise pages unaided",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Worth knowing:</strong> for a store with fifty products and local
                      demand, either platform will do everything that actually moves rankings.
                      The objection is scale, not competence.
                    </p>
                  </div>
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-purple">Where they stop you</h3>
                    <IconList
                      items={[
                        "Almost no control over category templates or listing-page structure",
                        "No indexable facets, and limited control over pagination behaviour",
                        "Squarespace has no serious multi-market or hreflang model at all",
                        "Both strain well before a few thousand SKUs, in the admin as much as the front end",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Watch out:</strong> the migration off either platform is the
                      expensive part. Content and templates do not travel, so plan the URL map
                      before you build, not after.
                    </p>
                  </div>
                </div>
                <Edge label="THE EDGE — NEITHER, ABOVE A FEW HUNDRED SKUS">
                  Choose either for a small catalogue and accept that the platform will be the
                  growth constraint eventually. If you already know organic search has to carry
                  acquisition, start somewhere else and save yourself the replatform. We run
                  both — see <Link href="/wix-agency/">Wix</Link> and{" "}
                  <Link href="/squarespace-agency/">Squarespace</Link> services.
                </Edge>
              </article>
              <hr className="cmpseo-divider" />

              {/* 06 Headless */}
              <article className="cmpseo-platform" id="seo-headless">
                <p className="cmpseo-platform-eyebrow">
                  <span>PLATFORM 06</span>
                  <span className="cmpseo-platform-time">2 min</span>
                </p>
                <h2>Headless and custom builds</h2>
                <p className="cmpseo-platform-intro">
                  Going headless removes every constraint on this page and replaces them with one
                  much larger one: everything search engines need, you now have to build and
                  keep building. Rendering, routing, canonical logic, sitemaps, pagination,
                  hreflang and structured data all become your code. Done well it is the
                  best-performing option available. Done at the wrong moment it is the most
                  common cause of catastrophic organic loss we are asked to repair.
                </p>
                <div className="cmpseo-fig">
                  <Image
                    src="/images/cmpseo-headless.webp"
                    alt="HTML and CSS theme code on screen during a Shopify technical SEO review"
                    width={1920}
                    height={1280}
                    loading="lazy"
                  />
                  <p className="cmpseo-caption">
                    No ceiling, no floor, and no safety net. The right answer far less often than
                    it is chosen.
                  </p>
                </div>
                <div className="cmpseo-cols">
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-blue">What headless gives you</h3>
                    <IconList
                      items={[
                        "Complete control of rendering, routing and every URL on the site",
                        "The best achievable Core Web Vitals, because nothing is inherited",
                        "Any taxonomy and facet model you can design, with no platform opinion",
                        "You keep the commerce backend you already have while changing the front end",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Worth knowing:</strong> the performance gain is real but smaller
                      than usually claimed. A well-built Shopify theme beats a mediocre headless
                      build comfortably.
                    </p>
                  </div>
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-purple">Where headless stops you</h3>
                    <IconList
                      items={[
                        "Client-side rendering mistakes make pages invisible, and the failure is silent",
                        "Canonical tags, sitemaps, pagination and hreflang are now your code to maintain",
                        "Every CMS and backend change risks breaking rendering somewhere unrelated",
                        "The engineering cost is permanent, not a one-off build cost",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Watch out:</strong> do not go headless to fix an SEO problem. Fix
                      the category architecture and the content first; if the platform is still
                      the constraint after that, the case is real.
                    </p>
                  </div>
                </div>
                <p className="cmpseo-callout">
                  If you are considering headless because the current store is slow, that is a
                  measurement question before it is an architecture question.
                </p>
                <p className="cmpseo-headless-btn">
                  <Link href="/ecommerce-development/" className="cmpseo-btn-white">
                    See our development service
                  </Link>
                </p>
                <Edge label="THE EDGE — ONLY WITH PERMANENT ENGINEERING">
                  Headless is right when you have a standing engineering team, a catalogue large
                  enough that template control pays for itself, and an SEO lead involved in the
                  architecture from the first sprint. Two of the three is not enough.
                </Edge>
              </article>

              {/* Decides */}
              <article className="cmpseo-platform" id="seo-decides">
                <p className="cmpseo-platform-eyebrow">
                  <span>WHAT DECIDES IT</span>
                  <span className="cmpseo-platform-time">2 min</span>
                </p>
                <h2>The three things that actually decide it</h2>
                <p className="cmpseo-platform-intro">
                  Feature comparisons are the least useful way to make this decision, because
                  every platform can be made to do almost anything with enough money. Three
                  questions do the real work, and they are about your business rather than the
                  software.
                </p>
                <div className="cmpseo-fig">
                  <Image
                    src="/images/cmpseo-decides.webp"
                    alt="Laptop showing a search engine results page used to research category page demand"
                    width={2288}
                    height={1088}
                    loading="lazy"
                  />
                  <p className="cmpseo-caption">
                    Answer these three honestly and the shortlist usually has one name on it.
                  </p>
                </div>
                <div className="cmpseo-decides-grid">
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-blue">Does your demand live in facets?</h3>
                    <IconList
                      items={[
                        "Look at your own search data: are people searching attribute combinations?",
                        "If yes, you need indexable facets — Adobe Commerce, BigCommerce or WooCommerce",
                        "If no, fixed URL patterns cost you nothing and Shopify is the easier life",
                        "This single question eliminates half the shortlist for most brands",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>How to check:</strong> pull your top 200 non-brand queries. If
                      most of them name two or more attributes, the facet question is decisive.
                    </p>
                  </div>
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-purple">Who owns the technical work?</h3>
                    <IconList
                      items={[
                        "Name the person. If you cannot, choose a hosted platform",
                        "An agency retainer counts, but only if performance work is in scope",
                        "Control you cannot exercise is not an advantage, it is a liability",
                        "This is the question most often answered optimistically, and then regretted",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>How to check:</strong> ask who fixed the last Core Web Vitals
                      regression, and when. If nobody can answer, the maintenance question is
                      already settled.
                    </p>
                  </div>
                  <Edge label="AND THE THIRD: HOW BIG IS THE CATALOGUE, REALLY?">
                    Under a few hundred SKUs, almost any platform will do and the decision barely
                    matters. Between a few hundred and a few thousand, the facet question
                    decides it. Above ten thousand SKUs with deep attributes or several markets,
                    Adobe Commerce stops being expensive and starts being the only sensible
                    option. Count your real SKUs, including variants, before you weigh anything
                    else on this page.
                  </Edge>
                </div>
              </article>
              <hr className="cmpseo-divider" />

              {/* Migration */}
              <article className="cmpseo-platform" id="seo-migration">
                <p className="cmpseo-platform-eyebrow">
                  <span>MIGRATION</span>
                  <span className="cmpseo-platform-time">2 min</span>
                </p>
                <h2>Migration: what SEO costs when you move</h2>
                <p className="cmpseo-platform-intro">
                  Almost nobody weighs this when choosing, and almost everybody regrets that
                  later. Every replatform puts organic traffic at risk, and the size of the risk
                  is set by how much of the old URL structure you can carry across. That is a
                  platform property, not a project-management one.
                </p>
                <div className="cmpseo-fig">
                  <Image
                    src="/images/gdx-all.webp"
                    alt="Comparing a printed report against a laptop"
                    width={1792}
                    height={1344}
                    loading="lazy"
                  />
                  <p className="cmpseo-caption">
                    The cost of leaving a platform is part of the cost of choosing it.
                  </p>
                </div>
                <div className="cmpseo-cols">
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-blue">What survives a move</h3>
                    <IconList
                      items={[
                        "Products, customers and orders export cleanly from every platform here",
                        "URL structure survives if the destination lets you reproduce it — WooCommerce and Adobe Commerce do",
                        "Content and internal linking survive a WordPress-to-WordPress move almost intact",
                        "Accumulated links survive if, and only if, the redirect map is complete before launch",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Worth knowing:</strong> moving onto Shopify means accepting its
                      path prefixes, so every category and product URL changes. That is a
                      one-off, survivable cost if it is planned; it is a disaster if it is
                      discovered at launch.
                    </p>
                  </div>
                  <div className="cmpseo-col-card">
                    <h3 className="cmpseo-col-purple">What does not</h3>
                    <IconList
                      items={[
                        "Themes, templates and app-driven functionality never travel between platforms",
                        "Metafield and custom-field structures have to be rebuilt and remapped",
                        "Filter and facet URLs usually cannot be reproduced on a more constrained platform",
                        "Undocumented custom work is its own form of lock-in, whoever owns the database",
                      ]}
                    />
                    <p className="cmpseo-callout">
                      <strong>Watch out:</strong> the single most expensive migration mistake is
                      launching before the redirect map is signed off. Build the map from a
                      crawl of the live site plus twelve months of Search Console data, not from
                      the sitemap.
                    </p>
                  </div>
                </div>
                <Edge label="KEEP THE DECISION REVERSIBLE">
                  Whichever platform you choose, do three things from day one: keep a current
                  data export, keep the URL structure documented, and keep a written record of
                  every piece of custom work. It costs almost nothing now and it is the
                  difference between a replatform being a project and being a crisis. Our{" "}
                  <Link href="/ecommerce-development/">development team</Link> scopes migrations
                  with SEO in the room from the first session.
                </Edge>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Decision framework */}
      <section className="cmpseo-page section cmpseo-framework" id="cmpseo-score">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-scale-balanced", text: "Decision framework" }}
            h2="Weight the factors that apply to you"
            lead={
              <>
                Rather than scoring features, score the facts about your own business that make
                one platform cheap and another expensive. If a row marked decisive applies to
                you, it usually settles the question on its own.
              </>
            }
          />
          <DivTable
            head={frameworkHead}
            rows={frameworkRows}
            note="A framework, not a scoring formula. Two brands with identical answers can still reasonably choose differently, usually because of who is available to do the work."
          />
          <div className="cmpseo-fw-grid">
            <div className="cmpseo-fw-card">
              <div className="cmpseo-fw-icon">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
              </div>
              <h3>Score the decisive rows first</h3>
              <p>
                The two decisive rows — technical ownership and whether demand lives in facets —
                settle most decisions on their own. Work down from there rather than totalling
                every row equally.
              </p>
            </div>
            <div className="cmpseo-fw-card">
              <div className="cmpseo-fw-icon">
                <i className="fa-solid fa-scale-unbalanced" aria-hidden="true" />
              </div>
              <h3>Break ties on maintenance</h3>
              <p>
                When two platforms come out level, choose the one whose ongoing work you can
                genuinely resource. That is the assumption most likely to be wrong a year from
                now.
              </p>
            </div>
            <div className="cmpseo-fw-card">
              <div className="cmpseo-fw-icon">
                <i className="fa-solid fa-rotate-left" aria-hidden="true" />
              </div>
              <h3>Plan the exit at the start</h3>
              <p>
                Document the URL structure, keep a current data export and write down every
                piece of custom work. It costs almost nothing now and makes a future move
                survivable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Next steps */}
      <section className="cmpseo-page section cmpseo-next" id="cmpseo-path">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Next steps" }}
            h2="Where to go once you have decided"
            lead={
              <>
                Each of these pages assumes the platform decision is made and you want to know
                what running organic search on it involves.
              </>
            }
          />
          <div className="cmpseo-next-grid">
            {nextCards.map((card) => (
              <div className="cmpseo-next-card" key={card.num}>
                <p className="cmpseo-next-num">{card.num}</p>
                <p className="cmpseo-next-label">{card.label}</p>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p className="cmpseo-next-desc">{card.desc}</p>
                <p className="cmpseo-next-link">
                  <Link href={card.href}>{card.linkText}</Link>
                  {card.linkText2 ? (
                    <>
                      {" "}
                      <Link href={card.href2}>{card.linkText2}</Link>
                    </>
                  ) : null}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cmpseo-page section cmpseo-faq" id="cmpseo-faqs">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-circle-question", text: "Questions" }}
            h2="Best eCommerce platform for SEO: FAQs"
            lead={
              <>
                What brands ask us once they have read the matrix and want the short version.
              </>
            }
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Related services */}
      <section className="cmpseo-page section cmpseo-services" id="cmpseo-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-signs-post", text: "Related services" }}
            h2="The teams behind whichever choice you make"
            lead={
              <>
                Whichever platform you land on, these are the services that decide whether it
                performs in organic search.
              </>
            }
          />
          <div className="cmpseo-services-grid">
            {serviceCards.map((card) => (
              <div className="cmpseo-service-card" key={card.title}>
                <div className="cmpseo-service-icon">
                  <i className={card.icon} aria-hidden="true" />
                </div>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.desc}</p>
                <p className="cmpseo-service-link">
                  <Link href={card.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="cmpseo-page section cmpseo-related" id="cmpseo-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides and comparisons"
            lead={
              <>
                Where to go next, depending on whether the platform decision is made or still
                open.
              </>
            }
          />
          <div className="cmpseo-related-grid">
            {relatedCards.map((card) => (
              <article className="cmpseo-related-card" key={card.title}>
                <Link href={card.href} className="cmpseo-related-img">
                  <Image
                    src={card.img}
                    alt={card.imgAlt}
                    width={card.imgW}
                    height={card.imgH}
                    loading="lazy"
                  />
                </Link>
                <div className="cmpseo-related-body">
                  <p className="cmpseo-related-label">{card.label}</p>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                  <p className="cmpseo-related-intro">{card.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="cmpseo-related-all">
            <Link href="/guides/" className="cmpseo-btn-white">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cmpseo-page section cmpseo-cta final-cta-blue" id="cmpseo-cta">
        <div className="container">
          <h2>Not sure the platform is the problem?</h2>
          <p>
            Most stores we review are held back by thin category pages, product content that
            answers nothing, or internal linking that was never built — not by the platform
            underneath. A free audit will tell you which, before you spend a replatforming
            budget finding out.
          </p>
          <div className="cmpseo-cta-btns">
            <Link href="/ecommerce-audit/" className="cmpseo-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Get your free eCommerce audit
            </Link>
            <Link href="/contact/" className="cmpseo-btn-ghost">
              Talk to our team
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
