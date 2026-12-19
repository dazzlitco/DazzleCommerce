import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Pill } from "@/components/Pill";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "Locations We Serve | Global eCommerce Agency Coverage",
  description:
    "Dazzle Commerce is a global eCommerce agency working across North America, Europe, the Gulf, Asia Pacific and Latin America. Choose your market below.",
  alternates: { canonical: "https://dazzlecommerce.com/locations-we-serve/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/locations-we-serve/",
    siteName: "Dazzle Commerce",
    title: "Locations We Serve | Global eCommerce Agency Coverage",
    description:
      "Dazzle Commerce is a global eCommerce agency working across North America, Europe, the Gulf, Asia Pacific and Latin America. Choose your market below.",
    images: [
      {
        url: "/images/locations-we-serve-hero.webp",
        width: 900,
        height: 614,
        alt: "World map illustrating international eCommerce markets served by Dazzle Commerce",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Locations We Serve | Global eCommerce Agency Coverage",
    description:
      "Dazzle Commerce is a global eCommerce agency working across North America, Europe, the Gulf, Asia Pacific and Latin America. Choose your market below.",
  },
};

const faqs: Faq[] = [
  {
    q: "Do I need to be based near your office to work with you?",
    a: "No. Almost all of our work is remote and always has been. What matters is whether we can staff your business hours properly, which is why we are explicit about the five regions we cover well rather than claiming to serve everywhere.",
  },
  {
    q: "Can you help us expand into a new country?",
    a: "Yes, and it is one of the most common reasons brands come to us. Expansion work starts with a viability model — local CAC benchmarks, duty and landed cost, returns rates, marketplace fee structures and realistic ramp time. Roughly one in four of those models ends with us recommending against the market.",
  },
  {
    q: "Do you handle multi-currency and multi-language storefronts?",
    a: "Yes. Shopify Markets, WooCommerce multilingual setups and headless implementations with proper hreflang, canonical and currency handling. We also localise creative and copy with native writers rather than running your US assets through a translation tool.",
  },
  {
    q: "Which marketplaces do you support internationally?",
    a: "Amazon across US, UK, EU, Canada, Australia and the UAE; Walmart Marketplace in the US; eBay in the US, UK and Australia; Etsy globally; and Noon in the Gulf. If you need a marketplace outside that list we will tell you honestly whether we have real experience with it.",
  },
  {
    q: "How do you handle time zones for meetings and support?",
    a: "Your account team is assigned based on your market, not on who has capacity. UK and EU clients work with our European hub, APAC clients get early-morning or evening CT coverage plus in-region hours, and Gulf clients are covered by our UK team’s afternoon.",
  },
  {
    q: "Do you charge more for international clients?",
    a: "No. Pricing is based on scope, channel count and spend under management, not geography. Currency is billed in USD, GBP or AUD depending on your entity.",
  },
];

const locations = [
  {
    name: "United States",
    body: "The largest and most competitive eCommerce market in the world. National reach with regional execution across your own store, Amazon and Walmart.",
    cities: "Austin · New York · Los Angeles · Chicago · Miami",
    bullets: [
      "Amazon US Seller & Vendor Central",
      "Walmart Marketplace & Walmart Connect",
      "Regional targeting and shipping zones",
      "Shopify Plus and headless builds",
    ],
    href: "/ecommerce-agency-usa/",
    linkText: "See our United States page",
  },
  {
    name: "United Kingdom",
    body: "A mature market where next-day delivery is the baseline and margin discipline decides who grows. Strong marketplace habit alongside healthy direct demand.",
    cities: "London · Manchester · Birmingham · Leeds · Glasgow",
    bullets: [
      "Amazon UK and eBay management",
      "Next-day and click-and-collect expectations",
      "VAT and post-Brexit EU trade",
      "Shopify and WooCommerce builds",
    ],
    href: "/ecommerce-agency-uk/",
    linkText: "See our United Kingdom page",
  },
  {
    name: "Canada",
    body: "Concentrated demand, expensive geography and a very large neighbour. Cross-border US selling planned on landed cost rather than optimism.",
    cities: "Toronto · Montreal · Vancouver · Calgary · Ottawa",
    bullets: [
      "Canada and US cross-border commerce",
      "Zone-based shipping economics",
      "English and French experiences",
      "Amazon.ca and marketplace management",
    ],
    href: "/ecommerce-agency-canada/",
    linkText: "See our Canada page",
  },
  {
    name: "Australia",
    body: "Metro-concentrated demand and freight economics that punish flat national shipping. Delivery experience run as a growth channel rather than a cost line.",
    cities: "Sydney · Melbourne · Brisbane · Perth · Adelaide",
    bullets: [
      "Amazon AU and eBay management",
      "Zone and weight-based shipping logic",
      "Mobile-first merchandising",
      "Post-purchase retention programmes",
    ],
    href: "/ecommerce-agency-australia/",
    linkText: "See our Australia page",
  },
  {
    name: "Europe",
    body: "Not one market but twenty-seven. Country prioritisation, localisation and cross-border logistics planned before anything is launched.",
    cities: "Amsterdam · Berlin · Paris · Madrid · Milan",
    bullets: [
      "Per-market localisation and hreflang",
      "VAT, OSS and consumer law",
      "Local payment methods per country",
      "Amazon EU and regional marketplaces",
    ],
    href: "/international-ecommerce-expansion/",
    linkText: "See our Europe page",
  },
  {
    name: "Gulf & UAE",
    body: "High order values, premium expectations and cash on delivery. Arabic and English experiences built properly rather than translated at the surface.",
    cities: "Dubai · Abu Dhabi · Riyadh · Jeddah · Doha",
    bullets: [
      "Amazon and Noon marketplace growth",
      "Arabic and English storefronts",
      "COD, prepaid mix and trust signals",
      "Ramadan and regional trading calendar",
    ],
    href: "/ecommerce-agency-dubai/",
    linkText: "See our Gulf page",
  },
  {
    name: "India",
    body: "Enormous volume, thin margins and a returns problem. Cash on delivery, pincode serviceability and the festive calendar decide whether growth is profitable.",
    cities: "Mumbai · Delhi NCR · Bengaluru · Hyderabad · Pune",
    bullets: [
      "Amazon.in, Flipkart and D2C storefront growth",
      "RTO reduction and prepaid conversion",
      "Tier 2 and Tier 3 demand planned separately",
      "Festive and Diwali trading calendar",
    ],
    href: "/ecommerce-agency-india/",
    iconHref: "/ecommerce-agency-dubai/",
    linkText: "See our India page",
  },
  {
    name: "London & UK",
    body: "The most expensive traffic in the UK and the fastest delivery. Earned search, same-day and locker collection are where London brands pull ahead.",
    cities: "London · Manchester · Birmingham · Leeds · Bristol",
    bullets: [
      "eCommerce SEO and Shopify development",
      "Amazon.co.uk and eBay marketplace growth",
      "Same-day and locker collection as a conversion lever",
      "Returns policy priced deliberately",
    ],
    href: "/ecommerce-agency-london/",
    iconHref: "/ecommerce-agency-dubai/",
    linkText: "See our London page",
  },
  {
    name: "Shopify in London",
    body: "A dedicated Shopify practice for London brands: store design and development, Shopify SEO and conversion work, run remotely around UK working hours.",
    cities: "London · Shopify · Shopify Plus · WooCommerce migrations",
    bullets: [
      "Shopify design, builds and replatforming",
      "Shopify SEO for collections and products",
      "CRO, paid media and retention",
      "UK delivery and returns built into the store",
    ],
    href: "/shopify-agency-london/",
    linkText: "See our Shopify Agency London page",
  },
  {
    name: "Los Angeles",
    body: "A dense, creative and expensive market where paid media costs punish weak stores. Search, Shopping and marketplace growth planned around Pacific hours.",
    cities: "Los Angeles · Orange County · San Diego · San Francisco",
    bullets: [
      "eCommerce SEO and Google Shopping",
      "Shopify and Shopify Plus growth",
      "Amazon and Walmart marketplace management",
      "CRO and retention against high acquisition costs",
    ],
    href: "/ecommerce-agency-los-angeles/",
    linkText: "See our Los Angeles page",
  },
  {
    name: "Amazon in the UK",
    body: "A dedicated Amazon.co.uk practice for UK brands: listings, Sponsored Ads, FBA and account health, run remotely around UK working hours.",
    cities: "London · Manchester · Birmingham · Amazon.co.uk · FBA",
    bullets: [
      "Amazon.co.uk listings and Brand Registry",
      "Sponsored Products, Brands and Display",
      "FBA inventory, fees and account health",
      "UK delivery and returns expectations",
    ],
    href: "/amazon-agency-uk/",
    linkText: "See our Amazon Agency UK page",
  },
  {
    name: "New York",
    body: "Expensive traffic and unforgiving comparison shopping. Search, paid media and marketplace growth planned around Eastern hours.",
    cities: "New York · Brooklyn · New Jersey · Boston",
    bullets: [
      "eCommerce SEO and Google Shopping",
      "Shopify and Shopify Plus growth",
      "Amazon and Walmart marketplace management",
      "CRO and retention against high acquisition costs",
    ],
    href: "/ecommerce-agency-new-york/",
    linkText: "See our New York page",
  },
  {
    name: "Chicago",
    body: "Midwest fulfilment economics with national reach: B2B and DTC growth where delivery speed is an advantage, not a cost.",
    cities: "Chicago · Milwaukee · Indianapolis · Minneapolis",
    bullets: [
      "eCommerce SEO and paid media",
      "Shopify, B2B and wholesale storefronts",
      "Amazon and marketplace management",
      "Retention built on repeat purchase",
    ],
    href: "/ecommerce-agency-chicago/",
    linkText: "See our Chicago page",
  },
  {
    name: "Texas",
    body: "Austin, Dallas and Houston are three different markets sharing one tax and fulfilment map. Growth planned city by city, on Central hours.",
    cities: "Austin · Dallas · Houston · San Antonio",
    bullets: [
      "eCommerce SEO and paid media",
      "Shopify design, development and CRO",
      "Amazon and Walmart marketplace growth",
      "Email and retention programmes",
    ],
    href: "/ecommerce-agency-texas/",
    linkText: "See our Texas page",
  },
  {
    name: "Shopify in Dubai",
    body: "Arabic and English Shopify stores for Dubai brands, with cash on delivery and buy-now-pay-later handled as conversion work, not afterthoughts.",
    cities: "Dubai · Abu Dhabi · Sharjah · Shopify · Shopify Plus",
    bullets: [
      "Arabic and English store design",
      "Shopify SEO for collections and products",
      "COD, BNPL and prepaid checkout",
      "CRO and retention on Gulf hours",
    ],
    href: "/shopify-agency-dubai/",
    linkText: "See our Shopify Agency Dubai page",
  },
  {
    name: "Amazon in Dubai",
    body: "Amazon.ae and Amazon.sa run bilingually: listings, Sponsored Ads, FBA and account health for brands selling across the Gulf.",
    cities: "Dubai · Abu Dhabi · Riyadh · Amazon.ae · Amazon.sa",
    bullets: [
      "Arabic and English listing content",
      "Sponsored Ads structured around margin",
      "FBA inventory and account health",
      "Ramadan and White Friday trading plans",
    ],
    href: "/amazon-agency-dubai/",
    linkText: "See our Amazon Agency Dubai page",
  },
  {
    name: "Middle East & North Africa",
    body: "A region, not a market. Country-by-country planning, Arabic localisation and the payment behaviour that decides what actually gets banked.",
    cities: "Cairo · Casablanca · Amman · Riyadh · Dubai",
    bullets: [
      "Market sequencing across the region",
      "Arabic localisation end to end",
      "COD, wallets and customer trust",
      "Regional marketplaces including Jumia",
    ],
    href: "/international-ecommerce-expansion/",
    linkText: "See our MENA page",
  },
  {
    name: "Asia Pacific",
    body: "The most fragmented commerce region in the world. Marketplace-led entry, social and live commerce, and localisation deep enough to feel local.",
    cities: "Singapore · Tokyo · Seoul · Sydney · Mumbai",
    bullets: [
      "A different platform leader per market",
      "Social and live commerce as a core channel",
      "Multi-market localisation",
      "Shopee, Lazada, Amazon and Daraz",
    ],
    href: "/international-ecommerce-expansion/",
    linkText: "See our Asia Pacific page",
  },
  {
    name: "Southeast Asia",
    body: "Marketplace-first and increasingly social-first. Campaign-day planning, live selling and COD handling across six distinct markets.",
    cities: "Jakarta · Bangkok · Manila · Ho Chi Minh City · Kuala Lumpur",
    bullets: [
      "Shopee, Lazada and TikTok Shop",
      "Campaign-day inventory and offers",
      "Live selling as an operating rhythm",
      "Cross-border versus local stock",
    ],
    href: "/international-ecommerce-expansion/",
    linkText: "See our Southeast Asia page",
  },
  {
    name: "Latin America",
    body: "Marketplace-led, mobile-first and instalment-driven. Spanish and Portuguese treated as separate markets, because customers treat them that way.",
    cities: "Sao Paulo · Mexico City · Bogota · Buenos Aires · Santiago",
    bullets: [
      "Marketplace-led market entry",
      "Instalment pricing and display",
      "Spanish and Portuguese localisation",
      "Customs, duty and delivery reality",
    ],
    href: "/international-ecommerce-expansion/",
    linkText: "See our Latin America page",
  },
];

const stats = [
  { value: "5", label: "Core markets", caption: "US, UK, Canada, Australia, UAE" },
  { value: "5", label: "Time zones covered", caption: "Account teams in your working hours" },
  { value: "12", label: "Marketplaces managed", caption: "Amazon, Walmart, eBay, Etsy, Noon" },
  { value: "40%", label: "Clients outside the US", caption: "International is core, not an afterthought" },
];

const expertise = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Local search & market nuance",
    body: "Search behaviour is not universal. Spelling, seasonality, sizing conventions and even category names differ by market, so we build separate keyword sets rather than translating one.",
  },
  {
    icon: "fa-solid fa-dollar-sign",
    title: "Currency, tax & landed cost",
    body: "Pricing that accounts for VAT, GST, duties and shipping so your margin survives contact with a customs form.",
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Regional promotional calendars",
    body: "Black Friday matters in the US, Boxing Day in the UK and Canada, Click Frenzy in Australia, and Ramadan and White Friday in the Gulf. We plan to the right calendar.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Compliance & consumer law",
    body: "GDPR, UK GDPR, CCPA, Australian Consumer Law and UAE e-commerce regulation shape what you can claim, collect and automate. We build inside those lines from the start.",
  },
];

const capabilities = [
  "Multi-marketplace management across Amazon, Walmart, eBay, Etsy and Noon",
  "International SEO with correct hreflang, canonical and currency handling",
  "Multi-currency Shopify Markets and WooCommerce multilingual architecture",
  "Cross-border 3PL, duty and landed-cost modelling before you commit to a market",
  "Localised creative and copy — not machine translation of your US assets",
  "Consolidated reporting so global performance rolls up into one honest number",
];

const whyGlobal = [
  {
    icon: "fa-solid fa-clock",
    title: "Your hours, not ours",
    body: "Account teams are staffed across five time zones. Your weekly call happens in your working day, and urgent issues get a human inside your business hours.",
  },
  {
    icon: "fa-solid fa-users",
    title: "One team, every market",
    body: "Expanding into a new country does not mean a new agency, a new contract and a new onboarding. Same strategist, extended scope.",
  },
  {
    icon: "fa-solid fa-chart-column",
    title: "Consolidated, comparable reporting",
    body: "Every market reports into one dashboard on the same definitions, so you can actually tell which one deserves the next dollar.",
  },
  {
    icon: "fa-solid fa-globe",
    title: "Honest expansion advice",
    body: "We have told clients not to enter markets. Where the margin maths does not work after duties, returns and local CAC, you will hear it before you spend.",
  },
];

export default function LocationsPage() {
  return (
    <div className="locations-page">
      {/* 1. Hero */}
      <section className="hero">
        <div className="container">
          <h1>eCommerce Growth, Wherever You Sell</h1>
          <p className="lead">
            We serve eCommerce brands and marketplace sellers across the United States,
            United Kingdom, Canada, Australia and the UAE — with account teams staffed in
            your business hours and expertise in your local channels.
          </p>
          <div className="loc-hero-btns">
            <Link
              className="tm-btn tm-btn-blue"
              href="/book-a-strategy-call/"
              style={{ boxShadow: "0 10px 26px -6px rgb(11 91 244 / .42)" }}
            >
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Get Free Strategy Call
            </Link>
            <Link
              className="read-more"
              href="/contact/"
              style={{ borderWidth: "1px" }}
            >
              <i className="fa-solid fa-comment" aria-hidden="true" />
              Talk to a Specialist
            </Link>
          </div>
        </div>
      </section>

      {/* Hero stats — own section on live */}
      <section className="loc-stats">
        <div className="container">
          <div className="loc-stats-grid">
            {stats.map((s) => (
              <div className="loc-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Where We Serve */}
      <section style={{ padding: "100px 0", background: "#F7F9FC" }}>
        <div className="container">
          <div className="loc-header">
            <Pill icon="fa-solid fa-location-dot" center>
              Where We Serve
            </Pill>
            <h2 className="loc-h2">The markets and cities we know properly</h2>
            <p className="lead loc-intro-wide">
              We would rather cover five regions deeply than claim thirty on a map. Each has
              staffed hours, local marketplace experience and clients we can introduce you to.
            </p>
          </div>
          <div className="loc-loc-grid">
            {locations.map((loc) => (
              <article className="loc-card" key={loc.name}>
                <div className="loc-iconbox">
                  <Link
                    href={loc.iconHref ?? loc.href}
                    aria-label={loc.name}
                    className="loc-card-icon"
                  >
                    <i className="fa-solid fa-globe" aria-hidden="true" />
                  </Link>
                  <h3>
                    <Link href={loc.iconHref ?? loc.href}>{loc.name}</Link>
                  </h3>
                  <p>{loc.body}</p>
                </div>
                <p className="loc-cities">{loc.cities}</p>
                <ul className="check-list">
                  {loc.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="loc-card-link">
                  <Link className="loc-see" href={loc.href}>
                    {loc.linkText}
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Local Marketing Expertise */}
      <section style={{ padding: "100px 0" }}>
        <div className="container">
          <div className="loc-header">
            <Pill icon="fa-solid fa-bullseye" center>
              Local Marketing Expertise
            </Pill>
            <h2 className="loc-h2 loc-h2-narrow">Why a copy-paste global strategy fails</h2>
            <p className="lead">
              The mechanics of eCommerce are portable. The details that decide profitability are
              not.
            </p>
          </div>
          <div className="loc-grid-2">
            {expertise.map((e) => (
              <article className="loc-card" key={e.title}>
                <div className="loc-iconbox">
                  <span className="loc-card-icon">
                    <i className={e.icon} aria-hidden="true" />
                  </span>
                  <h3>{e.title}</h3>
                  <p>{e.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Global eCommerce Capabilities */}
      <section style={{ padding: "100px 0", background: "#F7F9FC" }}>
        <div className="container">
          <div className="loc-split">
            <div className="loc-split-text">
              <Pill icon="fa-solid fa-globe" center>
                Global eCommerce Capabilities
              </Pill>
              <h2 className="loc-h2 loc-h2-left">Built for brands selling across borders</h2>
              <p className="loc-capab-intro">
                Multi-market selling breaks most agency operating models. Ours was designed
                around it from the point we opened our second hub in 2021.
              </p>
              <ul className="check-list">
                {capabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="loc-capab-btns">
                <Link
                  className="tm-btn tm-btn-blue"
                  href="/book-a-strategy-call/"
                  style={{ boxShadow: "0 10px 26px -6px rgb(11 91 244 / .42)" }}
                >
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                  Get Free Strategy Call
                </Link>
                <Link className="read-more" href="/services/">
                  <i className="fa-solid fa-layer-group" aria-hidden="true" />
                  See our services
                </Link>
              </div>
            </div>
            <div className="loc-split-img">
              <Image
                src="/images/locations-we-serve-hero.webp"
                alt="World map illustrating international eCommerce markets served by Dazzle Commerce"
                width={900}
                height={614}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Brands Choose Us Globally */}
      <section style={{ padding: "100px 0" }}>
        <div className="container">
          <div className="loc-header loc-header-wide">
            <Pill icon="fa-solid fa-award" center>
              Why Brands Choose Us Globally
            </Pill>
            <h2 className="loc-h2 loc-h2-narrow">What multi-market clients say matters most</h2>
          </div>
          <div className="loc-grid-2">
            {whyGlobal.map((w) => (
              <article className="loc-card" key={w.title}>
                <div className="loc-iconbox">
                  <span className="loc-card-icon">
                    <i className={w.icon} aria-hidden="true" />
                  </span>
                  <h3>{w.title}</h3>
                  <p>{w.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Location FAQs */}
      <section style={{ padding: "100px 0", background: "#F7F9FC" }}>
        <div className="container">
          <div className="loc-header">
            <Pill icon="fa-solid fa-circle-question" center>
              Location FAQs
            </Pill>
            <h2 className="loc-h2">Working with us from anywhere</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="section final-cta final-cta-blue" style={{ padding: "90px 0 100px" }}>
        <div className="container">
          <h2>Selling in one market and eyeing another?</h2>
          <p className="lead">
            Book a free call and we will model the expansion honestly — local CAC, duties,
            returns, marketplace fees and realistic ramp time. Sometimes the answer is “not
            yet”.
          </p>
          <div className="btn-row">
            <Link className="tm-btn tm-btn-white" href="/book-a-strategy-call/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Book Your Free Strategy Call
            </Link>
            <Link className="tm-btn tm-btn-ghost" href="/industries/">
              Explore Industries
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="loc-cta-checks">
            <div className="loc-cta-checks-row">
              <span>
                <i className="fa-regular fa-circle-check" aria-hidden="true" />
                Free 30-minute call
              </span>
              <span>
                <i className="fa-regular fa-circle-check" aria-hidden="true" />
                No long-term contracts
              </span>
            </div>
            <div className="loc-cta-checks-row">
              <span>
                <i className="fa-regular fa-circle-check" aria-hidden="true" />
                Actionable audit you keep
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
