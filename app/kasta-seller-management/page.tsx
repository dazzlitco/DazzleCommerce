import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kasta Seller Management | Ukrainian Fashion",
  description: "Kasta seller management for Ukrainian fashion on Kasta.ua / Kasta+: Ukrainian listings in hryvnia, curated range and seller-route checks, COD, fitting and returns, and sober wartime logistics planning.",
  alternates: { canonical: "https://dazzlecommerce.com/kasta-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kasta-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kasta Seller Management | Ukrainian Fashion",
    description: "Kasta seller management for Ukrainian fashion on Kasta.ua / Kasta+: Ukrainian listings in hryvnia, curated range and seller-route checks, COD, fitting and returns, and sober wartime logistics planning.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kasta Seller Management | Ukrainian Fashion",
    description: "Kasta seller management for Ukrainian fashion on Kasta.ua / Kasta+: Ukrainian listings in hryvnia, curated range and seller-route checks, COD, fitting and returns, and sober wartime logistics planning.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Kasta?",
    "a": "Kasta (Kasta.ua, branded Kasta+) is a Ukrainian online fashion marketplace and retailer — clothing, shoes and accessories sold to shoppers in Ukraine in hryvnia, with a curated, fashion-first assortment rather than an open general marketplace. It is a domestic Ukrainian channel, so the current seller or supplier route, categories and terms must be verified directly before you plan stock."
  },
  {
    "q": "Can anyone open a Kasta seller account?",
    "a": "Do not assume self-serve onboarding. Curated fashion platforms commonly work through supplier, brand or marketplace agreements with assortment, quality, labelling and logistics requirements, and a Ukrainian legal entity or local partner may be needed. Verifying that route — in writing, with current terms — is step one, not an afterthought."
  },
  {
    "q": "How does selling in Ukraine work during the war?",
    "a": "Carefully, and with people's safety first. Delivery areas, transit times, warehouse and pickup availability, power supply and staffing can all change, sometimes at short notice, and some areas cannot be served safely at all. We plan stock and promises around the current, verified logistics picture, communicate delays early and honestly, never pressure staff or couriers into unsafe work, and never use the war as a marketing theme. If a promise cannot be kept safely, it is not made."
  },
  {
    "q": "How does Kasta sit against Rozetka, Prom and Shafa?",
    "a": "Rozetka is Ukraine's largest general online retailer and marketplace, Prom.ua is a broad marketplace of many small sellers, and Shafa is strong in resale and wardrobe selling. Kasta's case is curated fashion focus and a shopper in a clothing frame of mind. Honest planning means deciding what Kasta adds beyond those channels — assortment, presentation, a different customer — rather than pretending they are not there. Sometimes the answer is Rozetka first, and we will say so."
  },
  {
    "q": "What language and currency should listings use?",
    "a": "Ukrainian, written properly rather than machine-translated, with prices in hryvnia. Ukrainian is the language of the storefront, service and consumer information; size grids, fabric, care and fit notes need local clarity. English fashion copy converts poorly and signals that returns will be painful."
  },
  {
    "q": "How do delivery, fitting and payment generally work?",
    "a": "Expect Ukrainian parcel networks and pickup points where they are operating, card payment and pay-in-parts options, and cash or card on delivery still relevant. Fashion shoppers may expect try-on or easy size exchange where offered — confirm the current fitting, delivery and returns terms per category, and the areas actually served, because they decide your refusal and returns cost."
  },
  {
    "q": "How do fees and margins generally work?",
    "a": "Expect retailer or marketplace economics under current contract terms: wholesale margin or commission, logistics, promotions, payment costs and returns. Fashion returns and size refusals, seasonal markdown and hryvnia movement matter more than any single fee line. We model net per kept item in hryvnia, never gross sales."
  },
  {
    "q": "What is the honest ceiling?",
    "a": "Ukraine's fashion market is real and resilient, but it is operating under wartime strain — displaced customers, tightened budgets, power cuts and disrupted logistics — and Rozetka, Prom, Shafa and direct brands all compete for the same hryvnia. A focused, practical range with right sizes can do well; a plan that needs Kasta alone to carry large volume, or that assumes pre-war conditions, should be challenged before stock is bought."
  }
];

const heroStats = [
  { "icon": "fa-solid fa-location-dot", "value": "Ukraine", "label": "Kasta.ua / Kasta+, where safely served" },
  { "icon": "fa-solid fa-language", "value": "Ukrainian", "label": "Listings and service" },
  { "icon": "fa-solid fa-money-bill-wave", "value": "Hryvnia", "label": "COD, card, pay-in-parts" },
  { "icon": "fa-solid fa-shirt", "value": "Curated fashion", "label": "Sizes, seasons, returns" }
];

const heroChecks = [
  "Seller route verified first: curated fashion is not assumed to be self-serve onboarding",
  "Safety and reality first: delivery areas, power and staffing checked as they are, never trivialised",
  "Ukrainian listings in hryvnia, with size grids and returns costed per kept item"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { "icon": "fa-solid fa-door-closed", "title": "Self-serve account assumed", "body": "A curated fashion platform treated like an open marketplace." },
  { "icon": "fa-solid fa-file-circle-exclamation", "title": "Rozetka ignored", "body": "A fashion plan with no answer for the giant." },
  { "icon": "fa-solid fa-magnifying-glass", "title": "Sizes unexplained", "body": "Size grids Ukrainian shoppers cannot map." },
  { "icon": "fa-solid fa-camera", "title": "Wartime reality ignored", "body": "Pre-war delivery and demand assumptions kept." },
  { "icon": "fa-solid fa-truck", "title": "Returns never costed", "body": "Fitting refusals eating the margin unseen." },
  { "icon": "fa-solid fa-tags", "title": "Ukrainian done badly", "body": "Machine copy where proper Ukrainian belongs." },
  { "icon": "fa-solid fa-calendar-xmark", "title": "Season listed late", "body": "Winter stock arriving with the thaw." },
  { "icon": "fa-solid fa-rotate-left", "title": "Gross sales celebrated", "body": "Kept items and hryvnia net never reported." },
  { "icon": "fa-solid fa-comments", "title": "Power cuts unplanned", "body": "No backup for packing, systems or service." },
  { "icon": "fa-solid fa-box-open", "title": "Imported prices copied", "body": "No check against local competition." },
  { "icon": "fa-solid fa-chart-pie", "title": "Fabric and care vague", "body": "Quality argued after delivery." },
  { "icon": "fa-solid fa-layer-group", "title": "Nationwide delivery assumed", "body": "Areas promised that cannot be served safely." }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { "num": "01", "icon": "fa-solid fa-gears", "title": "Kasta Route & Entity Review", "href": "/ecommerce-management/", "body": "Supplier or marketplace route, Ukrainian entity, assortment and current terms verified." },
  { "num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Ukrainian Fashion Listings", "body": "Size grids, fabric, fit and care written properly in Ukrainian." },
  { "num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Category, Brand & Size Discovery", "href": "/ecommerce-seo/", "body": "The terms and filters Ukrainian fashion buyers actually use." },
  { "num": "04", "icon": "fa-solid fa-rectangle-ad", "title": "Pricing, Promotions & Markdown", "href": "/ecommerce-ppc/", "body": "Hryvnia economics with returns, COD and seasons included." },
  { "num": "05", "icon": "fa-solid fa-calendar-days", "title": "Ukrainian Season Calendar", "body": "Winter warmth, school, spring, summer and occasions planned early." },
  { "num": "06", "icon": "fa-solid fa-camera", "title": "Fashion Photography", "href": "/ecommerce-creative-content/", "body": "True colour, fit on a body, fabric and detail in close-up." },
  { "num": "07", "icon": "fa-solid fa-arrow-up-right-dots", "title": "Fitting, COD & Conversion", "href": "/conversion-rate-optimization/", "body": "Fewer refusals through accurate sizes and honest delivery." },
  { "num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & Channel Honesty", "href": "/ecommerce-marketing/", "body": "Net per kept item — and a plain Kasta-versus-Rozetka answer." }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { "icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Current seller route, terms and categories", "Demand as it is now, not pre-war", "Rozetka, Prom and Shafa price comparison"] },
  { "icon": "fa-solid fa-align-left", "title": "Listing Content", "items": ["Size grid mapped for local shoppers", "Fabric, lining, warmth and care", "Fit notes: true to size or not", "Model height and size worn"] },
  { "icon": "fa-solid fa-sitemap", "title": "Listing Structure", "items": ["Sizes in stock, honestly stated", "Seasonal range listed in season", "Colourways separated cleanly", "No phantom sizes"] },
  { "icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Kept rate by size and category", "Refusal and return reasons reviewed", "Markdown timed, not panicked", "Hryvnia prices refreshed as costs move"] }
];

const operationsLists: string[][] = [
  ["Local entity, stock and labelling verified", "Sizes and availability checked daily", "Seasonal stock positioned early"],
  ["Ukrainian service staffed, with backup", "COD and fitting orders confirmed", "Only safely served areas promised"],
  ["Power-cut and disruption contingencies kept", "Reporting on net per kept item", "Staff safety before any deadline"]
];

const organicLists: string[][] = [
  ["Category, brand and size terms locally", "Ukrainian search language, properly written", "Warmth, fabric and occasion terms"],
  ["Filters completed, not half-filled", "Sizes available where demand is", "Fresh range as seasons turn"],
  ["Rozetka, Prom and Shafa tracked", "Sold-out sizes removed from discovery", "No keyword stuffing or bait prices"]
];

const paidLists: string[][] = [
  ["Promotions only under current contract terms", "Margin corrected before discounting, always", "In-season, in-size stock featured"],
  ["Winter, school, sale and holiday peaks", "Occasion wear timed to real demand", "No war-themed marketing, ever"],
  ["Returns and COD in the model", "Budget in hryvnia, with a hard ceiling", "Measured on kept items, never clicks"]
];

const healthLists: string[][] = [
  ["Assortment and quality terms respected", "Labelling and consumer information correct", "Counterfeit risk refused outright"],
  ["Refusals and returns tracked by size", "Delivery performance by area, as served", "COD reconciliation kept clean"],
  ["Ukrainian tax and consumer rules checked", "Contract and fee changes monitored", "Exception reporting, not a data dump"]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [

  {
    "img": "/images/dhg-case-corsa.webp",
    "alt": "A woman wearing a grey blazer and dark trousers against a plain background",
    "title": "Tailoring & workwear"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rust-coloured garments on rails in a boutique with illustrated walls",
    "title": "Seasonal collections"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "A folded teal sweatshirt, cap, sunglasses and navy shoes on a coral background",
    "title": "Casual & footwear"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold bracelets and rings displayed on stands and cushions",
    "title": "Accessories"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Skincare bottles and tubes arranged on two white shelves",
    "title": "Beauty & care"
  },
  {
    "img": "/images/ecommerce-app-development-hero.webp",
    "alt": "A woman browsing clothing products on a smartphone at home",
    "title": "Mobile shopping"
  },
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Brightly coloured garments on rails in a clothing shop",
    "title": "Family clothing"
  },
  {
    "img": "/images/aus-journey-delivery.webp",
    "alt": "A courier handing a parcel to a woman at her front door",
    "title": "Delivery & fitting"
  }
];

const creativeLists: string[][] = [
  ["On a body, with model size stated", "Fabric, lining and stitching close-up", "True colour in honest light", "Back, side and movement views"],
  ["Size grid on the listing, mapped locally", "Warmth and season made obvious", "Shoes from sole and side", "No borrowed imagery you have no rights to"]
];

const journeyLabels = ["Fashion search", "Check size & fit", "Delivery or pickup", "Kept & worn"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { "title": "Positioning", "items": ["Hryvnia price against Rozetka and Prom", "Right sizes actually in stock", "Practical, season-appropriate range"] },
  { "title": "Presentation", "items": ["Size grid mapped, fit notes honest", "Fabric, warmth and care stated", "Model height and size worn"] },
  { "title": "Trust", "items": ["Fitting and returns terms clear", "Local service in Ukrainian", "Genuine brands only"] },
  { "title": "Follow-through", "items": ["COD confirmed before despatch", "Size exchange made easy", "Delays communicated early and plainly"] }
];

const campaignTimeline = ["Verify route", "Range & sizes", "List in season", "Season peak", "Sale & markdown", "Post-peak"];

const campaignCards: OpsCard[] = [
  { "icon": "fa-solid fa-calendar-days", "title": "Ukrainian Calendar", "items": ["Winter warmth, school, spring, summer, occasions", "Stock positioned before the weather", "Areas planned by what is safely served"] },
  { "icon": "fa-solid fa-tags", "title": "Pricing Mechanics", "items": ["Hryvnia floors with returns included", "Markdown ladder agreed in advance", "COD and payment costs in the maths"] },
  { "icon": "fa-solid fa-bullhorn", "title": "Local Traffic", "items": ["In-season, in-size stock leading", "Fashion focus over general noise", "No bait prices or phantom sizes"] },
  { "icon": "fa-solid fa-chart-line", "title": "Post-Peak", "items": ["Net per kept item, by size", "Refusals and returns understood", "Learnings fed into the next range"] }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { "num": "01", "title": "Route Audit", "body": "Seller route, entity, terms and the Rozetka question first." },
  { "num": "02", "title": "Research", "body": "Current demand, sizes and prices, with returns in the model." },
  { "num": "03", "title": "Build the Strategy", "body": "A Ukrainian fashion calendar in hryvnia, planned for conditions as they are." },
  { "num": "04", "title": "Optimize & Implement", "body": "Size grids, photography and Ukrainian copy fixed before volume." },
  { "num": "05", "title": "Promote & Grow", "body": "Seasonal promotion of stock that exists in the right sizes." },
  { "num": "06", "title": "Monitor & Scale", "body": "Kept rate, markdown and net monitored weekly." }
];

const fitRows = [
  { "goal": "Launch fashion in Ukraine", "fit": "Route, entity and range verified before stock." },
  { "goal": "Add a fashion channel beside Rozetka", "fit": "A clear job for Kasta, not duplication." },
  { "goal": "Reduce size refusals", "fit": "Mapped grids and honest fit notes." },
  { "goal": "Plan around wartime logistics", "fit": "Served areas, power and staffing checked, safety first." },
  { "goal": "Clear seasonal stock cleanly", "fit": "Markdown timed while demand remains." },
  { "goal": "Serve shoppers in Ukrainian", "fit": "Copy and service done properly, not machine-translated." },
  { "goal": "Understand true margin", "fit": "Net per kept item after returns and COD." },
  { "goal": "Hear an honest Rozetka first", "fit": "When the giant is the right start, we say so." }
];

const whyUs = [
  { "icon": "fa-solid fa-basket-shopping", "title": "Route Verified First", "body": "No stock bought on an assumed account." },
  { "icon": "fa-solid fa-handshake", "title": "Competition Named Plainly", "body": "Rozetka, Prom and Shafa in the plan, not outside it." },
  { "icon": "fa-solid fa-list-check", "title": "Size Discipline", "body": "Grids mapped and fit notes honest." },
  { "icon": "fa-solid fa-star", "title": "Safety Before Deadlines", "body": "People first; the war never trivialised or marketed on." },
  { "icon": "fa-solid fa-calendar-days", "title": "Calendar Discipline", "body": "Ukrainian seasons stocked in advance." },
  { "icon": "fa-solid fa-chart-line", "title": "Data-Driven Optimization", "body": "Kept rate by size drives decisions." },
  { "icon": "fa-solid fa-file-invoice", "title": "Transparent Reporting", "body": "Hryvnia net after returns, markdown and COD." },
  { "icon": "fa-solid fa-layer-group", "title": "Honest Channel Advice", "body": "Kasta for fashion focus — Rozetka where traffic decides." }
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
    "name": "Women's clothing range",
    "sub": "Kasta — seasonal fashion",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful garments on rails in a bright boutique",
    "gallery": "Sizes mapped locally",
    "challenge": "Refusals driven by an unexplained European grid.",
    "services": "Size mapping, fit notes and model data.",
    "strategy": "Warmth and fabric stated in proper Ukrainian.",
    "result": "Better kept rate.",
    "metrics": [
      {
        "value": "Better",
        "label": "Kept rate"
      },
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Clearer",
        "label": "Fit"
      }
    ]
  },
  {
    "name": "Family and school clothing",
    "sub": "Kasta — family fashion",
    "img": "/images/dub-channel-store.webp",
    "alt": "A seller carrying a cardboard box among clothing rails and parcels",
    "gallery": "School, listed early",
    "challenge": "Seasonal stock arriving after demand peaked.",
    "services": "Ukrainian calendar and size-depth planning.",
    "strategy": "Only safely served areas promised, delays told early.",
    "result": "Steadier seasonal sell-through.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sell-through"
      },
      {
        "value": "Earlier",
        "label": "Seasons"
      },
      {
        "value": "Cleaner",
        "label": "Stock"
      }
    ]
  },
  {
    "name": "Shoes and accessories",
    "sub": "Kasta — footwear & accessories",
    "img": "/images/dhg-case-vantail.webp",
    "alt": "A backpack, boots, cameras and folded clothing arranged on a wooden surface",
    "gallery": "Winter footwear, honestly described",
    "challenge": "Light footwear sold into a cold winter and returned.",
    "services": "Warmth-led range and honest lining notes.",
    "strategy": "Soles and lining photographed in close-up.",
    "result": "Fewer weather returns.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Warmer",
        "label": "Range"
      },
      {
        "value": "Better",
        "label": "Margin"
      }
    ]
  }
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
    <div className="kas-card-head">
      <span className="kas-tile kas-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kas-list-card">
      <div className="kas-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KastaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kas-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kasta Seller Management</Pill>
              <h1>Kasta Seller Management for Ukrainian Fashion — Curated Fit, Honest Competition</h1>
              <p className="lead">Kasta — Kasta.ua, branded Kasta+ — is a Ukrainian fashion-first marketplace: clothing, shoes and accessories in hryvnia, shopped in Ukrainian, with a curated assortment rather than an open general catalogue. Three honesties come before any range plan. First, curated fashion is not assumed to be self-serve — the supplier or marketplace route, local entity and current terms get verified in writing. Second, Rozetka, Prom and Shafa exist, and Kasta earns its place through fashion focus and presentation, or not at all. Third, and most important, Ukraine is at war: delivery areas, power supply, warehousing and staffing can change at short notice, and people's safety comes before any deadline or sales target. We plan for conditions as they are, communicate delays plainly, never trivialise the war or market on it, and measure net per kept item after fitting refusals, returns and markdown.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kas-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kasta seller audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kas-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/can-ind-fashion.webp"
                  alt="Colourful patterned garments on rails in a clothing store with a staircase"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kas-hero-stats">
                {heroStats.map((s) => (
                  <div className="kas-hero-stat" key={s.label}>
                    <span className="kas-hero-stat-icon">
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
      <section className="section kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kasta seller challenges we solve</h2>
            <p className="lead">The losses are fashion losses: unmapped size grids, late seasons and returns nobody costed — plus pre-war assumptions about delivery and demand, and a plan with no answer for Rozetka.</p>
          </div>
          <div className="kas-prob-grid">
            {problems.map((pr) => (
              <article className="kas-prob-card" key={pr.title}>
                <span className="kas-tile kas-tile-orange kas-tile-lg">
                  <i className={pr.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{pr.title}</h3>
                  <p>{pr.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kasta services</h2>
            <p className="lead">Eight services in a defensible order: route and entity review, Ukrainian listings with real size grids, then hryvnia pricing, seasons and returns discipline.</p>
          </div>
          <div className="kas-services-grid">
            {services.map((sv) => (
              <article className="kas-service-card" key={sv.num}>
                <p className="kas-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kas-closing">Comparing options? See <Link href="/rozetka-seller-management/">Rozetka</Link>, <Link href="/prom-ua-seller-management/">Prom.ua</Link>, <Link href="/shafa-ua-seller-management/">Shafa</Link> and <Link href="/epicentr-seller-management/">Epicentr</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B platforms).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Ukrainian fashion operations</h2>
            <p className="lead">Daily operations for a local fashion range — sizes in stock and honestly stated, Ukrainian service, COD and fitting orders confirmed, delivery promised only where it can be made safely, and contingencies ready for power cuts and disruption.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kas-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a size and returns gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Size, fabric &amp; fit optimization</h2>
            <p className="lead">Size grid, fit, fabric, warmth and care are the listing. A shopper who cannot map your sizes orders two, refuses one and teaches your margin a lesson.</p>
          </div>
          <div className="kas-ops-grid">
            {catalogCards.map((c) => (
              <article className="kas-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kas-closing">On many ranges we review, the real fit knowledge lives with one buyer. Writing it into every listing is better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kasta category and size discovery</h2>
            <p className="lead">Discovery is category, brand, size and occasion, in Ukrainian. Complete filters and available sizes beat beautiful copy attached to a broken size run.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kas-closing">Retailer search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kasta pricing, promotions &amp; markdown</h2>
            <p className="lead">Promotions matter less than a hryvnia price that already contains returns, COD costs and seasonal markdown. Contract fees are verified currently, never quoted from memory.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kas-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, honest hryvnia fashion economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Fashion photography &amp; creative</h2>
            <p className="lead">Photographs must sell fit, fabric and warmth, not just a silhouette. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="kas-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kas-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kas-bullets-card">
            <div className="kas-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kas-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kas-page kas-navy">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from search to a kept item</h2>
            <p className="lead">Conversion is the right size in stock, a grid shoppers can map, a fair hryvnia price beside Rozetka, and fitting or exchange terms stated before checkout.</p>
          </div>
          <div className="kas-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kas-journey-item">
                <h4 className="kas-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kas-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kas-conv-grid">
            {conversionCards.map((c) => (
              <article className="kas-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kas-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kas-closing kas-closing-navy">In fashion, a kept item is the only sale that counts. Accurate sizes out-earn visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Quality, returns &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Kept rate by size, refusal reasons, labelling and delivery as it is actually served matter far more than listing views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Winter, school &amp; Ukrainian seasons</h2>
            <p className="lead">The calendar runs on cold winters, school, spring, summer and occasion wear — stocked before the weather, with warm, practical clothing treated as the real need it is.</p>
          </div>
          <div className="kas-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kas-timeline-item">
                <h4 className="kas-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kas-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kas-ops-grid">
            {campaignCards.map((c) => (
              <article className="kas-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kas-closing">Winter is won on warm clothing stocked in autumn, in the right sizes, where it can be delivered safely.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kasta process</h2>
            <p className="lead">Six steps, with the seller route and the Rozetka question deliberately first. Buying stock for an account you may not get is not a strategy.</p>
          </div>
          <div className="kas-steps-grid">
            {steps.map((st) => (
              <article className="kas-step-card" key={st.num}>
                <p className="kas-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kas-closing">If the route check says no, there is no step two yet. That clarity is part of the work.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kasta services by business goal</h2>
            <p className="lead">Start from the outcome — including, for some ranges, the honest outcome of Rozetka first and Kasta second.</p>
          </div>
          <div className="kas-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kas-compare-row${i % 2 === 1 ? " kas-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kasta</h2>
            <p className="lead">Eight reasons you can check. Ask us when we would tell you not to use Kasta, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="kas-why-grid">
            {whyUs.map((w) => (
              <article className="kas-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kasta results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for Ukrainian fashion ranges — directional outcomes only, never guaranteed sales, acceptance or kept rates. Full write-ups on the case studies page.</p>
          </div>
          <div className="kas-case-grid">
            {cases.map((c) => (
              <article className="kas-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kas-case-sub">{c.sub}</p>
                <Image className="kas-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kas-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kas-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kas-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kas-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kas-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kas-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kas-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kas-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section kas-page">
        <div className="container">
          <div className="kas-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kasta FAQs</h2>
            <p className="lead">Eight questions that come up in most Kasta conversations, the seller route, safety and Rozetka first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kas-page final-cta-blue kas-cta">
        <div className="container">
          <h2>Fashion focus, planned for Ukraine as it is</h2>
          <p className="lead">Book a Kasta seller audit. We will verify the route and terms, local entity, size grids and seasonal fit, safely served areas and disruption contingencies, Rozetka, Prom and Shafa comparison, returns and COD economics and net per kept item in hryvnia — and if Rozetka should come first, we will tell you plainly.</p>
          <div className="btn-row kas-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kasta seller audit
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
