import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "Amazon Listing Checklist (38 Checks) | Dazzle Commerce",
  description:
    "A 38-point Amazon listing checklist covering catalogue data, copy, imagery, keywords and conversion. Run it before you put any advertising behind a listing.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/checklists/amazon-listing-checklist/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/checklists/amazon-listing-checklist/",
    siteName: "Dazzle Commerce",
    title: "Amazon Listing Checklist (38 Checks) | Dazzle Commerce",
    description:
      "A 38-point Amazon listing checklist covering catalogue data, copy, imagery, keywords and conversion. Run it before you put any advertising behind a listing.",
    modifiedTime: "2026-09-11T11:28:59-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/mkt-hero.jpg",
        width: 1600,
        height: 1000,
        alt: "Warehouse team preparing marketplace orders for dispatch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon Listing Checklist (38 Checks) | Dazzle Commerce",
    description:
      "A 38-point Amazon listing checklist covering catalogue data, copy, imagery, keywords and conversion. Run it before you put any advertising behind a listing.",
    images: [
      "https://dazzlecommerce.com/wp-content/uploads/2026/09/mkt-hero.jpg",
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
  lead: string;
}) {
  return (
    <div className="chkamz-head">
      <p className="chkamz-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="chkamz-lead">{lead}</p>
    </div>
  );
}

const meta = [
  { label: "CHECKS", value: "38 checks" },
  { label: "TIME TO RUN", value: "Two hours per listing" },
  { label: "LAST UPDATED", value: "September 2026" },
  { label: "LEVEL", value: "Sellers & brand teams" },
];

const beforeChecks = [
  "Seller Central access, including the listing quality and account health pages",
  "Brand Registry, if you have it, for the content and protection tools it unlocks",
  "Your category’s style guide, because requirements differ by category",
  "The last ninety days of advertising and organic sales data",
  "Your return reasons, which predict most of what the listing fails to explain",
];

type Check = { title: string; body: string };
type Block = {
  id: string;
  num: string;
  count: string;
  title: string;
  intro: string;
  img: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  checks: Check[];
  calloutLabel: string;
  callout: React.ReactNode;
};

const blocks: Block[] = [
  {
    id: "amz-data",
    num: "SECTION 01",
    count: "8 checks",
    title: "Catalogue data and compliance",
    intro:
      "This is the unglamorous section and the one that causes the most damage when it is wrong. Data errors here surface later as suppressed listings, wrong-item returns and advertising that cannot run.",
    img: "/images/epp-feed.webp",
    width: 1536,
    height: 1024,
    alt: "Operations worker checking catalogue details against a clipboard beside packed cartons",
    caption:
      "Catalogue accuracy decides what can be advertised, what ranks and what comes back as a return.",
    checks: [
      {
        title: "Check the listing is not suppressed or missing required attributes",
        body: "A suppressed listing is invisible and still accrues advertising eligibility problems. Seller Central flags these, and nobody reads the flag.",
      },
      {
        title: "Verify the product is in the right category and browse node",
        body: "The wrong node puts you in front of the wrong shoppers and excludes you from the filters your real buyers use.",
      },
      {
        title: "Confirm the variation family reflects genuine product differences",
        body: "Merging different products under one parent inherits reviews from items nobody bought, and is a leading cause of returns.",
      },
      {
        title: "Check every required and recommended attribute is populated",
        body: "Attributes drive filters, comparison modules and increasingly the answers assistants give. Blank fields quietly remove you from consideration.",
      },
      {
        title: "Verify dimensions and weight match the physical product",
        body: "These determine fulfilment fees. An error here is a margin leak that repeats on every unit shipped.",
      },
      {
        title: "Check compliance documentation for regulated categories",
        body: "Supplements, cosmetics, electronics and children’s products all have category requirements that will take a listing down without warning.",
      },
      {
        title: "Confirm the brand name field is correct and consistent",
        body: "Inconsistent brand values fragment your brand store, your reporting and your protection tools.",
      },
      {
        title: "Review whether any other seller is listed against your ASIN",
        body: "Unauthorised sellers affect the buy box, the price and the customer experience you are judged on.",
      },
    ],
    calloutLabel: "STOP HERE IF",
    callout:
      "If a listing fails this section, stop. Content and advertising work on a listing with broken data is effort spent on something Amazon may suppress next week.",
  },
  {
    id: "amz-content",
    num: "SECTION 02",
    count: "8 checks",
    title: "Title, bullets and description",
    intro:
      "Most listing copy is written either for the algorithm or for the brand, and rarely for the person deciding whether to buy. The checks here are about serving both without sacrificing either.",
    img: "/images/resx-feed.webp",
    width: 1536,
    height: 1024,
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
    caption:
      "Listing copy has to satisfy a search algorithm and a sceptical shopper in the same few lines.",
    checks: [
      {
        title: "Check the title leads with what the product is, not the brand",
        body: "Shoppers scan for the product. A title that opens with three brand words wastes the only line most people read.",
      },
      {
        title: "Verify the title follows your category’s style guide and length limit",
        body: "Limits and formatting rules differ by category and are enforced inconsistently, which is why they are worth checking rather than assuming.",
      },
      {
        title: "Confirm the first bullet answers the main purchase question",
        body: "On mobile, the first two bullets are frequently all that is read before the fold.",
      },
      {
        title: "Check bullets state benefits with the specification that proves them",
        body: "Long lasting means nothing. Long lasting because it holds 4,000mAh means something and is verifiable.",
      },
      {
        title: "Remove keyword stuffing from bullets",
        body: "It reads badly to shoppers, and repeated terms add nothing to indexing once the term is present.",
      },
      {
        title: "Verify the description or A+ content answers the top return reasons",
        body: "Your return reasons are a free list of the things the listing failed to explain clearly enough.",
      },
      {
        title: "Check sizing, compatibility or fit information is explicit",
        body: "In apparel, parts and accessories this single factor drives most avoidable returns.",
      },
      {
        title: "Confirm no prohibited claims or competitor references appear",
        body: "Medical claims, guarantees and comparisons to named competitors are a common cause of takedown.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout:
      "Write the bullets for somebody deciding between you and the listing above you. That framing produces better copy than any keyword density target.",
  },
  {
    id: "amz-images",
    num: "SECTION 03",
    count: "7 checks",
    title: "Imagery and enhanced content",
    intro:
      "Shoppers swipe before they read. Image sets that only show the product on white are leaving the questions that stop a purchase entirely unanswered.",
    img: "/images/gdx-feed.webp",
    width: 1408,
    height: 938,
    alt: "Workspace with a laptop, camera and product materials used to prepare catalogue data",
    caption: "Images do more conversion work than copy on almost every Amazon listing.",
    checks: [
      {
        title: "Check the main image meets Amazon’s requirements exactly",
        body: "Pure white background, product filling the frame, no text or props. Non-compliance risks suppression regardless of how good the image looks.",
      },
      {
        title: "Verify image resolution supports zoom",
        body: "Zoom materially affects conversion in considered categories, and it only activates above a minimum resolution.",
      },
      {
        title: "Confirm the set includes scale and in-use context",
        body: "Size is the most common unanswered question, and one image of the product in a hand or a room answers it better than a paragraph.",
      },
      {
        title: "Check at least one image carries the key specification as text",
        body: "Infographic-style images are read by people who never scroll to the bullets, which is most mobile shoppers.",
      },
      {
        title: "Verify what the image set looks like at thumbnail size on a phone",
        body: "Most of your shoppers see a small square first. Detail that disappears at that size is decoration.",
      },
      {
        title: "Check A+ content is present if you have Brand Registry",
        body: "It replaces the plain description, supports comparison modules and is one of the few genuinely free conversion levers available.",
      },
      {
        title: "Confirm video is present where the category rewards it",
        body: "Demonstrable products, assembly and anything where use is unclear convert better with video, and competitors in most categories still do not have one.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout:
      "If you have budget for one improvement on a listing, spend it on the image set before the copy. It is read by everybody, including the people who never read.",
  },
  {
    id: "amz-search",
    num: "SECTION 04",
    count: "8 checks",
    title: "Keywords and indexing",
    intro:
      "This section is about being eligible to appear at all. Ranking is a separate problem, and one that advertising and sales velocity solve rather than copy.",
    img: "/images/trk-packing.webp",
    width: 1920,
    height: 1280,
    alt: "Seller packing marketplace orders beside a laptop showing account performance",
    caption: "Indexing is binary. A listing either appears for a term or it does not.",
    checks: [
      {
        title: "Build the keyword set from Amazon search data, not from your website SEO",
        body: "Shoppers search differently on a marketplace than on Google. Reusing your web keyword list imports the wrong assumptions.",
      },
      {
        title: "Check the listing actually indexes for your priority terms",
        body: "Search the exact phrase plus your ASIN. If it does not return, you are not indexed, regardless of where the term appears.",
      },
      {
        title: "Verify back-end search terms are used without repetition",
        body: "Repeating words already in the title adds nothing and consumes a limited field.",
      },
      {
        title: "Include common misspellings and alternative names in back-end terms only",
        body: "They belong where shoppers cannot see them, not in copy people read.",
      },
      {
        title: "Check for terms you rank for that you had not targeted",
        body: "Search term reports frequently reveal demand the listing was never written for, and it is usually the cheapest growth available.",
      },
      {
        title: "Confirm the listing is not competing with your own other ASINs",
        body: "Internal competition on the same term splits sales history and makes both listings rank worse than one would.",
      },
      {
        title: "Review whether the title covers the primary term naturally",
        body: "The title still carries the most indexing weight, and it has to read like a product name rather than a keyword list.",
      },
      {
        title: "Check localisation for each marketplace you sell in",
        body: "Translated listings that ignore how the local market searches perform badly, and the fix is research rather than translation.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout:
      "Being indexed is necessary and not sufficient. Once you are indexed, rank is driven by conversion and sales velocity, which is why the rest of this checklist matters more than this section.",
  },
  {
    id: "amz-convert",
    num: "SECTION 05",
    count: "7 checks",
    title: "Conversion, reviews and readiness to advertise",
    intro:
      "The final section is the gate. If a listing fails these checks, advertising will convert your budget into data about why the listing does not work.",
    img: "/images/amazon-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Cardboard shipping boxes stacked in a delivery van",
    caption:
      "Advertising multiplies whatever the listing already does. Check what it already does first.",
    checks: [
      {
        title: "Check the conversion rate against your own category average",
        body: "Your other listings are the most useful comparison you have. A listing converting at half the rate of its siblings has a listing problem, not a traffic problem.",
      },
      {
        title: "Verify the buy box is yours the overwhelming majority of the time",
        body: "Advertising traffic to a listing where somebody else holds the buy box sends your budget to another seller.",
      },
      {
        title: "Review review count and rating against the listings you compete with",
        body: "Below roughly fifteen reviews, or under four stars, advertising is usually premature in competitive categories.",
      },
      {
        title: "Read the critical reviews and fix what they describe",
        body: "They are the most specific product and listing feedback you will ever receive, and they are free.",
      },
      {
        title: "Confirm pricing is competitive against the visible alternatives",
        body: "Shoppers compare on the results page. Being twenty per cent above the row without a visible reason costs conversion before anyone reaches your listing.",
      },
      {
        title: "Check stock cover supports the campaign you are about to run",
        body: "Going out of stock mid-campaign loses rank, wastes spend and takes weeks to recover.",
      },
      {
        title: "Calculate break-even ACoS before setting any budget",
        body: "Without it you cannot tell a successful campaign from an expensive one, and most accounts we inherit have never done this calculation.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout: (
      <>
        How to bring advertising cost down on a listing that already converts is covered
        in{" "}
        <Link href="/blog/cut-amazon-acos-campaign-architecture/">
          cutting Amazon ACoS with campaign architecture
        </Link>
        .
      </>
    ),
  },
];

const mistakes = [
  {
    icon: "fa-fire",
    title: "Advertising before the listing is ready",
    body: "Spend multiplies whatever conversion rate the listing already has. On a listing converting badly, advertising buys you an expensive education. Fix the listing first; the same budget then works considerably harder.",
  },
  {
    icon: "fa-copy",
    title: "Porting website copy directly",
    body: "Marketplace shoppers search and read differently, the format is constrained, and your brand voice matters less than answering the question that stops the purchase. Copy written for a product page rarely survives the move unchanged.",
  },
  {
    icon: "fa-hand-sparkles",
    title: "Treating listing work as a one-off",
    body: "Categories change, competitors improve their images, and requirements move. A listing optimised two years ago and never revisited is competing against listings that were revisited.",
  },
];

const priorityRows: [string, string, string][] = [
  ["Listing suppressed or missing required attributes", "Very high", "Low"],
  ["Buy box lost to another seller", "Very high", "Medium"],
  ["Main image non-compliant or weak", "High", "Medium"],
  ["Not indexed for priority terms", "High", "Low"],
  ["No scale or in-use imagery", "High", "Medium"],
  ["Break-even ACoS never calculated", "High", "Low"],
  ["Variation family built incorrectly", "Medium", "High"],
  ["No A+ content despite Brand Registry", "Medium", "Medium"],
  ["Back-end search terms repetitive", "Low", "Low"],
];

const steps = [
  {
    num: "01",
    label: "ON ADVERTISING COST",
    title: "Cutting Amazon ACoS",
    href: "/blog/cut-amazon-acos-campaign-architecture/",
    body: "How campaign architecture brings advertising cost down on listings that already convert.",
    link: "Read the article →",
  },
  {
    num: "02",
    label: "ON CHANNEL CHOICE",
    title: "Amazon vs Walmart Marketplace",
    href: "/guides/comparisons/amazon-vs-walmart-marketplace/",
    body: "Whether your effort belongs on Amazon at all, compared on demand, fees and operational load.",
    link: "Read the comparison →",
  },
  {
    num: "03",
    label: "IF YOU WANT IT RUN FOR YOU",
    title: "Amazon agency services",
    href: "/amazon-agency/",
    body: "Listing optimisation, advertising, account health and inventory planning under one team.",
    link: "See Amazon services →",
  },
  {
    num: "04",
    label: "IF YOU WANT A SECOND OPINION",
    title: "Free eCommerce audit",
    href: "/ecommerce-audit/",
    body: "We review your listings, advertising and account health alongside the rest of your channels.",
    link: "Request an audit →",
  },
];

const faqs: Faq[] = [
  {
    q: "How long does this take per listing?",
    a: "About two hours the first time, considerably less afterwards. Run it fully on one listing before applying it across a catalogue, because most of what you find on your best seller repeats everywhere else.",
  },
  {
    q: "Do I need Brand Registry to use this checklist?",
    a: "No, though several checks are easier with it. Brand Registry unlocks A+ content, better protection tools and more reporting, so if you own the brand and have not enrolled, that is worth doing before the content work.",
  },
  {
    q: "How do I know whether my listing is indexed for a keyword?",
    a: "Search the exact phrase together with your ASIN in the marketplace you are checking. If your listing returns, it is indexed for that phrase; if it does not, no amount of repeating the term in copy will change the result.",
  },
  {
    q: "Should I fix the copy or the images first?",
    a: "Images, in almost every category. Shoppers swipe before they read, and image improvements reach the people who never scroll to the bullets. Copy work matters, and it matters to a smaller share of the audience.",
  },
  {
    q: "When is a listing ready to advertise?",
    a: "When it is indexed, holds the buy box, has enough reviews to be credible in its category, and you have calculated break-even ACoS. Advertising before that converts budget into data rather than into orders.",
  },
  {
    q: "Why does Amazon keep changing the requirements?",
    a: "Requirements differ by category and are revised regularly, which is why this checklist points you at your category style guide rather than quoting numbers that would be wrong within a year. Re-check the guide before any bulk listing change.",
  },
  {
    q: "Does this apply to Walmart, eBay or the regional marketplaces?",
    a: (
      <>
        The structure does, and much of the thinking transfers. The specifics do not:
        each marketplace has its own attributes, image rules and content tools.{" "}
        <Link href="/marketplace-management-marketing/">Marketplace management</Link>{" "}
        covers running several at once.
      </>
    ),
  },
  {
    q: "Can you audit our listings for us?",
    a: (
      <>
        Yes. The <Link href="/ecommerce-audit/">free eCommerce audit</Link> includes
        marketplace health alongside your store, with findings ranked by revenue impact.
        You keep them whether or not you work with us.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/gdx-amazon.webp",
    width: 1792,
    height: 1344,
    alt: "A warehouse of boxes and pallets",
    label: "COMPARISON",
    title: "Amazon vs Walmart Marketplace",
    href: "/guides/comparisons/amazon-vs-walmart-marketplace/",
    body: "Whether your next unit of effort belongs on Amazon at all, compared on demand, fees and operational load.",
  },
  {
    img: "/images/tba-checklist.webp",
    width: 1792,
    height: 1344,
    alt: "Printed analytics sheets and a laptop used for an eCommerce SEO review",
    label: "CHECKLIST",
    title: "eCommerce SEO Checklist",
    href: "/resources/checklists/ecommerce-seo-checklist/",
    body: "The equivalent work on your own store, where you control considerably more of the outcome.",
  },
  {
    img: "/images/tcb-cro.webp",
    width: 1200,
    height: 750,
    alt: "Laptop showing an online checkout form during a conversion review",
    label: "CHECKLIST",
    title: "eCommerce CRO Checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "Conversion checks for your own product pages, basket and checkout, where marketplace constraints do not apply.",
  },
];

export default function AmazonListingChecklistPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="chkamz-page chkamz-hero" id="chkamz-hero">
        <div className="container">
          <div className="chkamz-hero-col">
            <p className="chkamz-breadcrumb">
              <Link href="/">Home</Link> <span>›</span>{" "}
              <Link href="/resources/">Resources</Link> <span>›</span>{" "}
              <Link href="/resources/checklists/">Checklists</Link> <span>›</span>{" "}
              <span>Amazon Listing Checklist</span>
            </p>
            <div className="chkamz-hero-pills">
              <Link href="/resources/checklists/">Checklist</Link>
              <Link href="/amazon-agency/">Marketplaces</Link>
            </div>
            <h1>The Amazon Listing Checklist to Run Before You Advertise</h1>
            <p className="chkamz-hero-intro">
              Thirty-eight checks across catalogue data, copy, imagery, keywords and
              conversion readiness. Advertising a listing that cannot convert is the most
              expensive mistake available on the channel, and it is the one we correct
              most often when we take over an account.
            </p>
            <div className="chkamz-meta">
              {meta.map((m) => (
                <div className="chkamz-meta-cell" key={m.label}>
                  <p className="chkamz-meta-label">{m.label}</p>
                  <p className="chkamz-meta-value">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="chkamz-hero-btns">
              <Link href="#amz-data" className="chkamz-btn">
                Start the checklist
              </Link>
              <Link href="#chkamz-priority" className="chkamz-btn-outline">
                What to fix first{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <div className="chkamz-hero-img">
              <Image
                src="/images/gdx-mkt.webp"
                width={1792}
                height={1344}
                alt="Warehouse team preparing marketplace orders for dispatch"
                priority
              />
              <p className="chkamz-caption">
                Run this on your best-selling listing first. The findings usually apply
                across the catalogue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Before you start */}
      <section className="section chkamz-page chkamz-before" id="chkamz-before">
        <div className="container">
          <SectionHead
            icon="fa-flag-checkered"
            eyebrow="Before you start"
            h2="Fix the listing, then buy the traffic"
            lead="Every pound of advertising spend is multiplied by the listing’s conversion rate. Improving the listing improves the return on every campaign you will ever run against it."
          />
          <div className="chkamz-before-row">
            <div className="chkamz-before-text">
              <p className="chkamz-before-body">
                Run this on one listing end to end before applying it across a catalogue.
                Most of what you find on your best seller will be true of everything else,
                and fixing it once teaches you what to look for at scale.
              </p>
              <ul className="chkamz-checks">
                {beforeChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="chkamz-before-note">
                Amazon’s requirements vary by category and change over time. Where this
                checklist says to verify something against the category style guide rather
                than quoting a number, that is deliberate.
              </p>
            </div>
            <div className="chkamz-before-img">
              <Image
                src="/images/tpm-acos.webp"
                width={1920}
                height={1200}
                alt="Laptop showing an advertising analytics dashboard used to manage Amazon ACoS"
              />
              <p className="chkamz-caption">
                Listing quality decides what advertising costs you. It is the cheapest
                lever on the channel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The checklist: sticky index + five sections */}
      <section className="section chkamz-page chkamz-list-sec" id="chkamz-list">
        <div className="container">
          <div className="chkamz-list-row">
            <div className="chkamz-index-col">
              <div className="chkamz-index-card">
                <p className="chkamz-index-label">THE CHECKLIST</p>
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
            <div className="chkamz-content-col">
              {blocks.map((b) => (
                <div className="chkamz-block" id={b.id} key={b.id}>
                  <div className="chkamz-block-eyebrow">
                    <p className="chkamz-block-sec">{b.num}</p>
                    <p className="chkamz-block-count">{b.count}</p>
                  </div>
                  <h2>{b.title}</h2>
                  <p className="chkamz-block-intro">{b.intro}</p>
                  <div className="chkamz-block-img">
                    <Image src={b.img} width={b.width} height={b.height} alt={b.alt} />
                    <p className="chkamz-caption">{b.caption}</p>
                  </div>
                  <div className="chkamz-check-list">
                    {b.checks.map((c) => (
                      <article className="chkamz-check-card" key={c.title}>
                        <i className="fa-regular fa-square" aria-hidden="true" />
                        <div className="chkamz-check-text">
                          <h3>{c.title}</h3>
                          <p>{c.body}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                  <div className="chkamz-callout">
                    <p className="chkamz-callout-label">{b.calloutLabel}</p>
                    <p className="chkamz-callout-body">{b.callout}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* §4 Common mistakes */}
      <section className="section chkamz-page chkamz-mistakes" id="chkamz-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Common mistakes"
            h2="What sellers usually get wrong"
            lead="Three patterns account for most of the wasted spend we find when taking over an Amazon account."
          />
          <div className="chkamz-mistake-grid">
            {mistakes.map((m) => (
              <article className="chkamz-icon-card" key={m.title}>
                <div className="chkamz-icon-head">
                  <span className="chkamz-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="chkamz-closing">
            The single most common finding: a listing with excellent copy, weak images,
            and advertising running behind it.
          </p>
        </div>
      </section>

      {/* §5 What to fix first */}
      <section className="section chkamz-page chkamz-priority" id="chkamz-priority">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What to fix first"
            h2="Ranking the findings"
            lead="A rough sequencing guide for a listing that has never been audited."
          />
          <div className="chkamz-table-wrap">
            <div className="chkamz-table">
              <div className="chkamz-row chkamz-row-head">
                <div className="chkamz-cell-a">
                  <p>Finding</p>
                </div>
                <div className="chkamz-cell-b">
                  <p>Revenue impact</p>
                </div>
                <div className="chkamz-cell-c">
                  <p>Effort</p>
                </div>
              </div>
              {priorityRows.map((r) => (
                <div className="chkamz-row" key={r[0]}>
                  <div className="chkamz-cell-a">
                    <p>{r[0]}</p>
                  </div>
                  <div className="chkamz-cell-b">
                    <p>{r[1]}</p>
                  </div>
                  <div className="chkamz-cell-c">
                    <p>{r[2]}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="chkamz-footnote">
              Impact and effort are judgements rather than measurements, and they change
              with category and price point. Use this as a starting order, not a formula.
            </p>
          </div>
        </div>
      </section>

      {/* §6 Next steps */}
      <section className="section chkamz-page chkamz-path" id="chkamz-path">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Next steps"
            h2="What to do with what you found"
            lead="Four routes, depending on whether the problem is the listing, the advertising or the channel choice."
          />
          <div className="chkamz-step-grid">
            {steps.map((s) => (
              <article className="chkamz-step-card" key={s.num}>
                <div className="chkamz-step-top">
                  <p className="chkamz-step-num">{s.num}</p>
                  <p className="chkamz-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="chkamz-card-link">
                  <Link href={s.href}>{s.link}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section chkamz-page chkamz-faq" id="chkamz-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Amazon listing checklist FAQs"
            lead="What sellers ask while working through it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related resources */}
      <section className="section chkamz-page chkamz-related" id="chkamz-related">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go next, depending on what the checklist found."
          />
          <div className="chkamz-rel-grid">
            {related.map((r) => (
              <article className="chkamz-rel-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <h4>{r.label}</h4>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <div className="chkamz-all-guides">
            <Link href="/guides/" className="chkamz-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue chkamz-page chkamz-cta-sec">
        <div className="container">
          <div className="chkamz-head">
            <h2>Advertising a listing that is not ready?</h2>
            <p className="chkamz-lead">
              A free eCommerce audit reviews your listings, advertising and account
              health alongside the rest of your channels, and tells you which listings are
              worth spending on first.
            </p>
            <div className="chkamz-cta-btns">
              <Link href="/ecommerce-audit/" className="chkamz-cta-btn-white">
                Get your free eCommerce audit
              </Link>
              <Link href="/amazon-agency/" className="chkamz-cta-btn-ghost">
                See our Amazon services{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
