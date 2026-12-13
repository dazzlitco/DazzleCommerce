import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "Product Page Optimization Checklist: 42 Checks",
  description:
    "A 42-check product page optimization checklist covering the buying decision, imagery, copy, variants, reviews and search visibility. Action and reason for each.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/checklists/product-page-optimization-checklist/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/checklists/product-page-optimization-checklist/",
    siteName: "Dazzle Commerce",
    title: "Product Page Optimization Checklist: 42 Checks",
    description:
      "A 42-check product page optimization checklist covering the buying decision, imagery, copy, variants, reviews and search visibility. Action and reason for each.",
    modifiedTime: "2026-09-13T07:28:15-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/pdp-hero.jpg",
        width: 1600,
        height: 1000,
        alt: "Shopper comparing product details on a laptop while browsing an online store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Page Optimization Checklist: 42 Checks",
    description:
      "A 42-check product page optimization checklist covering the buying decision, imagery, copy, variants, reviews and search visibility. Action and reason for each.",
    images: [
      "https://dazzlecommerce.com/wp-content/uploads/2026/09/pdp-hero.jpg",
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
    <div className="chkpdp-head">
      <p className="chkpdp-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="chkpdp-lead">{lead}</p> : null}
    </div>
  );
}

const meta = [
  { label: "CHECKS", value: "42 checks" },
  { label: "TIME TO RUN", value: "Half a day" },
  { label: "LAST UPDATED", value: "September 2026" },
  { label: "LEVEL", value: "Store owner or marketer" },
];

const beforeChecks = [
  "Analytics for your top twenty products by revenue",
  "Your own store open on a phone, not a desktop emulator",
  "Search Console query data for at least one product URL",
  "The last twenty customer service messages about products",
];

type Check = { title: string; body: React.ReactNode };
type Block = {
  id: string;
  num: string;
  count: string;
  title: string;
  indexTitle: string;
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
    id: "chkpdp-decision",
    num: "SECTION 01",
    count: "7 checks",
    title: "The buying decision above the fold",
    indexTitle: "The buying decision above the fold",
    intro:
      "Most shoppers decide whether to keep reading in the first screen. This section is about whether that screen contains the four things a purchase decision needs: what it is, what it costs, when it arrives, and what happens if it is wrong.",
    checks: [
      {
        title: "Confirm the product name on the page matches what customers call it",
        body: "Internal names, SKU codes and supplier titles all fail the same test: nobody searches for them and nobody recognises them. The name is the first thing that confirms the shopper is in the right place.",
      },
      {
        title: "Check the price is visible without scrolling on a phone",
        body: "A price that sits below the fold on mobile forces a scroll before the most basic question is answered. Check this on a real device, at the smallest screen size in your analytics.",
      },
      {
        title: "State the delivery cost and date before the basket, not after it",
        body: "Unexpected delivery cost is the most common reason given for abandoning a basket. Putting the number on the product page loses you the orders you were going to lose anyway, earlier and more cheaply.",
      },
      {
        title: "Put the returns terms within sight of the buy button",
        body: "Returns policy is an objection, not a legal page. It belongs next to the decision it affects. One line and a link is enough.",
      },
      {
        title: "Make the add-to-basket action unmistakable on a small screen",
        body: "It should be the highest-contrast element in view, large enough to hit with a thumb, and not competing with a wishlist or share control of equal weight.",
      },
      {
        title: "Check what happens immediately after add-to-basket",
        body: "A silent add, a full page reload, or a modal that hides the basket all break the flow. The shopper needs confirmation and an obvious way to continue or check out.",
      },
      {
        title: "Remove anything above the fold that is not helping the decision",
        body: "Announcement bars, cookie banners that persist, newsletter popups on first load and sticky chat widgets all consume the screen where the decision happens.",
      },
    ],
  },
  {
    id: "chkpdp-media",
    num: "SECTION 02",
    count: "7 checks",
    title: "Imagery and media",
    indexTitle: "Imagery and media",
    intro:
      "Imagery is the closest a shopper gets to handling the product, and it is the single element most often left to whatever the supplier provided. These checks are about coverage and honesty rather than production value.",
    img: "/images/tli-product.webp",
    width: 1920,
    height: 1280,
    alt: "Merchant photographing a product for an online store product page",
    caption:
      "Photography is the only part of a product page that does the job a shop floor used to do.",
    checks: [
      {
        title: "Confirm the first image shows the whole product on a plain background",
        body: "The lead image is a recognition test, not a lifestyle statement. Crops, props and models in the first slot slow recognition down.",
      },
      {
        title: "Include at least one image that establishes scale",
        body: "Scale is the most common cause of a return that could have been avoided. A hand, a known object, or a dimensioned diagram all work.",
      },
      {
        title: "Show the material and texture close enough to judge quality",
        body: "A detail shot answers the question a description cannot. For anything textile, wooden or finished, it is the image that decides the sale.",
      },
      {
        title: "Photograph every variant you sell, not just the hero colour",
        body: "Asking a shopper to imagine the green version is asking them to take a risk. Unphotographed variants reliably underperform photographed ones.",
      },
      {
        title: "Add a short video or 360 view for anything with moving parts or fit",
        body: "Assembly, fit, and mechanism are all easier to show than to describe. Thirty seconds is usually enough.",
      },
      {
        title: "Check images are compressed and sized for the slot they render into",
        body: "A 3000px image scaled into a 600px frame costs load time on the template that can least afford it. Serve the size you display.",
      },
      {
        title: "Write alt text that describes the product, not the file name",
        body: "It is both an accessibility requirement and the only text description search engines have of the image. Neither is served by DSC_4471.",
      },
    ],
  },
  {
    id: "chkpdp-copy",
    num: "SECTION 03",
    count: "7 checks",
    title: "Copy, specification and objections",
    indexTitle: "Copy, specification and objections",
    intro:
      "The description has two jobs that are usually treated as one: persuade the person who is ready, and answer the person who is not. Supplier copy does neither, and it is duplicated across every retailer selling the same item.",
    checks: [
      {
        title: "Replace supplier-supplied descriptions on your top twenty products by revenue",
        body: "Identical copy across dozens of retailers gives a search engine no reason to prefer your page, and gives a shopper no reason to prefer your store. Start where the revenue is.",
      },
      {
        title: "Open with the outcome, not the specification",
        body: "The first sentence should say what the product does for the person reading. The specification matters, and it matters second.",
      },
      {
        title: "Answer your top three customer service questions on the page",
        body: "Read the last twenty product enquiries. If the same question appears three times, it is a gap in the page, not a support issue.",
      },
      {
        title: "Give every product a complete, consistent specification block",
        body: "Dimensions, weight, materials, compatibility, care. Consistency matters as much as completeness, because shoppers compare across your own catalogue.",
      },
      {
        title: "Name what the product is not suitable for",
        body: "Stating the limitation costs a small number of unsuitable orders and prevents a larger number of returns and poor reviews. It also reads as honest, which sells.",
      },
      {
        title: "Write a unique title tag that leads with the product term",
        body: "The words people search with belong at the front. The brand name belongs at the end, where it survives truncation without costing relevance.",
      },
      {
        title: "Use headings inside the description rather than one block of text",
        body: "Nobody reads a product description end to end. Headings let a shopper find the paragraph that answers their question, and give the page a structure worth indexing.",
      },
    ],
  },
  {
    id: "chkpdp-variants",
    num: "SECTION 04",
    count: "7 checks",
    title: "Variants, stock and availability",
    indexTitle: "Variants, stock and availability",
    intro:
      "Variant and stock behaviour is where product pages quietly lose orders. The shopper has already decided; the page then makes choosing difficult, or tells them nothing about when they can have it.",
    checks: [
      {
        title: "Make unavailable variants visibly unavailable rather than hidden",
        body: "Hiding a sold-out size makes the shopper think it was never offered. Showing it greyed out, with a restock note or an alert option, keeps the demand visible to you and the option open to them.",
      },
      {
        title: "Confirm selecting a variant updates price, image and stock together",
        body: "A variant selector that changes the price but not the image is the most common source of the wrong item being ordered.",
      },
      {
        title: "Show a real stock position rather than a permanent urgency message",
        body: "Genuine scarcity converts. A counter that always says three left does not, and it costs credibility once anybody notices.",
      },
      {
        title: "State a dispatch or delivery window for in-stock items",
        body: "When it arrives is part of the purchase decision, not part of the confirmation email. A date beats a duration.",
      },
      {
        title: "Give out-of-stock products a back-in-stock notification option",
        body: "It captures demand you otherwise lose entirely, and it tells you what to reorder. It is usually the single highest-return change on this list.",
      },
      {
        title: "Keep discontinued product URLs alive and route them to alternatives",
        body: "A product page that has accumulated rankings and links is an asset even when the item is gone. Never delete it; mark it unavailable and link to the replacement.",
      },
      {
        title: "Check pre-order and backorder terms are unambiguous before purchase",
        body: "The charge date, the dispatch date and the cancellation right all need stating on the page. Disputes here are expensive and entirely preventable.",
      },
    ],
  },
  {
    id: "chkpdp-proof",
    num: "SECTION 05",
    count: "7 checks",
    title: "Reviews and social proof",
    indexTitle: "Reviews and social proof",
    intro:
      "Reviews are the part of the page a shopper trusts most and a merchant controls least. The checks here are about making them useful rather than making them flattering.",
    checks: [
      {
        title: "Confirm reviews are collected for every product, not just the bestsellers",
        body: "Products with no reviews convert worse than products with mediocre ones. A post-purchase request that covers the whole catalogue fixes this over a season.",
      },
      {
        title: "Leave the negative reviews visible",
        body: "A page of nothing but five stars reads as filtered, and shoppers look for the criticism specifically. Visible negatives raise trust in the positives.",
      },
      {
        title: "Surface the review content that answers objections, not just the score",
        body: "A quote about fit or durability does more work than an average rating. Pull the useful ones up next to the relevant part of the page.",
      },
      {
        title: "Let shoppers filter or sort reviews by the thing they care about",
        body: "Size, use case, skin type, room. Filtering turns a wall of opinion into an answer.",
      },
      {
        title: "Include customer photographs where the category justifies it",
        body: "For anything worn, decorated or assembled, customer images are more persuasive than studio photography because they are visibly unedited.",
      },
      {
        title: "Reply to critical reviews on the page",
        body: "The reply is read by everyone who reads the complaint. A specific, non-defensive answer converts better than the absence of a complaint would have.",
      },
      {
        title: "Check review markup reflects real reviews and follows platform policy",
        body: "Structured data for reviews must describe genuine customer reviews of the product. Marking up anything else risks a manual action and is not worth the stars.",
      },
    ],
  },
  {
    id: "chkpdp-search",
    num: "SECTION 06",
    count: "7 checks",
    title: "SEO for eCommerce Product Pages and Structured Data",
    indexTitle: "Search visibility and structured data",
    intro:
      "A product page that converts brilliantly and is never found is a page nobody sees. SEO for eCommerce product pages is mostly a template problem rather than a copy problem: these checks cover whether the page is indexable, distinguishable from its own variants, and eligible for the listings that carry product results.",
    checks: [
      {
        title: "Confirm the product page is indexable and self-canonical",
        body: "Faceted, nested and session-parameter versions of the same product are the most common cause of a product page that never ranks. There should be one indexable URL per product.",
      },
      {
        title: "Check Product structured data validates and matches what is on the page",
        body: "Name, price, currency, availability and condition at minimum. Markup that contradicts the visible page is worse than no markup.",
      },
      {
        title: "Give the page a heading structure a machine can follow",
        body: "One H1 carrying the product name, H2s for description, specification and reviews. Many themes wrap the whole page in divs and give the price the only heading tag.",
      },
      {
        title: "Link the product back to its category and to genuine alternatives",
        body: "Related products are an internal linking system as well as a merchandising one. Link to real alternatives rather than whatever the app recommends.",
      },
      {
        title: "Check the page loads fast enough on a mid-range phone on mobile data",
        body: "Largest Contentful Paint on a product page is almost always the hero image. It is also the most measurable thing on this list.",
      },
      {
        title: "Review the queries the page already receives in Search Console",
        body: "The words shoppers use to find a product are rarely the words the merchant used to describe it. This is the cheapest copy research available.",
      },
      {
        title: "Confirm the product feed and the product page tell the same story",
        body: (
          <>
            Title, image, price and availability differing between feed and page
            causes disapprovals in Shopping and mistrust everywhere else. The{" "}
            <Link href="/blog/feed-optimisation-google-shopping/">feed guide</Link>{" "}
            covers the detail.
          </>
        ),
      },
    ],
  },
];

const wrong = [
  {
    icon: "fa-copy",
    title: "Shipping supplier copy across the whole catalogue",
    body: "It is duplicated on every competitor selling the same item, it answers none of your customers questions, and it is the reason a product page cannot outrank a marketplace listing of the same product.",
  },
  {
    icon: "fa-eye-slash",
    title: "Hiding the delivery cost until checkout",
    body: "The order was lost the moment the number appeared. Showing it on the product page loses the same order sooner, at no acquisition cost, and keeps the shoppers who were fine with it.",
  },
  {
    icon: "fa-star-half-stroke",
    title: "Filtering out critical reviews",
    body: "Shoppers look for the negatives first. A page with none reads as edited, and the credibility lost applies to every other claim on it.",
  },
  {
    icon: "fa-clock",
    title: "Permanent urgency messaging",
    body: "A countdown that resets and a stock counter that never moves both work until somebody notices, and then they damage everything else the page says.",
  },
  {
    icon: "fa-trash-can",
    title: "Deleting discontinued products",
    body: "It destroys accumulated rankings, backlinks and the traffic they still send. Keep the URL, mark it unavailable, route to the replacement.",
  },
  {
    icon: "fa-mobile-screen",
    title: "Designing on a desktop and checking on a desktop",
    body: "Most product page traffic is mobile. Most product page review happens at 1440px, where the price, the delivery date and the buy button are all comfortably visible.",
  },
];

const sequenceRows: string[][] = [
  [
    "First",
    "Put delivery cost, delivery date and returns terms on the page",
    "Template-level change, applies to the entire catalogue at once, and removes the objection that costs the most orders. Nothing else on this list is this cheap.",
    "A day",
  ],
  [
    "Second",
    "Fix variant, stock and back-in-stock behaviour",
    "Also template-level, and it recovers demand you are currently losing silently. Needs a developer but not a redesign.",
    "Two to five days",
  ],
  [
    "Third",
    "Photograph every variant and add scale and detail shots",
    "The highest-value content work per product, and the one that reduces returns as well as raising conversion. Slow because it is physical.",
    "Two to six weeks",
  ],
  [
    "Fourth",
    "Rewrite copy for the top twenty products by revenue",
    "High value per page, no leverage across the catalogue. Genuinely worth doing, genuinely slow, and easy to start before the cheaper fixes are done.",
    "Ongoing",
  ],
  [
    "Last",
    "Structured data, internal linking and feed alignment",
    "Compounds well and matters, but it multiplies whatever the page already does. Worth little if the page does not convert yet.",
    "Three to five days",
  ],
];

const steps = [
  {
    num: "01",
    label: "PAGE IS FINE",
    title: "Check the rest of the journey",
    body: "If the product page holds up, the leak is further down. The CRO checklist covers basket, checkout and confirmation.",
    link: "CRO checklist →",
    href: "/resources/checklists/ecommerce-cro-checklist/",
  },
  {
    num: "02",
    label: "COPY IS THE GAP",
    title: "Start from a structure that works",
    body: "A product description template with the sections in order, so the writing is a filling-in job rather than a blank page.",
    link: "Get the template →",
    href: "/resources/templates/product-description-template/",
  },
  {
    num: "03",
    label: "NOT FOUND IN SEARCH",
    title: "Fix visibility first",
    body: "A product page nobody reaches cannot be optimised into performing. Forty-two checks across indexation, architecture and content.",
    link: "SEO checklist →",
    href: "/resources/checklists/ecommerce-seo-checklist/",
  },
  {
    num: "04",
    label: "WANT IT DONE",
    title: "Have us run it",
    body: "The same ground covered by the specialists who do it daily, across your highest-revenue templates rather than one page.",
    link: "See CRO services →",
    href: "/conversion-rate-optimization/",
  },
];

const faqs: Faq[] = [
  {
    q: "What is product page optimization?",
    a: "Making a single product page better at two jobs at once: answering the questions that stand between a shopper and a purchase, and being findable by the people asking them. In practice it covers the buying decision above the fold, imagery, copy, variant and stock behaviour, reviews, and the technical detail that decides whether the page can rank and appear in Shopping.",
  },
  {
    q: "How is this different from the CRO checklist?",
    a: (
      <>
        This one goes deep on one template and includes its search visibility.
        The{" "}
        <Link href="/resources/checklists/ecommerce-cro-checklist/">
          CRO checklist
        </Link>{" "}
        walks the whole journey from product page to confirmation looking for
        where it breaks. If people add to basket and then leave, run that one.
      </>
    ),
  },
  {
    q: "Which products should I start with?",
    a: "Your five highest-revenue products. Template-level findings apply to the whole catalogue anyway, and product-level findings only pay for themselves where there is revenue to move.",
  },
  {
    q: "Do I need a testing tool to do this?",
    a: "No, and buying one first is the common mistake. Almost everything on this list is a known problem with a known fix rather than a hypothesis worth testing. Testing earns its cost once the obvious work is done.",
  },
  {
    q: "How long does it take to see a difference?",
    a: "Template-level changes such as delivery information and variant behaviour show in conversion data within a few weeks, given enough traffic. Copy and photography changes show more slowly and are harder to attribute, which is not the same as not working.",
  },
  {
    q: "Should I show delivery cost if it is high?",
    a: "Yes. The shopper finds out either way; the only question is whether they find out before or after you have paid to move them through the funnel. Showing it early also lets you see honestly how much of your basket abandonment is a pricing problem.",
  },
  {
    q: "Can I use AI to write product descriptions?",
    a: "For a first draft on a long tail of low-revenue products, reasonably. For your top sellers, no, because the value of the description is the specific knowledge only you have: what customers actually ask, what the product is not suitable for, and how it compares to the two items next to it in your own catalogue.",
  },
];

const related = [
  {
    img: "/images/tcb-cro.webp",
    width: 1200,
    height: 750,
    alt: "Laptop showing an online checkout form during a conversion review",
    label: "CHECKLIST",
    title: "eCommerce CRO checklist",
    body: "The rest of the journey: basket, checkout and confirmation, before you buy a testing tool.",
    href: "/resources/checklists/ecommerce-cro-checklist/",
  },
  {
    img: "/images/chkpdp-template.webp",
    width: 1920,
    height: 1280,
    alt: "Notepad and pens laid out for drafting product descriptions",
    label: "TEMPLATE",
    title: "Product description template",
    body: "The sections in order, so writing a description is a filling-in job rather than a blank page.",
    href: "/resources/templates/product-description-template/",
  },
  {
    img: "/images/gdx-pdp.webp",
    width: 1792,
    height: 1344,
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    label: "ARTICLE",
    title: "Nine product page elements that move conversion",
    body: "And four that do not, with what we have seen each of them actually change.",
    href: "/blog/nine-product-page-elements-that-move-conversion/",
  },
];

export default function ProductPageOptimizationChecklistPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="chkpdp-page chkpdp-hero" id="chkpdp-hero">
        <div className="container">
          <div className="chkpdp-hero-col">
            <p className="chkpdp-breadcrumb">
              <Link href="/">Home</Link> <span>›</span>{" "}
              <Link href="/resources/">Resources</Link> <span>›</span>{" "}
              <Link href="/resources/checklists/">Checklists</Link> <span>›</span>{" "}
              <span>Product Page Optimization</span>
            </p>
            <div className="chkpdp-hero-pills">
              <Link href="/resources/checklists/">Checklist</Link>
              <Link href="/conversion-rate-optimization/">Conversion</Link>
            </div>
            <h1>Product Page Optimization Checklist</h1>
            <p className="chkpdp-hero-intro">
              The product page is the only template where the decision to buy is
              actually made, and on most stores it is the template that has been
              changed least. Forty-two checks that cover both halves of the job:
              whether the page answers the questions a shopper has, and whether it
              can be found by the people asking them.
            </p>
            <div className="chkpdp-meta">
              {meta.map((m) => (
                <div className="chkpdp-meta-cell" key={m.label}>
                  <p className="chkpdp-meta-label">{m.label}</p>
                  <p className="chkpdp-meta-value">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="chkpdp-hero-btns">
              <Link href="#chkpdp-list" className="chkpdp-btn">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
                Go to the checklist
              </Link>
              <Link href="/resources/checklists/" className="chkpdp-btn-outline">
                All checklists
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <div className="chkpdp-hero-img">
              <Image
                src="/images/gdx-pdp.webp"
                width={1792}
                height={1344}
                alt="Shopper comparing product details on a laptop while browsing an online store"
                priority
              />
              <p className="chkpdp-caption">
                Every other page on a store exists to deliver somebody to this one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Before you start */}
      <section className="section chkpdp-page chkpdp-before" id="chkpdp-scope">
        <div className="container">
          <SectionHead
            icon="fa-flag-checkered"
            eyebrow="Before you start"
            h2="What this covers, and how it differs from the CRO checklist"
            lead="Two checklists touch the product page. They are not the same job, and running the wrong one wastes a day."
          />
          <div className="chkpdp-before-row">
            <div className="chkpdp-before-img">
              <Image
                src="/images/trk-packing.webp"
                width={1920}
                height={1280}
                alt="Customer reviewing a product page on a laptop next to delivered parcels"
              />
            </div>
            <div className="chkpdp-before-text">
              <p className="chkpdp-before-body">
                This checklist goes deep on one template. It covers the buying
                decision, the imagery, the copy, the variant and stock behaviour,
                the reviews, and how the page performs in search — because on a
                product page those are the same problem seen from two sides. A page
                that fails to answer an objection also fails to contain the words
                people search with.
              </p>
              <p className="chkpdp-before-body2">
                The{" "}
                <Link href="/resources/checklists/ecommerce-cro-checklist/">
                  eCommerce CRO checklist
                </Link>{" "}
                does something different: it walks the whole journey from product
                page to basket to checkout to confirmation, looking for where the
                journey breaks. If your problem is that people add to basket and
                then vanish, that is the checklist you want.
              </p>
              <ul className="chkpdp-checks">
                {beforeChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="chkpdp-before-closing">
                Run it against your five highest-revenue products first. Findings
                on those pay for the time; findings on the long tail rarely do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The checklist: sticky index + six sections */}
      <section className="section chkpdp-page chkpdp-list-sec" id="chkpdp-list">
        <div className="container">
          <div className="chkpdp-list-row">
            <div className="chkpdp-index-col">
              <div className="chkpdp-index-card">
                <p className="chkpdp-index-label">THE CHECKLIST</p>
                <ul>
                  {blocks.map((b, i) => (
                    <li key={b.id}>
                      <Link href={`#${b.id}`}>
                        <strong>{`0${i + 1}`}</strong>
                        {"  "}
                        {b.indexTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="chkpdp-content-col">
              {blocks.map((b, i) => (
                <div key={b.id} className="chkpdp-block-wrap">
                  {i > 0 && <div className="chkpdp-divider" aria-hidden="true" />}
                  <div className="chkpdp-block" id={b.id}>
                    <div className="chkpdp-block-eyebrow">
                      <p className="chkpdp-block-sec">{b.num}</p>
                      <p className="chkpdp-block-count">{b.count}</p>
                    </div>
                    <h2>{b.title}</h2>
                    <p className="chkpdp-block-intro">{b.intro}</p>
                    {b.img ? (
                      <div className="chkpdp-block-img">
                        <Image
                          src={b.img}
                          width={b.width}
                          height={b.height}
                          alt={b.alt ?? ""}
                        />
                        <p className="chkpdp-caption">{b.caption}</p>
                      </div>
                    ) : null}
                    <div className="chkpdp-check-list">
                      {b.checks.map((c) => (
                        <article className="chkpdp-check-card" key={c.title}>
                          <i className="fa-regular fa-square" aria-hidden="true" />
                          <div className="chkpdp-check-text">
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
      <section className="section chkpdp-page chkpdp-wrong" id="chkpdp-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways product pages lose orders"
            lead="These are the patterns we find most often on stores that have already had conversion work done."
          />
          <div className="chkpdp-wrong-grid">
            {wrong.map((m) => (
              <article className="chkpdp-icon-card" key={m.title}>
                <div className="chkpdp-icon-head">
                  <span className="chkpdp-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="chkpdp-closing">
            If several of these apply, work through them in the order in the next
            section rather than all at once.
          </p>
        </div>
      </section>

      {/* §5 Sequencing */}
      <section className="section chkpdp-page chkpdp-sequence" id="chkpdp-priority">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Sequencing"
            h2="What to fix first"
            lead="Ordered by revenue impact against effort, for a store that has not done this before."
          />
          <div className="chkpdp-table-wrap">
            <div className="chkpdp-table">
              <div className="chkpdp-row chkpdp-row-head">
                <div className="chkpdp-cell-a">
                  <p>Order</p>
                </div>
                <div className="chkpdp-cell-b">
                  <p>What to do</p>
                </div>
                <div className="chkpdp-cell-c">
                  <p>Why here</p>
                </div>
                <div className="chkpdp-cell-d">
                  <p>Typical effort</p>
                </div>
              </div>
              {sequenceRows.map((r) => (
                <div className="chkpdp-row" key={r[0]}>
                  <div className="chkpdp-cell-a">
                    <p>{r[0]}</p>
                  </div>
                  <div className="chkpdp-cell-b">
                    <p>{r[1]}</p>
                  </div>
                  <div className="chkpdp-cell-c">
                    <p>{r[2]}</p>
                  </div>
                  <div className="chkpdp-cell-d">
                    <p>{r[3]}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="chkpdp-footnote">
              Impact means orders, not conversion rate in isolation. A conversion
              rate that rises while orders fall is a traffic problem wearing a
              disguise.
            </p>
          </div>
        </div>
      </section>

      {/* §6 Where to go from here */}
      <section className="section chkpdp-page chkpdp-path" id="chkpdp-path">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="What next"
            h2="Where to go from here"
            lead="Four routes, depending on what the checklist turned up."
          />
          <div className="chkpdp-step-grid">
            {steps.map((s) => (
              <article className="chkpdp-step-card" key={s.num}>
                <div className="chkpdp-step-top">
                  <p className="chkpdp-step-num">{s.num}</p>
                  <p className="chkpdp-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="chkpdp-card-link">
                  <Link href={s.href}>{s.link}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section chkpdp-page chkpdp-faq" id="chkpdp-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Product page FAQs"
            lead="What store owners ask while working through this."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related reading */}
      <section className="section chkpdp-page chkpdp-related" id="chkpdp-related">
        <div className="container">
          <SectionHead icon="fa-layer-group" eyebrow="Keep going" h2="Related reading" />
          <div className="chkpdp-rel-grid">
            {related.map((r) => (
              <article className="chkpdp-rel-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <h4>{r.label}</h4>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <div className="chkpdp-all-guides">
            <Link href="/guides/" className="chkpdp-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue chkpdp-page chkpdp-cta-sec">
        <div className="container">
          <div className="chkpdp-head">
            <h2>Worked through it and want a second opinion?</h2>
            <p className="chkpdp-lead">
              The free audit covers your highest-revenue templates with the
              specialists who run conversion work daily, plus five other
              disciplines, ranked into one constraint.
            </p>
            <div className="chkpdp-cta-btns">
              <Link href="/ecommerce-audit/" className="chkpdp-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request the Free Audit
              </Link>
              <Link href="/book-a-strategy-call/" className="chkpdp-cta-btn-ghost">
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
