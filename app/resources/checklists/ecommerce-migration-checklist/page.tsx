import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "eCommerce Migration Checklist: Replatform Safely",
  description:
    "A replatforming checklist built around the one thing that goes wrong: redirects. Forty-two checks across mapping, data, launch and the ninety days after.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/checklists/ecommerce-migration-checklist/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/checklists/ecommerce-migration-checklist/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Migration Checklist: Replatform Safely",
    description:
      "A replatforming checklist built around the one thing that goes wrong: redirects. Forty-two checks across mapping, data, launch and the ninety days after.",
    modifiedTime: "2026-09-12T21:42:56-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/b2b-insight-cro.jpg",
        width: 1400,
        height: 933,
        alt: "Rows of open cardboard boxes ready for packing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Migration Checklist: Replatform Safely",
    description:
      "A replatforming checklist built around the one thing that goes wrong: redirects. Forty-two checks across mapping, data, launch and the ninety days after.",
    images: [
      "https://dazzlecommerce.com/wp-content/uploads/2026/09/b2b-insight-cro.jpg",
    ],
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
    <div className="chkmig-head">
      <p className="chkmig-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="chkmig-lead">{lead}</p> : null}
    </div>
  );
}

const meta = [
  { label: "CHECKS", value: "42 checks" },
  { label: "TIME TO RUN", value: "Across the whole project" },
  { label: "LAST UPDATED", value: "September 2026" },
  { label: "LEVEL", value: "Project lead with developer support" },
];

const beforeChecks = [
  "A full crawl of the existing site, exported and saved",
  "Every indexed URL from Search Console, not just the ones in your sitemap",
  "Top 500 landing pages by organic entrances and revenue",
  "Current rankings for your top non-brand terms",
  "Twelve months of organic revenue, by month",
  "Core Web Vitals field data for your main templates",
];

type Check = { title: string; body: React.ReactNode };
type Block = {
  id: string;
  num: string;
  count: string;
  title: string;
  intro: string;
  img?: string;
  width?: number;
  height?: number;
  alt?: string;
  caption?: string;
  checks: Check[];
};

const blocks: Block[] = [
  {
    id: "chkmig-redirects",
    num: "SECTION 01",
    count: "7 checks",
    title: "The redirect map",
    intro:
      "The only part of a migration that cannot be fixed comfortably after launch. Build this before the new site exists, not after.",
    img: "/images/international-ecommerce-expansion-localization.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing a world map while planning localised store experiences",
    caption:
      "Every old URL maps to one new URL. Anything that cannot be mapped is a decision, not an oversight.",
    checks: [
      {
        title: "List every indexed URL, not just the ones in your sitemap",
        body: "Search Console, analytics landing pages, your crawl and your backlink data. Sitemaps routinely miss pages that rank.",
      },
      {
        title: "Map every old URL to a single most relevant new URL",
        body: "One to one wherever possible. Where it genuinely does not exist any more, map to the closest category rather than the homepage.",
      },
      {
        title: "Never bulk-redirect to the homepage",
        body: "Search engines treat a homepage redirect for a deleted page as a soft 404, and you lose the signal entirely. It is the single most damaging migration shortcut.",
      },
      {
        title: "Use 301, not 302, for everything permanent",
        body: "A temporary redirect tells search engines to keep the old URL. On a migration that is exactly wrong.",
      },
      {
        title: "Check for redirect chains and collapse them to a single hop",
        body: "Old chains from previous site changes compound during a migration. Two hops is tolerable, four is not.",
      },
      {
        title: "Test the full map on staging before go-live",
        body: "Every single URL, automated. Sampling finds the rule that works and misses the exception that does not.",
      },
      {
        title: "Keep the map, and keep the redirects, indefinitely",
        body: "Removing them a year later undoes the migration. They cost nothing to retain.",
      },
    ],
  },
  {
    id: "chkmig-data",
    num: "SECTION 02",
    count: "7 checks",
    title: "Data and catalogue",
    intro:
      "What moves across, what silently does not, and what arrives subtly corrupted.",
    checks: [
      {
        title: "Export products, variants, images, categories, customers and orders before anything changes",
        body: "Keep the raw export. Platform exports are not always repeatable once a migration tool has run.",
      },
      {
        title: "Check product descriptions survived formatting conversion",
        body: "HTML in descriptions is where migrations mangle content. Spot-check fifty products across different categories, not five.",
      },
      {
        title: "Confirm variant structure, SKUs and barcodes imported intact",
        body: "Variant mapping is the most common data corruption in a migration, and it is invisible until somebody orders the wrong size.",
      },
      {
        title: "Verify stock levels and prices against the source system",
        body: "Compare totals, not a sample. A currency or decimal handling difference will show up in the sum.",
      },
      {
        title: "Migrate customer accounts, and plan the password reset communication",
        body: "Passwords never transfer. Customers who cannot log in on day one will simply not buy, and will not tell you why.",
      },
      {
        title: "Preserve order history where the platform allows it",
        body: "Support cannot answer questions about orders it cannot see, and returns windows do not pause for your migration.",
      },
      {
        title: "Migrate product reviews deliberately",
        body: "Reviews are a conversion asset and a structured data signal. They are also the thing most frequently forgotten until after launch.",
      },
    ],
  },
  {
    id: "chkmig-seo",
    num: "SECTION 03",
    count: "7 checks",
    title: "Preserving search visibility",
    intro:
      "Beyond the redirects: the signals that have to be recreated rather than transferred.",
    checks: [
      {
        title: "Recreate title tags and meta descriptions, do not accept platform defaults",
        body: "Most migrations silently overwrite these with a template. It is a sitewide regression that nobody notices for weeks.",
      },
      {
        title: "Rebuild structured data and test the rendered output",
        body: "Product, Breadcrumb and Review markup all have to be reimplemented. Theme documentation is not evidence; test the live page.",
      },
      {
        title: "Preserve heading structure on templates",
        body: "Themes decide H1s. A theme that puts the logo in the H1 will quietly demote every page on the site.",
      },
      {
        title: "Keep internal linking patterns, especially collection to collection",
        body: "Internal links are a ranking signal that does not transfer with a redirect. Rebuild them deliberately.",
      },
      {
        title: "Match or improve page speed on the templates that carry traffic",
        body: "A migration that makes the site slower converts the SEO risk into a conversion loss as well.",
      },
      {
        title: "Submit the new sitemap on launch day and keep the old one available briefly",
        body: "It helps search engines discover the redirects faster, which shortens the recovery window.",
      },
      {
        title: "Confirm robots.txt on the new platform does not block anything valuable",
        body: "Defaults differ between platforms. This is a thirty-second check that occasionally saves a quarter.",
      },
    ],
  },
  {
    id: "chkmig-commercial",
    num: "SECTION 04",
    count: "7 checks",
    title: "Commercial and operational continuity",
    intro:
      "The systems around the store that assume the old platform still exists.",
    checks: [
      {
        title: "Reconnect every integration: ERP, 3PL, accounting, PIM, feeds",
        body: "Each one is a separate project. List them early, because the one nobody remembered is always the one that stops orders shipping.",
      },
      {
        title: "Rebuild product feeds and resubmit to Merchant Center and any marketplace",
        body: "Product IDs frequently change during migration, which orphans your entire shopping history if the feed is not remapped.",
      },
      {
        title: "Re-create every lifecycle email flow and test each trigger",
        body: "Flows do not migrate. Abandoned checkout in particular has to be rebuilt and fired at least once as a test.",
      },
      {
        title: "Confirm tax configuration matches the old platform exactly",
        body: "Tax differences surface in the first week as either angry customers or an unpayable liability.",
      },
      {
        title: "Check discount codes, gift cards and loyalty balances transferred",
        body: "Gift card balances are a legal obligation. Losing them is both a customer disaster and an accounting one.",
      },
      {
        title: "Plan for subscription customers separately if you have them",
        body: "Payment tokens rarely transfer cleanly. Get this wrong and you churn your most valuable customers in one afternoon.",
      },
      {
        title: "Tell customer support what is changing, before it changes",
        body: "They will field the confusion. Give them the password-reset explanation and the order-history situation in writing.",
      },
    ],
  },
  {
    id: "chkmig-launch",
    num: "SECTION 05",
    count: "7 checks",
    title: "Launch window",
    intro:
      "The forty-eight hours either side of the switch, where attention is worth more than planning.",
    checks: [
      {
        title: "Do not migrate during your peak trading period",
        body: "Obvious, routinely ignored. If your quarter depends on November, migrate in February.",
      },
      {
        title: "Remove the staging noindex before go-live, and confirm the live site is crawlable",
        body: "The single most common migration failure. Check the rendered robots directive on the live domain, not the setting in the admin.",
      },
      {
        title: "Confirm the staging environment is now blocked or taken down",
        body: "A crawlable duplicate of your new site competing with itself is a self-inflicted penalty.",
      },
      {
        title: "Run the full redirect test against the live domain immediately after switching",
        body: "Staging tests prove the rules. Only the live test proves the server applies them.",
      },
      {
        title: "Place a real order on the live store within minutes of launch",
        body: "Payment, tax, shipping rate, confirmation email. All four, on a real card.",
      },
      {
        title: "Watch server response codes and error rates for the first day",
        body: "A spike in 404s or 500s is your earliest signal, and the cheapest moment to act on it.",
      },
      {
        title: "Have a rollback decision agreed in advance, with a named decision-maker",
        body: "Deciding whether to roll back at 2am, without a pre-agreed threshold, produces the wrong answer.",
      },
    ],
  },
  {
    id: "chkmig-after",
    num: "SECTION 06",
    count: "7 checks",
    title: "The ninety days after",
    intro:
      "Migrations dip. What matters is whether the dip recovers, and you only know that if somebody is watching the right numbers.",
    checks: [
      {
        title: "Expect a temporary dip in organic traffic and say so in advance",
        body: "A well-executed migration usually dips for two to six weeks. Telling stakeholders beforehand turns a crisis into a forecast.",
      },
      {
        title: "Monitor Search Console coverage weekly for excluded and error URLs",
        body: "This is where redirect gaps surface. Weekly for three months, not once after a fortnight.",
      },
      {
        title: "Recrawl the site monthly and compare against the pre-migration baseline",
        body: "Missing pages, new redirect chains and orphaned products all appear here first.",
      },
      {
        title: "Track your top 500 landing pages individually, not just sitewide totals",
        body: "A sitewide figure can look stable while your best category page has disappeared entirely.",
      },
      {
        title: "Compare conversion rate against the pre-migration baseline by device",
        body: "Migrations frequently improve desktop and damage mobile. The blended number hides it.",
      },
      {
        title: "Fix broken redirects within days, not at the next sprint",
        body: "Recovery time is proportional to how long the wrong signal was live.",
      },
      {
        title: "If traffic has not recovered in ninety days, stop waiting",
        body: "At that point it is not settling, it is a problem. Audit the redirect map against the original crawl.",
      },
    ],
  },
];

const wrong = [
  {
    icon: "fa-house",
    title: "Redirecting everything to the homepage",
    body: "Treated as a soft 404, so the signal is lost entirely rather than transferred. It is the fastest way to undo years of accumulated rankings in one afternoon.",
  },
  {
    icon: "fa-list",
    title: "Mapping only the URLs in the sitemap",
    body: "Sitemaps miss pages that rank — old blog posts, discontinued products with backlinks, legacy category paths. Use Search Console and your backlink data as well.",
  },
  {
    icon: "fa-eye-slash",
    title: "Leaving the staging noindex on the live site",
    body: "Every platform has one. Weeks of confusion follow, and the recovery takes longer than the outage did.",
  },
  {
    icon: "fa-calendar",
    title: "Migrating before peak season",
    body: "The dip is normal. Taking it in your highest-revenue quarter turns a manageable cost into a bad year.",
  },
  {
    icon: "fa-plug-circle-xmark",
    title: "Forgetting an integration",
    body: "The feed, the 3PL, the accounting sync. Usually discovered when orders stop shipping rather than when the site stops working.",
  },
  {
    icon: "fa-chart-line",
    title: "Not capturing a baseline",
    body: "Without a pre-migration snapshot, nobody can prove whether it went well, and the argument about it will run for a year.",
  },
];

const sequenceRows: [string, string, string, string][] = [
  [
    "Critical",
    "Redirect map, staging noindex, live crawlability",
    "Months of lost organic revenue, and a recovery that takes longer than the mistake did",
    "Before build completes",
  ],
  [
    "High",
    "Data integrity, integrations, subscriptions, gift cards",
    "Orders that cannot ship, customers who cannot log in, balances you legally owe",
    "Before go-live",
  ],
  [
    "Medium",
    "Titles, structured data, headings, internal links",
    "A gradual decline that is hard to attribute and easy to blame on the dip",
    "First fortnight",
  ],
  [
    "Recoverable",
    "Theme polish, app parity, design refinements",
    "Nothing that cannot wait. These are the things teams spend launch week on instead",
    "After launch",
  ],
];

const steps = [
  {
    num: "01",
    label: "STILL DECIDING",
    title: "Compare the platforms properly",
    href: "/guides/comparisons/",
    body: "Migration is expensive enough that the choice deserves more than a feature table. The comparisons set out where each platform actually differs.",
    link: "See comparisons →",
  },
  {
    num: "02",
    label: "MOVING TO SHOPIFY",
    title: "Add the Shopify-specific checks",
    href: "/resources/checklists/shopify-seo-checklist/",
    body: "Shopify has its own structural quirks — duplicate product paths, handles, tag pages. Run that checklist alongside this one.",
    link: "Shopify SEO checklist →",
  },
  {
    num: "03",
    label: "ALREADY MIGRATED, TRAFFIC DOWN",
    title: "Audit the site technically",
    href: "/resources/checklists/website-audit-checklist/",
    body: "Work through the technical checks against your pre-migration crawl. Most post-migration losses are redirect gaps rather than mysteries.",
    link: "Website audit checklist →",
  },
  {
    num: "04",
    label: "WANT IT CHECKED PROPERLY",
    title: "Have us review the map",
    href: "/ecommerce-audit/",
    body: "Five working days. Cheapest before you switch, still worth it in the ninety days after.",
    link: "Request the free audit →",
  },
];

const faqs: Faq[] = [
  {
    q: "Will I lose rankings when I migrate?",
    a: "Some temporary movement is normal even when everything is done correctly — usually two to six weeks. Permanent loss is not normal, and when it happens the cause is almost always the redirect map rather than the platform.",
  },
  {
    q: "How long does a migration take?",
    a: "For a mid-sized catalogue, eight to sixteen weeks from decision to launch, and the redirect mapping should start in the first fortnight rather than the last. Compressing the timeline nearly always compresses the mapping, which is the wrong thing to compress.",
  },
  {
    q: "Should I change URLs during a migration?",
    a: "Only if you must. Keeping the existing URL structure removes the largest single risk. If the new platform forces a change, that is what the redirect map is for — but do not take the opportunity to redesign URLs at the same time.",
  },
  {
    q: "When is the best time to migrate?",
    a: "Immediately after your peak, so you have the longest possible runway before the next one. For most retailers that means January to March.",
  },
  {
    q: "What about our product reviews?",
    a: "Plan the migration explicitly. They are a conversion asset and a structured data signal, they rarely transfer automatically, and they are the item most often remembered after go-live.",
  },
  {
    q: "How long should we keep the redirects?",
    a: "Indefinitely. They cost nothing to retain and removing them a year later undoes the work. Treat the redirect map as permanent infrastructure.",
  },
  {
    q: "Traffic dropped and has not recovered — what now?",
    a: "After ninety days it is a problem rather than a settling period. Recrawl, compare against the pre-migration baseline, and check every top landing page individually. The gap is usually a redirect rule that matched a pattern but missed its exceptions.",
  },
];

const related = [
  {
    img: "/images/tli-roas.webp",
    width: 1920,
    height: 1280,
    alt: "Working on a laptop beside a cup of coffee",
    label: "COMPARISON",
    title: "Shopify vs WooCommerce",
    href: "/guides/comparisons/shopify-vs-woocommerce/",
    body: "Where the two genuinely differ on cost, control, catalogue and operations — before you commit to a migration.",
  },
  {
    img: "/images/tba-checklist.webp",
    width: 1792,
    height: 1344,
    alt: "Performance charts open on a laptop during an eCommerce SEO audit",
    label: "CHECKLIST",
    title: "Shopify SEO checklist",
    href: "/resources/checklists/shopify-seo-checklist/",
    body: "Forty-two Shopify-specific checks, worth running alongside this one if that is where you are heading.",
  },
  {
    img: "/images/ecommerce-development-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Developer editing code on a laptop screen",
    label: "SERVICE",
    title: "eCommerce development",
    href: "/ecommerce-development/",
    body: "How we run migrations, including the parts we insist on doing before a launch date is agreed.",
  },
];

export default function EcommerceMigrationChecklistPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="chkmig-page chkmig-hero" id="chkmig-hero">
        <div className="container">
          <div className="chkmig-hero-col">
            <p className="chkmig-breadcrumb">
              <Link href="/">Home</Link> <span>›</span>{" "}
              <Link href="/resources/">Resources</Link> <span>›</span>{" "}
              <Link href="/resources/checklists/">Checklists</Link> <span>›</span>{" "}
              <span>Migration</span>
            </p>
            <div className="chkmig-hero-pills">
              <Link href="/resources/checklists/">Checklist</Link>
              <Link href="/ecommerce-development/">Replatforming</Link>
            </div>
            <h1>eCommerce Migration Checklist</h1>
            <p className="chkmig-hero-intro">
              Replatforming fails in one specific way: the redirects. Everything else
              — theme, apps, data import — can be fixed after launch. A broken
              redirect map cannot, because by the time the rankings have gone the
              crawl that would have found the problem has already happened. Forty-two
              checks, with mapping first.
            </p>
            <div className="chkmig-meta">
              {meta.map((m) => (
                <div className="chkmig-meta-cell" key={m.label}>
                  <p className="chkmig-meta-label">{m.label}</p>
                  <p className="chkmig-meta-value">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="chkmig-hero-btns">
              <Link href="#chkmig-list" className="chkmig-btn">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
                Go to the checklist
              </Link>
              <Link href="/resources/checklists/" className="chkmig-btn-outline">
                All checklists
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <div className="chkmig-hero-img">
              <Image
                src="/images/trk-packing.webp"
                width={1920}
                height={1280}
                alt="Rows of open cardboard boxes ready for packing"
                priority
              />
              <p className="chkmig-caption">
                A migration is a redirect project with a website attached. Treat it
                the other way round and you will pay for it in organic revenue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Before you start */}
      <section className="section chkmig-page chkmig-before" id="chkmig-before">
        <div className="container">
          <SectionHead
            icon="fa-flag-checkered"
            eyebrow="Before you start"
            h2="Capture the baseline first"
            lead="You cannot prove a migration went well, or badly, without a record of what existed beforehand. Take it before anything changes."
          />
          <div className="chkmig-before-row">
            <div className="chkmig-before-img">
              <Image
                src="/images/gdx-all.webp"
                width={1792}
                height={1344}
                alt="Comparing a printed report against a laptop"
              />
            </div>
            <div className="chkmig-before-text">
              <p className="chkmig-before-body">
                This is the step most often skipped and the one you will want most.
                Six months after a migration, arguments about whether traffic fell are
                unresolvable without a pre-migration snapshot — and they will happen.
              </p>
              <ul className="chkmig-checks">
                {beforeChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="chkmig-before-closing">
                Save all of it somewhere that is not the old platform, because you are
                about to switch it off.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The checklist: sticky index + six sections */}
      <section className="section chkmig-page chkmig-list-sec" id="chkmig-list">
        <div className="container">
          <div className="chkmig-list-row">
            <div className="chkmig-index-col">
              <div className="chkmig-index-card">
                <p className="chkmig-index-label">THE CHECKLIST</p>
                <ul>
                  {blocks.map((b, i) => (
                    <li key={b.id}>
                      <Link href={`#${b.id}`}>
                        <strong>{`0${i + 1}`}</strong>
                        {"  "}
                        {b.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="chkmig-content-col">
              {blocks.map((b, i) => (
                <div key={b.id} className="chkmig-block-wrap">
                  {i > 0 && <div className="chkmig-divider" aria-hidden="true" />}
                  <div className="chkmig-block" id={b.id}>
                    <div className="chkmig-block-eyebrow">
                      <p className="chkmig-block-sec">{b.num}</p>
                      <p className="chkmig-block-count">{b.count}</p>
                    </div>
                    <h2>{b.title}</h2>
                    <p className="chkmig-block-intro">{b.intro}</p>
                    {b.img ? (
                      <div className="chkmig-block-img">
                        <Image
                          src={b.img}
                          width={b.width}
                          height={b.height}
                          alt={b.alt ?? ""}
                        />
                        <p className="chkmig-caption">{b.caption}</p>
                      </div>
                    ) : null}
                    <div className="chkmig-check-list">
                      {b.checks.map((c) => (
                        <article className="chkmig-check-card" key={c.title}>
                          <i className="fa-regular fa-square" aria-hidden="true" />
                          <div className="chkmig-check-text">
                            <h3>{c.title}</h3>
                            <p>{c.body}</p>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* §4 Getting it wrong */}
      <section className="section chkmig-page chkmig-wrong" id="chkmig-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways migrations lose revenue"
            lead="Ranked roughly by how much damage each does."
          />
          <div className="chkmig-wrong-grid">
            {wrong.map((m) => (
              <article className="chkmig-icon-card" key={m.title}>
                <div className="chkmig-icon-head">
                  <span className="chkmig-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="chkmig-closing">
            <Link href="/testimonials/kitchenary-review/">Kitchenary</Link> and{" "}
            <Link href="/kitchenary-home-kitchen-shopify-usa/">its case study</Link>{" "}
            cover a related situation: the analysis that should happen before a
            platform decision, not after.
          </p>
        </div>
      </section>

      {/* §5 Sequencing */}
      <section className="section chkmig-page chkmig-sequence" id="chkmig-priority">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Sequencing"
            h2="Where the risk actually sits"
            lead="Not everything in a migration carries the same consequence. Spend your attention in this order."
          />
          <div className="chkmig-table-wrap">
            <div className="chkmig-table">
              <div className="chkmig-row chkmig-row-head">
                <div className="chkmig-cell-a">
                  <p>Risk</p>
                </div>
                <div className="chkmig-cell-b">
                  <p>What it covers</p>
                </div>
                <div className="chkmig-cell-c">
                  <p>If you get it wrong</p>
                </div>
                <div className="chkmig-cell-d">
                  <p>When to do it</p>
                </div>
              </div>
              {sequenceRows.map((r) => (
                <div className="chkmig-row" key={r[0]}>
                  <div className="chkmig-cell-a">
                    <p>{r[0]}</p>
                  </div>
                  <div className="chkmig-cell-b">
                    <p>{r[1]}</p>
                  </div>
                  <div className="chkmig-cell-c">
                    <p>{r[2]}</p>
                  </div>
                  <div className="chkmig-cell-d">
                    <p>{r[3]}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="chkmig-footnote">
              The pattern every difficult migration shares: attention went to the
              recoverable row and the critical row was sampled rather than tested.
            </p>
          </div>
        </div>
      </section>

      {/* §6 Where to go from here */}
      <section className="section chkmig-page chkmig-path" id="chkmig-path">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="What next"
            h2="Where to go from here"
          />
          <div className="chkmig-step-grid">
            {steps.map((s) => (
              <article className="chkmig-step-card" key={s.num}>
                <div className="chkmig-step-top">
                  <p className="chkmig-step-num">{s.num}</p>
                  <p className="chkmig-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="chkmig-card-link">
                  <Link href={s.href}>{s.link}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section chkmig-page chkmig-faq" id="chkmig-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Migration FAQs"
            lead="What people ask before and after replatforming."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related reading */}
      <section className="section chkmig-page chkmig-related" id="chkmig-related">
        <div className="container">
          <SectionHead icon="fa-layer-group" eyebrow="Keep going" h2="Related reading" />
          <div className="chkmig-rel-grid">
            {related.map((r) => (
              <article className="chkmig-rel-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <h4>{r.label}</h4>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <div className="chkmig-all-guides">
            <Link href="/guides/" className="chkmig-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue chkmig-page chkmig-cta-sec">
        <div className="container">
          <div className="chkmig-head">
            <h2>Planning a replatform, or recovering from one?</h2>
            <p className="chkmig-lead">
              The redirect map is worth a second pair of eyes before you switch, and
              worth auditing properly if traffic has not come back. Both are covered
              by the free audit.
            </p>
            <div className="chkmig-cta-btns">
              <Link href="/ecommerce-audit/" className="chkmig-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request the Free Audit
              </Link>
              <Link href="/book-a-strategy-call/" className="chkmig-cta-btn-ghost">
                Book a Strategy Call
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
