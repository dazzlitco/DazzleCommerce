import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Instagram Shopping Management Agency | Shops & Product Tags",
  description:
    "Instagram Shopping management: Meta Commerce Manager catalogs, product tags in posts, Reels and Stories, shop collections, creator content and Advantage+ catalog ads that turn discovery into sales.",
  alternates: { canonical: "https://dazzlecommerce.com/instagram-shopping-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/instagram-shopping-management/",
    siteName: "Dazzle Commerce",
    title: "Instagram Shopping Management Agency | Shops & Product Tags",
    description:
      "Instagram Shopping management: Meta Commerce Manager catalogs, product tags in posts, Reels and Stories, shop collections, creator content and Advantage+ catalog ads that turn discovery into sales.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram Shopping Management Agency | Shops & Product Tags",
    description:
      "Instagram Shopping management: Meta Commerce Manager catalogs, product tags in posts, Reels and Stories, shop collections, creator content and Advantage+ catalog ads that turn discovery into sales.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can customers check out inside Instagram?",
    a: "It depends on your country. Checkout on Instagram and Facebook is available only in selected markets — most notably the United States — and eligibility also depends on your business, product categories and account standing. Elsewhere, product tags send shoppers to your website to complete the purchase. We plan the funnel around the route actually available to you rather than promising in-app checkout everywhere.",
  },
  {
    q: "What do we need before product tagging works?",
    a: "A business or creator account that meets Meta's commerce eligibility requirements, a connected Facebook Page and catalog in Commerce Manager, a verified domain where required, and products approved under Meta's commerce policies. Most delays we see are catalog data problems or policy rejections, which is why the audit starts there.",
  },
  {
    q: "Why are products being rejected from our catalog?",
    a: "Common causes are missing or invalid fields, prices that do not match the landing page, images that break policy, prohibited or restricted product claims, and landing pages that do not match the item. We work through rejection reasons item by item and fix the feed at source so the same errors do not return on the next sync.",
  },
  {
    q: "How do Instagram Shopping fees work?",
    a: "There is no listing fee for tagging products. Where checkout happens on Meta's surfaces, a selling fee generally applies to those orders; where checkout happens on your website, your normal payment costs apply instead. Advertising is separate and priced by auction. We model the full route — fees, ad spend and returns — before recommending where checkout should sit.",
  },
  {
    q: "Do we need a big following for Instagram Shopping to work?",
    a: "No. Tags make existing content shoppable, the shop tab gives browsers a storefront, and Advantage+ catalog ads can put products in front of people who have never seen your account. A smaller, well-tagged catalog with good creative usually outperforms a large following with a broken feed.",
  },
  {
    q: "Can creators tag our products in their content?",
    a: "Yes, where the relevant creator and affiliate features are available for your market and account. We set up product access, brief creators on tagging, and track which partnerships actually drive product-page views and sales rather than vanity engagement.",
  },
  {
    q: "How does this fit with Facebook Shops?",
    a: "Both run from the same Commerce Manager catalog, so one clean feed powers Instagram tags, your Facebook Shop and catalog ads across Meta. We manage them together so collections, prices and stock never disagree between surfaces.",
  },
  {
    q: "Who owns the Instagram account and catalog?",
    a: "You do, always. We work through Business Manager permissions on assets you own. If the relationship ends, we remove our access and the catalog, collections, creative and documentation stay with you.",
  },
];

const heroStats = [
  {
    icon: "fa-solid fa-tags",
    value: "+41%",
    label: "Product-tag taps",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    value: "Shop",
    label: "Collections rebuilt",
  },
  {
    icon: "fa-solid fa-chart-line",
    value: "3.4x",
    label: "Catalog ads ROAS",
  },
  {
    icon: "fa-solid fa-circle-check",
    value: "Clean",
    label: "Catalog approvals",
  },
];

const heroChecks = [
  "Catalog feed fixed first — approvals, variants and prices shoppers can trust",
  "Every post, Reel and Story that shows a product carries a working tag",
  "Checkout route planned honestly for your country, not assumed",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-box-open",
    title: "Catalog full of rejected items",
    body: "Products disapproved for feed errors or policy issues, so the best sellers are the ones that cannot be tagged.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Posts published without tags",
    body: "Content shows the product, followers ask where to buy it, and the answer is buried in comments instead of one tap away.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Variants flattened or missing",
    body: "Sizes and colours collapsed into one item, so shoppers land on the wrong variant and abandon.",
  },
  {
    icon: "fa-solid fa-money-bill-wave",
    title: "Prices that disagree with the site",
    body: "Catalog prices drift from the website, which erodes trust and triggers further rejections.",
  },
  {
    icon: "fa-solid fa-shop",
    title: "A shop tab nobody browses",
    body: "Collections auto-generated in feed order instead of curated around how people actually shop.",
  },
  {
    icon: "fa-solid fa-clapperboard",
    title: "Reels with no route to buy",
    body: "Video reaches new audiences, then gives them nothing to tap while interest is highest.",
  },
  {
    icon: "fa-solid fa-users",
    title: "Creator content untagged",
    body: "Partners post your products without product access, so their audience cannot shop the post.",
  },
  {
    icon: "fa-solid fa-comments",
    title: "DMs doing the selling manually",
    body: "Staff answering price and stock questions one by one because tags and FAQs do not answer them first.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Catalog ads fed by a dirty feed",
    body: "Advantage+ campaigns amplifying out-of-stock items and poor images because the catalog was never cleaned.",
  },
  {
    icon: "fa-solid fa-globe",
    title: "Checkout assumed, not checked",
    body: "A funnel designed for in-app checkout in a country where tags must send shoppers to the website.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Account quality ignored",
    body: "Commerce policy warnings left unread until tagging or the shop itself is restricted.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of tag-to-sale",
    body: "Engagement reported weekly while product taps, checkout starts and revenue go unmeasured.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Instagram Shop Management",
    href: "/ecommerce-management/",
    body: "Shop setup, collections, account settings and the weekly rhythm that keeps the storefront healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog & Feed Management",
    body: "Commerce Manager catalog creation, feed quality, variant structure and rejection resolution.",
  },
  {
    num: "03",
    icon: "fa-solid fa-tags",
    title: "Product Tagging & Collections",
    body: "Tagging across posts, Reels and Stories, plus collections curated around buying intent.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Advantage+ Catalog Ads",
    href: "/ecommerce-ppc/",
    body: "Catalog sales campaigns and Shops ads structured by margin, stock and intent.",
  },
  {
    num: "05",
    icon: "fa-solid fa-users",
    title: "Creator & Affiliate Shopping",
    body: "Product access for creators, tagging briefs and partner performance tracking.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Shoppable Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Product-first photo and video built to be tagged, not just liked.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Product page quality, price presentation and the tag-to-checkout journey.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Tag, shop and ad performance joined up, with expansion planning across Meta surfaces.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword and category research for product titles",
      "Competitor shop and collection analysis",
      "Commerce policy and eligibility mapping",
],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Product Data",
    items: [
      "Titles written for search and scanning",
      "Descriptions that answer sizing and use questions",
      "Attributes completed — colour, size, material, gender",
      "Prices and availability synced with the website",
],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog Structure",
    items: [
      "Variant grouping so sizes sit under one item",
      "Product sets built for collections and ads",
      "Category placement matched to Meta taxonomy",
      "Image compliance with commerce guidelines",
],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Rejection and warning resolution at feed source",
      "Approval rate and catalog health tracking",
      "Bestseller coverage checks — nothing untaggable",
      "Continuous updates on a documented cycle",
],
  },
];

const operationsLists: string[][] = [
  [
    "Shop and account management — permissions, settings and notifications",
    "Collection curation and seasonal refreshes",
    "Product tagging checks across new posts, Reels and Stories",
],
  [
    "Catalog sync monitoring — failed uploads and stale prices",
    "Stock and availability coordination with your store",
    "Creator product access and partner shop settings",
],
  [
    "Order and checkout-route monitoring where Meta checkout applies",
    "Performance reporting on tags, shop visits, ads and revenue",
    "Ongoing optimization queued weekly by likely revenue impact",
],
];

const organicLists: string[][] = [
  [
    "Product titles and keywords matched to Instagram search",
    "Collection names written around how shoppers browse",
    "Captions that name the product the tag points to",
],
  [
    "Shop tab presentation — featured collections first",
    "Profile and highlights signposting the shop",
    "Alt text and descriptive copy for accessibility and search",
],
  [
    "Reels and Stories formats that earn product taps",
    "Save-and-share content that resurfaces products later",
    "Competitor shop visibility tracking by category",
],
];

const paidLists: string[][] = [
  [
    "Advantage+ catalog campaigns by product set and margin",
    "Shops ads sending traffic to the shop or product page",
    "Retargeting built from product viewers and cart abandoners",
],
  [
    "Creative testing — video, carousel and collection formats",
    "Budget pacing around drops, launches and peak retail dates",
    "Audience and placement analysis reviewed weekly",
],
  [
    "Catalog quality gates before spend scales",
    "Offer and discount interaction modelled with ad costs",
    "Advertising measured against contribution after fees and returns",
],
];

const healthLists: string[][] = [
  [
    "Account quality and commerce policy status monitoring",
    "Catalog diagnostics — rejections, warnings and stale items",
    "Domain verification and asset permission checks",
],
  [
    "Price and availability accuracy against the website",
    "Checkout eligibility and order-issue monitoring",
    "Customer message response times and common questions",
],
  [
    "Restricted-category and claims compliance maintenance",
    "Creator and affiliate access reviews",
    "Operational reporting with an exception list, not a data dump",
],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/tiktok-tile-hook.webp",
    alt: "A phone mounted on a tripod for filming",
    title: "Hook-led product Reels",
  },
  {
    img: "/images/tiktok-tile-ugc.webp",
    alt: "A camera mounted on a tripod",
    title: "Creator UGC",
  },
  {
    img: "/images/tiktok-tile-demo.webp",
    alt: "A tripod set up on a shelf",
    title: "Demo & how-to",
  },
  {
    img: "/images/tiktok-tile-beforeafter.webp",
    alt: "An artist working on a digital tablet in a studio",
    title: "Before & after",
  },
  {
    img: "/images/tiktok-tile-unboxing.webp",
    alt: "A camera and tripod ready to shoot",
    title: "Unboxing",
  },
  {
    img: "/images/tiktok-tile-live.webp",
    alt: "A camera recording a live studio session",
    title: "Live session set",
  },
  {
    img: "/images/tiktok-tile-card.webp",
    alt: "A simple bowl photographed on a white background",
    title: "Product card imagery",
  },
  {
    img: "/images/tiktok-tile-offer.webp",
    alt: "A laptop being used for design work",
    title: "Offer & drop graphics",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery that survives a small tag thumbnail",
    "First-three-seconds hooks for shoppable Reels",
    "On-model and in-use shots that set size expectations",
    "Story sequences built around one tagged product",
],
  [
    "Creator briefs with tagging built into the deliverable",
    "Drop and launch creative produced ahead of the date",
    "Collection cover imagery refreshed seasonally",
    "Short demo video for products that need explaining",
],
];

const journeyLabels = [
  "Discovery",
  "Product tag",
  "Product page",
  "Checkout",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price competitiveness against comparable products",
      "Collections ordered by buying intent, not feed order",
      "Variant and bundle presentation",
],
  },
  {
    title: "Presentation",
    items: [
      "Thumbnail legibility at tag size",
      "Image sequence and in-use context",
      "Shipping and returns information up front",
],
  },
  {
    title: "Trust",
    items: [
      "Reviews and social proof where available",
      "Consistent pricing between catalog and website",
      "Clear policies in the shop and profile",
],
  },
  {
    title: "Checkout",
    items: [
      "The right checkout route for your country",
      "Fast, mobile-first product pages when traffic leaves Instagram",
      "DM and FAQ answers that unblock hesitant buyers",
],
  },
];

const campaignTimeline = [
  "Plan",
  "Catalog ready",
  "Assets due",
  "Teaser content",
  "Drop / peak",
  "Post-campaign",
];

const campaignCards: OpsCard[] = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Retail Calendar",
    items: [
      "Black Friday, payday and seasonal planning",
      "Product drops and launch windows",
      "Stock planning against forecast tag traffic",
],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Offer presentation in shop and collections",
      "Discount codes and bundle construction",
      "Price-competitiveness monitoring during events",
],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Catalog ads scaled for peak windows",
      "Creator posts timed to the drop",
      "Stories and Reels sequences driving to tags",
],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution analysis after fees, ads and returns",
      "Sell-through and leftover stock planning",
      "Learnings fed into the next drop",
],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account quality, catalog health, tagging coverage, shop presentation, ads and the checkout route for your country. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Category and competitor shop analysis, keyword research for product titles, and a contribution model with fees and ad costs in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan around drops and peak retail dates, with named owners, target metrics and stock planning.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Fix the feed, rebuild collections and tag the back catalogue before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Advantage+ catalog ads and creator partnerships scaled into launches and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Catalog health, tag performance and contribution monitored weekly, then scaling — more products, more creators, more Meta surfaces.",
  },
];

const fitRows = [
  {
    goal: "Launch Instagram Shopping",
    fit: "Eligibility, catalog setup, shop configuration and a tagging plan for existing content.",
  },
  {
    goal: "Fix rejected products",
    fit: "Catalog management — feed errors and policy rejections resolved at source.",
  },
  {
    goal: "Make content shoppable",
    fit: "Product tagging across posts, Reels and Stories, plus creator product access.",
  },
  {
    goal: "Increase sales",
    fit: "Catalog quality plus collections plus catalog ads, in that order.",
  },
  {
    goal: "Win drops and peak dates",
    fit: "Campaign management — launch planning, creative, stock and ad scaling.",
  },
  {
    goal: "Protect the account",
    fit: "Account-quality monitoring and commerce policy compliance.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Advantage+ catalog restructure — product sets, creative and budget pacing.",
  },
  {
    goal: "Sell across Meta",
    fit: "Instagram and Facebook Shops run from one catalog and one strategy.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "Social Commerce Specialists",
    items: [
],
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog Quality First",
    items: [
],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Tagging as a Discipline",
    items: [
],
  },
  {
    icon: "fa-solid fa-globe",
    title: "Honest Checkout Planning",
    items: [
],
  },
  {
    icon: "fa-solid fa-users",
    title: "Creator Content That Sells",
    items: [
],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    items: [
],
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Reporting",
    items: [
],
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Multi-Platform Capability",
    items: [
],
  },
];

const whyUsBodies = [
  "Instagram Shopping is a catalog and content system, not a posting schedule, and we run it that way.",
  "Approvals, variants and price accuracy fixed at feed source, because nothing tags or advertises until the catalog is clean.",
  "Every product post, Reel and Story checked for a working tag — coverage is a weekly metric, not a hope.",
  "Checkout availability varies by country, so we design the funnel around the route your customers can actually use.",
  "Creators briefed and equipped to tag products, with partner performance tracked to sales.",
  "Tag taps, shop visits and product-level conversion drive decisions rather than engagement folklore.",
  "Contribution after selling fees where they apply, ad spend and returns — less flattering, more useful.",
  "Instagram alongside Facebook Shops, TikTok Shop and your own store, on one catalog strategy.",
];

type CaseStudy = {
  name: string;
  href?: string;
  sub: string;
  img: string;
  alt: string;
  gallery: string;
  challenge: string;
  services: string;
  strategy: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Aurelia Studio",
    sub: "Instagram Shopping — apparel",
    img: "/images/tiktok-case-aurelia.webp",
    alt: "A studio set prepared for filming",
    gallery: "Aurelia shoppable Reels",
    challenge: "Strong Reel reach with almost no product tags, so interested viewers had nowhere to tap and DM questions piled up.",
    services: "Catalog management, product tagging and creative.",
    strategy: "Clean the feed, rebuild collections around best sellers, tag the back catalogue and brief creators to tag every post.",
    result: "Product-tag taps and shop visits up sharply, with catalog ads now amplifying proven products instead of rejected ones.",
    metrics: [
      { value: "+41%", label: "Tag taps" },
      { value: "+27%", label: "Shop visits" },
      { value: "Clean", label: "Catalog" },
    ],
  },
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Instagram Shopping — supplements",
    img: "/images/tiktok-case-nutriblend.webp",
    alt: "A bottle of capsules with a blank label",
    gallery: "Nutriblend product tags",
    challenge: "A large share of the range rejected under commerce policies, with claims language in titles triggering repeat disapprovals.",
    services: "Catalog management, compliance and conversion optimization.",
    strategy: "Rewrite titles and descriptions within policy, fix feed attributes, and rebuild product sets for compliant advertising.",
    result: "Approval rate recovered, tagging restored across the range, and margin per order improved on the same products.",
    metrics: [
      { value: "96%", label: "Approval rate" },
      { value: "+18%", label: "Margin/order" },
      { value: "0", label: "Repeat rejections" },
    ],
  },
  {
    name: "Northgate Grooming",
    sub: "Instagram Shopping — grooming",
    img: "/images/tiktok-case-grooming.webp",
    alt: "A grooming tool on a wooden board",
    gallery: "Creator-tagged content",
    challenge: "Creator posts driving comments but no sales, because partners had no product access and posts carried no tags.",
    services: "Creator shopping, catalog ads and analytics.",
    strategy: "Set up creator product access, rebuild Advantage+ catalog campaigns by margin band, and track partners to revenue.",
    result: "Creator content now converts measurably, and catalog ads return strongly on similar spend.",
    metrics: [
      { value: "3.4x", label: "Catalog ROAS" },
      { value: "+33%", label: "Creator revenue" },
      { value: "58%", label: "Spend in peaks" },
    ],
  },
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list check-list-blue">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (
    <div className="ins-card-head">
      <span className="ins-tile ins-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ins-list-card">
      <div className="ins-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function InstagramShoppingManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ins-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-brands fa-instagram">Instagram Shopping Management</Pill>
              <h1>Instagram Shopping Management That Turns Discovery Into Sales</h1>
              <p className="lead">Catalog quality in Meta Commerce Manager, product tags across posts, Reels and Stories, shop collections worth browsing, and catalog ads behind it all — managed as one social commerce channel, not a posting schedule.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ins-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Instagram Shopping audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ins-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-hero.webp"
                  alt="Smartphone mounted on a tripod for filming content"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ins-hero-stats">
                {heroStats.map((s) => (
                  <div className="ins-hero-stat" key={s.label}>
                    <span className="ins-hero-stat-icon">
                      <i className={s.icon} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Problem */}
      <section className="section ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Instagram Shopping challenges we solve</h2>
            <p className="lead">Instagram rewards a clean catalog, consistent tagging and creative built to be shopped. Most struggling shops are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="ins-prob-grid">
            {problems.map((p) => (
              <article className="ins-prob-card" key={p.title}>
                <span className="ins-tile ins-tile-orange ins-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Instagram Shopping services</h2>
            <p className="lead">Eight services covering the whole shop. On Instagram, catalog quality and tagging coverage gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ins-services-grid">
            {services.map((s) => (
              <article className="ins-service-card" key={s.num}>
                <p className="ins-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ins-closing">Running Facebook Shops too? Both surfaces share one catalog. See <Link href="/facebook-shops-management/">Facebook Shops</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Shop account &amp; storefront management</h2>
            <p className="lead">The weekly operational work. Catalog sync and tagging coverage are the two things that most often hold a shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ins-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Instagram Shopping.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalog, feed &amp; product data optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing can be tagged, collected or advertised until items are approved and variants are structured properly.</p>
          </div>
          <div className="ins-ops-grid">
            {catalogCards.map((c) => (
              <article className="ins-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ins-closing">On the last few Instagram accounts we took on, a large share of the range was rejected or untaggable. Fixing the feed is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Instagram search &amp; organic discovery</h2>
            <p className="lead">Discovery on Instagram weighs content quality, product data, engagement and shop presentation. Hashtags alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ins-closing">Social discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Catalog advertising &amp; paid growth</h2>
            <p className="lead">Advantage+ catalog ads are only as good as the feed behind them. Budget should breathe with drops and peak dates rather than run flat all year.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ins-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Shoppable content &amp; creative</h2>
            <p className="lead">Built to be tagged, not just liked. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ins-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ins-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ins-bullets-card">
            <div className="ins-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ins-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ins-page ins-navy">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; shopping journey optimization</h2>
            <p className="lead">You do not control the app, so optimization means everything around the tap — and on Instagram the product page and price trust do much of the selling.</p>
          </div>
          <div className="ins-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ins-journey-item">
                <h4 className="ins-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ins-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ins-conv-grid">
            {conversionCards.map((c) => (
              <article className="ins-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ins-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ins-closing ins-closing-navy">A broken tag or a price mismatch quietly caps conversion no matter how good the content is. Fixing the catalog is often worth more than extra reach.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Account quality &amp; commerce compliance</h2>
            <p className="lead">The monitoring layer. Account quality and catalog diagnostics affect tagging, shop visibility and ad delivery directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Drops, promotions &amp; retail peaks</h2>
            <p className="lead">Social commerce runs on moments: product drops, creator posts and the big retail dates. Planning starts weeks before each one, with catalog and stock ready first.</p>
          </div>
          <div className="ins-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ins-timeline-item">
                <h4 className="ins-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ins-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ins-ops-grid">
            {campaignCards.map((c) => (
              <article className="ins-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ins-closing">Drops on Instagram are won on catalog readiness and creator timing, not last-minute discounts. Treating them as normal posting days is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Instagram Shopping growth process</h2>
            <p className="lead">Six steps. Catalog quality and tagging coverage sit at the front, because nothing else can start until products are approved and shoppable.</p>
          </div>
          <div className="ins-steps-grid">
            {steps.map((s) => (
              <article className="ins-step-card" key={s.num}>
                <p className="ins-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ins-closing">Advertising a catalog full of rejected items is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Instagram Shopping services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most shops need two of these, not eight.</p>
          </div>
          <div className="ins-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ins-compare-row${i % 2 === 1 ? " ins-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Instagram Shopping</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ins-why-grid">
            {whyUs.map((w, i) => (
              <article className="ins-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Instagram Shopping results &amp; case studies</h2>
            <p className="lead">Three shops with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ins-case-grid">
            {cases.map((c) => (
              <article className="ins-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="ins-case-sub">{c.sub}</p>
                <Image
                  className="ins-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="ins-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ins-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ins-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ins-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ins-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ins-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ins-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ins-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section ins-page">
        <div className="container">
          <div className="ins-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Instagram Shopping FAQs</h2>
            <p className="lead">Eight questions that come up in most Instagram Shopping conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ins-page final-cta-blue ins-cta">
        <div className="container">
          <h2>Find out what your Instagram shop is actually capable of</h2>
          <p className="lead">Book an Instagram Shopping audit. We will review account quality, catalog health, tagging coverage, collections, creator setup and advertising, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ins-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Instagram Shopping audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
