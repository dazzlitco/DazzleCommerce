import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Etsy SEO: The Complete Guide for 2026",
  description:
    "How Etsy search actually ranks listings: relevance, quality score, shipping price and service record. What you control, in the order worth doing it.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/etsy-seo/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/etsy-seo/",
    siteName: "Dazzle Commerce",
    title: "Etsy SEO: The Complete Guide for 2026",
    description:
      "How Etsy search actually ranks listings: relevance, quality score, shipping price and service record. What you control, in the order worth doing it.",
    modifiedTime: "2026-10-08T21:41:21-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/feed-figure.jpg",
        width: 1400,
        height: 900,
        alt: "Workspace with a laptop, camera and product materials used to prepare catalogue data",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Etsy SEO: The Complete Guide for 2026",
    description:
      "How Etsy search actually ranks listings: relevance, quality score, shipping price and service record. What you control, in the order worth doing it.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/feed-figure.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="etsg-head">
      <p className="etsg-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="etsg-lead">{lead}</p> : null}
    </div>
  );
}

function Takeaway({ children }: { children: string }) {
  return (
    <div className="etsg-takeaway">
      <p className="etsg-takeaway-label">KEY TAKEAWAY</p>
      <p>{children}</p>
    </div>
  );
}

function ExpertView({ quote, team }: { quote: string; team: string }) {
  return (
    <div className="etsg-expert">
      <p className="etsg-expert-label">EXPERT VIEW</p>
      <p className="etsg-expert-quote">&ldquo;{quote}&rdquo;</p>
      <p className="etsg-expert-attr">
        <strong>Dazzle Commerce</strong> &middot; {team}
      </p>
    </div>
  );
}

function Bullets({ items }: { items: { lead: string; rest: string }[] }) {
  return (
    <ul className="etsg-bullets">
      {items.map((item) => (
        <li key={item.lead}>
          <strong>{item.lead}</strong> {item.rest}
        </li>
      ))}
    </ul>
  );
}

function Steps({ items }: { items: { lead?: string; rest: ReactNode }[] }) {
  return (
    <div className="etsg-steps">
      {items.map((item, i) => (
        <div className="etsg-step" key={item.lead ?? i}>
          <p className="etsg-step-num">{i + 1}</p>
          <p className="etsg-step-text">
            {item.lead ? (
              <>
                <strong>{item.lead}</strong> {item.rest}
              </>
            ) : (
              item.rest
            )}
          </p>
        </div>
      ))}
    </div>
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
    <div className="etsg-table">
      <div className="etsg-trow etsg-thead">
        <p>{head[0]}</p>
        <p>{head[1]}</p>
        <p>{head[2]}</p>
      </div>
      {rows.map((row) => (
        <div className="etsg-trow" key={row[0]}>
          <p>{row[0]}</p>
          <p>{row[1]}</p>
          <p>{row[2]}</p>
        </div>
      ))}
    </div>
  );
}

function ChapterHead({ num, time, h2 }: { num: string; time: string; h2: string }) {
  return (
    <>
      <p className="etsg-chapter-eyebrow">
        <span>CHAPTER {num}</span>
        <span className="etsg-chapter-time">{time}</span>
      </p>
      <h2>{h2}</h2>
    </>
  );
}

const contentsEntries = [
  {
    num: "01",
    anchor: "#ch-how-search-works",
    title: "How Etsy search actually works",
    desc: "Two stages: a relevance filter that decides which listings are eligible, then a ranking pass that orders them on things relevance has nothing to do with.",
    time: "3 min",
  },
  {
    num: "02",
    anchor: "#ch-titles-tags",
    title: "Titles and tags: the thirteen-phrase problem",
    desc: "If you do one thing from this guide, do this one. Tags are matched as whole phrases, which makes thirteen single words the most common and most expensive mistake on Etsy.",
    time: "4 min",
  },
  {
    num: "03",
    anchor: "#ch-listing-quality",
    title: "Listing quality score, and why tags alone do not work",
    desc: "Etsy watches what shoppers do with your listing after it shows it to them. That behaviour then decides how often it shows it again.",
    time: "4 min",
  },
  {
    num: "04",
    anchor: "#ch-photos-attributes",
    title: "Photos, attributes and categories",
    desc: "Attributes and category are structured data Etsy trusts more than your prose, and photos are what decide whether the listing earns the click it was given.",
    time: "3 min",
  },
  {
    num: "05",
    anchor: "#ch-shop-structure",
    title: "Shop structure, sections and the long tail",
    desc: "Etsy ranks listings rather than shops, which changes what shop structure is for — and makes the long tail a listing-count decision.",
    time: "3 min",
  },
  {
    num: "06",
    anchor: "#ch-reviews-service",
    title: "Shipping, reviews and the service signals",
    desc: "The ranking inputs sellers never think of as SEO: shipping price, processing time, review score and case history.",
    time: "3 min",
  },
  {
    num: "07",
    anchor: "#ch-ads-and-organic",
    title: "Etsy Ads and organic: the real relationship",
    desc: "Ads do not buy rank. They buy sales, and sales feed the quality score that does affect rank. That is the whole mechanism, and it is routinely oversold.",
    time: "2 min",
  },
  {
    num: "08",
    anchor: "#ch-measure",
    title: "Measuring Etsy SEO properly",
    desc: "Shop views is the wrong number. Etsy gives you impressions, visits and orders per listing, and the ratios between them are the only useful diagnosis.",
    time: "3 min",
  },
];

const summaryItems = [
  "Etsy ranks listings, not shops. There is no shop-level authority to build — a strong listing on a new shop beats a weak listing on an old one.",
  "Your thirteen tags are the keyword surface, not the title. Tags are matched as whole phrases, so thirteen single words wastes most of the space you were given.",
  "Listing quality score is a ranking factor and it is behavioural: views, favourites and purchases per impression. A listing nobody clicks will not be shown, whatever its tags say.",
  "Shipping price and delivery speed are ranking inputs on Etsy in a way they are not on Google. Free shipping guarantees and realistic processing times move position directly.",
  "Etsy Ads do not improve organic rank, but the sales they generate do, because conversion feeds quality score. That is the only honest connection between the two.",
];

const audienceCards = [
  {
    icon: "fa-user-tie",
    title: "Sellers running their own shop",
    desc: "You write the listings yourself and want to know which parts of Etsy SEO are real and which are sold to you by tag-generator tools.",
  },
  {
    icon: "fa-store",
    title: "Shops with a catalogue to maintain",
    desc: "You have a few hundred listings or more and need a defensible order of work rather than a list of forty recommendations applied to everything.",
  },
  {
    icon: "fa-magnifying-glass",
    title: "Brands adding Etsy as a second channel",
    desc: "You already sell on your own store or on Amazon and need to know why the playbook that works there does not transfer.",
  },
];

const exampleCards = [
  {
    label: "TAGS",
    title: "Thirteen words to thirteen phrases",
    before:
      "Tags: ring, silver, handmade, gift, jewellery, boho, dainty, stacking, minimal, chunky, women, wedding, bridal",
    after:
      "Tags: chunky silver ring, stacking ring set, boho silver jewellery, handmade ring uk, dainty silver band, gift for her, bridesmaid ring, minimal silver ring, thumb ring silver, hammered silver ring, mothers day jewellery, ring for wife, sterling silver gift",
    outcome:
      "Same thirteen slots. The first set competes for queries nobody types alone; the second set competes for thirteen phrases a real shopper would. This is the single most common change we make, and it is free.",
  },
  {
    label: "TITLE",
    title: "Keyword-stuffed to readable",
    before:
      "“Silver Ring Chunky Ring Stacking Ring Boho Ring Gift Ring Handmade Ring Dainty Ring Minimal Ring Statement Ring Jewellery”",
    after: "“Chunky Hammered Silver Ring — Handmade Stacking Band, Gift for Her”",
    outcome:
      "The first title ranks and then nobody clicks it, because the shopper reading the first forty characters on a phone cannot tell what the item is. The second ranks for fewer phrases and earns a far better click rate — which Etsy then rewards.",
  },
  {
    label: "SHIPPING",
    title: "Postage charged separately, or priced in",
    before: "Item £18, postage £4.20 at checkout. No free shipping guarantee.",
    after: "Item £22.50, postage free. Qualifies for the guarantee.",
    outcome:
      "Nearly the same landed cost, a better position in search, and a better conversion rate because the price shown is the price paid. This only works if you have done the postage arithmetic by weight and destination first — absorbed blindly on heavy or international items it creates a negative-margin bestseller.",
  },
];

const checklistCards = [
  {
    icon: "fa-flag-checkered",
    title: "Shop foundations",
    sub: "Do these once, properly, before touching a single tag.",
    items: [
      "Every listing in the deepest category that genuinely fits it",
      "Every attribute field filled, including the optional ones",
      "Shop policies, About section and shop photo complete",
      "Processing times set to what you hit every week, not your best week",
      "Postage costed by weight and destination, then a free-shipping decision made",
      "Search Analytics checked once to establish a baseline before you change anything",
    ],
  },
  {
    icon: "fa-layer-group",
    title: "Every listing",
    sub: "Run this on the twenty listings with the most impressions first.",
    items: [
      "First photo square, bright, product filling the frame, legible as a thumbnail",
      "All ten image slots used, including scale, detail and in-use shots",
      "Title readable in the first forty characters, not stuffed to 140",
      "All thirteen tags used, every one a two-to-four word phrase",
      "No duplicate or near-duplicate tags competing for the same slot",
      "Occasion, recipient and style covered somewhere in the tags",
    ],
  },
  {
    icon: "fa-gauge-high",
    title: "Monthly review",
    sub: "Twenty minutes, once a month.",
    items: [
      "Impressions, visits and orders pulled per listing from Search Analytics",
      "Listings sorted into relevance problems, click problems and conversion problems",
      "One change made per listing, not thirteen",
      "Changes from three weeks ago reviewed before new ones are made",
      "Comparison against the same weeks last year, not last month",
      "Any case or late dispatch from the period reviewed for cause",
    ],
  },
];

const serviceCards = [
  {
    icon: "fa-magnifying-glass",
    title: "Etsy Shop Management",
    href: "/etsy-shop-management/",
    desc: "Listing optimisation, photography, tag strategy and the service metrics, run as one programme.",
  },
  {
    icon: "fa-bag-shopping",
    title: "Product Photography",
    href: "/ecommerce-product-photography/",
    desc: "The first photograph is the highest-leverage thing on an Etsy listing. This is who shoots it.",
  },
  {
    icon: "fa-code",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    desc: "Etsy alongside Amazon, eBay and your own store, planned as one channel mix rather than four silos.",
  },
];

const relatedCards = [
  {
    img: "/images/ecs-hero.webp",
    alt: "Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win",
    w: 1792,
    h: 1120,
    time: "Complete guide · 38 min",
    title: "The Complete Guide to eCommerce SEO",
    href: "/guides/ecommerce-seo/",
    desc: "The Google version: how search works on your own store, where none of Etsy’s rules apply.",
  },
  {
    img: "/images/gdx-mkt.webp",
    alt: "Warehouse team preparing marketplace orders for dispatch",
    w: 1792,
    h: 1344,
    time: "Complete guide · 34 min",
    title: "The Complete Guide to Marketplace Selling",
    href: "/guides/marketplace-selling/",
    desc: "Etsy alongside Amazon, eBay and Walmart: which channels are worth the operational load.",
  },
  {
    img: "/images/gdx-pdp.webp",
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    w: 1792,
    h: 1344,
    time: "Short guide · 8 min",
    title: "The Product Page Standard",
    href: "/blog/nine-product-page-elements-that-move-conversion/",
    desc: "The conversion side of the same problem, for when your own store is the destination.",
  },
];

export default function EtsySeoGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="etsg-page etsg-hero" id="etsyseo-hero">
        <div className="container">
          <nav className="etsg-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>Etsy SEO</span>
          </nav>
          <div className="etsg-pills">
            <Link href="/guides/" className="etsg-pill">
              Complete guide
            </Link>
            <Link href="/marketplace-management-marketing/" className="etsg-pill">
              Marketplaces
            </Link>
          </div>
          <h1>The Complete Guide to Etsy SEO</h1>
          <p className="etsg-hero-intro">
            So what is Etsy SEO, and why does the Google playbook not transfer? Etsy runs its own
            search engine. It ranks on things Google does not measure at all — listing quality
            score, shipping price, your customer service record — and it gives you thirteen tags
            and a 140-character title to work with. SEO for Etsy is therefore a listing craft
            problem far more than a keyword problem. This guide covers what Etsy search actually
            weighs, which of those weights you control, and where the effort pays.
          </p>
          <div className="etsg-meta">
            <div className="etsg-meta-item">
              <p className="etsg-meta-label">CHAPTERS</p>
              <p className="etsg-meta-value">8 chapters</p>
            </div>
            <div className="etsg-meta-item">
              <p className="etsg-meta-label">READING TIME</p>
              <p className="etsg-meta-value">24 min read</p>
            </div>
            <div className="etsg-meta-item">
              <p className="etsg-meta-label">LAST UPDATED</p>
              <p className="etsg-meta-value">9 October 2026</p>
            </div>
            <div className="etsg-meta-item">
              <p className="etsg-meta-label">LEVEL</p>
              <p className="etsg-meta-value">Beginner to intermediate</p>
            </div>
          </div>
          <div className="etsg-hero-btns">
            <Link href="#ch-how-search-works" className="etsg-btn">
              <i className="fa-solid fa-book-open" aria-hidden="true" />
              Start reading
            </Link>
            <Link href="#etsyseo-checklists" className="etsg-btn-outline">
              Jump to the checklists
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="etsg-hero-img">
            <Image
              src="/images/gdx-feed.webp"
              alt="Workspace with a laptop, camera and product materials used to prepare catalogue data"
              width={1408}
              height={938}
              priority
            />
            <p className="etsg-hero-cap">
              Etsy ranks listings, not shops. Almost everything that moves a listing is inside the
              listing.
            </p>
          </div>
        </div>
      </section>

      {/* Executive summary */}
      <section className="etsg-page section" id="etsyseo-summary">
        <div className="container">
          <div className="etsg-summary-card">
            <p className="etsg-plain-eyebrow">EXECUTIVE SUMMARY</p>
            <h2>What this guide argues, in five points</h2>
            <p className="etsg-summary-intro">
              Etsy SEO is less about keywords than sellers expect and more about the things Etsy
              can measure about your shop. Relevance gets you into the candidate set; listing
              quality score, shipping price and your service record decide where in that set you
              land. Most sellers spend all their effort on the first part and none on the second.
            </p>
            <ul className="etsg-summary-list">
              {summaryItems.map((item) => (
                <li key={item.slice(0, 24)}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="etsg-summary-close">
              Everything below is the detail behind those five points, in the order we work
              through them when we take over an Etsy shop.
            </p>
          </div>
        </div>
      </section>

      {/* Contents */}
      <section className="etsg-page section" id="etsyseo-contents">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-camera", text: "Contents" }}
            h2="Eight chapters"
            lead="Read it in order the first time. After that, the chapter index is the useful part of this Etsy SEO guide."
          />
          <div className="etsg-contents-grid">
            {contentsEntries.map((entry) => (
              <div className="etsg-contents-card" key={entry.num}>
                <div className="etsg-contents-row">
                  <p className="etsg-contents-num">{entry.num}</p>
                  <div className="etsg-contents-text">
                    <h3>
                      <Link href={entry.anchor}>{entry.title}</Link>
                    </h3>
                    <p className="etsg-contents-desc">{entry.desc}</p>
                    <p className="etsg-contents-time">{entry.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="etsg-page section" id="etsyseo-audience">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Who this guide is for"
            lead="Written for people who own the outcome on an Etsy shop, whether or not they do the work themselves."
          />
          <div className="etsg-audience-grid">
            {audienceCards.map((card) => (
              <div className="etsg-audience-card" key={card.title}>
                <div className="etsg-audience-head">
                  <span className="etsg-audience-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="etsg-not-for">
            <p className="etsg-not-for-label">NOT WRITTEN FOR</p>
            <p>
              People looking for a tool that does it for them. Etsy SEO tools will sell you keyword
              volume estimates that Etsy does not publish and cannot confirm — every number they
              show is modelled from a sample they will not describe. Etsy’s own Search Analytics
              tells you the queries your listings were actually shown for, which no third-party
              tool can. If you do want to compare the tools honestly, including what each one
              costs, we have <Link href="/guides/comparisons/etsy-seo-tools/">compared six of them</Link>.
              The work in this guide is listing craft, photography, pricing and service, most of
              it done by a person who understands what they sell.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="etsg-page section" id="etsyseo-chapters">
        <div className="container">
          <div className="etsg-chapters-row">
            <aside className="etsg-index">
              <div className="etsg-index-card">
                <p className="etsg-index-label">CHAPTERS</p>
                <ul>
                  {contentsEntries.map((entry) => (
                    <li key={entry.num}>
                      <Link href={entry.anchor}>
                        <strong>{entry.num}</strong>
                        {entry.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
            <div className="etsg-chapters-col">
              {/* Chapter 01 */}
              <article className="etsg-chapter" id="ch-how-search-works">
                <ChapterHead num="01" time="3 min" h2="How Etsy search actually works" />
                <p className="etsg-standfirst">
                  What is SEO on Etsy actually doing? Search runs in two stages, and almost all
                  seller effort goes into the first one. Stage one is a relevance filter: does this
                  listing match the query at all? Everything that survives goes into a candidate
                  set. Stage two orders that set using signals that have nothing to do with
                  keywords — what shoppers do with your listing, what you charge for postage, and
                  how you have handled orders in the past. SEO on Etsy is mostly the second stage,
                  and almost nobody works on it.
                </p>
                <p>
                  Etsy has published the broad shape of this for years. The weights are not public
                  and anyone who tells you otherwise is guessing, but the inputs are known. Here is
                  what each one measures and how much of it is actually in your hands.
                </p>
                <div className="etsg-table-block">
                  <DivTable
                    head={["Ranking input", "What Etsy is measuring", "How much you control"]}
                    rows={[
                      [
                        "Relevancy",
                        "Whether your title, tags, attributes and category match the query",
                        "Fully. The only stage that is pure keyword work.",
                      ],
                      [
                        "Listing quality score",
                        "Views, favourites and purchases per impression, per listing",
                        "Indirectly — through photos, price and the first line of copy",
                      ],
                      [
                        "Recency",
                        "A small, temporary lift when a listing is created or renewed",
                        "Fully, and worth far less than renewal advice claims",
                      ],
                      [
                        "Shipping price",
                        "Whether the item qualifies for a free shipping guarantee in its market",
                        "Fully. Probably the cheapest ranking gain on this list.",
                      ],
                      [
                        "Customer and market experience",
                        "Review score, completed-case history, policy and About completeness",
                        "Fully, but slowly — this one is earned, not configured",
                      ],
                      [
                        "Shopper habits and location",
                        "Personalisation to the individual shopper and their market",
                        "Nothing — which is why your own searches mislead you",
                      ],
                    ]}
                  />
                  <p className="etsg-after-para">
                    The weights are not published. What is clear from the inputs is that only the
                    first row is keyword work, and most sellers spend all their time there.
                  </p>
                </div>
                <Takeaway>
                  Keywords get you into the candidate set. They do not decide where you sit inside
                  it. If your listings are relevant and still invisible, the problem is in rows two
                  to five, not in your tags.
                </Takeaway>
                <h3>Why you cannot trust your own Etsy searches</h3>
                <p>
                  Etsy personalises results to the shopper: their browsing history, their
                  favourites, their location and their market. Searching for your own keyword while
                  logged into your own account tells you almost nothing about where a stranger sees
                  you.
                </p>
                <Bullets
                  items={[
                    {
                      lead: "Use Etsy Search Analytics instead.",
                      rest: "It reports the queries your listings were actually shown for, and your position in them, which no amount of manual searching will give you.",
                    },
                    {
                      lead: "Treat third-party tag volumes with suspicion.",
                      rest: "Etsy does not publish search volume. Every tool that shows you a number is estimating it, usually from a sample it will not describe.",
                    },
                    {
                      lead: "Never judge a change by searching for it yourself.",
                      rest: "Judge it on impressions and visits per listing over the following three to four weeks.",
                    },
                  ]}
                />
              </article>

              {/* Chapter 02 */}
              <article className="etsg-chapter" id="ch-titles-tags">
                <ChapterHead num="02" time="4 min" h2="Titles and tags: the thirteen-phrase problem" />
                <p className="etsg-standfirst">
                  If you do one thing from this guide, do this one. Etsy gives you a 140-character
                  title and thirteen tags of up to twenty characters each. Tags are matched as
                  whole phrases, which means thirteen single words throws away most of the surface
                  area you were given — and it is the single most common mistake in Etsy SEO.
                </p>
                <p>
                  A tag reading <em>ring</em> competes with every ring on the platform and wins
                  nothing. A tag reading <em>chunky silver ring</em> competes for a phrase a real
                  shopper types and a far smaller field. Thirteen multi-word tags give you thirteen
                  chances at a specific query; thirteen single words give you thirteen chances at
                  queries you will never rank for.
                </p>
                <p>
                  The title and the tags are read together, so repeating a tag verbatim in the
                  title adds nothing. Use the title for the phrases that matter most and the tags
                  for the variations you could not fit.
                </p>
                <div className="etsg-chapter-img">
                  <Image
                    src="/images/tvv-flatlay.webp"
                    alt="Flat lay of consumer products and packaging representing an eCommerce product catalogue"
                    width={1920}
                    height={1280}
                    loading="lazy"
                  />
                  <p className="etsg-chapter-cap">
                    Write the title for the shopper first. A title stuffed to 140 characters
                    converts worse, and conversion is itself a ranking input.
                  </p>
                </div>
                <h3>How to use the thirteen tags</h3>
                <Steps
                  items={[
                    {
                      lead: "Use all thirteen, every time.",
                      rest: "An unused tag is a free entry into a candidate set that you simply declined. There is no penalty for filling them and no benefit to restraint.",
                    },
                    {
                      lead: "Multi-word phrases, not single words.",
                      rest: (
                        <>
                          Two to four words each. Etsy matches the phrase, so{" "}
                          <em>personalised dog collar</em> is one tag, not three.
                        </>
                      ),
                    },
                    {
                      lead: "No duplicates, no near-duplicates.",
                      rest: (
                        <>
                          <em>Silver ring</em> and <em>rings silver</em> occupy two slots and reach
                          the same shoppers. Spend the second slot on a different intent.
                        </>
                      ),
                    },
                    {
                      lead: "Mix broad and specific deliberately.",
                      rest: "Roughly three or four broad phrases, the rest long-tail. The long tail is where a new shop actually gets its first impressions.",
                    },
                    {
                      lead: "Include occasion, recipient and style.",
                      rest: (
                        <>
                          Etsy demand is heavily gift-driven: <em>gift for new mum</em>,{" "}
                          <em>cottagecore wall art</em>, <em>groomsmen gift box</em>. These rarely
                          appear in product descriptions and almost always appear in searches.
                        </>
                      ),
                    },
                  ]}
                />
                <p>
                  One caveat that is easy to miss: the first forty characters or so of the title
                  are what a shopper reads in the results grid, on a phone, before anything else. A
                  title that front-loads keywords and leaves the actual product name until
                  character ninety will rank and then fail to earn the click — which feeds straight
                  back into quality score and undoes the ranking.
                </p>
              </article>

              {/* Chapter 03 */}
              <article className="etsg-chapter" id="ch-listing-quality">
                <ChapterHead
                  num="03"
                  time="4 min"
                  h2="Listing quality score, and why tags alone do not work"
                />
                <p className="etsg-standfirst">
                  This is the chapter that explains the shops with immaculate tags and no traffic.
                  Etsy measures what shoppers do with a listing after showing it to them — how
                  often they click it, favourite it and buy it, relative to how often it appeared.
                  A listing that is shown and ignored gets shown less.
                </p>
                <p>
                  The mechanism is self-reinforcing in both directions, which is why early
                  performance matters more than it should. A listing that converts well from its
                  first hundred impressions gets more impressions and converts more. A listing that
                  does not gets quietly buried, and no amount of re-tagging rescues it if the
                  reason for the low click rate was the photograph or the price.
                </p>
                <div className="etsg-chapter-img">
                  <Image
                    src="/images/gdx-feed.webp"
                    alt="Workspace with a laptop, camera and product materials used to prepare catalogue data"
                    width={1408}
                    height={938}
                    loading="lazy"
                  />
                  <p className="etsg-chapter-cap">
                    The first photograph is doing more ranking work than any tag on the listing.
                  </p>
                </div>
                <h3>What feeds the quality score</h3>
                <div className="etsg-table-block">
                  <DivTable
                    head={["Signal", "What it tells Etsy", "What actually moves it"]}
                    rows={[
                      [
                        "Click rate from the results grid",
                        "Your photo and price are competitive for that query",
                        "The first photograph, then the price. Not the tags.",
                      ],
                      [
                        "Favourites",
                        "Interest ahead of intent — often a gift being saved",
                        "A specific title and photos that show scale and detail",
                      ],
                      [
                        "Conversion rate",
                        "The listing delivers what the search result promised",
                        "Shipping cost, review count, and the first three photos",
                      ],
                      [
                        "Shop service record",
                        "Completed cases, late dispatch, review average",
                        "Processing times you can genuinely hit, every time",
                      ],
                      [
                        "Listing age and renewal",
                        "A brief, temporary freshness lift only",
                        "Nothing worth paying for — renewing weekly is a myth",
                      ],
                    ]}
                  />
                  <p className="etsg-after-para">
                    Notice that four of these six are not writing tasks. On a shop with good tags
                    and poor traffic, the problem is almost always in this table rather than in the
                    keywords.
                  </p>
                </div>
                <h3>Diagnosing a listing nobody clicks</h3>
                <Steps
                  items={[
                    {
                      rest: "Open Search Analytics and read impressions against visits for that listing. High impressions and low visits is a click problem, not a keyword problem — you are already being shown.",
                    },
                    {
                      rest: "Replace the first photograph before touching anything else. Square, well lit, the product filling the frame, legible at thumbnail size on a phone. This is the highest-leverage change available on Etsy.",
                    },
                    {
                      rest: "Check the landed price against the first page of results for your main query, shipping included. Etsy shoppers compare delivered cost, and a free shipping guarantee changes both the comparison and the ranking.",
                    },
                    {
                      rest: "Only then revisit the tags — and when you do, change a few and wait three weeks. Changing all thirteen at once leaves you unable to tell which change did anything.",
                    },
                  ]}
                />
                <div className="etsg-chapter-cta">
                  <p>
                    If you have a few hundred listings and no time to work through them one at a
                    time, that triage is what our Etsy engagements do first.
                  </p>
                  <Link href="/etsy-shop-management/" className="etsg-btn-outline">
                    How we run Etsy shops
                  </Link>
                </div>
              </article>

              {/* Chapter 04 */}
              <article className="etsg-chapter" id="ch-photos-attributes">
                <ChapterHead num="04" time="3 min" h2="Photos, attributes and categories" />
                <p className="etsg-standfirst">
                  Three parts of the listing that sellers treat as admin and Etsy treats as data.
                  Attributes and category are structured fields the platform trusts more than your
                  prose, and photos decide whether the impression you earned turns into a visit.
                </p>
                <p>
                  Choosing the most specific category available matters more than it looks:
                  category determines which attribute fields you are even offered, and those
                  attributes are how Etsy matches filtered browsing. A listing in a vague category
                  cannot be filtered into, no matter what its tags say.
                </p>
                <div className="etsg-chapter-img">
                  <Image
                    src="/images/epp-feed.webp"
                    alt="Operations worker checking catalogue details against a clipboard beside packed cartons"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <p className="etsg-chapter-cap">
                    Attributes are the part of the listing most sellers leave half-filled, and the
                    part Etsy reads most literally.
                  </p>
                </div>
                <Steps
                  items={[
                    {
                      lead: "Pick the deepest category that genuinely fits.",
                      rest: "Not the one that feels broadest. Depth unlocks attribute fields, and attribute fields are what filtered browsing uses.",
                    },
                    {
                      lead: "Fill every attribute offered, including the optional ones.",
                      rest: "Colour, material, occasion, recipient, height, width. Each one is a filter a shopper may be standing behind.",
                    },
                    {
                      lead: "First photo: square, bright, product filling the frame.",
                      rest: "It is judged at thumbnail size on a phone. If it is unreadable small, nothing else in the listing gets a chance.",
                    },
                    {
                      lead: "Use the full ten image slots.",
                      rest: "Scale against a known object, detail, the item in use, packaging, and variations. Listings with more images convert better, and conversion is a ranking input.",
                    },
                    {
                      lead: "Add a video if the item moves, catches light or has texture.",
                      rest: "Jewellery, textiles and anything with a mechanism benefit most. Static products gain little.",
                    },
                    {
                      lead: "Do not use the photo to carry text.",
                      rest: "Overlaid promotional text reads as noise at thumbnail size and dates the listing the moment the offer ends.",
                    },
                  ]}
                />
                <div className="etsg-table-block">
                  <div className="etsg-stat-grid">
                    <div className="etsg-stat-card">
                      <h4>Deepest</h4>
                      <p className="etsg-stat-value">category that fits</p>
                      <p className="etsg-stat-note">
                        Depth unlocks the attribute fields shoppers filter on
                      </p>
                    </div>
                    <div className="etsg-stat-card">
                      <h4>All ten</h4>
                      <p className="etsg-stat-value">image slots used</p>
                      <p className="etsg-stat-note">Scale, detail, in use, packaging, variations</p>
                    </div>
                    <div className="etsg-stat-card">
                      <h4>First photo</h4>
                      <p className="etsg-stat-value">before anything else</p>
                      <p className="etsg-stat-note">Judged at thumbnail size, on a phone, in a grid</p>
                    </div>
                  </div>
                  <p className="etsg-after-para">
                    Working rules from the Etsy shops we manage rather than published platform
                    guidance.
                  </p>
                </div>
                <Takeaway>
                  Attributes and category are the only part of Etsy SEO where filling in a form
                  reliably helps. Do that work once, properly, across the catalogue, before you
                  spend another hour on tags.
                </Takeaway>
              </article>

              {/* Chapter 05 */}
              <article className="etsg-chapter" id="ch-shop-structure">
                <ChapterHead num="05" time="3 min" h2="Shop structure, sections and the long tail" />
                <p className="etsg-standfirst">
                  Etsy ranks listings, not shops. That single fact changes what shop structure is
                  for: it is not an authority hierarchy, it is a browsing aid and a coverage
                  decision.
                </p>
                <p>
                  It also means there is no shop-level equivalent of domain authority to build. A
                  well-made listing in a shop opened last month can outrank a weak listing in a
                  shop with ten thousand sales, which is both the most encouraging and the most
                  demanding thing about the platform. There is nowhere to hide a bad listing.
                </p>
                <Steps
                  items={[
                    {
                      lead: "One listing per distinct search, not per variation.",
                      rest: "Three colours of the same mug belong on one listing with variations. A mug and a matching coaster are two searches and two listings.",
                    },
                    {
                      lead: "Use shop sections as the browsing layer.",
                      rest: "They do not rank in Etsy search, but they keep a visitor who arrived on one listing moving through the shop, which is where repeat-order value comes from.",
                    },
                    {
                      lead: "Breadth beats depth for coverage.",
                      rest: "Twenty listings covering twenty distinct phrases get more impressions than five listings re-tagged twenty ways. Each listing is a separate entry into search.",
                    },
                    {
                      lead: "But not padding.",
                      rest: "Near-duplicate listings compete with each other, split the behavioural signal that feeds quality score, and read as spam to shoppers comparing them side by side.",
                    },
                  ]}
                />
                <div className="etsg-table-block">
                  <DivTable
                    head={["Decision", "The question it answers", "What gets it wrong"]}
                    rows={[
                      [
                        "Variations",
                        "Same product, different colour or size?",
                        "Splitting them into separate listings that then compete",
                      ],
                      [
                        "Separate listings",
                        "Would a shopper search for these differently?",
                        "Merging two real searches into one listing to save effort",
                      ],
                      [
                        "Shop sections",
                        "How does a visitor browse once they arrive?",
                        "Expecting sections to rank — they are navigation, not search",
                      ],
                      [
                        "Catalogue size",
                        "How many distinct phrases can we honestly cover?",
                        "Padding the shop with near-duplicates to look bigger",
                      ],
                    ]}
                  />
                  <p className="etsg-after-para">
                    The first two rows are where most shops lose impressions, and both are decided
                    before a single tag is written.
                  </p>
                </div>
              </article>

              {/* Chapter 06 */}
              <article className="etsg-chapter" id="ch-reviews-service">
                <ChapterHead num="06" time="3 min" h2="Shipping, reviews and the service signals" />
                <p className="etsg-standfirst">
                  The ranking inputs no seller thinks of as SEO, and the ones we most often find
                  holding a shop back.
                </p>
                <p>
                  Etsy is unusual in letting commercial terms affect search position directly. On
                  Google, shipping cost is a conversion factor. On Etsy it is a ranking factor,
                  because Etsy is trying to protect the shopper experience of its own marketplace.
                  That makes several of these the cheapest improvements available — and all of them
                  are decisions rather than writing.
                </p>
                <div className="etsg-table-block">
                  <DivTable
                    head={["Signal", "Why Etsy weighs it", "What to do about it"]}
                    rows={[
                      [
                        "Free shipping guarantee",
                        "Etsy promotes it to shoppers in its own marketing",
                        "Price it into the item and qualify, or model what the loss actually costs",
                      ],
                      [
                        "Processing time",
                        "Delivery estimates shoppers see before they buy",
                        "Quote the time you hit every week, not your best week",
                      ],
                      [
                        "Review score and count",
                        "Direct evidence of shopper satisfaction",
                        "Ask after delivery, never before. Volume matters as much as average.",
                      ],
                      [
                        "Completed cases",
                        "A case opened against you is a failure Etsy had to handle",
                        "Resolve in messages before a case is opened. This is the one with teeth.",
                      ],
                      [
                        "Shop completeness",
                        "Policies, About section, FAQs, shop photo",
                        "A one-hour job that most shops never finish",
                      ],
                    ]}
                  />
                  <p className="etsg-after-para">
                    None of these require a keyword decision. All of them are settings, policies or
                    habits, which is why they are the first thing we change on a shop that is
                    already well tagged.
                  </p>
                </div>
                <Bullets
                  items={[
                    {
                      lead: "Do not qualify for free shipping by accident.",
                      rest: "Work out the real postage cost by weight and destination first, then decide. Absorbing it blindly on heavy or international items is how sellers discover a negative-margin bestseller.",
                    },
                    {
                      lead: "Pad processing time deliberately.",
                      rest: "Dispatching early is invisible upside; dispatching late costs you a service metric and sometimes a case. Quote the honest worst case.",
                    },
                    {
                      lead: "Never buy reviews or offer anything for one.",
                      rest: "Etsy detects incentivised reviews and the penalty is to the shop, not the listing — the one place where shop-level damage genuinely exists.",
                    },
                  ]}
                />
              </article>

              {/* Chapter 07 */}
              <article className="etsg-chapter" id="ch-ads-and-organic">
                <ChapterHead num="07" time="2 min" h2="Etsy Ads and organic: the real relationship" />
                <p className="etsg-standfirst">
                  Etsy Ads do not buy organic rank. They buy impressions, those impressions can buy
                  sales, and sales feed the quality score that does affect rank. That is the entire
                  mechanism, and it is routinely oversold in both directions.
                </p>
                <p>
                  So the honest position is in between the two claims you will read. Advertising a
                  listing will not lift it organically by itself. Advertising a listing that
                  converts well can lift it, because you are buying the behavioural signal faster
                  than organic impressions would deliver it. Advertising a listing that converts
                  badly buys you nothing and burns budget confirming the listing has a problem.
                </p>
                <Steps
                  items={[
                    {
                      lead: "Fix the listing before you advertise it.",
                      rest: "Ads on a listing with a weak first photo are a fast way to pay for proof that the photo is weak.",
                    },
                    {
                      lead: "Advertise your proven converters, not your slow movers.",
                      rest: "The instinct is backwards: spend where conversion already works, because that is the only spend that compounds into rank.",
                    },
                    {
                      lead: "Judge ads on their own return, separately.",
                      rest: "Do not credit an ad campaign with organic lift unless you can see impressions rising on listings you did not advertise.",
                    },
                    {
                      lead: "Treat Offsite Ads as a cost of sale, not a channel.",
                      rest: "Above the revenue threshold it is mandatory and the fee applies to attributed orders, so it belongs in your margin model rather than your marketing plan.",
                    },
                  ]}
                />
                <Takeaway>
                  Ads accelerate a listing that already works and waste money on one that does not.
                  Nobody can buy their way past a bad first photograph.
                </Takeaway>
              </article>

              {/* Chapter 08 */}
              <article className="etsg-chapter" id="ch-measure">
                <ChapterHead num="08" time="3 min" h2="Measuring Etsy SEO properly" />
                <p className="etsg-standfirst">
                  Shop views is the wrong number. Etsy gives you impressions, visits and orders per
                  listing, and the ratios between those three are the only diagnosis that tells you
                  what to fix.
                </p>
                <p>
                  Read them as a funnel. Low impressions is a relevance problem: your tags,
                  attributes and category are not getting you into the candidate set. High
                  impressions with low visits is a click problem: photo and price. Good visits with
                  low orders is a listing problem: description, reviews, shipping cost. Three
                  different diagnoses, three different fixes, and almost everyone treats all three
                  as a tag problem.
                </p>
                <Bullets
                  items={[
                    {
                      lead: "Work in Search Analytics, per listing.",
                      rest: "It reports the queries you were shown for and your position in them. Nothing you can do by searching manually comes close.",
                    },
                    {
                      lead: "Change one thing and wait three weeks.",
                      rest: "Etsy needs impressions to re-score a listing. Changing all thirteen tags at once destroys your ability to attribute the result.",
                    },
                    {
                      lead: "Separate seasonal movement from your own work.",
                      rest: "Most Etsy categories swing hard from October to December. Compare against the same weeks last year, not last month.",
                    },
                    {
                      lead: "Track orders per listing, not shop revenue.",
                      rest: "Shop revenue hides the fact that four listings are carrying the shop and two hundred are inert.",
                    },
                  ]}
                />
                <ExpertView
                  quote="When a shop tells us its tags are perfect and nothing ranks, the tags usually are fine. We change the first photograph on the twenty listings with the most impressions, and the traffic problem turns out to have been a click problem all along."
                  team="Marketplace team"
                />
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Worked examples */}
      <section className="etsg-page section" id="etsyseo-examples">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Worked examples" }}
            h2="Three decisions, before and after"
            lead="Real shapes of the three decisions that come up on almost every Etsy shop we take over."
          />
          <div className="etsg-examples-grid">
            {exampleCards.map((card) => (
              <div className="etsg-example-card" key={card.label}>
                <p className="etsg-example-label">{card.label}</p>
                <h3>{card.title}</h3>
                <div className="etsg-before-after">
                  <p className="etsg-example-pair">
                    <strong>Before</strong>
                    <br />
                    {card.before}
                  </p>
                  <p className="etsg-example-pair">
                    <strong>After</strong>
                    <br />
                    {card.after}
                  </p>
                </div>
                <p className="etsg-example-outcome">{card.outcome}</p>
              </div>
            ))}
          </div>
          <p className="etsg-section-footnote">
            Anonymised from Etsy shops we manage. The shapes recur; the specifics will not match
            your catalogue exactly.
          </p>
        </div>
      </section>

      {/* Three checklists */}
      <section className="etsg-page section" id="etsyseo-checklists">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Take these with you" }}
            h2="Three checklists"
            lead="Written to be worked through rather than read. Nothing here needs a paid tool."
          />
          <div className="etsg-checklist-grid">
            {checklistCards.map((card) => (
              <div className="etsg-checklist-card" key={card.title}>
                <div className="etsg-checklist-head">
                  <span className="etsg-checklist-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <div className="etsg-checklist-text">
                    <h3>{card.title}</h3>
                    <p className="etsg-checklist-sub">{card.sub}</p>
                  </div>
                </div>
                <ul className="etsg-checklist">
                  {card.items.map((item) => (
                    <li key={item.slice(0, 24)}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="etsg-section-footnote">
            Copy these into your own tracker. There is no download form and no email wall.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="etsg-page section" id="etsyseo-frameworks">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Frameworks" }}
            h2="Two frameworks worth keeping"
            lead="The two decisions that come up repeatedly, written down so they stop being reargued."
          />
          <div className="etsg-frameworks">
            <div className="etsg-framework-card">
              <p className="etsg-framework-label">FRAMEWORK ONE</p>
              <h3>The tag allocation table</h3>
              <p className="etsg-framework-intro">
                Thirteen tags is a budget, and most shops spend it badly. Allocate the slots by
                intent rather than filling them with synonyms, and check each candidate against
                two tests: would a shopper type this phrase, and does my listing genuinely answer
                it?
              </p>
              <div className="etsg-table-block">
                <DivTable
                  head={["Tag type", "How many slots", "Why"]}
                  rows={[
                    [
                      "Product plus main attribute",
                      "3 to 4",
                      "Your core demand. Specific enough to rank, broad enough to have volume.",
                    ],
                    [
                      "Occasion or recipient",
                      "3 to 4",
                      "Etsy demand is heavily gift-driven and these rarely appear in descriptions",
                    ],
                    [
                      "Style or aesthetic",
                      "2 to 3",
                      "How Etsy shoppers actually browse: cottagecore, minimal, art deco",
                    ],
                    [
                      "Long-tail specific",
                      "2 to 3",
                      "Low volume, low competition. Where a new shop gets its first impressions.",
                    ],
                    [
                      "Single generic words",
                      "0",
                      "“Ring”, “gift”, “handmade” — a slot spent on a query you cannot win",
                    ],
                  ]}
                />
                <p className="etsg-after-para">
                  If a tag duplicates a phrase already in your title, you have spent a slot twice.
                  The title and tags are read together.
                </p>
              </div>
              <p className="etsg-framework-close">
                Applies per listing. Two listings in the same shop should not share all thirteen
                tags, or they compete with each other.
              </p>
            </div>
            <div className="etsg-framework-card">
              <p className="etsg-framework-label">FRAMEWORK TWO</p>
              <h3>The Etsy SEO priority order</h3>
              <p className="etsg-framework-intro">
                When everything needs work, the order matters more than the list. Each step assumes
                the one above it has cleared, because effort at step five is wasted while step one
                is wrong.
              </p>
              <Steps
                items={[
                  {
                    lead: "Category and attributes.",
                    rest: "Across the whole catalogue, once, properly. Without this the listing cannot be filtered into, whatever its tags say.",
                  },
                  {
                    lead: "Shipping and processing.",
                    rest: "Postage costed, free-shipping decision made, processing times honest. Settings, not writing, and they move position directly.",
                  },
                  {
                    lead: "First photographs.",
                    rest: "On the twenty listings with the most impressions. The largest single source of upside on most shops.",
                  },
                  {
                    lead: "Titles.",
                    rest: "Readable in the first forty characters, carrying the two or three phrases that matter most.",
                  },
                  {
                    lead: "Tags.",
                    rest: "All thirteen, allocated by the table above. This is where almost everyone starts and it belongs fifth.",
                  },
                  {
                    lead: "Reviews and service record.",
                    rest: "Slow, compounding, and the only thing on this list a competitor cannot copy in an afternoon.",
                  },
                ]}
              />
              <p className="etsg-framework-close">
                Etsy Ads sit outside this order entirely. Do not advertise a listing until steps
                one to four are done on it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key takeaways */}
      <section className="etsg-page section" id="etsyseo-takeaways">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Key takeaways: Etsy SEO tips worth keeping"
            lead="Eight sentences you could hand to somebody who is not going to read the guide. Treat them as Etsy SEO tips with the reasoning stripped out — the reasoning is the part that stops you applying them to the wrong listing."
          />
          <div className="etsg-takeaways-card">
            <Steps
              items={[
                {
                  rest: "Etsy ranks listings, not shops. A good listing in a new shop beats a weak listing in an old one, and there is nowhere to hide a bad listing.",
                },
                {
                  rest: "Relevance gets you into the candidate set. Listing quality score, shipping price and your service record decide where in it you land.",
                },
                {
                  rest: "Tags are matched as whole phrases. Thirteen single generic words is the most common and most expensive mistake on the platform.",
                },
                {
                  rest: "The first photograph does more ranking work than any tag, because click rate feeds the score that decides how often you are shown.",
                },
                {
                  rest: "Shipping price is a ranking input, not just a conversion factor. Cost the postage properly, then decide on the free-shipping guarantee.",
                },
                {
                  rest: "Category depth unlocks the attribute fields shoppers filter on. Filling those in is the only form-filling in Etsy SEO that reliably pays.",
                },
                {
                  rest: "Etsy Ads do not buy rank. They buy sales, and sales feed the score that does. Fix the listing before you advertise it.",
                },
                {
                  rest: "Read impressions, visits and orders per listing. Low impressions, low clicks and low conversion are three different problems with three different fixes.",
                },
              ]}
            />
          </div>
          <p className="etsg-takeaways-close">
            If you want a single first action: open Search Analytics, find your twenty most-shown
            listings, and look at the first photograph on each one.
          </p>
        </div>
      </section>

      {/* Go deeper */}
      <section className="etsg-page section" id="etsyseo-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Go deeper" }}
            h2="Where this work sits in the practice"
            lead="Three services that pick up the chapters above."
          />
          <div className="etsg-services-grid">
            {serviceCards.map((card) => (
              <div className="etsg-service-card" key={card.title}>
                <div className="etsg-service-head">
                  <span className="etsg-service-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p>{card.desc}</p>
                <Link href={card.href} className="etsg-service-link">
                  Read more <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="etsg-page section" id="etsyseo-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides"
            lead="The rest of the guide library, all published in full."
          />
          <div className="etsg-related-grid">
            {relatedCards.map((card) => (
              <div className="etsg-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={card.w}
                  height={card.h}
                  className="etsg-related-img"
                  loading="lazy"
                />
                <div className="etsg-related-body">
                  <p className="etsg-related-time">{card.time}</p>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                  <p className="etsg-related-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="etsg-related-cta">
            <Link href="/guides/" className="etsg-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="etsg-page section final-cta-blue etsg-cta">
        <div className="container">
          <h2>Want this run on your shop rather than read about it?</h2>
          <p>
            Our Etsy engagements open by pulling Search Analytics per listing, sorting the
            catalogue into relevance, click and conversion problems, and working the priority order
            above from the top.
          </p>
          <div className="etsg-cta-btns">
            <Link href="/contact/" className="etsg-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request an Etsy review
            </Link>
            <Link href="/etsy-shop-management/" className="etsg-btn-ghost">
              How we run Etsy shops
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
