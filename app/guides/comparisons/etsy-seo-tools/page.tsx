import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Etsy SEO Tools Compared (2026) | Dazzle Commerce",
  description:
    "Six Etsy SEO tools compared on price, limits and what each is actually good at - eRank, Marmalead, Alura, Sale Samurai, EverBee. No affiliate links.",
  alternates: {
    canonical: "https://dazzlecommerce.com/guides/comparisons/etsy-seo-tools/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/comparisons/etsy-seo-tools/",
    siteName: "Dazzle Commerce",
    title: "Etsy SEO Tools Compared (2026) | Dazzle Commerce",
    description:
      "Six Etsy SEO tools compared on price, limits and what each is actually good at - eRank, Marmalead, Alura, Sale Samurai, EverBee. No affiliate links.",
    modifiedTime: "2026-10-10T14:15:15-05:00",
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
    title: "Etsy SEO Tools Compared (2026) | Dazzle Commerce",
    description:
      "Six Etsy SEO tools compared on price, limits and what each is actually good at - eRank, Marmalead, Alura, Sale Samurai, EverBee. No affiliate links.",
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
    <div className="cmpet-section-head">
      <div className="cmpet-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </div>
      <h2>{h2}</h2>
      {lead ? <p className="cmpet-section-intro">{lead}</p> : null}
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
    <div className="cmpet-table-wrap">
      <div className="cmpet-table">
        <div className="cmpet-trow cmpet-thead">
          <p>{head[0]}</p>
          <p>{head[1]}</p>
          <p>{head[2]}</p>
        </div>
        {rows.map(([a, b, c]) => (
          <div className="cmpet-trow" key={a}>
            <p>{a}</p>
            <p>{b}</p>
            <p>{c}</p>
          </div>
        ))}
      </div>
      {note ? <p className="cmpet-table-note">{note}</p> : null}
    </div>
  );
}

function IconList({ items }: { items: string[] }) {
  return (
    <ul className="cmpet-icon-list">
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
    <div className="cmpet-edge">
      <p className="cmpet-edge-label">{label}</p>
      <p>{children}</p>
    </div>
  );
}

const matrixHead: [string, string, string] = [
  "What you are choosing on",
  "Strongest of the six",
  "Weakest of the six",
];

const matrixRows: [string, string, string][] = [
  ["A free tier that stays free", "eRank: no time limit, no card, 5 keyword lookups a day forever", "Marmalead: no free tier published at all, only a paid plan"],
  ["Entry paid price", "eRank Basic at $5.99 a month, or $65.99 for the year", "EverBee: the first paid tier is Growth at $24.99 a month, billed annually"],
  ["Cheapest serious annual commitment", "eRank Pro at $94.99 a year, which is 200 keyword lookups a day", "EverBee Business at $828 a year, nearly nine times eRank Pro"],
  ["A one-off instead of a subscription", "Marmalead: $300 once, the only lifetime option among the six", "Everyone else: subscription only, so the cost never stops"],
  ["Keyword lookups you actually get", "eRank Expert: 500 a day, which no other tool publishes a match for", "Sale Samurai Freemium: 20 searches a month, not a day"],
  ["Listing audits", "eRank: 5 a day free, rising to 500 a day on Expert", "Marmalead and EverBee: no published audit allowance at all"],
  ["Running more than one shop", "eRank Expert: up to 100 shops connected, 5,000 listings", "EverBee Growth: 3 stores, and unlimited only at $828 a year"],
  ["Tracking competitors", "eRank: 1 free, 5 on Basic, 50 on Pro, 200 on Expert", "Marmalead: no published competitor allowance by tier"],
  ["Sales and revenue estimates per listing", "EverBee Growth and above: sales, revenue and conversion rate per listing", "eRank: strong on keywords and audits, not built for revenue estimating"],
  ["AI assistance included", "EverBee Business: unlimited AI actions; Alura Basic gives 100 a month", "eRank Free: one AI Listing Helper use a day, which is a taste rather than a tool"],
];

const tocEntries = [
  { num: "01", anchor: "#etsy-erank", title: "eRank" },
  { num: "02", anchor: "#etsy-marmalead", title: "Marmalead" },
  { num: "03", anchor: "#etsy-alura", title: "Alura" },
  { num: "04", anchor: "#etsy-salesamurai", title: "Sale Samurai" },
  { num: "05", anchor: "#etsy-everbee", title: "EverBee" },
  { num: "06", anchor: "#etsy-others", title: "eHunt and the rest" },
  { num: "07", anchor: "#etsy-choosing", title: "How to choose in ten minutes" },
  { num: "08", anchor: "#etsy-limits", title: "What no Etsy tool can do for you" },
];

const frameworkHead: [string, string, string] = [
  "If this is true of you",
  "How heavily to weight it",
  "Which way it points",
];

const frameworkRows: [string, string, string][] = [
  ["Budget is genuinely zero right now", "Decisive", "eRank Free, plus Etsy Search Analytics"],
  ["You need revenue estimates before committing to a product line", "Decisive", "EverBee Growth, $299 a year"],
  ["You refuse to pay for anything you have not tried", "High", "Sale Samurai, the only three-day trial"],
  ["You want A/B testing on listings, not just keywords", "High", "Alura Growth, $14.99 a month"],
  ["You run several shops", "High", "eRank Expert: 100 shops for $269.99 a year"],
  ["You are sick of subscriptions and plan to sell on Etsy for years", "Medium", "Marmalead lifetime, $300 once"],
  ["Fewer than 30 listings, selling steadily", "Medium", "Any free tier — paid adds little at this size"],
  ["Your click-through rate is the problem, not your ranking", "Decisive", "None of them — fix photography and price first"],
];

const faqs = [
  {
    q: "What is the best Etsy SEO tool?",
    a: "There is no single answer, which is why this page compares six rather than crowning one. The short version: eRank is the best value and the only genuinely usable free tier, EverBee is the one worth paying for if you need revenue estimates, Alura is the broadest single subscription, Sale Samurai is the one you can trial, and Marmalead is the one you can buy outright. For most sellers optimising an existing catalogue, eRank Free then eRank Pro is the whole answer.",
  },
  {
    q: "Is a free Etsy SEO tool good enough?",
    a: "For many sellers, yes. eRank Free gives you 5 keyword lookups and 5 listing audits a day with no time limit and no card, which is enough to work through a catalogue of 30 to 50 listings over a few weeks. Alura, Sale Samurai and EverBee all have free tiers too. Pay only when you can name the thing the free tier stopped you doing.",
  },
  {
    q: "Where do these tools get Etsy search volume?",
    a: "Not from Etsy. Etsy does not publish search volume to third parties, so every figure these tools show is modelled — from scraped listing and sales signals, from Google volume for the same phrases, from autocomplete patterns, or from their own user data. That is why two tools can give very different numbers for the same keyword. Use them to rank options against each other, never as a measurement.",
  },
  {
    q: "Do I need two tools?",
    a: "Almost certainly not. The common pattern is a seller paying for a keyword tool and a research tool at once — often $35 a month or more for a single shop — and using a fraction of either. Run one for a quarter. Add a second only when you can state the specific question the first one could not answer.",
  },
  {
    q: "Is eRank or Marmalead better?",
    a: "They overlap more than either would like to admit, and the deciding factors are price and trial rather than capability. eRank starts free and its paid tiers are $5.99 to $29.99 a month with published allowances. Marmalead is $19 a month with no free tier, no stated trial and no published limits, but it is the only one you can buy once, for $300. If you want to try before paying, that settles it.",
  },
  {
    q: "Will an Etsy SEO tool actually increase my sales?",
    a: "Only if keywords were your constraint. A tool can find you a better phrasing and spot wasted tags, and on a shop with lazy titles that is worth real money. It cannot improve your photography, your price, your shipping time or your reviews — and in the shops we audit those are more often the reason listings get impressions and no clicks. Check your click-through rate in Etsy Search Analytics before you subscribe to anything.",
  },
  {
    q: "Do you earn commission from these tools?",
    a: "No. There are no affiliate links on this page and we are not paid by any of these vendors. We manage Etsy shops for clients, and our interest is in those shops performing — which means telling you when a free tier is enough and when a tool will not fix your problem. Most “best Etsy SEO tool” lists you will find are affiliate pages, which is why their rankings disagree.",
  },
  {
    q: "What should I do before buying any of them?",
    a: (
      <>
        Open Etsy Search Analytics in Shop Manager. It is free, every seller has it, and it is
        the only data here that comes from Etsy itself. Note which queries already bring you
        impressions and what your click-through rate is on each. If impressions are low, a
        keyword tool may help. If impressions are fine and clicks are not, buy photography
        instead. Our <Link href="/ecommerce-audit/">free audit</Link> will tell you which it
        is.
      </>
    ),
  },
];

const nextCards = [
  {
    num: "01",
    label: "LEARN THE METHOD",
    title: "The full Etsy SEO guide",
    href: "/guides/etsy-seo/",
    desc: "How Etsy search actually ranks listings, how to build titles and tags that survive a quiet month, and what to change first on a listing that gets impressions but no clicks.",
    linkText: "Read the guide →",
  },
  {
    num: "02",
    label: "IF YOU WANT IT RUN FOR YOU",
    title: "Etsy shop management",
    href: "/etsy-shop-management/",
    desc: "Listing optimisation, tag and title work, Etsy Ads and the weekly rhythm that keeps a shop ranking, run by the same team that writes these comparisons.",
    linkText: "See Etsy services →",
  },
  {
    num: "03",
    label: "IF THE PROBLEM IS THE PHOTOS",
    title: "Product photography",
    href: "/ecommerce-product-photography/",
    desc: "Impressions without clicks is almost never a tagging problem. If your listings are being seen and skipped, the image is doing the damage and no tool on this page will tell you that.",
    linkText: "See photography →",
    linkText2: "· Creative & content →",
    href2: "/ecommerce-creative-content/",
  },
  {
    num: "04",
    label: "IF YOU ARE STILL UNSURE",
    title: "Free eCommerce audit",
    href: "/ecommerce-audit/",
    desc: "We review your shop, your Etsy search analytics and your listings, and tell you whether keywords are genuinely the constraint on growth. Often they are not.",
    linkText: "Request an audit →",
  },
];

const serviceCards = [
  {
    icon: "fa-solid fa-store",
    title: "Etsy shop management",
    href: "/etsy-shop-management/",
    desc: "Listing optimisation, tag and title work, Etsy Ads and the weekly routine that keeps a shop ranking rather than drifting.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Product photography",
    href: "/ecommerce-product-photography/",
    desc: "The lever no keyword tool can pull. If your listings are seen and skipped, this is the fix, not another tag rewrite.",
  },
  {
    icon: "fa-solid fa-shop",
    title: "Marketplace management",
    href: "/marketplace-management-marketing/",
    desc: "If Etsy is one of several channels, the catalogue, pricing and advertising need planning together rather than per platform.",
  },
];

const relatedCards = [
  {
    label: "GUIDE",
    title: "The Complete Guide to Etsy SEO",
    href: "/guides/etsy-seo/",
    img: "/images/cmpseo-related-seo.webp",
    imgAlt: "Printed analytics sheets and a laptop used for an eCommerce SEO review",
    imgW: 2288,
    imgH: 1088,
    body: "How Etsy search ranks listings, how to write titles and tags that hold up, and what to change first when impressions stall.",
  },
  {
    label: "GUIDE",
    title: "Amazon vs Walmart Marketplace",
    href: "/guides/comparisons/amazon-vs-walmart-marketplace/",
    img: "/images/mpg-listing.webp",
    imgAlt: "Seller preparing and photographing products for a marketplace listing",
    imgW: 1536,
    imgH: 1024,
    body: "If Etsy is one channel among several, this is the same kind of comparison for the two biggest US marketplaces.",
  },
  {
    label: "INSIGHT",
    title: "Why Most eCommerce Audits Find the Wrong Problem",
    href: "/blog/why-ecommerce-audits-find-the-wrong-problem/",
    img: "/images/ecommerce-audit-hero.webp",
    imgAlt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    imgW: 1920,
    imgH: 1280,
    body: "How to work out whether keywords are genuinely your constraint, before you spend money on a tool that was never going to fix it.",
  },
];

export default function EtsySeoToolsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="cmpet-page cmpet-hero" id="cmpseo-hero">
        <div className="container">
          <nav className="cmpet-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/comparisons/">Comparisons</Link>
            <span aria-hidden="true">›</span>
            <span>Etsy SEO Tools</span>
          </nav>
          <div className="cmpet-pills">
            <Link href="/guides/comparisons/" className="cmpet-pill">
              Comparison
            </Link>
            <Link href="/etsy-shop-management/" className="cmpet-pill">
              Etsy
            </Link>
          </div>
          <h1>Etsy SEO Tools Compared: What Each One Is Actually Good At</h1>
          <p className="cmpet-hero-intro">
            Every Etsy SEO tool sells the same promise — find the keywords, win the search. What
            separates them is the data they can actually see, because none of them gets Etsy
            search volume from Etsy. This compares six tools on where their numbers come from,
            what each one does better than the rest, and what you are really paying per month,
            with prices checked in October 2026.
          </p>
          <div className="cmpet-meta">
            <div className="cmpet-meta-item">
              <p className="cmpet-meta-label">TOOLS COMPARED</p>
              <p className="cmpet-meta-value">6 tools, 10 factors</p>
            </div>
            <div className="cmpet-meta-item">
              <p className="cmpet-meta-label">READING TIME</p>
              <p className="cmpet-meta-value">9 min read</p>
            </div>
            <div className="cmpet-meta-item">
              <p className="cmpet-meta-label">LAST UPDATED</p>
              <p className="cmpet-meta-value">Prices checked 10 October 2026</p>
            </div>
            <div className="cmpet-meta-item">
              <p className="cmpet-meta-label">WRITTEN FOR</p>
              <p className="cmpet-meta-value">Etsy sellers &amp; shop managers</p>
            </div>
          </div>
          <div className="cmpet-hero-btns">
            <Link href="#cmpseo-verdict" className="cmpet-btn-blue">
              <i className="fa-solid fa-scale-balanced" aria-hidden="true" />
              Jump to the short answer
            </Link>
            <Link href="#cmpseo-matrix" className="cmpet-btn-white">
              See the comparison table
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="cmpet-hero-img">
            <Image
              src="/images/ecs-measure.webp"
              alt="Analytics dashboard open on a laptop showing organic landing page performance"
              width={1536}
              height={1024}
              priority
            />
          </div>
          <p className="cmpet-caption">
            No third-party tool can see Etsy’s own search volume. Every number you are shown is
            an estimate, and knowing how each tool estimates is the whole decision.
          </p>
        </div>
      </section>

      {/* Short answer */}
      <section className="cmpet-page section cmpet-sa" id="cmpseo-verdict">
        <div className="container">
          <p className="cmpet-eyebrow-plain">THE SHORT ANSWER</p>
          <h2>If you only want one answer: start on eRank’s free tier, and pay for a second tool only when you can name the gap</h2>
          <p className="cmpet-sa-intro">
            Two questions decide this, and neither is about features. First: are you researching
            what to sell, or optimising what you already sell? Second: are you running one shop
            or several? Answer those honestly and the shortlist is usually one or two names. The
            lists below are what we actually recommend to shops we manage.
          </p>
          <div className="cmpet-sa-grid">
            <div className="cmpet-sa-card">
              <div className="cmpet-sa-card-head">
                <h3>Pick a research tool if</h3>
                <span className="cmpet-chip">Deciding what to sell</span>
              </div>
              <p className="cmpet-sa-card-intro">
                You are validating product ideas, sizing a niche, or working out whether a
                category is already saturated before you make anything.
              </p>
              <IconList
                items={[
                  "You want estimated sales and revenue per listing, not just keyword counts",
                  "You are comparing whole niches rather than single keywords",
                  "You need to see which shops dominate a category and how fast they grew",
                  "Product research matters more to you than tag optimisation right now",
                  "You are willing to pay more for sales estimates, which cost more to produce",
                  "EverBee or Sale Samurai will serve you better than a pure keyword tool",
                ]}
              />
              <p className="cmpet-sa-link">
                <Link href="/etsy-shop-management/">How we run Etsy shops →</Link>
              </p>
            </div>
            <div className="cmpet-sa-card">
              <div className="cmpet-sa-card-head">
                <h3>Pick an optimisation tool if</h3>
                <span className="cmpet-chip cmpet-chip-purple">Fixing what you have</span>
              </div>
              <p className="cmpet-sa-card-intro">
                Your listings exist and some of them sell. You want to know which tags are wasted,
                which titles are working against you, and what to change first.
              </p>
              <IconList
                items={[
                  "You have a live catalogue and no appetite for launching new products yet",
                  "You want listing audits that name the specific problem on a specific listing",
                  "Tag and title work is your bottleneck, not product selection",
                  "You would rather spend under $10 a month than under $30",
                  "You want a free tier that stays free rather than a trial that ends",
                  "eRank or Alura will serve you better than a product research tool",
                ]}
              />
              <p className="cmpet-sa-link">
                <Link href="/guides/etsy-seo/">Our full Etsy SEO guide →</Link>
              </p>
            </div>
          </div>
          <p className="cmpet-sa-close">
            If both lists sound like you, start free on eRank and add EverBee only when you have
            a specific product decision to make. Two paid subscriptions for one shop is almost
            always waste.
          </p>
        </div>
      </section>

      {/* Comparison matrix */}
      <section className="cmpet-page section cmpet-matrix" id="cmpseo-matrix">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Comparison table" }}
            h2="What you are actually choosing between"
            lead={
              <>
                Ten things that genuinely differ between these tools, with the strongest and
                weakest of the six on each. Every figure here comes from the vendor’s own pricing
                page and was checked on 10 October 2026 — these companies change plans often, so
                verify before you subscribe. Each row is argued in full in the tool sections
                below.
              </>
            }
          />
          <DivTable
            head={matrixHead}
            rows={matrixRows}
            note="Summary only, and deliberately blunt. Every figure is from the vendor’s published pricing on 10 October 2026; plans and limits change without notice, so check before you pay. Note what is not in this table: none of these tools can see Etsy’s internal search volume, so every demand number any of them shows you is an estimate from a different method."
          />
        </div>
      </section>

      {/* Tools wrapper: TOC + six tool sections + choosing + limits */}
      <section className="cmpet-page section cmpet-platforms" id="cmpseo-platforms">
        <div className="container">
          <div className="cmpet-platforms-row">
            <div className="cmpet-toc-col">
              <div className="cmpet-toc">
                <p className="cmpet-toc-label">IN THIS COMPARISON</p>
                <ol className="cmpet-toc-list">
                  {tocEntries.map((entry) => (
                    <li key={entry.anchor}>
                      <span className="cmpet-toc-num">{entry.num}</span>
                      <Link href={entry.anchor}>{entry.title}</Link>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="cmpet-content-col">
              {/* 01 eRank */}
              <article className="cmpet-platform" id="etsy-erank">
                <p className="cmpet-platform-eyebrow">
                  <span>TOOL 01</span>
                  <span className="cmpet-platform-time">2 min</span>
                </p>
                <h2>eRank</h2>
                <p className="cmpet-platform-intro">
                  The default recommendation, and the only one of the six with a free tier
                  generous enough to do real work on. eRank is built around keyword lookups and
                  listing audits rather than product research, and it prices like a utility:
                  Basic is $5.99 a month and Pro is $9.99, where most of this category starts at
                  $19 or more.
                </p>
                <div className="cmpet-fig">
                  <Image
                    src="/images/cmp-strategy.webp"
                    alt="Sticky notes on a whiteboard mapping tools and reports still in production"
                    width={1600}
                    height={1067}
                    loading="lazy"
                  />
                  <p className="cmpet-caption">
                    If you are optimising listings you already have, eRank does the job for the
                    price of a coffee. If you are deciding what to make next, it is the wrong
                    tool.
                  </p>
                </div>
                <div className="cmpet-cols">
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-blue">What eRank gives you</h3>
                    <IconList
                      items={[
                        "A free plan with no time limit and no card: 5 keyword lookups and 5 listing audits a day, one shop, 50 listings",
                        "Listing audits that flag the specific problem on a specific listing, 50 a day on Basic and 500 on Expert",
                        "Competitor tracking from 1 shop free up to 200 on Expert",
                        "The cheapest route to high volume in the category: 200 lookups a day on Pro at $94.99 for the year",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Worth knowing:</strong> the free tier is the real product here. Five
                      keyword lookups a day is enough to work through a small catalogue over a few
                      weeks, and if you ever cancel a paid plan the account drops back to Free
                      rather than locking you out.
                    </p>
                  </div>
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-purple">Where eRank stops you</h3>
                    <IconList
                      items={[
                        "Keyword ideas are not in the free plan at all — you get lookups, not suggestions",
                        "No per-listing sales or revenue estimates, so it will not tell you whether a niche is worth entering",
                        "The AI Listing Helper is capped at one use a day on Free, which is a demonstration rather than a feature",
                        "One shop on Free and five on Basic, so multi-shop sellers are pushed up the tiers quickly",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Watch out:</strong> the daily caps reset daily, not monthly, so they
                      reward steady weekly work and punish the burst of research most sellers
                      actually do the week before a launch.
                    </p>
                  </div>
                </div>
                <DivTable
                  head={["Plan", "Price", "What the tier buys"]}
                  rows={[
                    ["Free", "$0, no time limit, no card", "5 keyword lookups and 5 audits a day, 1 shop, 50 listings, 1 competitor"],
                    ["Basic", "$5.99/mo or $65.99/yr", "100 lookups and 50 audits a day, keyword ideas, 5 competitors, 200 listings"],
                    ["Pro", "$9.99/mo or $94.99/yr", "200 lookups and 200 audits a day, 50 competitors, 4,000 listings, 10 shops"],
                    ["Expert", "$29.99/mo or $269.99/yr", "500 lookups and 500 audits a day, 200 competitors, 5,000 listings, 100 shops"],
                    ["Annual saving", "Pro drops to $7.92 a month equivalent", "Expert drops to $22.50 a month equivalent"],
                    ["If you cancel", "Account reverts to Free at the end of the period", "You keep working, just at 5 lookups a day"],
                  ]}
                  note="Four tiers, and the gap between them is allowance rather than capability. Decide on how much research you do per week, not on feature lists. Prices checked 10 October 2026."
                />
                <Edge label="THE EDGE — CHEAPEST SERIOUS ALLOWANCE">
                  Nothing else in this comparison gives you 200 keyword lookups a day for under
                  $100 a year. If your work is tags, titles and audits across an existing
                  catalogue, start on Free, move to Pro when the daily cap starts costing you
                  time, and ignore the rest of this page. If you need to know what a niche earns
                  before you commit to making anything, eRank will not answer that — read the
                  EverBee section.
                </Edge>
              </article>
              <hr className="cmpet-divider" />

              {/* 02 Marmalead */}
              <article className="cmpet-platform" id="etsy-marmalead">
                <p className="cmpet-platform-eyebrow">
                  <span>TOOL 02</span>
                  <span className="cmpet-platform-time">2 min</span>
                </p>
                <h2>Marmalead</h2>
                <p className="cmpet-platform-intro">
                  The oldest name in Etsy SEO and the only one of the six that will sell you the
                  tool outright: $300 once, no subscription. Everything else about its pricing is
                  one product at one price — $19 a month, $53 a quarter or $190 a year — with no
                  tiers to decode. What you cannot do is try it first.
                </p>
                <div className="cmpet-fig">
                  <Image
                    src="/images/ecs-technical.webp"
                    alt="Laptop screen showing site code and crawl data during an eCommerce technical SEO review"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <p className="cmpet-caption">
                    One price, one product, and a lifetime option nobody else offers. Also the
                    only tool here you must pay to see.
                  </p>
                </div>
                <div className="cmpet-cols">
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-blue">What Marmalead gives you</h3>
                    <IconList
                      items={[
                        "A lifetime licence at $300, which the vendor costs against five years of subscription",
                        "No tier puzzle: every feature is in the one plan, so nothing is gated behind an upgrade",
                        "A workflow built around brainstorming, analysing and then applying terms to listings",
                        "Multiple shops on the same account rather than as a paid add-on",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Worth knowing:</strong> the lifetime deal only makes sense if you are
                      certain you will still be selling on Etsy in two years. At $19 a month it
                      pays back in about sixteen months; before that, the annual plan at $190 is
                      the cheaper mistake.
                    </p>
                  </div>
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-purple">Where Marmalead stops you</h3>
                    <IconList
                      items={[
                        "No free tier at all, and no free trial stated on the pricing page",
                        "No published usage caps, so you cannot compare its allowance against eRank’s before paying",
                        "At $19 a month it is more than three times eRank Basic for work that overlaps heavily",
                        "No per-listing sales or revenue estimates, so it will not size a niche for you either",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Watch out:</strong> because the limits are not published, the only
                      way to find out whether the allowance suits how you work is to subscribe.
                      Budget a month as the cost of finding out.
                    </p>
                  </div>
                </div>
                <Edge label="THE EDGE — BUY IT ONCE">
                  Marmalead is the right answer for an established seller who is tired of
                  subscriptions and wants one keyword tool permanently. For anyone still deciding
                  whether Etsy is their channel, paying $300 up front for a tool you have not
                  tried is the wrong order of operations — start on eRank’s free tier instead.
                </Edge>
              </article>
              <hr className="cmpet-divider" />

              {/* 03 Alura */}
              <article className="cmpet-platform" id="etsy-alura">
                <p className="cmpet-platform-eyebrow">
                  <span>TOOL 03</span>
                  <span className="cmpet-platform-time">2 min</span>
                </p>
                <h2>Alura</h2>
                <p className="cmpet-platform-intro">
                  The broadest tool of the six, and the one that tries to be a whole back office
                  rather than a keyword tool: research, listing optimisation, A/B tests, Pinterest
                  scheduling, customer follow-ups, email. It has a free tier, and the paid ladder
                  runs $7.99, $14.99 and $29.99 a month.
                </p>
                <div className="cmpet-fig">
                  <Image
                    src="/images/ecs-hero.webp"
                    alt="Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win"
                    width={1792}
                    height={1120}
                    loading="lazy"
                  />
                  <p className="cmpet-caption">
                    Alura is the only one here that will also run your Pinterest and your follow-up
                    emails. Whether that is a feature or a distraction depends on what you already
                    pay for.
                  </p>
                </div>
                <div className="cmpet-cols">
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-blue">What Alura gives you</h3>
                    <IconList
                      items={[
                        "A free tier with 5 daily searches per tool, 10 listings optimised, a profit calculator and the Chrome extension",
                        "A/B testing built in: 4 active tests on Growth, 20 on Professional — nothing else here offers it",
                        "Pinterest scheduling at 15 pins a day on Growth and 40 on Professional",
                        "100 AI responses a month from Basic at $7.99, plus 50 customer follow-ups",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Worth knowing:</strong> the A/B testing is the genuinely
                      differentiated part. If you have enough traffic per listing for a test to
                      reach a conclusion, that is worth more than another keyword database.
                    </p>
                  </div>
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-purple">Where Alura stops you</h3>
                    <IconList
                      items={[
                        "The annual toggle advertises up to 50% off but the pricing page does not publish the annual figures",
                        "Research databases are described as limited on Free and Basic, and full only from Growth at $14.99",
                        "Multiple shops are Professional only, at $29.99 a month",
                        "Breadth means overlap: if you already pay for Pinterest scheduling or email, you are buying it twice",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Watch out:</strong> most of the features that make Alura look like
                      the best value sit on Growth or Professional. Compare $14.99 Growth against
                      eRank Pro at $9.99, not the $7.99 Basic against it.
                    </p>
                  </div>
                </div>
                <Edge label="THE EDGE — TESTING AND BREADTH">
                  Pick Alura if you want one subscription covering research, optimisation and the
                  marketing jobs around them, and especially if you will actually run A/B tests. If
                  you only need keywords and audits, you are paying for a lot of surface area you
                  will not open.
                </Edge>
              </article>
              <hr className="cmpet-divider" />

              {/* 04 Sale Samurai */}
              <article className="cmpet-platform" id="etsy-salesamurai">
                <p className="cmpet-platform-eyebrow">
                  <span>TOOL 04</span>
                  <span className="cmpet-platform-time">3 min</span>
                </p>
                <h2>Sale Samurai</h2>
                <p className="cmpet-platform-intro">
                  Positioned squarely on product research rather than listing housekeeping: find
                  demand, see what is selling, copy the pattern. Pricing is simple at $19.99 a
                  month or $199.90 a year, and unlike Marmalead there is both a free tier and a
                  three-day trial before you commit.
                </p>
                <div className="cmpet-fig">
                  <Image
                    src="/images/gdx-feed.webp"
                    alt="Flat lay of consumer products and packaging representing an eCommerce product catalogue"
                    width={1408}
                    height={938}
                    loading="lazy"
                  />
                  <p className="cmpet-caption">
                    A research tool with a trial. The free tier is monthly rather than daily,
                    which suits the way most sellers actually research.
                  </p>
                </div>
                <div className="cmpet-cols">
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-blue">What Sale Samurai gives you</h3>
                    <IconList
                      items={[
                        "A free tier with 20 keyword searches and 10 listing analyses a month, no payment method needed",
                        "A three-day free trial on the paid plans, cancellable — the only trial among the six",
                        "Search volume and trend data presented for product validation rather than tag tweaking",
                        "A Chrome extension included rather than sold separately, plus a shop analytics dashboard",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Worth knowing:</strong> a monthly allowance of 20 searches matches
                      how research actually happens — in bursts before a launch — where eRank’s 5 a
                      day only rewards steady weekly use. For validating two or three product
                      ideas, the free tier may be all you need.
                    </p>
                  </div>
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-purple">Where Sale Samurai stops you</h3>
                    <IconList
                      items={[
                        "No numeric limits published for the paid plans, so you cannot size the allowance before subscribing",
                        "No published listing-audit allowance, so it will not replace eRank for catalogue housekeeping",
                        "At $19.99 a month it is double eRank Pro and sits above Alura Growth",
                        "Three days is a short trial for a tool whose value shows over a full research cycle",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Watch out:</strong> the pricing page labels the free plan with a
                      three-day trial and cancel-anytime note, which reads oddly on a plan that
                      costs nothing. Check what you are actually signing up to at checkout.
                    </p>
                  </div>
                </div>
                <Edge label="THE EDGE — TRY BEFORE YOU BUY">
                  Sale Samurai is the one to pick if you want research data and you refuse to pay
                  before testing the tool on your own niche. Use the free monthly allowance to
                  validate a product idea; upgrade only if the first pass proves the data is
                  better than what eRank gives you for a third of the price.
                </Edge>
                <Edge label="WHO IT IS NOT FOR">
                  If your catalogue is live and your problem is that half the listings have lazy
                  tags, this is not your tool. Sale Samurai answers “what should I make?” and
                  charges accordingly; eRank answers “what is wrong with what I already sell?” for
                  a third of the money.
                </Edge>
              </article>
              <hr className="cmpet-divider" />

              {/* 05 EverBee */}
              <article className="cmpet-platform" id="etsy-everbee">
                <p className="cmpet-platform-eyebrow">
                  <span>TOOL 05</span>
                  <span className="cmpet-platform-time">2 min</span>
                </p>
                <h2>EverBee</h2>
                <p className="cmpet-platform-intro">
                  The most expensive tool here and the only one whose paid plans lead with
                  estimated sales, revenue and conversion rate per listing. That is a different
                  product from keyword research, and it is why Growth costs $24.99 a month billed
                  annually while eRank Pro costs $9.99.
                </p>
                <div className="cmpet-fig">
                  <Image
                    src="/images/grw-stage.webp"
                    alt="Two founders working together on an online store surrounded by boxes and a laptop"
                    width={1920}
                    height={1280}
                    loading="lazy"
                  />
                  <p className="cmpet-caption">
                    You are not paying for keywords here. You are paying for an estimate of what a
                    listing earns — and that is the number that decides whether a niche is worth
                    entering.
                  </p>
                </div>
                <div className="cmpet-cols">
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-blue">What EverBee gives you</h3>
                    <IconList
                      items={[
                        "Estimated sales, revenue and conversion rate per listing from Growth upwards",
                        "Trend and growth-rate data on listings, extending to 24 months and beyond on Business",
                        "A Hobby plan that is free forever with 10 keywords and basic product analytics, no card",
                        "Unlimited keyword research with a keyword score from Growth, plus a tag analyser",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Worth knowing:</strong> remember what these figures are. Nobody
                      outside Etsy sees real sales data, so every revenue number is modelled. Treat
                      them as a way of ranking niches against each other, not as an accountant’s
                      forecast.
                    </p>
                  </div>
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-purple">Where EverBee stops you</h3>
                    <IconList
                      items={[
                        "No free trial at all: you go from the free Hobby plan straight to an annual commitment",
                        "Growth and Business prices are published billed annually, at $299 and $828 a year",
                        "The Hobby plan omits trends, advanced filters, the tag analyser and keyword score — the things people come for",
                        "Business at $828 a year is nearly nine times eRank Pro, for work that overlaps on keywords",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Watch out:</strong> the monthly-billed prices for Growth and Business
                      are not published, only the annual-equivalent figures. Assume a year’s
                      commitment unless checkout tells you otherwise.
                    </p>
                  </div>
                </div>
                <Edge label="THE EDGE — REVENUE ESTIMATES">
                  EverBee earns its price in exactly one situation: you are about to invest real
                  money and time in a new product line and you want to know what the category
                  earns before you commit. For that decision, $299 is cheap. For weekly tag
                  maintenance on a catalogue that already sells, it is a luxury — keep eRank for
                  that and buy EverBee for a month when you have a decision to make.
                </Edge>
              </article>
              <hr className="cmpet-divider" />

              {/* 06 eHunt and the rest */}
              <article className="cmpet-platform" id="etsy-others">
                <p className="cmpet-platform-eyebrow">
                  <span>TOOL 06</span>
                  <span className="cmpet-platform-time">2 min</span>
                </p>
                <h2>eHunt, formerly EtsyHunt, and the rest</h2>
                <p className="cmpet-platform-intro">
                  EtsyHunt now trades as eHunt.ai, and that rebrand is the first thing to know
                  about it: a tool changing its name and broadening beyond Etsy is a tool whose
                  roadmap may not follow your shop. It offers a free tier and paid plans, but we
                  are not quoting its rates here because its pricing page did not render readable
                  prices when we checked on 10 October 2026.
                </p>
                <div className="cmpet-fig">
                  <Image
                    src="/images/mpg-measure.webp"
                    alt="Laptop showing marketplace performance analytics on a white desk"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <p className="cmpet-caption">
                    We would rather tell you we could not verify a price than print a number we
                    did not check. Confirm it on the vendor’s own page before you subscribe to
                    anything here.
                  </p>
                </div>
                <div className="cmpet-cols">
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-blue">What else is worth a look</h3>
                    <IconList
                      items={[
                        "eHunt, formerly EtsyHunt: free tier plus paid plans, rates not verified at time of writing",
                        "Etsy’s own search bar and its autocomplete suggestions, which cost nothing and reflect real queries",
                        "Etsy Search Analytics inside Shop Manager, the only data here that comes from Etsy itself",
                        "Google Keyword Planner for the Google demand behind the same products, which Etsy listings also rank for",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Worth knowing:</strong> Etsy’s own Search Analytics is the only
                      source in this list with genuine Etsy data behind it. Every seller has it, it
                      is free, and most never open it.
                    </p>
                  </div>
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-purple">Why we are not ranking these</h3>
                    <IconList
                      items={[
                        "We only rank tools whose pricing and limits we could read on the vendor’s own page",
                        "Affiliate-driven roundups tend to rank whoever pays most, which is why the orders never agree",
                        "Etsy’s own data is not a competitor to these tools; it is the baseline they are estimating",
                        "A tool that has just rebranded deserves a few months before you build a process on it",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Watch out:</strong> most “best Etsy SEO tool” lists are affiliate
                      pages. Check whether the ranking changes when you follow a different link,
                      and check the date on any price you are shown.
                    </p>
                  </div>
                </div>
                <p className="cmpet-platform-intro">
                  We earn nothing from any link on this page. If a tool is wrong for you we have no
                  reason to say otherwise.
                </p>
                <p className="cmpet-sa-link">
                  <Link href="/etsy-shop-management/">How we manage Etsy shops</Link>
                </p>
                <Edge label="THE EDGE — FREE AND ALREADY YOURS">
                  Before you pay anything, spend an hour in Etsy Search Analytics and the
                  autocomplete bar. It is the only Etsy-sourced data available to you, it is free,
                  and it will tell you whether the paid tools are confirming reality or inventing
                  it.
                </Edge>
              </article>
              <hr className="cmpet-divider" />

              {/* 07 How to choose */}
              <article className="cmpet-platform" id="etsy-choosing">
                <p className="cmpet-platform-eyebrow">
                  <span>HOW TO CHOOSE</span>
                  <span className="cmpet-platform-time">2 min</span>
                </p>
                <h2>How to choose in ten minutes</h2>
                <p className="cmpet-platform-intro">
                  Feature lists are the least useful way to pick, because all six do keyword
                  lookups and all six will show you a number. Two questions do the real work, and
                  they are about your shop rather than the software.
                </p>
                <div className="cmpet-fig">
                  <Image
                    src="/images/cmpseo-decides.webp"
                    alt="Laptop showing a search engine results page used to research category page demand"
                    width={2288}
                    height={1088}
                    loading="lazy"
                  />
                  <p className="cmpet-caption">
                    Answer these two honestly and the shortlist usually has one name on it.
                  </p>
                </div>
                <div className="cmpet-cols">
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-blue">Are you choosing products or fixing listings?</h3>
                    <IconList
                      items={[
                        "Fixing listings that already sell: eRank, and the free tier may be enough",
                        "Deciding what to make next: EverBee for revenue estimates, Sale Samurai if you want a trial first",
                        "Both, on one subscription: Alura at $14.99 Growth is the closest thing to a compromise",
                        "This single question eliminates four of the six for most sellers",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>How to check:</strong> count how many listings you changed in the
                      last month versus how many new products you launched. Whichever number is
                      bigger decides your tool.
                    </p>
                  </div>
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-purple">How often will you actually use it?</h3>
                    <IconList
                      items={[
                        "A little every week: eRank’s daily caps suit you and the free tier may never bind",
                        "A burst before each launch: Sale Samurai’s monthly allowance fits better than a daily one",
                        "Honestly, rarely: stay free on all of them and use Etsy Search Analytics instead",
                        "Daily, across several shops: eRank Expert at $269.99 a year is the only tier built for it",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>How to check:</strong> look at the last three months. If you did not
                      open a keyword tool in two of them, you do not have a tool problem, you have
                      a routine problem, and no subscription fixes that.
                    </p>
                  </div>
                </div>
                <Edge label="AND THE MISTAKE ALMOST EVERYONE MAKES">
                  Paying for two tools at once. Sellers subscribe to a keyword tool, find it does
                  not estimate revenue, add a research tool, and end up at $35 a month for one shop
                  while using maybe a fifth of either. Pick the one that matches the job in front
                  of you now, run it for a quarter, and only add a second when you can name the
                  specific question the first one cannot answer.
                </Edge>
              </article>
              <hr className="cmpet-divider" />

              {/* 08 Limits */}
              <article className="cmpet-platform" id="etsy-limits">
                <p className="cmpet-platform-eyebrow">
                  <span>THE LIMITS</span>
                  <span className="cmpet-platform-time">2 min</span>
                </p>
                <h2>What no Etsy SEO tool can do for you</h2>
                <p className="cmpet-platform-intro">
                  This is the part the vendors leave out. Etsy does not publish its search volume
                  to anyone, so every number in every one of these tools is modelled from somewhere
                  else — scraped listing data, Google volume, autocomplete patterns, inferred
                  sales. The estimates are useful for ranking options against each other. They are
                  not measurements.
                </p>
                <div className="cmpet-fig">
                  <Image
                    src="/images/gdx-all.webp"
                    alt="Comparing a printed report against a laptop"
                    width={1792}
                    height={1344}
                    loading="lazy"
                  />
                  <p className="cmpet-caption">
                    A tool can tell you which of two keywords looks better. It cannot tell you
                    what Etsy’s algorithm will do with your listing.
                  </p>
                </div>
                <div className="cmpet-cols">
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-blue">What the tools genuinely help with</h3>
                    <IconList
                      items={[
                        "Finding long-tail phrasings you would not have thought of yourself",
                        "Ranking a shortlist of niches or keywords in rough order of opportunity",
                        "Spotting listings in your own shop with wasted or duplicated tags",
                        "Seeing which competitors grew, so you can study what they changed",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Worth knowing:</strong> the tools agree with each other far less than
                      you would expect on the same keyword. When two of them disagree sharply, that
                      is a signal the data is thin, not that one of them is right.
                    </p>
                  </div>
                  <div className="cmpet-col-card">
                    <h3 className="cmpet-col-purple">What they cannot touch</h3>
                    <IconList
                      items={[
                        "Photography, which moves click-through rate more than any tag ever will",
                        "Price, shipping cost and processing time, all of which Etsy weighs in placement",
                        "Reviews and your shop’s conversion history, which no external tool can improve",
                        "Whether the product is something people actually want to buy",
                      ]}
                    />
                    <p className="cmpet-callout">
                      <strong>Watch out:</strong> a shop with great tags and weak photography loses
                      to a shop with average tags and excellent photography. If your click-through
                      rate is the problem, no keyword tool on this page will fix it.
                    </p>
                  </div>
                </div>
                <Edge label="SPEND THE FIRST HOUR FREE">
                  Open Etsy Search Analytics in Shop Manager, note which queries already bring you
                  impressions, and compare those against whatever a tool tells you. If the tool
                  confirms what Etsy is already showing you, trust it a little more. Our{" "}
                  <Link href="/guides/etsy-seo/">Etsy SEO guide</Link> walks through the method,
                  and our <Link href="/ecommerce-creative-content/">creative team</Link> handles
                  the photography side that tools cannot.
                </Edge>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Decision table */}
      <section className="cmpet-page section cmpet-framework" id="cmpseo-score">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-scale-balanced", text: "Decision table" }}
            h2="Match the tool to your situation"
            lead={
              <>
                Rather than scoring features, score the facts about your own shop. If a row marked
                decisive applies to you, it usually settles the question on its own.
              </>
            }
          />
          <DivTable
            head={frameworkHead}
            rows={frameworkRows}
            note="A framework, not a scoring formula. Two sellers with identical answers can reasonably choose differently, usually because of how they prefer to work rather than what the tool does."
          />
          <div className="cmpet-fw-grid">
            <div className="cmpet-fw-card">
              <div className="cmpet-fw-icon">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
              </div>
              <h3>Start with the decisive rows</h3>
              <p>
                Three rows settle most decisions on their own: whether budget is zero, whether you
                need revenue estimates, and whether your real problem is click-through rate rather
                than ranking. Work down from there rather than totalling every row.
              </p>
            </div>
            <div className="cmpet-fw-card">
              <div className="cmpet-fw-icon">
                <i className="fa-solid fa-scale-unbalanced" aria-hidden="true" />
              </div>
              <h3>Break ties on how you work</h3>
              <p>
                When two tools come out level, pick the one whose allowance matches your rhythm:
                daily caps if you work a little each week, monthly caps if you research in bursts
                before a launch.
              </p>
            </div>
            <div className="cmpet-fw-card">
              <div className="cmpet-fw-icon">
                <i className="fa-solid fa-rotate-left" aria-hidden="true" />
              </div>
              <h3>Review it every quarter</h3>
              <p>
                These vendors change plans and limits often, and the tool that was right at 30
                listings is rarely the right one at 300. Put a calendar note to re-check what you
                are paying for, and cancel anything you did not open last month.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Next steps */}
      <section className="cmpet-page section cmpet-next" id="cmpseo-path">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Next steps" }}
            h2="Where to go once you have picked one"
            lead={<>A tool shows you the keyword. These pages are about what you do with it.</>}
          />
          <div className="cmpet-next-grid">
            {nextCards.map((card) => (
              <div className="cmpet-next-card" key={card.num}>
                <p className="cmpet-next-num">{card.num}</p>
                <p className="cmpet-next-label">{card.label}</p>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p className="cmpet-next-desc">{card.desc}</p>
                <p className="cmpet-next-link">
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
      <section className="cmpet-page section cmpet-faq" id="cmpseo-faqs">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-circle-question", text: "Questions" }}
            h2="Etsy SEO tools: FAQs"
            lead={<>What sellers ask us once they have read the table and want the short version.</>}
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Related services */}
      <section className="cmpet-page section cmpet-services" id="cmpseo-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-signs-post", text: "Related services" }}
            h2="The team behind whichever tool you pick"
            lead={<>A tool finds the keyword. These are the services that turn it into orders.</>}
          />
          <div className="cmpet-services-grid">
            {serviceCards.map((card) => (
              <div className="cmpet-service-card" key={card.title}>
                <div className="cmpet-service-icon">
                  <i className={card.icon} aria-hidden="true" />
                </div>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.desc}</p>
                <p className="cmpet-service-link">
                  <Link href={card.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keep reading */}
      <section className="cmpet-page section cmpet-related" id="cmpseo-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides and comparisons"
            lead={
              <>
                Where to go next, depending on whether you have picked a tool or still need the
                method.
              </>
            }
          />
          <div className="cmpet-related-grid">
            {relatedCards.map((card) => (
              <article className="cmpet-related-card" key={card.title}>
                <Link href={card.href} className="cmpet-related-img">
                  <Image
                    src={card.img}
                    alt={card.imgAlt}
                    width={card.imgW}
                    height={card.imgH}
                    loading="lazy"
                  />
                </Link>
                <div className="cmpet-related-body">
                  <p className="cmpet-related-label">{card.label}</p>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                  <p className="cmpet-related-intro">{card.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="cmpet-related-all">
            <Link href="/guides/" className="cmpet-btn-white">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cmpet-page section cmpet-cta final-cta-blue" id="cmpseo-cta">
        <div className="container">
          <h2>Not sure keywords are the problem?</h2>
          <p>
            Most Etsy shops we review are held back by photography, price or processing time — not
            by their tags. A free audit will tell you which, before you spend anything on a
            subscription.
          </p>
          <div className="cmpet-cta-btns">
            <Link href="/ecommerce-audit/" className="cmpet-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Get your free Etsy audit
            </Link>
            <Link href="/contact/" className="cmpet-btn-ghost">
              Talk to our team
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
