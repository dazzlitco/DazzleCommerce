import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import PortfolioTabs, { type Project } from "./PortfolioTabs";
import { ogDefaultImages } from "@/components/ogImage";

/*
 * eCommerce Creative Content — /ecommerce-creative-content/
 * Live source: https://dazzlecommerce.com/ecommerce-creative-content/ (fetched 2026-11-30).
 * Full word-for-word extraction: clone-plan/ecommerce-creative-content-extraction.md
 * Redo 2026-11-30: copy verified against the fresh served HTML (all 178 data-array
 * strings present; no walkthrough in this session — the coordinator cross-checks with
 * a walkthrough report separately before any push). Structure + CSS proven against
 * the live LiteSpeed CSS (page CSS prefix .elementor-1209, kit .elementor-kit-9).
 *
 * Live quirks reproduced here:
 * - Space before the comma in the section 3 closing paragraph ("paid advertising ,").
 * - Space before the period in the FAQ intro ("our full FAQ page .").
 * - Curly apostrophe in "this product’s margin" (Performance section, ROAS card).
 * - Section 5 intro: "Every tile below is a live image slot — the search terms are
 *   there so real work can replace them." (the live tiles are generic stock images).
 * - The live portfolio grid repeats the same 6 projects across 7 tab panels with a
 *   different stock image per panel (19 distinct live photos across 19 slots); each
 *   tab panel holds its own copy of its subset grid (same project card repeated
 *   across panels, as on the live page) — see PortfolioTabs.tsx.
 * - Only Nutriblend and Kitchenary have links in the portfolio grid on the live page;
 *   the other four brand names are plain text.
 * - FAQ answers that contain links are JSX now that the shared FaqAccordion accepts
 *   ReactNode answers (see FAQ 4, "Our pricing page" → /pricing/).
 * - Hero stat labels are 12.5px on desktop but 15px on mobile (live quirk, kept).
 * - Card paddings step to 26px/24px at ≤767px only (live LiteSpeed CSS, verified).
 */

export const metadata: Metadata = {
  title: "eCommerce Creative & Content Agency | Dazzle Commerce",
  description:
    "eCommerce creative and content: product photography, ad creative, marketplace listings, copywriting and video, tested on CTR, conversion rate and ROAS.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-creative-content/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-creative-content/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Creative & Content Agency | Dazzle Commerce",
    description:
      "eCommerce creative and content: product photography, ad creative, marketplace listings, copywriting and video, tested on CTR, conversion rate and ROAS.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Creative & Content Agency | Dazzle Commerce",
    description:
      "eCommerce creative and content: product photography, ad creative, marketplace listings, copywriting and video, tested on CTR, conversion rate and ROAS.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Do you shoot photography, or only design?",
    a: "Both, depending on the engagement. We art-direct and produce product and lifestyle photography, and we also do image enhancement and retouching on existing assets. For large catalogs we will often build a repeatable shooting spec your team or a local studio can execute, because flying a photographer in for every new SKU is not a sustainable model.",
  },
  {
    q: "How much creative do we actually need for paid social?",
    a: "More than most brands expect. A Meta account spending $20k/month typically needs 8–15 genuinely distinct concepts per month — not resizes — to avoid fatigue. That is the single most common reason paid social plateaus, and it is a production capacity problem rather than a targeting problem.",
  },
  {
    q: "Can you work with our existing brand guidelines?",
    a: "Yes, and we prefer to. If guidelines exist we work inside them and flag where a rule is genuinely costing performance so you can decide. If they do not exist, we can build a lightweight system covering the things that actually matter for eCommerce — type, colour, imagery treatment and layout rules for the templates that repeat.",
  },
  {
    q: "What does creative & content cost?",
    a: (
      <>
        Creative retainers typically run $2,500–$9,000/month depending on volume, whether
        photography and video are in scope, and how many channels you are feeding. Project
        work — a catalog content rewrite, a launch campaign, a marketplace listing set —
        is quoted separately. <Link href="/pricing/">Our pricing page</Link> explains the
        approach.
      </>
    ),
  },
  {
    q: "How is this different from hiring a design agency?",
    a: "A design agency optimises for the work looking right. We optimise for what it does to CTR, conversion rate and ROAS, because the same team is buying the media and running the store. That changes the volume we produce, the way we brief, and our willingness to kill an attractive concept that lost its test.",
  },
  {
    q: "Who writes the product descriptions?",
    a: "Our copywriters, working from your specs, review data and the search terms people actually use. At catalog scale we build a structured template driven by your attribute data for the long tail, and write the revenue-carrying pages properly by hand. We will tell you honestly which SKUs justify which treatment.",
  },
  {
    q: "Do you produce video?",
    a: "Short-form product video, ad cuts, animation and motion graphics, yes — the formats paid social and PDPs consume. Full brand film production with a crew and location is outside what we do, and we would point you to a production company rather than pretend otherwise.",
  },
  {
    q: "How quickly can you turn creative around?",
    a: "A standard ad concept round is 5–7 business days from brief to first review. Product content at catalog scale depends on volume and how complete your attribute data is. Rush work is possible and we will say what it costs rather than quietly deprioritising something else to absorb it.",
  },
];

const heroStats = [
  { value: "+41%", label: "Best CR lift from PDP creative", icon: "fa-solid fa-image" },
  { value: "6.1x", label: "Blended ROAS on tested creative", icon: "fa-solid fa-chart-line" },
  { value: "340", label: "Collection pages rewritten", icon: "fa-solid fa-file-code" },
  { value: "-27%", label: "Return rate cut with fit content", icon: "fa-solid fa-pen-nib" },
];

const heroChecks = [
  "Built by a team that also runs the ads and the store the creative lands on",
  "Volume production, because one hero asset a quarter cannot feed paid social",
  "Every concept tested and reported, including the ones that lost",
];

const challenge = [
  {
    title: "Products do not stand out",
    body: "The same manufacturer photography as forty other retailers, on a page that gives a shopper no reason to buy it from you.",
    icon: "fa-solid fa-clone",
  },
  {
    title: "Inconsistent brand presentation",
    body: "The store, the ads, the emails and the marketplace listings each look like a different company, because three vendors made them.",
    icon: "fa-solid fa-shuffle",
  },
  {
    title: "Weak product descriptions",
    body: "Spec sheets copied from the supplier. Nothing about who it is for, what it solves, or the objection that stops the purchase.",
    icon: "fa-solid fa-file-lines",
  },
  {
    title: "Low-performing ad creative",
    body: "A handful of assets, all variations on one idea, fatiguing at the same time and taking CPMs up with them.",
    icon: "fa-solid fa-arrow-trend-down",
  },
  {
    title: "Generic marketplace listings",
    body: "Amazon and Walmart images that meet the technical spec and communicate nothing, in a grid where the image is the entire pitch.",
    icon: "fa-solid fa-box",
  },
  {
    title: "Content that does not communicate value",
    body: "Beautiful assets that never say what the product does better, or why it costs what it costs.",
    icon: "fa-solid fa-comment-slash",
  },
  {
    title: "Constant demand for campaign assets",
    body: "Paid social consumes creative faster than any brand studio can produce it, so the calendar drives the work rather than performance.",
    icon: "fa-solid fa-gauge-high",
  },
  {
    title: "Creative not optimised per channel",
    body: "One asset resized for eight placements. It fits everywhere and works nowhere, because each channel rewards a different hook.",
    icon: "fa-solid fa-crop",
  },
];

const services = [
  {
    title: "Product Content",
    body: "Product descriptions, category content and merchandising copy at catalog scale.",
    icon: "fa-solid fa-file-lines",
  },
  {
    title: "Product Imagery & Visuals",
    body: "Product imagery, lifestyle visuals and image enhancement, produced or art-directed. Shot to the specs each channel enforces — see product photography for scope, process and pricing.",
    link: { href: "/ecommerce-product-photography/", label: "product photography" },
    icon: "fa-solid fa-camera",
  },
  {
    title: "Performance Ad Creative",
    body: "Creative for Google, Meta, TikTok and the other paid channels, built for testing.",
    icon: "fa-solid fa-bullseye",
  },
  {
    title: "Social Media Creative",
    body: "Organic and paid social graphics, carousels and content that suits each platform.",
    icon: "fa-solid fa-hashtag",
  },
  {
    title: "Email Creative",
    body: "Campaign graphics, promotional assets and email content that matches the flow.",
    icon: "fa-solid fa-envelope-open-text",
  },
  {
    title: "Marketplace Content",
    body: "Amazon, Walmart and marketplace listing images, A+ content and gallery sequences.",
    icon: "fa-solid fa-store",
  },
  {
    title: "eCommerce Copywriting",
    body: "Landing pages, campaigns, promotional copy and brand messaging that converts.",
    icon: "fa-solid fa-pen-nib",
  },
  {
    title: "Video & Motion Creative",
    body: "Short-form product video, ad cuts, animation and motion assets for paid social.",
    icon: "fa-solid fa-film",
  },
];

const journey = [
  {
    num: "01",
    stage: "Discover",
    items: ["Social creative", "Display ads", "Video", "Awareness content"],
    icon: "fa-solid fa-binoculars",
  },
  {
    num: "02",
    stage: "Consider",
    items: ["Product imagery", "Buying guides", "Category content", "Product education"],
    icon: "fa-solid fa-scale-balanced",
  },
  {
    num: "03",
    stage: "Convert",
    items: ["Product page creative", "Landing pages", "Ad creative", "Promotional content"],
    icon: "fa-solid fa-cart-shopping",
  },
  {
    num: "04",
    stage: "Retain",
    items: ["Email creative", "Loyalty campaigns", "Product launches", "Cross-sell content"],
    icon: "fa-solid fa-arrows-rotate",
  },
];

const channels = [
  {
    name: "eCommerce Store",
    body: "Product imagery, copy, banners, landing pages",
    icon: "fa-solid fa-store",
  },
  {
    name: "Google Ads",
    body: "Display & Shopping assets",
    icon: "fa-brands fa-google",
  },
  { name: "Meta", body: "Ads, video, carousels, social creative", icon: "fa-brands fa-meta" },
  {
    name: "TikTok",
    body: "Short-form performance creative",
    icon: "fa-brands fa-tiktok",
  },
  {
    name: "Amazon",
    body: "Listing images, A+ content, copy",
    icon: "fa-brands fa-amazon",
  },
  { name: "Email", body: "Campaign graphics & copy", icon: "fa-solid fa-envelope" },
  {
    name: "Social",
    body: "Posts, reels, promotional assets",
    icon: "fa-solid fa-hashtag",
  },
];

const assetTiles = [
  {
    label: "Product images",
    img: "/images/ecommerce-creative-content-product-images.webp",
    alt: "A product styling set with studio lighting",
  },
  {
    label: "Product descriptions",
    img: "/images/ecommerce-creative-content-product-descriptions.webp",
    alt: "Typing on a laptop at a table",
  },
  {
    label: "Ad banners",
    img: "/images/ecommerce-creative-content-ad-banners.webp",
    alt: "Design books open beside a tablet and stylus",
  },
  {
    label: "Social graphics",
    img: "/images/ecommerce-creative-content-social-graphics.webp",
    alt: "A laptop, phone and payment card together",
  },
  {
    label: "Short-form videos",
    img: "/images/ecommerce-creative-content-short-form-videos.webp",
    alt: "A smartphone set up to film",
  },
  {
    label: "Landing page creative",
    img: "/images/ecommerce-creative-content-landing-page-creative.webp",
    alt: "A laptop on a wooden table",
  },
  {
    label: "Email graphics",
    img: "/images/ecommerce-creative-content-email-graphics.webp",
    alt: "A laptop open on a white table",
  },
  {
    label: "Marketplace listing images",
    img: "/images/ecommerce-creative-content-marketplace-listing-images.webp",
    alt: "An artist working on a digital tablet in a studio",
  },
  {
    label: "Infographics",
    img: "/images/ecommerce-creative-content-infographics.webp",
    alt: "A laptop being used for design work",
  },
  {
    label: "Promotional banners",
    img: "/images/ecommerce-creative-content-promotional-banners.webp",
    alt: "A designer reviewing work on screen",
  },
  {
    label: "Category content",
    img: "/images/ecommerce-creative-content-category-content.webp",
    alt: "Reviewing figures on a computer screen",
  },
  {
    label: "Buying guides",
    img: "/images/ecommerce-creative-content-buying-guides.webp",
    alt: "A large monitor on a wooden studio desk",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discover",
    body: "Brand, product, margin structure and the audience you are actually selling to. Plus what has already been tried and what the previous creative failed to say.",
  },
  {
    num: "02",
    title: "Research",
    body: "Competitor creative, review mining for the language customers use themselves, and the objections that show up in support tickets.",
  },
  {
    num: "03",
    title: "Concept",
    body: "Distinct angles rather than variations on one idea — different hooks, different value propositions, different formats.",
  },
  {
    num: "04",
    title: "Create",
    body: "Production at volume, built per placement rather than resized. Copy, design, photography and motion in one workflow.",
  },
  {
    num: "05",
    title: "Review",
    body: "One consolidated review round against brand rules and platform specs, so feedback arrives together rather than in fragments.",
  },
  {
    num: "06",
    title: "Test & Optimize",
    body: "Live testing with a documented result either way, and the winning angles fed back into the next concept round.",
  },
];

const testVariables = [
  "Hooks",
  "Headlines",
  "Offers",
  "CTAs",
  "Product positioning",
  "Images",
  "Video concepts",
  "Formats",
  "Messaging",
  "Audience & creative combinations",
];

const measured = [
  {
    name: "CTR",
    body: "Does the creative earn the click at an acceptable cost?",
    icon: "fa-solid fa-hand-pointer",
  },
  {
    name: "Engagement",
    body: "Does it hold attention long enough to communicate the value?",
    icon: "fa-solid fa-heart",
  },
  {
    name: "Conversion Rate",
    body: "Does the promise it makes survive the landing page?",
    icon: "fa-solid fa-percent",
  },
  {
    name: "CPA",
    body: "What did the acquisition actually cost once it converted?",
    icon: "fa-solid fa-arrow-down-wide-short",
  },
  {
    name: "ROAS",
    body: "And was it profitable against this product’s margin?",
    icon: "fa-solid fa-coins",
  },
];

const goals = [
  {
    goal: "Launch a Product",
    detail: "Launch campaign + product creative",
    icon: "fa-solid fa-rocket",
  },
  {
    goal: "Increase Ad Performance",
    detail: "Performance creative + testing",
    icon: "fa-solid fa-chart-line",
  },
  {
    goal: "Improve Product Sales",
    detail: "Product imagery + copy",
    icon: "fa-solid fa-box-open",
  },
  {
    goal: "Improve Conversion",
    detail: "CRO-focused page creative",
    icon: "fa-solid fa-percent",
  },
  {
    goal: "Strengthen Brand",
    detail: "Consistent visual & content system",
    icon: "fa-solid fa-gem",
  },
  {
    goal: "Enter a Marketplace",
    detail: "Marketplace listing content",
    icon: "fa-solid fa-store",
  },
  {
    goal: "Increase Engagement",
    detail: "Social & video content",
    icon: "fa-solid fa-heart",
  },
  {
    goal: "Improve Retention",
    detail: "Email & lifecycle creative",
    icon: "fa-solid fa-arrows-rotate",
  },
];

const whyChoose = [
  {
    title: "eCommerce-Focused Creative",
    body: "Product grids, listing specs, feed images and PDP layouts are our normal constraints. A brand studio that mostly does campaigns treats those as an afterthought.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Performance-Driven Thinking",
    body: "Every asset is briefed against a metric. If we cannot say what a concept is supposed to move, it does not get produced.",
    icon: "fa-solid fa-chart-line",
  },
  {
    title: "Brand + Conversion Balance",
    body: "Creative that converts without eroding the brand, and brand work that does not quietly cost you conversion rate. Both constraints, one team.",
    icon: "fa-solid fa-scale-balanced",
  },
  {
    title: "Multi-Channel Expertise",
    body: "Built per placement — Meta, TikTok, Shopping, Amazon and email each get an asset designed for them, not one asset resized eight ways.",
    icon: "fa-solid fa-tower-broadcast",
  },
  {
    title: "Data-Informed Creative",
    body: "Concepts come from review mining, search queries and previous test results, so the next round starts ahead of where the last one finished.",
    icon: "fa-solid fa-database",
  },
  {
    title: "Scalable Content Production",
    body: "Systems and templates that produce volume without every asset needing a designer, which is what paid social actually requires.",
    icon: "fa-solid fa-layer-group",
  },
  {
    title: "Integrated Marketing Team",
    body: "The people making the creative sit next to the people buying the media and optimising the page it lands on.",
    icon: "fa-solid fa-people-group",
  },
  {
    title: "Consistent Brand Execution",
    body: "One system applied across store, ads, email and marketplace, so the brand looks like one company everywhere a customer meets it.",
    icon: "fa-solid fa-gem",
  },
];

const projects: Project[] = [
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    project: "Subscription launch campaign",
    objective: "Convert one-time buyers to subscribers",
    deliverables: "PDP creative, email graphics, paid social video, landing page",
    channels: "Meta, Email, Store",
    result: "+46% subscription rate",
    img: "/images/ecommerce-creative-content-nutriblend.webp",
    imgAlt: "Protein powder containers beside a blender",
    tags: ["Product", "Ads", "Email"],
  },
  {
    name: "Cadence Audio",
    project: "PDP & A+ content rebuild",
    objective: "Lift conversion on a considered-purchase product",
    deliverables: "Product imagery, feature infographics, A+ modules, spec copy",
    channels: "Amazon, Store",
    result: "+41% conversion rate",
    img: "/images/ecommerce-creative-content-cadence-audio.webp",
    imgAlt: "Earphones on a white background",
    tags: ["Product", "Marketplace"],
  },
  {
    name: "Men’s grooming brand",
    project: "Paid social creative system",
    objective: "Stop creative fatigue at scale",
    deliverables: "48 ad concepts across 6 angles, video cuts, static variants",
    channels: "Meta, TikTok",
    result: "6.1x blended ROAS",
    img: "/images/ecommerce-creative-content-grooming-brand.webp",
    imgAlt: "A grooming tool on a wooden board",
    tags: ["Ads", "Social", "Video"],
  },
  {
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    project: "Category content programme",
    objective: "Earn non-brand organic and improve on-page conversion",
    deliverables: "340 collection pages, buying guides, category imagery",
    channels: "Store, Organic",
    result: "+97% organic traffic",
    img: "/images/ecommerce-creative-content-kitchenary.webp",
    imgAlt: "Three stainless steel pans on white tiles",
    tags: ["Product"],
  },
  {
    name: "Aurelia Studio",
    project: "Fit & sizing content",
    objective: "Reduce returns driven by sizing uncertainty",
    deliverables: "Model measurement imagery, fit guides, PDP modules",
    channels: "Store",
    result: "-27% return rate",
    img: "/images/ecommerce-creative-content-aurelia-studio.webp",
    imgAlt: "A model posing in a sleeveless top",
    tags: ["Product"],
  },
  {
    name: "Harvest Table",
    project: "Subscription box launch assets",
    objective: "Launch a box into a crowded category",
    deliverables: "Unboxing video, social creative, email sequence graphics",
    channels: "Meta, Email, Social",
    result: "2,100 subscribers",
    img: "/images/ecommerce-creative-content-harvest-table.webp",
    imgAlt: "A brown carton on a white table",
    tags: ["Social", "Email", "Video"],
  },
];

export default function EcommerceCreativeContentPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ecc-page" id="creative-hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-camera">Creative &amp; Content</Pill>
              <h1>Creative Built to Perform, Not Just to Look Right</h1>
              <p className="lead">
                Product content, ad creative, photography, video and copy for online retailers
                — produced at the volume paid channels actually consume, and tested against
                CTR, conversion rate and ROAS rather than internal preference.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a creative
                  audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ecc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-creative-content-hero.webp"
                  alt="Photographer setting up studio lighting for product photography"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ecc-hero-stats">
                {heroStats.map((s) => (
                  <div className="ecc-hero-stat" key={s.value}>
                    <span className="ecc-hero-stat-icon" aria-hidden="true">
                      <i className={s.icon} />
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
      <section className="section ecc-page" id="creative-challenge">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>
            The Problem
          </Pill>
          <h2>The eCommerce creative challenge</h2>
          <p className="lead">
            Eight reasons creative stops working. Most of them are production and testing
            problems rather than taste problems, which is what an eCommerce creative agency
            is for and a design studio is not.
          </p>
          <div className="ecc-grid-problem">
            {challenge.map((c) => (
              <article className="ecc-card ecc-iconbox-card" key={c.title}>
                <span className="ecc-icon-tile ecc-tile-orange" aria-hidden="true">
                  <i className={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="section section-soft ecc-page" id="creative-services">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>
            What We Do
          </Pill>
          <h2>Our eCommerce content marketing, creative &amp; content services</h2>
          <p className="lead">
            Eight services covering the assets an online retailer actually burns through in
            a year, planned against one eCommerce content strategy rather than briefed job
            by job.
          </p>
          <div className="ecc-grid-services">
            {services.map((s) => (
              <article className="ecc-card ecc-service-card" key={s.title}>
                <div className="ecc-svc-title-row">
                  <span className="ecc-icon-tile-sm ecc-tile-blue" aria-hidden="true">
                    <i className={s.icon} />
                  </span>
                  <h3>{s.title}</h3>
                </div>
                <p>
                  {s.link ? (
                    <>
                      Product imagery, lifestyle visuals and image enhancement, produced or
                      art-directed. Shot to the specs each channel enforces — see{" "}
                      <Link href={s.link.href}>{s.link.label}</Link> for scope, process and
                      pricing.
                    </>
                  ) : (
                    s.body
                  )}
                </p>
              </article>
            ))}
          </div>
          <p className="ecc-close">
            Creative feeds <Link href="/ecommerce-ppc/">paid advertising</Link> ,{" "}
            <Link href="/conversion-rate-optimization/">conversion optimization</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link> — which is
            why it sits in the same team rather than at a separate studio. The templates
            these assets live in are designed by the{" "}
            <Link href="/ecommerce-web-design/">web design and UX</Link> team. It is also
            what makes eCommerce content marketing work: the buying guides, category copy
            and comparison pages that earn organic traffic come off the same production
            line as the ad creative.
          </p>
        </div>
      </section>

      {/* 4. Coverage */}
      <section className="section ecc-page" id="creative-journey-channels">
        <div className="container">
          <Pill icon="fa-solid fa-arrow-trend-up" center>
            Coverage
          </Pill>
          <h2>eCommerce content strategy across the customer journey</h2>
          <p className="lead">
            What the customer needs to see at each stage, and what each channel actually
            wants that asset to look like. Most of it doubles as SEO content for
            eCommerce, because the category and buying-guide pages that earn organic demand
            are the same pages a considering customer reads before deciding. If you are
            wondering how to start content for eCommerce at all, start there rather than
            with a blog: eCommerce SEO content that sits on a commercial template earns
            twice.
          </p>
          <div className="ecc-grid-journey">
            {journey.map((j) => (
              <article className="ecc-card ecc-stage-card" key={j.stage}>
                <p className="ecc-stage-num">{j.num}</p>
                <div className="ecc-svc-title-row">
                  <span className="ecc-icon-tile-sm ecc-tile-blue" aria-hidden="true">
                    <i className={j.icon} />
                  </span>
                  <h3>{j.stage}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {j.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <h3 className="ecc-subhead">Creative by channel</h3>
          <div className="ecc-channels">
            {channels.map((c) => (
              <article className="ecc-card ecc-channel" key={c.name}>
                <div className="ecc-channel-name">
                  <span className="ecc-icon-tile-sm ecc-tile-blue" aria-hidden="true">
                    <i className={c.icon} />
                  </span>
                  <h3>{c.name}</h3>
                </div>
                <p className="ecc-channel-body">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Work */}
      <section className="section section-soft ecc-page" id="what-we-create">
        <div className="container">
          <Pill icon="fa-solid fa-compass" center>
            The Work
          </Pill>
          <h2>What we create as an eCommerce content agency</h2>
          <p className="lead">
            Twelve asset types we produce regularly. Every tile below is a live image slot
            — the search terms are there so real work can replace them.
          </p>
          <div className="ecc-grid-work">
            {assetTiles.map((t) => (
              <article className="ecc-work-tile" key={t.label}>
                <Image src={t.img} alt={t.alt} width={1200} height={800} />
                <h4>{t.label}</h4>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. The Process */}
      <section className="section ecc-page" id="creative-process">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>
            The Process
          </Pill>
          <h2>Our eCommerce content and creative process</h2>
          <p className="lead">
            Six stages that loop. Stage six is what makes stage three better next month.
          </p>
          <div className="ecc-grid-process">
            {processSteps.map((s) => (
              <article className="ecc-card ecc-step-card" key={s.title}>
                <span className="ecc-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Performance */}
      <section className="section section-soft ecc-page" id="performance-creative">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>
            Performance
          </Pill>
          <h2>Performance creative, testing &amp; business goals</h2>
          <p className="lead">
            This is where we differ from a conventional design studio: creative is a
            variable we test, and it is measured down the same funnel your media buyer
            reports on.
          </p>
          <div className="ecc-vars-card">
            <div className="ecc-vars-head">
              <span className="ecc-icon-tile-sm ecc-tile-blue" aria-hidden="true">
                <i className="fa-solid fa-flask-vial" />
              </span>
              <h3>Variables we test</h3>
            </div>
            <div className="ecc-vars-lists">
              <ul className="check-list check-list-blue">
                {testVariables.slice(0, 5).map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
              <ul className="check-list check-list-blue">
                {testVariables.slice(5).map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
          </div>
          <h3 className="ecc-subhead ecc-subhead-sm">How creative performance is measured</h3>
          <div className="ecc-grid-measured">
            {measured.map((m) => (
              <article className="ecc-card ecc-metric-card" key={m.name}>
                <span className="ecc-icon-tile-sm ecc-tile-blue" aria-hidden="true">
                  <i className={m.icon} />
                </span>
                <h3>{m.name}</h3>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <h3 className="ecc-subhead">Creative by business goal</h3>
          <div className="ecc-goals">
            {goals.map((g) => (
              <article className="ecc-card ecc-goal" key={g.goal}>
                <div className="ecc-goal-title">
                  <span className="ecc-icon-tile-sm ecc-tile-blue" aria-hidden="true">
                    <i className={g.icon} />
                  </span>
                  <h3>{g.goal}</h3>
                </div>
                <h4 className="ecc-goal-detail">{g.detail}</h4>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Us */}
      <section className="section ecc-page" id="why-choose-creative">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>
            Why Us
          </Pill>
          <h2>Why choose our eCommerce creative agency</h2>
          <p className="lead">
            Eight things that separate performance creative from a design retainer, and what
            to look for when you weigh one eCommerce content agency against another.
          </p>
          <div className="ecc-grid-whyus">
            {whyChoose.map((w) => (
              <article className="ecc-card ecc-iconbox-card" key={w.title}>
                <span className="ecc-icon-tile ecc-tile-blue" aria-hidden="true">
                  <i className={w.icon} />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Portfolio — live tab panels: each tab holds its own copy of its subset grid */}
      <section className="section ecc-page" id="featured-creative-work">
        <div className="container">
          <Pill icon="fa-solid fa-star" center>
            Portfolio
          </Pill>
          <h2>Featured creative work</h2>
          <p className="lead">
            Brand, objective, deliverables and channels for each project, with performance
            where we have it. Filter by asset type.
          </p>
          <PortfolioTabs projects={projects} />
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section section-soft ecc-page" id="creative-faqs">
        <div className="container center">
          <Pill icon="fa-solid fa-circle-question" center>
            FAQs
          </Pill>
          <h2>Creative &amp; content FAQs</h2>
          <p className="lead">
            Eight questions that come up before most creative engagements. More on{" "}
            <Link href="/faqs/">our full FAQ page</Link> .
          </p>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 11. Final CTA — blue gradient panel (live), white calendar button + ghost button */}
      <section className="section final-cta final-cta-blue ecc-page ecc-cta">
        <div className="container">
          <h2>Find out what your creative is costing you</h2>
          <p className="lead">
            Get a creative audit. We will review your product content, ad creative and
            marketplace listings against what is actually performing in your category —
            whether or not you hire us.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a creative
              audit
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
