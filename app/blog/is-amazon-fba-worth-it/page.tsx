import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const TITLE = "Is Amazon FBA Worth It? Real Fees, Maths & Honest Verdict";
const DESC =
  "Is Amazon FBA worth it? The full fee structure, a worked $39.99 example, who it suits, who it punishes, and an 8-point check before your first shipment.";
const URL = "https://dazzlecommerce.com/blog/is-amazon-fba-worth-it/";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    images: [
      {
        url: "/images/blog-fba-og.jpg",
        width: 1200,
        height: 630,
        alt: "A large fulfilment warehouse aisle with palletised cartons on tall racking",
      },
    ],
    type: "article",
    locale: "en_US",
    url: URL,
    siteName: "Dazzle Commerce",
    title: TITLE,
    description: DESC,
    publishedTime: "2026-12-19",
    modifiedTime: "2026-12-19",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-what-fba-actually-does-and-what-it-does-not", "What FBA does"],
  ["#art-the-fba-fee-structure-in-plain-english", "The fee structure"],
  ["#art-a-worked-example-you-can-copy", "A worked example"],
  ["#art-pros-and-cons-without-the-sales-pitch", "Pros and cons"],
  ["#art-who-fba-is-worth-it-for", "Who FBA suits"],
  ["#art-who-should-probably-not-use-it", "Who should skip it"],
  ["#art-fba-vs-shipping-it-yourself-vs-a-3pl", "FBA vs FBM vs 3PL"],
  ["#art-the-mistakes-that-make-fba-look-bad", "Mistakes to avoid"],
  ["#art-before-your-first-shipment-the-8-point-check", "The 8-point check"],
  ["#art-so-is-amazon-fba-worth-it", "The verdict"],
  ["#art-frequently-asked-questions", "FAQs"],
];

const FAQS = [
  { q: "Is Amazon FBA worth it for beginners?", a: "It can be, if the first product is compact, proven and ordered in a small test quantity. Beginners get hurt by large first orders and unmeasured size tiers, not by FBA itself. Model the fees first, send weeks of stock, and learn on a small shipment." },
  { q: "How much does FBA cost per unit?", a: "There is no single number. You pay a category referral fee on the sale, a per-unit fulfilment fee based mainly on size tier and weight, monthly storage per cubic foot, and possibly aged-inventory, returns, removal or disposal charges. Check the current rates for your ASIN in Seller Central and run them through a profit calculator." },
  { q: "Is FBA better than FBM?", a: "For fast-moving compact products, FBA usually wins on conversion and workload. For oversized, slow or high-control products, shipping it yourself often keeps more margin. Many sellers use both: hero ASINs in FBA, the long tail in FBM or a 3PL." },
  { q: "What products should not go into FBA?", a: "Oversized, heavy, very cheap, slow-selling, highly seasonal or high-return products — unless the margin has been modelled for those realities and still works. Anything that will sit for many months will meet storage and aged-inventory charges." },
  { q: "Does FBA guarantee more sales?", a: "No. The Prime badge and fast delivery can improve conversion and Featured Offer competitiveness, but they do not create demand. Search visibility, listing quality, price and reviews still decide whether anyone sees the offer." },
  { q: "How much stock should I send first?", a: "Weeks, not seasons — enough to learn your real conversion, return rate and days of cover without risking aged-inventory surcharges. It is cheaper to reorder a winner than to remove a mistake." },
  { q: "Can I use FBA if I live outside the US, UK or EU?", a: "Yes, and for many non-resident sellers FBA is what makes the marketplace practical at all. You still need to handle tax registration, import arrangements and inbound freight correctly for the marketplace you sell in." },
  { q: "What happens to stock that does not sell?", a: "It keeps paying storage, then aged-inventory surcharges. Your options are discounting, removing it back to you or a 3PL, liquidation or disposal — each with its own cost. Know those costs before the first shipment." },
];

const SERVICES = [
  {
    icon: "fa-warehouse",
    title: "Amazon FBA Consulting",
    href: "/amazon-fba-consulting/",
    copy: "Size-tier and packaging review, fee modelling, shipment sizing and a hybrid FBA/3PL plan before stock moves.",
  },
  {
    icon: "fa-calculator",
    title: "Amazon FBA Profit Calculator",
    href: "/tools/amazon-fba-profit-calculator/",
    copy: "Enter price, landed cost, fees and advertising, then stress-test the product before you commit inventory.",
  },
  {
    icon: "fa-box-open",
    title: "Full Service Amazon Agency",
    href: "/amazon-agency/",
    copy: "Catalogue, content, advertising and account health managed as one Amazon programme.",
  },
];

const RELATED = [
  {
    cat: "Marketplaces",
    title: "How to Cut Amazon ACoS Without Losing Volume: A Campaign Architecture Guide",
    href: "/blog/cut-amazon-acos-campaign-architecture/",
    copy: "A five-tier campaign architecture that cuts wasted ad spend without cutting the volume that pays for it.",
    img: "/images/tli-acos.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
  },
  {
    cat: "Marketplaces",
    title: "A Realistic Checklist for Launching on Walmart, eBay or Etsy",
    href: "/blog/marketplace-expansion-checklist/",
    copy: "What has to be true before you open a second marketplace, from catalogue readiness to fulfilment.",
    img: "/images/tvv-warehouse.webp",
    alt: "Warehouse team preparing marketplace orders for dispatch",
  },
  {
    cat: "Operations",
    title: "Why Your Agency ROAS Report Is Hiding a Margin Problem",
    href: "/blog/why-roas-reports-hide-margin-problems/",
    copy: "ROAS ignores returns, carriage and platform fees. How to rebuild the report around contribution margin.",
    img: "/images/tbr-roas.webp",
    alt: "Hands working through margin calculations with charts and a calculator",
  },
];

/** Article + FAQ + breadcrumb structured data. No ratings or invented results are claimed. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      headline: "Is Amazon FBA Worth It? The Fees, the Maths and an Honest Verdict",
      description: DESC,
      url: URL,
      mainEntityOfPage: URL,
      image: "https://dazzlecommerce.com/images/blog-fba-og.jpg",
      datePublished: "2026-12-19",
      dateModified: "2026-12-19",
      author: { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Insights", item: "https://dazzlecommerce.com/blog/" },
        { "@type": "ListItem", position: 3, name: "Marketplaces", item: "https://dazzlecommerce.com/category/marketplaces/" },
        { "@type": "ListItem", position: 4, name: "Is Amazon FBA Worth It?", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <div className="artfba-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <section className="artfba-hero" id="fba-hero">
        <div className="container artfba-hero-inner">
          <p className="artfba-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/marketplaces/">Marketplaces</Link> &nbsp;›&nbsp;{" "}
            <span>Is Amazon FBA Worth It?</span>
          </p>
          <div className="artfba-pill-wrap">
            <Link className="artfba-pill" href="/category/marketplaces/">
              Marketplaces
            </Link>
          </div>
          <h1>Is Amazon FBA Worth It? The Fees, the Maths and an Honest Verdict</h1>
          <p className="artfba-standfirst">
            FBA is a warehouse, a delivery network and a returns desk that you rent by the unit,
            by the cubic foot and by the month. Whether that rent is cheap or ruinous depends on
            the product — here is how to decide with numbers instead of opinions.
          </p>
          <div className="artfba-meta">
            <div className="artfba-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artfba-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artfba-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                Amazon &amp; marketplace management
              </p>
            </div>
            <p className="artfba-meta-text">
              <strong>Published</strong>
              <br />19 December 2026
            </p>
            <p className="artfba-meta-text">
              <strong>Reading time</strong>
              <br />9 min read
            </p>
          </div>
          <div className="artfba-hero-media">
            <Image
              src="/images/blog-fba-warehouse.webp"
              alt="A large fulfilment warehouse aisle with palletised cartons on tall racking"
              width={1600}
              height={1067}
              priority
            />
          </div>
          <p className="artfba-caption">
            Inside the kind of network you are renting: scale is the benefit, and also why your
            stock is handled by rules, not by hand.
          </p>
        </div>
      </section>

      <section className="artfba-body" id="fba-body">
        <div className="container artfba-body-row">
          <aside className="artfba-toc-col">
            <div className="artfba-toc">
              <p className="artfba-toc-label">ON THIS PAGE</p>
              <ol className="artfba-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artfba-article">
            <p className="artfba-body-text">{"Ask ten Amazon sellers whether FBA is worth it and you will get two confident answers. Half will say the Prime badge changed their business. The other half will show you a storage invoice and a pallet of returns they cannot resell. Both are telling the truth — about different products."}</p>
            <p className="artfba-body-text">{"That is the honest starting point. Fulfilment by Amazon is not a business model. It is a warehouse, a delivery network and a returns desk that you rent by the unit, by the cubic foot and by the month. For a small, light product that sells every day, that rent is often cheap compared with doing the work yourself. For a bulky product that sells twice a week, the same rent can quietly eat the entire margin."}</p>
            <p className="artfba-body-text">{"This guide gives you a way to decide with numbers instead of opinions: what FBA actually charges for, a worked example you can copy, the products it suits and the ones it punishes, and the checks to run before your first shipment leaves. Fee rates change and vary by category, size tier and season, so treat every figure here as structure and illustration — always confirm the current rate for your ASIN in Seller Central before you commit stock."}</p>
            <div className="artfba-callout">
              <p className="artfba-callout-label">SHORT ANSWER</p>
              <p className="artfba-callout-text">{"FBA is usually worth it if your product is compact, sells consistently, has margin left after referral fee, fulfilment fee and advertising, and turns over well inside 90 days. It is usually not worth it for oversized, slow, seasonal or high-return products — or for any product whose profit only exists before Amazon's fees are added."}</p>
            </div>
            <div className="artfba-block" id="art-what-fba-actually-does-and-what-it-does-not">
              <h2>{"What FBA actually does (and what it does not)"}</h2>
              <p className="artfba-body-text">{"You ship inventory in bulk to Amazon fulfilment centres. Amazon receives it, stores it, and when an order comes in, picks, packs and ships it, handles the customer delivery questions and processes returns. Your offer normally carries the Prime badge, which matters less as a logo and more as a delivery promise: shoppers filter for it, and fast, reliable delivery is one of the things that helps an offer win the Featured Offer (the buy box)."}</p>
              <p className="artfba-body-text">{"What FBA does not do is create demand. It does not fix a weak listing, a product nobody searches for, bad photography or a price the market will not pay. Sellers get into trouble when they send stock to FBA hoping the badge will do the marketing. The badge improves conversion on traffic you already earn; it does not replace keyword work, advertising or a product people want. If your listing needs that work first, do it before the stock starts paying storage — our "}<Link href="/amazon-listing-optimization/">{"Amazon listing optimization"}</Link>{" and "}<Link href="/amazon-seo-services/">{"Amazon SEO services"}</Link>{" pages explain what that involves."}</p>
              <p className="artfba-body-text">{"You also give up control. Amazon decides how your inventory is split across its network, how returns are graded, and when a unit is unsellable. You cannot slip a handwritten note into the box, and you cannot pull a unit off the shelf to inspect it without a removal order. For most standard products that trade is fine. For fragile, high-value or tightly branded products, it deserves real thought."}</p>
            </div>
            <div className="artfba-block" id="art-the-fba-fee-structure-in-plain-english">
              <h2>{"The FBA fee structure, in plain English"}</h2>
              <p className="artfba-body-text">{"Most FBA disappointment comes from budgeting for two fees and meeting seven. Here is the full cast."}</p>
              <h3>{"1. Referral fee"}</h3>
              <p className="artfba-body-text">{"Amazon's commission on the sale, charged whether you use FBA or ship it yourself. It is a percentage of the total sale price and depends on category — many categories sit in the low-to-mid teens, some are lower, some higher, and some have price thresholds where the rate changes. Because it applies either way, it is not really an FBA cost, but it must be in your maths from line one."}</p>
              <h3>{"2. FBA fulfilment fee"}</h3>
              <p className="artfba-body-text">{"The per-unit pick, pack and ship charge. It is driven mainly by size tier and shipping weight, not by your selling price. This is the single most important fact in this article: a $15 product and a $60 product in the same size tier pay broadly the same fulfilment fee. That is why cheap, bulky products struggle and why a centimetre of packaging can matter — if a slightly smaller box drops you a size tier, the saving repeats on every unit you ever sell. Measure the packaged product, not the product, and measure it the way Amazon does."}</p>
              <h3>{"3. Monthly storage"}</h3>
              <p className="artfba-body-text">{"Charged per cubic foot for the space your inventory occupies, and in most marketplaces it is materially higher in the peak fourth quarter than in the rest of the year. Storage is trivial for fast-moving small items and brutal for slow, large ones. The fee itself is rarely the killer; the killer is sending six months of stock because the supplier gave a discount, then paying peak storage on units that will not sell until spring."}</p>
              <h3>{"4. Aged-inventory surcharges"}</h3>
              <p className="artfba-body-text">{"Units that sit for a long time attract additional surcharges on top of monthly storage, and the longer they sit the worse it gets. Amazon is telling you, in invoice form, that its shelves are for turning stock. If your plan depends on inventory sitting for many months, FBA is the wrong warehouse."}</p>
              <h3>{"5. Inbound shipping and placement"}</h3>
              <p className="artfba-body-text">{"Getting stock to Amazon costs money, whether through Amazon's partnered carriers or your own freight, and how your shipment is split across fulfilment centres can affect what you pay. Inbound cost per unit belongs in your landed cost, not in a vague overhead line you forget."}</p>
              <h3>{"6. Returns, removals and disposal"}</h3>
              <p className="artfba-body-text">{"FBA makes returns easy for the customer, which is good for conversion and hard on margin in categories where people order three sizes and keep one. Returned units may go back into sellable stock, or may be graded unsellable. Removing stock back to you, or having it disposed of or liquidated, each carry their own charges. Know your exit cost before you enter."}</p>
              <h3>{"7. The costs that are not Amazon fees"}</h3>
              <p className="artfba-body-text">{"Advertising, prep and labelling, packaging upgrades, software, and your own time. A product that is profitable before advertising and unprofitable after it is not an FBA problem, but FBA sellers discover it faster because the fees are so visible. Put a realistic advertising cost per unit in the model from the start. If you want help with that side, see "}<Link href="/amazon-ppc-agency/">{"Amazon PPC agency"}</Link>{"."}</p>
              <div className="artfba-figure">
                <Image src="/images/blog-fba-fee-waterfall.png" alt={"Waterfall chart showing where a 39.99 dollar Amazon FBA sale goes after product cost, referral fee, fulfilment, storage and advertising"} width={1600} height={756} />
                <p className="artfba-caption">{"Illustrative only — your category, size tier and advertising cost will move every bar."}</p>
              </div>
            </div>
            <div className="artfba-block" id="art-a-worked-example-you-can-copy">
              <h2>{"A worked example you can copy"}</h2>
              <p className="artfba-body-text">{"Take a compact home product selling at $39.99. Say it lands with you — product, freight, duty and inbound to Amazon included — at $11.50. Assume a referral fee of about $6.00, an FBA fulfilment fee of about $6.20 for its size tier, and storage plus returns averaging $1.10 a unit because it turns over in about six weeks. Before advertising, that leaves $15.19. Spend $6.00 a unit on advertising to hold your position and you keep $9.19, roughly 23% of the sale price."}</p>
              <p className="artfba-body-text">{"Is that good? It depends on volume and on what your cash could do elsewhere, but it is a real business: there is room for a promotion, a fee rise or a bad month. Now change one variable. Make the product bulkier so fulfilment jumps a tier and storage doubles, or make it sell at $19.99 instead of $39.99 while the fulfilment fee barely moves. The same product idea goes from healthy to pointless without Amazon doing anything unfair. Size and price architecture decide most FBA outcomes before the first order."}</p>
              <p className="artfba-body-text">{"Do this maths for your own ASIN, not for a product in a blog post. Our free "}<Link href="/tools/amazon-fba-profit-calculator/">{"Amazon FBA profit calculator"}</Link>{" is built for exactly this: enter price, landed cost, fees and advertising, then stress-test it. What happens if advertising costs 50% more? If returns double? If you have to discount 15% in a sale event? A product that only works in the best case does not work."}</p>
              <div className="artfba-figure">
                <Image src="/images/blog-fba-dashboard.png" alt={"Illustrative FBA unit economics dashboard showing sale price, Amazon fees, contribution and margin"} width={1400} height={800} />
                <p className="artfba-caption">{"A mock-up of the four numbers to know for every ASIN, plus the weekly health checks. Not a real account."}</p>
              </div>
            </div>
            <div className="artfba-block" id="art-pros-and-cons-without-the-sales-pitch">
              <h2>{"Pros and cons, without the sales pitch"}</h2>
              <div className="artfba-table-wrap"><div className="artfba-table">
                <div className="artfba-tr artfba-tr-head"><div className="artfba-td artfba-td-half">{"What FBA gives you"}</div><div className="artfba-td artfba-td-half">{"What it costs you"}</div></div>
                <div className="artfba-tr"><div className="artfba-td artfba-td-half">{"Prime badge and fast delivery promise"}</div><div className="artfba-td artfba-td-half">{"Per-unit fulfilment fee on every sale"}</div></div>
                <div className="artfba-tr artfba-tr-pale"><div className="artfba-td artfba-td-half">{"No picking, packing or courier runs"}</div><div className="artfba-td artfba-td-half">{"Storage by cubic foot, higher in peak"}</div></div>
                <div className="artfba-tr"><div className="artfba-td artfba-td-half">{"Returns and delivery queries handled"}</div><div className="artfba-td artfba-td-half">{"Easy returns can raise your return rate"}</div></div>
                <div className="artfba-tr artfba-tr-pale"><div className="artfba-td artfba-td-half">{"Scales from 10 orders a day to 1,000"}</div><div className="artfba-td artfba-td-half">{"Aged stock is surcharged, then punished"}</div></div>
                <div className="artfba-tr"><div className="artfba-td artfba-td-half">{"Stronger Featured Offer competitiveness"}</div><div className="artfba-td artfba-td-half">{"Little control over handling and grading"}</div></div>
                <div className="artfba-tr artfba-tr-pale"><div className="artfba-td artfba-td-half">{"Stock close to customers nationwide"}</div><div className="artfba-td artfba-td-half">{"Cash tied up in inventory inside Amazon"}</div></div>
                <div className="artfba-tr artfba-tr-last"><div className="artfba-td artfba-td-half">{"Your time back for product and marketing"}</div><div className="artfba-td artfba-td-half">{"Removal/disposal fees if it does not sell"}</div></div>
              </div></div>
              <p className="artfba-body-text">{"Notice that almost every con is a version of the same thing: FBA charges you for time and space. Products that use little of either win. Products that use a lot of both lose."}</p>
            </div>
            <div className="artfba-block" id="art-who-fba-is-worth-it-for">
              <h2>{"Who FBA is worth it for"}</h2>
              <ul className="artfba-bullets">
                <li>{"Compact, light products with a healthy price — the fulfilment fee is a small share of the sale."}</li>
                <li>{"Consistent daily sellers that turn stock inside 60–90 days."}</li>
                <li>{"Brands that want Prime conversion without building a warehouse team."}</li>
                <li>{"Sellers outside the marketplace country who cannot ship orders themselves at all."}</li>
                <li>{"Products where delivery speed decides the sale: replenishables, gifts, problem-solvers."}</li>
                <li>{"Catalogues where a few hero ASINs carry the volume — put those in FBA, keep the tail elsewhere."}</li>
              </ul>
            </div>
            <div className="artfba-block" id="art-who-should-probably-not-use-it">
              <h2>{"Who should probably not use it"}</h2>
              <ul className="artfba-bullets">
                <li>{"Oversized or heavy products where the fulfilment fee rivals the margin."}</li>
                <li>{"Slow movers, long-tail spare parts and anything you restock twice a year."}</li>
                <li>{"High-return categories unless the margin is built for it — apparel sellers, model returns first, not last."}</li>
                <li>{"Very cheap products, where fixed per-unit fees leave nothing. Bundling into multipacks sometimes rescues these."}</li>
                <li>{"Seasonal stock sent in early. Peak storage on Christmas stock sent in August is a self-inflicted wound."}</li>
                <li>{"Products with expiry, meltable or compliance complications you have not fully understood."}</li>
                <li>{"Anyone testing an unproven product with a huge first order. Test small; FBA rewards proof, not hope."}</li>
              </ul>
              <div className="artfba-figure">
                <Image src="/images/blog-fba-inventory.webp" alt={"Warehouse worker checking inventory with a clipboard beside shelved cartons"} width={1400} height={933} />
                <p className="artfba-caption">{"Inventory age is a cost, not an admin detail. Check it weekly, by ASIN."}</p>
              </div>
            </div>
            <div className="artfba-block" id="art-fba-vs-shipping-it-yourself-vs-a-3pl">
              <h2>{"FBA vs shipping it yourself vs a 3PL"}</h2>
              <p className="artfba-body-text">{"Fulfilled by Merchant (FBM) means you store and ship. You keep full control, pay no FBA storage, and can sell slow or oversized lines profitably — but you do the work, meet Amazon's dispatch and tracking standards, and usually sell without the Prime badge. For a local seller with space and a daily courier collection, FBM is often better than the internet says, especially for the long tail of a catalogue."}</p>
              <p className="artfba-body-text">{"A third-party logistics provider (3PL) sits in the middle: a warehouse that ships your Amazon orders and also your Shopify, eBay or wholesale orders from one pool of stock. You lose the Prime badge in most cases, but you stop splitting inventory across channels and you can negotiate storage like a normal warehouse customer. Many growing brands end up hybrid: hero ASINs in FBA for Prime, everything else in a 3PL, with the 3PL also feeding replenishment shipments into Amazon."}</p>
              <div className="artfba-figure">
                <Image src="/images/blog-fba-fbm-3pl.png" alt={"Comparison graphic of FBA, FBM and 3PL fulfilment showing Prime badge, workload, control and best use"} width={1400} height={760} />
                <p className="artfba-caption">{"Three ways to fulfil the same order. Hybrid is a legitimate answer."}</p>
              </div>
            </div>
            <div className="artfba-block" id="art-the-mistakes-that-make-fba-look-bad">
              <h2>{"The mistakes that make FBA look bad"}</h2>
              <p className="artfba-body-text">{"In our consulting work the same five errors explain most bad FBA experiences. Sending too much stock first, because the supplier's price break looked attractive. Guessing the size tier instead of measuring the packaged unit. Forgetting advertising in the unit economics. Ignoring inventory age until the surcharge arrives. And treating returns as bad luck instead of a line in the model, with a plan for grading, removal and resale."}</p>
              <p className="artfba-body-text">{"None of these need clever software to avoid. They need a spreadsheet you believe, a smaller first shipment, and a weekly look at days of cover by ASIN. Boring, and effective."}</p>
              <div className="artfba-figure">
                <Image src="/images/blog-fba-delivery.webp" alt={"Delivery van loaded with labelled cardboard parcels"} width={1400} height={933} />
                <p className="artfba-caption">{"Fast delivery is what the customer sees. Your job is making sure the unit economics survive it."}</p>
              </div>
            </div>
            <div className="artfba-block" id="art-before-your-first-shipment-the-8-point-check">
              <h2>{"Before your first shipment: the 8-point check"}</h2>
              <div className="artfba-figure">
                <Image src="/images/blog-fba-checklist.png" alt={"Eight point checklist to run before sending a first Amazon FBA shipment"} width={1400} height={820} />
                <p className="artfba-caption">{"Print this. If you cannot tick a line, the shipment is not ready."}</p>
              </div>
              <p className="artfba-body-text">{"If you can tick all eight, send a first shipment sized for weeks, not seasons, and watch three things: conversion rate against your FBM offer if you have one, return rate by ASIN, and days of cover. Reorder on evidence. FBA gets better as your forecasting gets better, which is another way of saying the first shipment is tuition — keep the tuition cheap."}</p>
            </div>
            <div className="artfba-block" id="art-so-is-amazon-fba-worth-it">
              <h2>{"So, is Amazon FBA worth it?"}</h2>
              <p className="artfba-body-text">{"For the right product, yes — plainly. Prime delivery, hands-off fulfilment and national scale are hard to build yourself for the per-unit price Amazon charges on compact, fast-moving lines. For the wrong product, FBA is an expensive warehouse with strict rules and a talent for invoicing optimism."}</p>
              <p className="artfba-body-text">{"Do not decide by category folklore or by what worked for a seller in a video. Decide ASIN by ASIN: packaged size, landed cost, referral fee, fulfilment fee, storage at your real turn rate, returns, advertising. If there is healthy margin left and the stock turns, use FBA with confidence. If the margin only appears when you leave lines out, believe the spreadsheet."}</p>
              <p className="artfba-body-text">{"If you would like a second pair of eyes before stock moves — size-tier and packaging review, fee modelling, shipment sizing and a hybrid FBA/3PL plan — that is exactly what our "}<Link href="/amazon-fba-consulting/">{"Amazon FBA consulting"}</Link>{" is for. And if the bigger question is the whole account, start with our "}<Link href="/amazon-agency/">{"full service Amazon agency"}</Link>{" page."}</p>
            </div>
            <div className="artfba-block" id="art-frequently-asked-questions">
              <h2>Frequently asked questions</h2>
              {FAQS.map((f) => (
                <div className="artfba-faq" key={f.q}>
                  <h3>{f.q}</h3>
                  <p className="artfba-body-text">{f.a}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="artfba-deeper" id="fba-resources">
        <div className="container">
          <div className="artfba-head">
            <p className="artfba-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>Where this work sits in the practice</h2>
            <p className="artfba-head-lead">
              Three places to take the maths in this article further.
            </p>
          </div>
          <div className="artfba-service-grid">
            {SERVICES.map((s) => (
              <div className="artfba-service-card" key={s.title}>
                <div className="artfba-service-top">
                  <span className="artfba-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artfba-service-copy">{s.copy}</p>
                <p className="artfba-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artfba-author" id="fba-author">
        <div className="container">
          <div className="artfba-author-card">
            <div className="artfba-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artfba-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artfba-author-text">
              <p className="artfba-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artfba-author-role">Amazon &amp; marketplace management</p>
              <p className="artfba-author-bio">
                Dazzle Commerce manages Amazon, Walmart, eBay, Etsy and regional marketplace
                accounts alongside owned storefronts. This guide reflects the fee modelling and
                shipment checks we run before client stock moves into fulfilment centres.
              </p>
              <div className="artfba-author-pills">
                <Link className="artfba-author-pill" href="/amazon-fba-consulting/">
                  FBA consulting
                </Link>
                <Link className="artfba-author-pill" href="/case-studies/">
                  Case studies
                </Link>
                <Link className="artfba-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artfba-related" id="fba-related">
        <div className="container">
          <div className="artfba-head">
            <p className="artfba-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artfba-head-lead">
              More from the marketplace and operations side of the practice.
            </p>
          </div>
          <div className="artfba-related-grid">
            {RELATED.map((r) => (
              <div className="artfba-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="artfba-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artfba-related-btn">
            <Link className="artfba-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artfba-cta">
        <div className="container">
          <div className="artfba-cta-panel">
            <h2>{"Get the maths checked before the stock moves"}</h2>
            <p className="artfba-cta-lead">{"Send us the ASIN, packaged dimensions and landed cost. We will model the fees, flag the size-tier and storage risks, and tell you plainly whether FBA, FBM or a hybrid makes you more money."}</p>
            <div className="artfba-cta-btns">
              <Link className="artfba-btn-white" href="/amazon-fba-consulting/">
                <i className="fa-solid fa-warehouse" aria-hidden="true" />
                Talk to our Amazon FBA consultants
              </Link>
              <Link className="artfba-btn-ghost" href="/tools/amazon-fba-profit-calculator/">
                <i className="fa-solid fa-calculator" aria-hidden="true" />
                Run the free FBA profit calculator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
