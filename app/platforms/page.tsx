import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import PlatformsHubFilter from "../../components/PlatformsHubFilter";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Platforms & Marketplaces We Support",
  description:
    "The 484 store platforms and marketplaces we manage: Shopify, WooCommerce, Amazon, Walmart, TikTok Shop, Mercado Libre, Temu, Allegro, Rakuten, Alibaba and more.",
  alternates: { canonical: "https://dazzlecommerce.com/platforms/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/platforms/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Platforms & Marketplaces We Support",
    description:
      "The 484 store platforms and marketplaces we manage: Shopify, WooCommerce, Amazon, Walmart, TikTok Shop, Mercado Libre, Temu, Allegro, Rakuten, Alibaba and more.",
    modifiedTime: "2026-09-03T12:06:39-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Platforms & Marketplaces We Support",
    description:
      "The 484 store platforms and marketplaces we manage: Shopify, WooCommerce, Amazon, Walmart, TikTok Shop, Mercado Libre, Temu, Allegro, Rakuten, Alibaba and more.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How many channels should we actually be on?",
    a: "Fewer than most brands assume. Each channel carries real fixed cost — catalog work, content, advertising management, operational monitoring — and a channel run badly does not just underperform, it damages your ratings and your pricing across the others. We normally recommend getting one channel genuinely working, then adding the second, rather than launching four and staffing none of them properly.",
  },
  {
    q: "Should we sell on marketplaces or just our own store?",
    a: "Usually both, for different reasons. Your own store is where you own the customer relationship, the data and the best margin, so it is the long-term asset. Marketplaces bring volume and put you in front of people already searching to buy, at the cost of margin and customer ownership. The mix depends on your category, your margin structure and how much demand actually exists for your brand name.",
  },
  {
    q: "Do you work on all four hundred and eighty-four platforms for one client?",
    a: "No, and we would talk you out of it. Most of our clients run between one and four channels. The list above is the range we can support, not a recommendation to be everywhere. A channel audit normally ends with us suggesting you drop one as often as add one.",
  },
  {
    q: "Can you help us decide which platform to launch on next?",
    a: "Yes — that is what a channel audit is for. We look at your category, margin structure, catalog, fulfilment capability and target markets, then tell you which channel fits and roughly what it will take to make it work. You keep the document whether or not you hire us.",
  },
  {
    q: "How do you stop channels competing on price?",
    a: "By setting pricing from a contribution model per channel rather than matching a competitor screenshot on each one separately. Commission, fulfilment, advertising and promotion costs differ substantially between your own store and each marketplace, so identical prices rarely mean identical margin. We set the positioning deliberately and monitor it, rather than letting each channel drift.",
  },
  {
    q: "Do you handle the operational side or only marketing?",
    a: (
      <>
        Both. On marketplaces especially, the split is artificial — seller ratings, dispatch
        performance and listing health directly control how much visibility your products get,
        so operations is commercial work. Our{" "}
        <Link href="/ecommerce-management/">management</Link> and{" "}
        <Link href="/ecommerce-marketing/">marketing</Link> services run together on the same
        accounts.
      </>
    ),
  },
  {
    q: "What if our platform is not on this list?",
    a: "Tell us anyway. The disciplines transfer — catalog quality, search visibility, advertising structure, operational health and contribution modelling apply everywhere. If it is a platform we do not already run, we will say so honestly rather than learn it on your budget.",
  },
  {
    q: "Who owns the accounts and the work?",
    a: "You do, always. We work under our own user permissions inside your accounts. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-diagram-project", value: "484", label: "Platforms" },
  { icon: "fa-solid fa-store", value: "76", label: "Store platforms" },
  { icon: "fa-solid fa-globe", value: "371", label: "Marketplaces" },
  { icon: "fa-solid fa-chart-column", value: "37", label: "B2B marketplaces" },
];

const trustBadges = [
  "One catalog strategy, one forecast and one set of numbers across every channel",
  "Platform specialists rather than generalists rotating between accounts",
  "You own every account, always — we work under our own permissions inside yours",
];

type PlatformCard = {
  icon: string;
  name: string;
  href: string;
  body: string;
  explore: string;
};

const storePlatforms: PlatformCard[] = [
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Shopify",
    href: "/shopify-agency/",
    body: "Store management, marketing, SEO, PPC, CRO, email and retention, theme and app development, and performance creative for Shopify and Shopify Plus.",
    explore: "Shopify agency services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "WooCommerce",
    href: "/woocommerce-agency/",
    body: "WooCommerce store management, WordPress-side performance and maintenance, marketing, SEO, paid media, CRO and custom development.",
    explore: "WooCommerce agency services →",
  },
  {
    icon: "fa-solid fa-palette",
    name: "Wix",
    href: "/wix-agency/",
    body: "Wix and Wix Studio store management, marketing, SEO, paid media, CRO, retention and Velo development.",
    explore: "Wix agency services →",
  },
  {
    icon: "fa-solid fa-square",
    name: "Squarespace",
    href: "/squarespace-agency/",
    body: "Squarespace Commerce management, marketing, SEO, CRO, retention and Fluid Engine or custom development.",
    explore: "Squarespace agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "BigCommerce",
    href: "/bigcommerce-agency/",
    body: "BigCommerce store management, multi-storefront and headless work, catalog operations, marketing, SEO, paid media and CRO.",
    explore: "BigCommerce agency services →",
  },
  {
    icon: "fa-solid fa-layer-group",
    name: "Adobe Commerce (Magento)",
    href: "/adobe-commerce-agency/",
    body: "Adobe Commerce and Magento Open Source management, B2B features, complex catalogs, performance work, marketing and development.",
    explore: "Adobe Commerce services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "PrestaShop",
    href: "/prestashop-agency/",
    body: "PrestaShop store management, multilingual SEO, PPC, CRO, retention, modules and performance for stores that sell across borders.",
    explore: "PrestaShop agency services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "OpenCart",
    href: "/opencart-agency/",
    body: "OpenCart store management, marketing, SEO, PPC, CRO, retention, extensions and performance on a lean open-source platform.",
    explore: "OpenCart agency services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Ecwid",
    href: "/ecwid-agency/",
    body: "Ecwid by Lightspeed store management, marketing, SEO, PPC, CRO, retention and multichannel selling from one catalog.",
    explore: "Ecwid agency services →",
  },
  {
    icon: "fa-solid fa-pen-ruler",
    name: "Webflow Ecommerce",
    href: "/webflow-ecommerce-agency/",
    body: "Design-led Webflow Ecommerce stores — CMS builds, store management, SEO, PPC, CRO and retention run end to end.",
    explore: "Webflow Ecommerce services →",
  },
  {
    icon: "fa-solid fa-cloud",
    name: "Salesforce Commerce Cloud",
    href: "/salesforce-commerce-cloud-agency/",
    body: "Salesforce Commerce Cloud B2C and B2B storefronts — management, marketing, SEO, PPC, CRO, retention, composable builds and integrations.",
    explore: "Salesforce Commerce Cloud services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Salla",
    href: "/salla-agency/",
    body: "Salla store management and growth in Saudi Arabia — Arabic-first stores with mada, Apple Pay, Tabby and Tamara, marketing, SEO, PPC, CRO and retention.",
    explore: "Salla agency services →",
  },
  {
    icon: "fa-solid fa-shop",
    name: "Zid",
    href: "/zid-agency/",
    body: "Zid store management and growth in Saudi Arabia — Zid Pay, Zid Ship and Arabic-first storefronts with marketing, SEO, PPC, CRO and retention.",
    explore: "Zid agency services →",
  },
  {
    icon: "fa-solid fa-layer-group",
    name: "VTEX",
    href: "/vtex-agency/",
    body: "Composable commerce for mid-market and enterprise brands — VTEX storefronts, marketplace and B2B modules, order management, marketing, SEO, PPC, CRO and retention.",
    explore: "VTEX agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Shopware",
    href: "/shopware-agency/",
    body: "Shopware store builds, migration and growth for DACH and European brands — Shopping Experiences, B2B suite, marketing, SEO, PPC and CRO.",
    explore: "Shopware agency services →",
  },
  {
    icon: "fa-solid fa-cubes",
    name: "commercetools",
    href: "/commercetools-agency/",
    body: "Headless composable commerce on commercetools — architecture, storefront build, integrations, marketing, SEO, PPC and CRO for enterprise brands.",
    explore: "commercetools agency services →",
  },
  {
    icon: "fa-solid fa-cash-register",
    name: "Lightspeed",
    href: "/lightspeed-agency/",
    body: "Lightspeed POS and eCommerce for retail and hospitality — unified inventory, online store growth, marketing, SEO, PPC and retention.",
    explore: "Lightspeed agency services →",
  },
  {
    icon: "fa-solid fa-code",
    name: "Medusa",
    href: "/medusa-agency/",
    body: "Open-source headless commerce — Medusa build, hosting and Cloud choices, integrations, marketing and CRO.",
    explore: "Medusa services →",
  },
  {
    icon: "fa-solid fa-diagram-project",
    name: "Saleor",
    href: "/saleor-agency/",
    body: "GraphQL-native commerce platform — Saleor build, channels and multi-currency, Cloud versus self-host economics.",
    explore: "Saleor services →",
  },
  {
    icon: "fa-solid fa-code",
    name: "Vendure",
    href: "/vendure-agency/",
    body: "TypeScript commerce framework — Vendure plugins, B2B and omnichannel builds, hosting and growth services.",
    explore: "Vendure services →",
  },
  {
    icon: "fa-solid fa-repeat",
    name: "Swell",
    href: "/swell-agency/",
    body: "SaaS commerce with native subscriptions and B2B — store build, migration, marketing, SEO and retention.",
    explore: "Swell services →",
  },
  {
    icon: "fa-solid fa-layer-group",
    name: "Elastic Path",
    href: "/elastic-path-agency/",
    body: "Enterprise composable commerce — complex catalogs, price books and quoting, storefront build and optimisation.",
    explore: "Elastic Path services →",
  },
  {
    icon: "fa-solid fa-building",
    name: "Spryker",
    href: "/spryker-agency/",
    body: "B2B and marketplace commerce platform — Spryker build, integrations, catalogue and channel growth.",
    explore: "Spryker services →",
  },
  {
    icon: "fa-solid fa-building",
    name: "SAP Commerce",
    href: "/sap-commerce-agency/",
    body: "SAP Commerce Cloud for enterprise retail — build and migration, SAP estate integration, marketing and CRO.",
    explore: "SAP Commerce services →",
  },
  {
    icon: "fa-solid fa-briefcase",
    name: "OroCommerce",
    href: "/orocommerce-agency/",
    body: "B2B commerce with CRM — OroCommerce build, account pricing and quoting, marketplace features and growth.",
    explore: "OroCommerce services →",
  },
  {
    icon: "fa-solid fa-window-maximize",
    name: "Duda",
    href: "/duda-agency/",
    body: "Website and eCommerce builder — Duda store build, white-label and client-site programmes, SEO and conversion.",
    explore: "Duda services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Shift4Shop",
    href: "/shift4shop-agency/",
    body: "Hosted store platform — Shift4Shop build and clean-up, payment economics, marketing and stay-or-migrate advice.",
    explore: "Shift4Shop services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Volusion",
    href: "/volusion-agency/",
    body: "Hosted store platform — Volusion management, plan-limit planning, marketing and honest migration costing.",
    explore: "Volusion services →",
  },
  {
    icon: "fa-solid fa-palette",
    name: "Big Cartel",
    href: "/big-cartel-agency/",
    body: "Stores for artists and makers — focused catalogs, product drops, email-led launches and channel comparison.",
    explore: "Big Cartel services →",
  },
  {
    icon: "fa-solid fa-download",
    name: "Gumroad",
    href: "/gumroad-agency/",
    body: "Digital products and memberships — Gumroad store, percentage-fee maths, Discover, workflows and affiliates.",
    explore: "Gumroad services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Square Online",
    href: "/square-online-agency/",
    body: "POS-synced online store — Square Online setup, catalog sync, marketing and honest fit advice.",
    explore: "Square Online services →",
  },
  {
    icon: "fa-solid fa-graduation-cap",
    name: "Kajabi",
    href: "/kajabi-agency/",
    body: "Courses and coaching — Kajabi offers, funnels, email and membership growth.",
    explore: "Kajabi services →",
  },
  {
    icon: "fa-solid fa-chalkboard-user",
    name: "Teachable",
    href: "/teachable-agency/",
    body: "Online courses — Teachable school setup, pricing, affiliates and student retention.",
    explore: "Teachable services →",
  },
  {
    icon: "fa-solid fa-download",
    name: "Podia",
    href: "/podia-agency/",
    body: "Digital products and courses — Podia storefront, email and memberships without transaction-fee surprises.",
    explore: "Podia services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "SamCart",
    href: "/samcart-agency/",
    body: "Checkout-first selling — SamCart pages, bumps, upsells and subscription recovery.",
    explore: "SamCart services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "ThriveCart",
    href: "/thrivecart-agency/",
    body: "Cart and funnels — ThriveCart checkout, affiliates, Learn courses and payment recovery.",
    explore: "ThriveCart services →",
  },
  {
    icon: "fa-solid fa-filter",
    name: "ClickFunnels",
    href: "/clickfunnels-agency/",
    body: "Sales funnels — ClickFunnels builds, offer testing, email and honest storefront-fit advice.",
    explore: "ClickFunnels services →",
  },
  {
    icon: "fa-solid fa-chart-line",
    name: "GoHighLevel",
    href: "/gohighlevel-agency/",
    body: "CRM and funnels — GoHighLevel pipelines, automations, payments and agency snapshots.",
    explore: "GoHighLevel services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "Weebly",
    href: "/weebly-agency/",
    body: "Builder storefront — Weebly store management, Square sync, marketing and migration costing.",
    explore: "Weebly services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "Jimdo",
    href: "/jimdo-agency/",
    body: "Small-business builder — Jimdo shop setup, legal texts, SEO and growth within its ceiling.",
    explore: "Jimdo services →",
  },
  {
    icon: "fa-solid fa-pen-nib",
    name: "Framer",
    href: "/framer-agency/",
    body: "Design-led sites — Framer experience with a real checkout behind it, SEO and conversion.",
    explore: "Framer services →",
  },
  {
    icon: "fa-solid fa-code",
    name: "Commerce Layer",
    href: "/commerce-layer-agency/",
    body: "Headless commerce API — Commerce Layer markets, pricing, checkout and surrounding stack.",
    explore: "Commerce Layer services →",
  },
  {
    icon: "fa-solid fa-layer-group",
    name: "Fabric",
    href: "/fabric-agency/",
    body: "Modular headless commerce — Fabric XM, PIM and OMS implementation and merchandising.",
    explore: "Fabric services →",
  },
  {
    icon: "fa-solid fa-cubes",
    name: "Kibo",
    href: "/kibo-agency/",
    body: "Composable unified commerce — Kibo storefront, OMS routing and B2B/B2C operations.",
    explore: "Kibo services →",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    name: "Bloomreach",
    href: "/bloomreach-agency/",
    body: "Discovery and engagement — Bloomreach search, merchandising, CDP and proven personalization.",
    explore: "Bloomreach services →",
  },
  {
    icon: "fa-solid fa-code-branch",
    name: "Sylius",
    href: "/sylius-agency/",
    body: "Symfony commerce framework — Sylius builds, Plus licensing and developer-capacity planning.",
    explore: "Sylius services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Spree",
    href: "/spree-agency/",
    body: "Open-source headless commerce — Spree multi-store, marketplace and B2B builds.",
    explore: "Spree services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Bagisto",
    href: "/bagisto-agency/",
    body: "Laravel open-source commerce — Bagisto packages, marketplace editions and hosting.",
    explore: "Bagisto services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "CS-Cart",
    href: "/cs-cart-agency/",
    body: "Licensed store and multi-vendor platform — CS-Cart editions, add-ons and upgrades.",
    explore: "CS-Cart services →",
  },
  {
    icon: "fa-solid fa-car",
    name: "X-Cart",
    href: "/x-cart-agency/",
    body: "Automotive commerce — X-Cart fitment data, catalog and cloud or self-hosted plans.",
    explore: "X-Cart services →",
  },
  {
    icon: "fa-solid fa-droplet",
    name: "Drupal Commerce",
    href: "/drupal-commerce-agency/",
    body: "Content-led commerce — Drupal Commerce builds, modules and total-cost planning.",
    explore: "Drupal Commerce services →",
  },
  {
    icon: "fa-solid fa-building",
    name: "Microsoft Dynamics Commerce",
    href: "/microsoft-dynamics-commerce-agency/",
    body: "Unified retail — Dynamics 365 Commerce storefront, POS and order management.",
    explore: "Microsoft Dynamics Commerce services →",
  },
  {
    icon: "fa-solid fa-database",
    name: "Oracle Commerce",
    href: "/oracle-commerce-agency/",
    body: "Enterprise CX Commerce — Oracle implementation, ATG migration and licence economics.",
    explore: "Oracle Commerce services →",
  },
  {
    icon: "fa-solid fa-server",
    name: "HCL Commerce",
    href: "/hcl-commerce-agency/",
    body: "Enterprise commerce — HCL Commerce+ modernisation from WebSphere heritage.",
    explore: "HCL Commerce services →",
  },
  {
    icon: "fa-solid fa-cloud",
    name: "Tiendanube / Nuvemshop",
    href: "/tiendanube-agency/",
    body: "Latin America's Tiendanube (Nuvemshop in Brazil) — store management, SEO, PPC, CRO and retention, with local payments, shipping and honest plan advice.",
    explore: "Tiendanube / Nuvemshop agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Cafe24",
    href: "/cafe24-agency/",
    body: "Korea's Cafe24 for K-brand stores — management, Naver and Google SEO, PPC, CRO, retention and integrations, with honest advice on Korea's SaaS ecosystem.",
    explore: "Cafe24 agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "SHOPLINE",
    href: "/shopline-agency/",
    body: "SHOPLINE across Hong Kong, Taiwan and Southeast Asia — store management, social and live commerce, SEO, PPC, CRO, POS and retention.",
    explore: "SHOPLINE agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Youzan",
    href: "/youzan-agency/",
    body: "Youzan for China — WeChat mini-program stores, social commerce, Chinese content, CRM and operations, with honest entity, ICP and eligibility advice.",
    explore: "Youzan agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Weimob",
    href: "/weimob-agency/",
    body: "Weimob for China smart retail — WeChat mini-programs, SCRM, store and offline integration, Chinese operations and honest enterprise platform advice.",
    explore: "Weimob agency services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "SHOPLAZZA",
    href: "/shoplazza-agency/",
    body: "SHOPLAZZA for cross-border DTC — store management, SEO, PPC, CRO and retention, with honest app-ecosystem, payments and Shopify-comparison advice.",
    explore: "SHOPLAZZA agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "BASE Japan",
    href: "/base-japan-agency/",
    body: "BASE Japan — Japanese store setup, local payments and shipping, SEO, social and retention, with honest SME platform-limit advice.",
    explore: "BASE Japan agency services →",
  },  {
    icon: "fa-solid fa-store",
    name: "STORES.jp",
    href: "/stores-japan-agency/",
    body: "STORES.jp in Japan — STORES net shop setup and management, Japanese SEO, ads, CRO and retention, with honest plan, payment and customization advice.",
    explore: "STORES.jp agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "MakeShop",
    href: "/makeshop-agency/",
    body: "MakeShop (makeshop byGMO) in Japan — store build and management, Japanese SEO, Rakuten and Amazon operations, CRO and retention.",
    explore: "MakeShop agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Dukaan",
    href: "/dukaan-agency/",
    body: "Dukaan for Indian SMBs and D2C brands — store setup and management, UPI and COD optimization, WhatsApp retention, SEO and ads.",
    explore: "Dukaan agency services →",
  },
  {
    icon: "fa-solid fa-download",
    name: "Payhip",
    href: "/payhip-agency/",
    body: "Payhip digital products and courses — store setup, checkout and taxes, affiliates, email marketing and conversion.",
    explore: "Payhip agency services →",
  },
  {
    icon: "fa-solid fa-download",
    name: "Sellfy",
    href: "/sellfy-agency/",
    body: "Sellfy creator stores — digital and print-on-demand products, checkout, upsells, email and conversion growth.",
    explore: "Sellfy agency services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Fourthwall",
    href: "/fourthwall-agency/",
    body: "Fourthwall creator shops — merch ranges, memberships, donations, shop design, launches and fan conversion.",
    explore: "Fourthwall agency services →",
  },
  {
    icon: "fa-solid fa-mug-hot",
    name: "Ko-fi",
    href: "/ko-fi-agency/",
    body: "Ko-fi tips, memberships and shop — page setup, membership tiers, digital products, commissions and supporter growth.",
    explore: "Ko-fi agency services →",
  },
  {
    icon: "fa-solid fa-heart",
    name: "Patreon",
    href: "/patreon-agency/",
    body: "Patreon memberships — tier design, content calendars, churn and retention, free-to-paid conversion and creator growth.",
    explore: "Patreon agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Jumpseller",
    href: "/jumpseller-agency/",
    body: "Jumpseller for Latin American brands — Spanish-language stores, local payments and couriers, SEO, ads and CRO, with honest ceilings versus Shopify.",
    explore: "Jumpseller agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "ExpandCart",
    href: "/expandcart-agency/",
    body: "ExpandCart for MENA brands — Arabic RTL stores, local gateways, cash on delivery, couriers, SEO and ads, with honest platform ceilings.",
    explore: "ExpandCart agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Wuilt",
    href: "/wuilt-agency/",
    body: "Wuilt for Egyptian and Arabic sellers — no-code Arabic stores, cash on delivery, local shipping, social selling and ads.",
    explore: "Wuilt agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "YouCan",
    href: "/youcan-agency/",
    body: "YouCan for Moroccan and MENA COD sellers — Arabic and French stores, cash-on-delivery funnels, confirmation, couriers and ads.",
    explore: "YouCan agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Tray",
    href: "/tray-agency/",
    body: "Tray for Brazilian brands — Portuguese stores, Pix, boleto and instalments, nota fiscal integrations, frete, marketplaces and SEO.",
    explore: "Tray agency services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Loja Integrada",
    href: "/loja-integrada-agency/",
    body: "Loja Integrada for Brazilian SMBs — Portuguese stores, Pix and instalments, nota fiscal integrations, frete, marketplaces and SEO.",
    explore: "Loja Integrada agency services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Shopier",
    href: "/shopier-agency/",
    body: "Shopier for Turkish social sellers — link-in-bio shops, card payments, cargo, KDV and invoicing honesty, and when to step up to a full store.",
    explore: "Shopier agency services →",
  },
];

const globalMarketplaces: PlatformCard[] = [
  {
    icon: "fa-solid fa-box",
    name: "Amazon",
    href: "/amazon-agency/",
    body: "Account and catalog management, Amazon SEO, Sponsored Products, Brands and Display, A+ content, Brand Store and account health.",
    explore: "Amazon services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Walmart Marketplace",
    href: "/walmart-marketplace-management/",
    body: "Seller Center operations, listing quality, Walmart Connect advertising, Pro Seller and seller performance management.",
    explore: "Walmart services →",
  },
  {
    icon: "fa-solid fa-gavel",
    name: "eBay",
    href: "/ebay-store-management/",
    body: "Listing management at scale, item specifics, Promoted Listings, pricing strategy and seller performance.",
    explore: "eBay services →",
  },
  {
    icon: "fa-solid fa-palette",
    name: "Etsy",
    href: "/etsy-shop-management/",
    body: "Etsy SEO, listing creative, shop branding, Etsy Ads and the review and shop-quality signals that drive placement.",
    explore: "Etsy services →",
  },
  {
    icon: "fa-solid fa-video",
    name: "TikTok Shop",
    href: "/tiktok-shop-agency/",
    body: "Creator and affiliate marketing, shoppable content, LIVE commerce, product listings and TikTok Shop advertising.",
    explore: "TikTok Shop services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "AliExpress",
    href: "/aliexpress-seller-management/",
    body: "Cross-border growth — market localisation, landed-cost pricing, international catalog strategy, ads and promotions.",
    explore: "AliExpress services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Temu",
    href: "/temu-seller-management/",
    body: "Fully-managed, semi-managed and local-to-local seller models, pricing and contribution modelling, catalog and promotions across the US, Europe and beyond.",
    explore: "Temu services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Shein Marketplace",
    href: "/shein-seller-management/",
    body: "Global fashion marketplace — seller onboarding, assortment and pricing for value fashion, content standards and campaign trading.",
    explore: "Shein services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "Wayfair",
    href: "/wayfair-seller-management/",
    body: "Home and furniture specialist across North America and Europe — catalog and imagery standards, Wayfair ads and delivery performance.",
    explore: "Wayfair services →",
  },
  {
    icon: "fa-brands fa-instagram",
    name: "Instagram Shopping",
    href: "/instagram-shopping-management/",
    body: "Instagram Shop and product catalog setup, shoppable posts and Reels, creator and affiliate commerce, checkout optimisation and paid social that converts discovery into orders.",
    explore: "Instagram Shopping services →",
  },
  {
    icon: "fa-brands fa-facebook",
    name: "Facebook Shops",
    href: "/facebook-shops-management/",
    body: "Facebook Shop and Commerce Manager operations, catalog quality, Advantage+ catalogue ads, Marketplace presence and retargeting across Meta surfaces.",
    explore: "Facebook Shops services →",
  },
  {
    icon: "fa-brands fa-pinterest",
    name: "Pinterest Shopping",
    href: "/pinterest-shopping-management/",
    body: "Pinterest product catalogs, Shopping ads, Idea Pins and seasonal discovery planning for visual, intent-led categories like home, fashion and beauty.",
    explore: "Pinterest Shopping services →",
  },
  {
    icon: "fa-brands fa-youtube",
    name: "YouTube Shopping",
    href: "/youtube-shopping-management/",
    body: "YouTube Shopping and product tagging, creator storefronts, shoppable video and Shorts, and demand generation that turns viewing into buying.",
    explore: "YouTube Shopping services →",
  },
  {
    icon: "fa-solid fa-paw",
    name: "Chewy",
    href: "/chewy-seller-management/",
    body: "Pet-specialist marketplace across North America — catalog and content standards, Chewy advertising, Autoship economics and review management.",
    explore: "Chewy services →",
  },
  {
    icon: "fa-solid fa-motorcycle",
    name: "DoorDash",
    href: "/doordash-seller-management/",
    body: "Local delivery retail and restaurants across North America — merchant onboarding, menu and catalog quality, commission-plan economics and DashPass visibility.",
    explore: "DoorDash services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Grailed",
    href: "/grailed-seller-management/",
    body: "Menswear resale marketplace — measurements and condition grading, offer-floor pricing, high-value authentication and net-payout modelling.",
    explore: "Grailed services →",
  },
  {
    icon: "fa-solid fa-leaf",
    name: "iHerb",
    href: "/iherb-seller-management/",
    body: "Global wellness retail — curated brand onboarding, supplement-facts and claims compliance, wholesale margin modelling and cross-border shipping rules.",
    explore: "iHerb services →",
  },
  {
    icon: "fa-solid fa-bullseye",
    name: "Target Plus",
    href: "/target-plus-seller-management/",
    body: "Target's invite-only US marketplace — partner acceptance case, catalogue and content standards, fulfilment and returns economics.",
    explore: "Target Plus services →",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    name: "Google Merchant Center",
    href: "/google-merchant-center-management/",
    body: "Google Shopping and free listings — product feed optimisation, Performance Max, disapproval and suspension recovery, and GTIN, shipping and tax data quality.",
    explore: "Google Merchant Center services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Groupon",
    href: "/groupon-seller-management/",
    body: "Groupon deals and Goods — offer construction, honest discount economics, catalogue content, fulfilment, vouchers, returns and peak promotions.",
    explore: "Groupon services →",
  },
  {
    icon: "fa-solid fa-star",
    name: "Wish",
    href: "/wish-seller-management/",
    body: "Wish with eyes open — invite-only onboarding, feed-led discovery, low-price catalogue economics, shipping performance and plain payout-risk guidance.",
    explore: "Wish services →",
  },
  {
    icon: "fa-solid fa-rotate",
    name: "Back Market",
    href: "/back-market-seller-management/",
    body: "Back Market for professional refurbishers — quality grading, battery and cosmetic standards, catalogue accuracy, returns, warranty and multi-country growth.",
    explore: "Back Market services →",
  },
  {
    icon: "fa-solid fa-clock",
    name: "Chrono24",
    href: "/chrono24-seller-management/",
    body: "Chrono24 for watch dealers — vetted dealer setup, reference-accurate listings, authentication and trust, Trusted Checkout escrow, pricing and global shipping.",
    explore: "Chrono24 services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "Joom",
    href: "/joom-seller-management/",
    body: "Joom cross-border value marketplace — shipping times, product safety and GPSR, price pressure, localisation, payouts and net margin.",
    explore: "Joom services →",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    name: "Microsoft Merchant Center",
    href: "/microsoft-merchant-center-management/",
    body: "Microsoft Merchant Center and Bing Shopping — product feeds, Microsoft Advertising Shopping campaigns, eligibility, disapprovals and feed quality.",
    explore: "Microsoft Merchant Center services →",
  },
];

const regionalMarketplaces: PlatformCard[] = [
  {
    icon: "fa-solid fa-store",
    name: "Daraz",
    href: "/daraz-seller-management/",
    body: "South Asia — Pakistan, Sri Lanka, Bangladesh, Nepal and Myanmar. Store operations, campaigns, listings and sponsored advertising.",
    explore: "Daraz services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Shopee",
    href: "/shopee-seller-management/",
    body: "Southeast Asia. Shop operations, campaigns and vouchers, Shopee Ads, Shopee Live and listing optimization.",
    explore: "Shopee services →",
  },
  {
    icon: "fa-solid fa-cart-flatbed",
    name: "Lazada",
    href: "/lazada-seller-management/",
    body: "Southeast Asia. Seller Center operations, Sponsored Solutions, campaigns and vouchers, LazLive and catalog quality.",
    explore: "Lazada services →",
  },
  {
    icon: "fa-solid fa-sun",
    name: "noon",
    href: "/noon-seller-management/",
    body: "Saudi Arabia, the UAE and Egypt. Seller Lab operations, bilingual listings, Sponsored Products and regional campaign planning.",
    explore: "noon services →",
  },
  {
    icon: "fa-solid fa-earth-africa",
    name: "Jumia",
    href: "/jumia-seller-management/",
    body: "Africa — Nigeria, Kenya, Egypt, Morocco and West Africa. Seller Score, catalog, advertising, campaigns and delivery economics.",
    explore: "Jumia services →",
  },
  {
    icon: "fa-solid fa-handshake",
    name: "Mercado Libre",
    href: "/mercado-libre-seller-management/",
    body: "Latin America's leading marketplace — Mercado Envíos and Full fulfilment, Spanish and Portuguese listings, reputation and Hot Sale campaign planning.",
    explore: "Mercado services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Allegro",
    href: "/allegro-seller-management/",
    body: "Poland's dominant marketplace — native Polish listings, Allegro One Fulfillment, Smart delivery economics and Black Week campaigns.",
    explore: "Allegro services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "bol.com",
    href: "/bol-com-seller-management/",
    body: "The Netherlands and Belgium's leading marketplace — Logistics via bol, buy-block competition and native Dutch content.",
    explore: "bol.com services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Zalando",
    href: "/zalando-seller-management/",
    body: "Pan-European fashion — Partner Programme onboarding, ZFS fulfilment, size and returns management across European markets.",
    explore: "Zalando services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "OTTO",
    href: "/otto-seller-management/",
    body: "Germany's curated marketplace — partner onboarding, native German content, and home and fashion category strength.",
    explore: "OTTO services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Kaufland",
    href: "/kaufland-seller-management/",
    body: "Marketplaces across Germany, Austria, Czechia, Slovakia and Poland — Fulfillment by Kaufland and multilingual listings.",
    explore: "Kaufland services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Trendyol",
    href: "/trendyol-seller-management/",
    body: "Türkiye's fashion-led marketplace expanding across Europe and the Gulf — Trendyol Express and campaign-led growth.",
    explore: "Trendyol services →",
  },
  {
    icon: "fa-solid fa-gift",
    name: "Rakuten Ichiba",
    href: "/rakuten-seller-management/",
    body: "Japan's points-ecosystem marketplace — custom shop pages, native Japanese content, RSL logistics and sale events.",
    explore: "Rakuten services →",
  },
  {
    icon: "fa-solid fa-rocket",
    name: "Coupang",
    href: "/coupang-seller-management/",
    body: "South Korea's Rocket delivery marketplace — Rocket Growth fulfilment, Korean listings and the cross-border seller route.",
    explore: "Coupang services →",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    name: "Flipkart",
    href: "/flipkart-seller-management/",
    body: "India's homegrown marketplace — Flipkart Assured, festive sale events and value-category growth.",
    explore: "Flipkart services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "Tmall Global",
    href: "/tmall-global-seller-management/",
    body: "China cross-border B2C — flagship stores, bonded-warehouse fulfilment, Chinese content and Singles' Day planning.",
    explore: "Tmall services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Cdiscount",
    href: "/cdiscount-seller-management/",
    body: "France's homegrown marketplace — Cdiscount Fulfilment, French listings, sponsored products and sale-event trading.",
    explore: "Cdiscount services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "eMAG",
    href: "/emag-seller-management/",
    body: "Romania, Hungary and Bulgaria — Fulfilment by eMAG, local-language content and Black Friday campaign planning.",
    explore: "eMAG services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Hepsiburada",
    href: "/hepsiburada-seller-management/",
    body: "Türkiye — Hepsiburada Lojistik, Turkish listings, sponsored advertising and campaign economics.",
    explore: "Hepsiburada services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Vinted",
    href: "/vinted-seller-management/",
    body: "Europe and UK fashion resale — listing quality, pricing, wardrobe presentation and sell-through for professional sellers.",
    explore: "Vinted services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "JD Worldwide",
    href: "/jd-worldwide-seller-management/",
    body: "China cross-border — JD Worldwide flagship presence, bonded logistics, Chinese content and major sale events.",
    explore: "JD Worldwide services →",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    name: "Naver Shopping",
    href: "/naver-shopping-seller-management/",
    body: "South Korea — Smart Store operations, Naver search visibility, Korean content and shopping advertising.",
    explore: "Naver services →",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    name: "Meesho",
    href: "/meesho-seller-management/",
    body: "India value and social commerce — catalog and pricing for price-led demand, ads and seller performance.",
    explore: "Meesho services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Tokopedia",
    href: "/tokopedia-seller-management/",
    body: "Indonesia — shop operations alongside TikTok Shop, campaigns, vouchers, ads and Indonesian listings.",
    explore: "Tokopedia services →",
  },
  {
    icon: "fa-solid fa-earth-africa",
    name: "Takealot",
    href: "/takealot-seller-management/",
    body: "South Africa's leading marketplace — Seller Portal operations, Takealot delivery options, ads and promotions.",
    explore: "Takealot services →",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    name: "Kaspi",
    href: "/kaspi-seller-management/",
    body: "Kazakhstan's super-app marketplace — Kaspi.kz listings, Kaspi Delivery, ratings and campaign trading.",
    explore: "Kaspi services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Magalu",
    href: "/magalu-seller-management/",
    body: "Brazil — Magalu Marketplace seller operations, Portuguese listings, Magalu Entregas fulfilment and campaign trading.",
    explore: "Magalu services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Falabella",
    href: "/falabella-seller-management/",
    body: "Chile, Peru, Colombia and Mexico — Seller Center operations, Spanish listings, Falabella fulfilment and Cyber campaign planning.",
    explore: "Falabella services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Myntra",
    href: "/myntra-seller-management/",
    body: "India fashion — brand onboarding, catalog and imagery standards, sale-event trading and returns management.",
    explore: "Myntra services →",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    name: "Pinduoduo",
    href: "/pinduoduo-seller-management/",
    body: "China value and social commerce — group-buying mechanics, pricing for price-led demand, Chinese content and promotions.",
    explore: "Pinduoduo services →",
  },
  {
    icon: "fa-solid fa-video",
    name: "Douyin",
    href: "/douyin-seller-management/",
    body: "China short-video commerce — Douyin Shop operations, creator and livestream selling, Chinese content and campaign trading.",
    explore: "Douyin services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Tiki",
    href: "/tiki-seller-management/",
    body: "Vietnam — Tiki Trading and marketplace seller operations, Vietnamese listings, TikiNOW delivery and sale campaigns.",
    explore: "Tiki services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Kogan",
    href: "/kogan-seller-management/",
    body: "Australia — Kogan Marketplace seller operations, listing quality, promotions and delivery performance.",
    explore: "Kogan services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Namshi",
    href: "/namshi-seller-management/",
    body: "Gulf fashion — Saudi Arabia, the UAE and Kuwait. Bilingual listings, brand presentation and regional campaign planning.",
    explore: "Namshi services →",
  },
  {
    icon: "fa-solid fa-cart-flatbed",
    name: "Alza",
    href: "/alza-seller-management/",
    body: "Czechia, Slovakia and Central Europe — Alza Marketplace partner operations, local-language content and delivery economics.",
    explore: "Alza services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "Digitec Galaxus",
    href: "/digitec-galaxus-seller-management/",
    body: "Switzerland and Europe — Galaxus and digitec marketplace partner operations, multilingual listings and fulfilment standards.",
    explore: "Digitec Galaxus services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "ASOS Marketplace",
    href: "/asos-marketplace-seller-management/",
    body: "UK and global fashion resale and boutiques — listing quality, presentation standards and sell-through for professional sellers.",
    explore: "ASOS Marketplace services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "About You",
    href: "/about-you-seller-management/",
    body: "Pan-European fashion — partner onboarding, size and returns management, and localised content across European markets.",
    explore: "About You services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Mercari",
    href: "/mercari-seller-management/",
    body: "Resale marketplace strength in the US and Japan — listing quality, pricing, promoted listings and sell-through for professional sellers.",
    explore: "Mercari services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Depop",
    href: "/depop-seller-management/",
    body: "Gen-Z fashion resale across the UK, US and Europe — shop presentation, listing quality, pricing and community-led sell-through.",
    explore: "Depop services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Gmarket",
    href: "/gmarket-seller-management/",
    body: "South Korea — Gmarket seller operations, Korean listings, promotions and delivery performance alongside Coupang and Naver.",
    explore: "Gmarket services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Poshmark",
    href: "/poshmark-seller-management/",
    body: "US social fashion resale — closet presentation, sharing and party strategy, offer pricing and sell-through for brands and resellers.",
    explore: "Poshmark services →",
  },
  {
    icon: "fa-solid fa-shoe-prints",
    name: "StockX",
    href: "/stockx-seller-management/",
    body: "Sneaker and collectibles exchange — bid/ask pricing, authentication pass rates, fee-tier management and inventory velocity.",
    explore: "StockX services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "Houzz",
    href: "/houzz-seller-management/",
    body: "Home design marketplace — Houzz Shop listings and pro profile strategy for furniture, decor and renovation brands.",
    explore: "Houzz services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Instacart",
    href: "/instacart-seller-management/",
    body: "US grocery marketplace — retailer onboarding, catalog and availability, Instacart Ads and retail-media growth for CPG brands.",
    explore: "Instacart services →",
  },
  {
    icon: "fa-solid fa-bolt",
    name: "Blinkit",
    href: "/blinkit-seller-management/",
    body: "India quick commerce — dark-store availability, assortment and pricing, Blinkit ads and 10-minute delivery demand capture.",
    explore: "Blinkit services →",
  },
  {
    icon: "fa-solid fa-rotate",
    name: "Carousell",
    href: "/carousell-seller-management/",
    body: "Southeast Asia peer resale — listing quality, Bump and Spotlight promotion, chat and offer conversion across SG, MY, HK and PH.",
    explore: "Carousell services →",
  },
  {
    icon: "fa-solid fa-ghost",
    name: "Snapchat Shopping",
    href: "/snapchat-shopping-management/",
    body: "Snapchat Shops and product catalogs — AR try-on, dynamic ads and Gen-Z discovery commerce, availability by country.",
    explore: "Snapchat Shopping services →",
  },
  {
    icon: "fa-solid fa-video",
    name: "Whatnot",
    href: "/whatnot-seller-management/",
    body: "US live-shopping marketplace — seller approval, live show formats, auction pricing and fulfilment for collectibles and fashion.",
    explore: "Whatnot services →",
  },
  {
    icon: "fa-solid fa-shoe-prints",
    name: "GOAT",
    href: "/goat-seller-management/",
    body: "Sneaker and luxury resale — authenticated consignment, pricing against verified demand and payout after verification.",
    explore: "GOAT services →",
  },
  {
    icon: "fa-solid fa-bolt",
    name: "Zepto",
    href: "/zepto-seller-management/",
    body: "India quick commerce — dark-store ranging, availability, pricing and ads for 10-minute grocery delivery.",
    explore: "Zepto services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "BigBasket",
    href: "/bigbasket-seller-management/",
    body: "India online grocery — assortment, city availability, private-label competition and retail-media growth.",
    explore: "BigBasket services →",
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    name: "Nykaa",
    href: "/nykaa-seller-management/",
    body: "India beauty marketplace — curated onboarding, shade and ingredient content, sampling and negotiated-margin growth.",
    explore: "Nykaa services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Ajio",
    href: "/ajio-seller-management/",
    body: "Reliance fashion platform — seller onboarding, size-run depth, sale-event planning and returns management.",
    explore: "Ajio services →",
  },
  {
    icon: "fa-solid fa-gavel",
    name: "Trade Me",
    href: "/trade-me-seller-management/",
    body: "New Zealand's marketplace — auction and Buy Now strategy, success-fee economics, Motors and Property verticals.",
    explore: "Trade Me services →",
  },
  {
    icon: "fa-solid fa-screwdriver-wrench",
    name: "ManoMano",
    href: "/manomano-seller-management/",
    body: "EU DIY, home and garden marketplace — local-language content, compatibility data and bulky-delivery operations.",
    explore: "ManoMano services →",
  },
  {
    icon: "fa-solid fa-tv",
    name: "MediaMarkt",
    href: "/mediamarkt-seller-management/",
    body: "EU electronics marketplace — country eligibility, spec-complete local listings and VAT-ready operations.",
    explore: "MediaMarkt services →",
  },
  {
    icon: "fa-solid fa-book-open",
    name: "Fnac",
    href: "/fnac-seller-management/",
    body: "France retail marketplace — native French content and service, soldes and rentrée calendar planning.",
    explore: "Fnac services →",
  },
  {
    icon: "fa-solid fa-motorcycle",
    name: "Talabat",
    href: "/talabat-seller-management/",
    body: "MENA food and grocery delivery — partner onboarding, menu and catalog quality, prep-time and radius economics.",
    explore: "Talabat services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Konga",
    href: "/konga-seller-management/",
    body: "Nigeria marketplace — naira pricing, regional delivery performance, failed-delivery costs and Yakata sale planning.",
    explore: "Konga services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Blibli",
    href: "/blibli-seller-management/",
    body: "Indonesia marketplace — official store operations, Bahasa Indonesia localisation, archipelago logistics and double-date campaign planning.",
    explore: "Blibli services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "11Street",
    href: "/11street-seller-management/",
    body: "Korea open market — local seller requirements, Korean listings, deal and coupon economics and SK Planet channel operations.",
    explore: "11Street services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Yahoo Shopping Japan",
    href: "/yahoo-shopping-japan-management/",
    body: "Japan storefronts under LY Corporation — Japanese-language operations, PayPay point ecosystem and local entity or agency routes.",
    explore: "Yahoo Shopping Japan services →",
  },
  {
    icon: "fa-solid fa-plug",
    name: "Coolblue",
    href: "/coolblue-seller-management/",
    body: "Netherlands and Belgium electronics — curated partner onboarding, service-led delivery and returns, and Dutch-language content standards.",
    explore: "Coolblue services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "La Redoute",
    href: "/la-redoute-seller-management/",
    body: "French fashion and home marketplace — French-native catalogue, EU labelling compliance, soldes calendar and returns management.",
    explore: "La Redoute services →",
  },
  {
    icon: "fa-solid fa-screwdriver-wrench",
    name: "Leroy Merlin",
    href: "/leroy-merlin-seller-management/",
    body: "DIY and home-improvement marketplaces by country — technical specifications, compatibility data and bulky-goods logistics.",
    explore: "Leroy Merlin services →",
  },
  {
    icon: "fa-solid fa-dumbbell",
    name: "Decathlon Marketplace",
    href: "/decathlon-marketplace-management/",
    body: "Sports marketplace beside Decathlon ranges — category fit by sport and level, sizing and returns, seasonal sporting calendar.",
    explore: "Decathlon Marketplace services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Argos",
    href: "/argos-seller-management/",
    body: "UK retail within the Sainsbury's group — curated supplier onboarding, range fit, peak-season planning and fulfilment standards.",
    explore: "Argos services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Taobao",
    href: "/taobao-seller-management/",
    body: "China's largest consumer marketplace — local-entity store setup, Chinese catalogue and search, livestream and campaign trading.",
    explore: "Taobao services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Americanas",
    href: "/americanas-seller-management/",
    body: "Brazilian marketplace — seller onboarding, Portuguese catalogue, instalment pricing and national fulfilment.",
    explore: "Americanas services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "Linio",
    href: "/linio-seller-management/",
    body: "Latin America marketplaces by country — local entity and tax setup, catalogue localisation and cross-border options.",
    explore: "Linio services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Dafiti",
    href: "/dafiti-seller-management/",
    body: "LatAm fashion marketplace — curated brand onboarding, size and returns management, seasonal campaign trading.",
    explore: "Dafiti services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "n11",
    href: "/n11-seller-management/",
    body: "Türkiye marketplace — seller setup, Turkish catalogue and search, campaign and coupon economics.",
    explore: "n11 services →",
  },
  {
    icon: "fa-solid fa-landmark",
    name: "El Corte Inglés",
    href: "/el-corte-ingles-seller-management/",
    body: "Spain's department-store marketplace — curated supplier case, Spanish content standards and service expectations.",
    explore: "El Corte Inglés services →",
  },
  {
    icon: "fa-solid fa-plug",
    name: "Worten",
    href: "/worten-seller-management/",
    body: "Portugal electronics marketplace — European Portuguese catalogue, energy-label and GPSR compliance, fulfilment standards.",
    explore: "Worten services →",
  },
  {
    icon: "fa-solid fa-bolt",
    name: "Swiggy Instamart",
    href: "/swiggy-instamart-seller-management/",
    body: "India quick commerce — dark-store assortment, pack-size strategy, FSSAI compliance and availability management.",
    explore: "Swiggy Instamart services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Mudah",
    href: "/mudah-seller-management/",
    body: "Malaysia classifieds and marketplace — listing quality, Bahasa Malaysia and English lead handling, trust and response speed.",
    explore: "Mudah services →",
  },
  {
    icon: "fa-solid fa-tv",
    name: "Sharaf DG",
    href: "/sharaf-dg-seller-management/",
    body: "Gulf electronics retail — English and Arabic catalogue, warranty positioning and curated supplier onboarding.",
    explore: "Sharaf DG services →",
  },
  {
    icon: "fa-solid fa-gem",
    name: "Ounass",
    href: "/ounass-seller-management/",
    body: "Gulf luxury eCommerce — curated brand acceptance, presentation standards and full-price brand equity protection.",
    explore: "Ounass services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Carrefour Marketplace",
    href: "/carrefour-marketplace-management/",
    body: "Carrefour marketplaces across Europe and the Gulf — multi-market onboarding, catalogue standards and grocery-adjacent ranging.",
    explore: "Carrefour Marketplace services →",
  },
  {
    icon: "fa-solid fa-book-open",
    name: "Xiaohongshu (RED)",
    href: "/xiaohongshu-seller-management/",
    body: "China social commerce — seeding content, KOL and KOC programmes, store and livestream conversion.",
    explore: "Xiaohongshu (RED) services →",
  },
  {
    icon: "fa-solid fa-video",
    name: "Kuaishou",
    href: "/kuaishou-seller-management/",
    body: "China live and short-video commerce — host selection, live-room operations and entity and licensing routes.",
    explore: "Kuaishou services →",
  },
  {
    icon: "fa-solid fa-comments",
    name: "WeChat Mini Programs",
    href: "/wechat-mini-programs-management/",
    body: "WeChat commerce — Mini Program store build, official account funnels, payments and private-domain retention.",
    explore: "WeChat Mini Programs services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Wehkamp",
    href: "/wehkamp-seller-management/",
    body: "Netherlands fashion and home marketplace — curated partner onboarding, Dutch content and returns management.",
    explore: "Wehkamp services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Kilimall",
    href: "/kilimall-seller-management/",
    body: "Kenya and Africa eCommerce — seller setup, delivery economics and mobile-first catalogue.",
    explore: "Kilimall services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Zando",
    href: "/zando-seller-management/",
    body: "South Africa fashion marketplace — curated brand onboarding, sizing and returns, seasonal trading.",
    explore: "Zando services →",
  },
  {
    icon: "fa-solid fa-plug",
    name: "Currys",
    href: "/currys-seller-management/",
    body: "UK electronics retail marketplace — curated supplier case, specification content and peak-season trading.",
    explore: "Currys services →",
  },
  {
    icon: "fa-solid fa-landmark",
    name: "John Lewis",
    href: "/john-lewis-seller-management/",
    body: "UK department-store retail — supplier acceptance case, service standards and premium presentation.",
    explore: "John Lewis services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Next",
    href: "/next-seller-management/",
    body: "UK fashion and home retail — brand partner onboarding, size availability and seasonal range planning.",
    explore: "Next services →",
  },
  {
    icon: "fa-solid fa-pills",
    name: "Boots",
    href: "/boots-seller-management/",
    body: "UK health and beauty retail — curated supplier onboarding, claims compliance and Advantage Card-era ranging.",
    explore: "Boots services →",
  },
  {
    icon: "fa-solid fa-screwdriver-wrench",
    name: "Hornbach",
    href: "/hornbach-seller-management/",
    body: "European DIY marketplace — technical specifications, compatibility data and bulky-goods logistics by country.",
    explore: "Hornbach services →",
  },
  {
    icon: "fa-solid fa-hammer",
    name: "Castorama",
    href: "/castorama-seller-management/",
    body: "France and Poland DIY retail — curated supplier onboarding, French and Polish catalogue, project-based merchandising.",
    explore: "Castorama services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Wildberries",
    href: "/wildberries-seller-management/",
    body: "Russia's fashion-led giant — pickup-point network, FBO/FBS models, Russian catalogue and EAC compliance.",
    explore: "Wildberries services →",
  },
  {
    icon: "fa-solid fa-box-open",
    name: "Ozon",
    href: "/ozon-seller-management/",
    body: "Russia general marketplace — Ozon Global cross-border route, FBO/FBS/realFBS fulfilment and search-led catalogue.",
    explore: "Ozon services →",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    name: "Yandex Market",
    href: "/yandex-market-seller-management/",
    body: "Russia marketplace inside the Yandex ecosystem — cross-border models, search demand and Russian content.",
    explore: "Yandex Market services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "MegaMarket",
    href: "/megamarket-seller-management/",
    body: "Sber-backed Russian marketplace — shared product cards, bonus economics and curated supplier onboarding.",
    explore: "MegaMarket services →",
  },
  {
    icon: "fa-solid fa-gem",
    name: "Lamoda",
    href: "/lamoda-seller-management/",
    body: "Premium fashion across Russia and CIS — curated brand onboarding, sizing, fit and returns management.",
    explore: "Lamoda services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Avito",
    href: "/avito-seller-management/",
    body: "Russia's classifieds leader with delivery and protected payment — city targeting, condition grading and promotion economics.",
    explore: "Avito services →",
  },
  {
    icon: "fa-solid fa-share-nodes",
    name: "VK Market",
    href: "/vk-market-seller-management/",
    body: "Social commerce inside VK — community shops, Clips video and targeted advertising to Russian audiences.",
    explore: "VK Market services →",
  },
  {
    icon: "fa-solid fa-tv",
    name: "M.Video",
    href: "/mvideo-seller-management/",
    body: "Russian electronics retail marketplace — specification content, warranty and EAC compliance.",
    explore: "M.Video services →",
  },
  {
    icon: "fa-solid fa-laptop",
    name: "Citilink",
    href: "/citilink-seller-management/",
    body: "Russian electronics retailer — filter-led comparison shoppers, curated onboarding and specification depth.",
    explore: "Citilink services →",
  },
  {
    icon: "fa-solid fa-microchip",
    name: "DNS Shop",
    href: "/dns-shop-seller-management/",
    body: "Russian PC and electronics retail — component compatibility, gaming ranges and specification-led listings.",
    explore: "DNS Shop services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Rozetka",
    href: "/rozetka-seller-management/",
    body: "Ukraine's leading marketplace — Ukrainian-language catalogue, local entity and Nova Poshta delivery.",
    explore: "Rozetka services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "Prom.ua",
    href: "/prom-ua-seller-management/",
    body: "Ukraine B2B and B2C marketplace — Ukrainian listings, company storefronts and lead generation.",
    explore: "Prom.ua services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Uzum Market",
    href: "/uzum-market-seller-management/",
    body: "Uzbekistan marketplace in the Uzum fintech ecosystem — Uzbek and Russian catalogue, instalment merchandising.",
    explore: "Uzum Market services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Satu.kz",
    href: "/satu-kz-seller-management/",
    body: "Kazakhstan B2B and B2C marketplace — Kazakh and Russian listings and regional delivery planning.",
    explore: "Satu.kz services →",
  },
  {
    icon: "fa-brands fa-facebook",
    name: "Facebook Marketplace",
    href: "/facebook-marketplace-seller-management/",
    body: "Local classifieds plus shipped Commerce listings — distinct from Facebook Shops, with Messenger-led selling and eligibility rules.",
    explore: "Facebook Marketplace services →",
  },
  {
    icon: "fa-solid fa-newspaper",
    name: "Craigslist",
    href: "/craigslist-seller-management/",
    body: "City-by-city US classifieds — local pickup, no checkout, category posting discipline and scam screening.",
    explore: "Craigslist services →",
  },
  {
    icon: "fa-solid fa-leaf",
    name: "Kijiji",
    href: "/kijiji-seller-management/",
    body: "Canada's local classifieds — city targeting, English and French listings, optional paid visibility.",
    explore: "Kijiji services →",
  },
  {
    icon: "fa-solid fa-bullhorn",
    name: "Leboncoin",
    href: "/leboncoin-seller-management/",
    body: "France's leading classifieds — French copy, pro accounts, secure payment and delivery where eligible.",
    explore: "Leboncoin services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "OLX",
    href: "/olx-seller-management/",
    body: "Country classifieds across India, Indonesia, Brazil, Poland and more — local language, chat-led deals.",
    explore: "OLX services →",
  },
  {
    icon: "fa-solid fa-tree",
    name: "Gumtree",
    href: "/gumtree-seller-management/",
    body: "UK, Australia and South Africa local ads — motors, property and goods, distance-led search.",
    explore: "Gumtree services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Jiji",
    href: "/jiji-seller-management/",
    body: "African classifieds led by Nigeria — mobile-first, call and chat, premium boosts.",
    explore: "Jiji services →",
  },
  {
    icon: "fa-solid fa-car",
    name: "Sahibinden",
    href: "/sahibinden-seller-management/",
    body: "Türkiye's classifieds giant — Turkish ads for vehicles, property and goods, province targeting.",
    explore: "Sahibinden services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Wallapop",
    href: "/wallapop-seller-management/",
    body: "Spain and Italy resale — local meetups plus shipped in-app payment, Spanish and Italian copy.",
    explore: "Wallapop services →",
  },
  {
    icon: "fa-solid fa-fish",
    name: "Xianyu",
    href: "/xianyu-seller-management/",
    body: "Alibaba's China second-hand platform — real-name verification, Alipay escrow, local partner routes.",
    explore: "Xianyu services →",
  },
  {
    icon: "fa-solid fa-carrot",
    name: "Karrot",
    href: "/karrot-seller-management/",
    body: "Korea's hyperlocal neighbourhood marketplace — verified radius, manner ratings, meetup-first.",
    explore: "Karrot services →",
  },
  {
    icon: "fa-solid fa-building",
    name: "Dubizzle",
    href: "/dubizzle-seller-management/",
    body: "UAE and Gulf classifieds — motors, property and goods, qualified calls and viewings, no checkout.",
    explore: "Dubizzle services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Bikroy",
    href: "/bikroy-seller-management/",
    body: "Bangladesh classifieds — Bangla and English search, city locality, inspect-and-collect selling.",
    explore: "Bikroy services →",
  },
  {
    icon: "fa-solid fa-mosque",
    name: "Haraj",
    href: "/haraj-seller-management/",
    body: "Saudi classifieds — Arabic-first listings for cars, property and goods, district-level targeting.",
    explore: "Haraj services →",
  },
  {
    icon: "fa-solid fa-gavel",
    name: "Bob Shop",
    href: "/bob-shop-seller-management/",
    body: "South Africa auction and marketplace — auction vs Buy Now formats, ratings and courier economics.",
    explore: "Bob Shop services →",
  },
  {
    icon: "fa-solid fa-landmark",
    name: "Catawiki",
    href: "/catawiki-seller-management/",
    body: "EU curated auctions — expert review, provenance dossiers, estimates, reserves and insured shipping.",
    explore: "Catawiki services →",
  },
  {
    icon: "fa-solid fa-handshake",
    name: "OfferUp",
    href: "/offerup-seller-management/",
    body: "US local marketplace — pickup-first selling, shipping where eligible, safe-exchange routines.",
    explore: "OfferUp services →",
  },
  {
    icon: "fa-solid fa-gem",
    name: "Farfetch",
    href: "/farfetch-seller-management/",
    body: "Luxury fashion marketplace — boutique and brand network, curated assortment, sizing, duties and returns.",
    explore: "Farfetch services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Mytheresa",
    href: "/mytheresa-seller-management/",
    body: "Luxury eCommerce — curated designer edit, editorial content, VIP service and international delivery.",
    explore: "Mytheresa services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "SSENSE",
    href: "/ssense-seller-management/",
    body: "Luxury and streetwear — designer assortment, editorial discovery, pricing and seasonal sale strategy.",
    explore: "SSENSE services →",
  },
  {
    icon: "fa-solid fa-recycle",
    name: "Vestiaire Collective",
    href: "/vestiaire-collective-seller-management/",
    body: "Pre-owned luxury resale — authentication, condition grading, pricing and seller performance.",
    explore: "Vestiaire Collective services →",
  },
  {
    icon: "fa-solid fa-certificate",
    name: "The RealReal",
    href: "/the-realreal-seller-management/",
    body: "Authenticated luxury consignment — valuation, condition grading, pricing and sell-through.",
    explore: "The RealReal services →",
  },
  {
    icon: "fa-solid fa-rotate-left",
    name: "ThredUp",
    href: "/thredup-seller-management/",
    body: "Secondhand fashion at scale — clean-out supply, listing quality, pricing and resale demand.",
    explore: "ThredUp services →",
  },
  {
    icon: "fa-solid fa-guitar",
    name: "Reverb",
    href: "/reverb-seller-management/",
    body: "Musical instruments and gear — used and new listings, condition grading, offers and shipping.",
    explore: "Reverb services →",
  },
  {
    icon: "fa-solid fa-record-vinyl",
    name: "Discogs",
    href: "/discogs-seller-management/",
    body: "Music marketplace — catalogue matching, grading, wantlist demand and international shipping.",
    explore: "Discogs services →",
  },
  {
    icon: "fa-solid fa-book-open",
    name: "AbeBooks",
    href: "/abebooks-seller-management/",
    body: "Books marketplace — rare and used inventory, condition description, pricing and fulfilment.",
    explore: "AbeBooks services →",
  },
  {
    icon: "fa-solid fa-landmark",
    name: "1stDibs",
    href: "/1stdibs-seller-management/",
    body: "Luxury design marketplace — antiques, furniture, art and jewellery, provenance and white-glove delivery.",
    explore: "1stDibs services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "Chairish",
    href: "/chairish-seller-management/",
    body: "Vintage and used furniture — curation, condition, pricing, offers and freight delivery.",
    explore: "Chairish services →",
  },
  {
    icon: "fa-solid fa-palette",
    name: "Artsy",
    href: "/artsy-seller-management/",
    body: "Art marketplace — gallery inventory, artist pages, inquiries, offers and insured shipping.",
    explore: "Artsy services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Redbubble",
    href: "/redbubble-seller-management/",
    body: "Print-on-demand art — artist designs across products, search tags, pricing and promotions.",
    explore: "Redbubble services →",
  },
  {
    icon: "fa-solid fa-image",
    name: "Society6",
    href: "/society6-seller-management/",
    body: "Artist-led home and lifestyle — design catalogue, product fit, search and seasonal promotion.",
    explore: "Society6 services →",
  },
  {
    icon: "fa-solid fa-print",
    name: "Zazzle",
    href: "/zazzle-seller-management/",
    body: "Custom print-on-demand — product templates, design tools, search visibility and royalties.",
    explore: "Zazzle services →",
  },
  {
    icon: "fa-solid fa-pen-nib",
    name: "Creative Market",
    href: "/creative-market-seller-management/",
    body: "Digital design assets — fonts, graphics and templates, product pages, licensing and bundles.",
    explore: "Creative Market services →",
  },
  {
    icon: "fa-solid fa-code",
    name: "Envato Market",
    href: "/envato-market-seller-management/",
    body: "Digital assets and themes — item quality, licensing, search ranking, updates and support.",
    explore: "Envato Market services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Digikala",
    href: "/digikala-seller-management/",
    body: "Iran's dominant marketplace — Persian listings, Digikala fulfilment, campaign calendar and payment/delivery economics planned around local constraints.",
    explore: "Digikala services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "HKTVmall",
    href: "/hktvmall-seller-management/",
    body: "Hong Kong's leading online mall — HKTVmall store operations, Cantonese/English listings, promotions and delivery-slot performance.",
    explore: "HKTVmall services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "PChome",
    href: "/pchome-seller-management/",
    body: "Taiwan's PChome 24h marketplace — Traditional Chinese listings, rapid-delivery promises, campaign events and search ranking.",
    explore: "PChome services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Momo",
    href: "/momo-seller-management/",
    body: "Taiwan's momo shopping platform — TV-and-app commerce, Traditional Chinese content, promotions and member-day campaign planning.",
    explore: "Momo services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "ZOZOTOWN",
    href: "/zozotown-seller-management/",
    body: "Japan's fashion destination — brand shop presentation, Japanese sizing/content, fit data and seasonal sale planning.",
    explore: "ZOZOTOWN services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Musinsa",
    href: "/musinsa-seller-management/",
    body: "South Korea's fashion platform — Korean listings, drop and ranking mechanics, brand presentation and seasonal campaign planning.",
    explore: "Musinsa services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "SSG.com",
    href: "/ssg-seller-management/",
    body: "South Korea's SSG.com — Shinsegae/Emart retail marketplace, Korean content, grocery-and-general-merchandise operations and promotions.",
    explore: "SSG.com services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "LotteON",
    href: "/lotteon-seller-management/",
    body: "South Korea's LotteON — Lotte retail marketplace, Korean listings, department-store brand presentation and campaign events.",
    explore: "LotteON services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Snapdeal",
    href: "/snapdeal-seller-management/",
    body: "India's value marketplace — price-led listings, Hindi/English content, COD economics and festive sale planning.",
    explore: "Snapdeal services →",
  },
  {
    icon: "fa-solid fa-gem",
    name: "Tata CLiQ",
    href: "/tata-cliq-seller-management/",
    body: "India's Tata CLiQ — curated fashion, electronics and luxury, brand-store presentation and omnichannel fulfilment.",
    explore: "Tata CLiQ services →",
  },
  {
    icon: "fa-solid fa-baby",
    name: "FirstCry",
    href: "/firstcry-seller-management/",
    body: "India's baby and kids specialist — age-stage catalog structure, parent-focused content and repeat-purchase planning.",
    explore: "FirstCry services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "Pepperfry",
    href: "/pepperfry-seller-management/",
    body: "India's furniture marketplace — room-set merchandising, delivery/installation promises and high-consideration content.",
    explore: "Pepperfry services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Vipshop",
    href: "/vipshop-seller-management/",
    body: "China's flash-sale platform — brand discount events, allocation planning and sell-through timing for Vipshop campaigns.",
    explore: "Vipshop services →",
  },
  {
    icon: "fa-solid fa-tv",
    name: "Suning",
    href: "/suning-seller-management/",
    body: "China's Suning — electronics and appliances retail marketplace, Chinese listings, installation services and promotion events.",
    explore: "Suning services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "Fruugo",
    href: "/fruugo-seller-management/",
    body: "UK-based global marketplace selling into dozens of countries — one feed, localised pricing, translation and cross-border delivery.",
    explore: "Fruugo services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "OnBuy",
    href: "/onbuy-seller-management/",
    body: "UK marketplace — seller operations, buy-box competition, OnBuy advertising and peak-event campaign planning.",
    explore: "OnBuy services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Debenhams",
    href: "/debenhams-seller-management/",
    body: "UK department-store marketplace — fashion, beauty and home brand presentation, promotions and seasonal trading.",
    explore: "Debenhams services →",
  },
  {
    icon: "fa-solid fa-screwdriver-wrench",
    name: "B&Q",
    href: "/bandq-seller-management/",
    body: "UK DIY marketplace — B&Q range extension, project-led content, bulky delivery and seasonal garden/trade peaks.",
    explore: "B&Q services →",
  },
  {
    icon: "fa-solid fa-pills",
    name: "Superdrug",
    href: "/superdrug-seller-management/",
    body: "UK health and beauty marketplace — brand presentation, Health & Beautycard promotions and category campaign planning.",
    explore: "Superdrug services →",
  },
  {
    icon: "fa-solid fa-scale-balanced",
    name: "Check24",
    href: "/check24-seller-management/",
    body: "Germany's comparison and marketplace giant — price comparison visibility, German listings and CHECK24 shopping operations.",
    explore: "Check24 services →",
  },
  {
    icon: "fa-solid fa-microchip",
    name: "Conrad",
    href: "/conrad-seller-management/",
    body: "Germany's electronics marketplace — technical catalog data, B2B/B2C listings and Conrad marketplace operations.",
    explore: "Conrad services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Breuninger",
    href: "/breuninger-seller-management/",
    body: "Germany's premium fashion department store online — brand presentation, German content and seasonal fashion trading.",
    explore: "Breuninger services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Auchan",
    href: "/auchan-seller-management/",
    body: "France's Auchan marketplace — hypermarket range online, French listings, grocery/general-merchandise promotions.",
    explore: "Auchan services →",
  },
  {
    icon: "fa-solid fa-tv",
    name: "Boulanger",
    href: "/boulanger-seller-management/",
    body: "France's Boulanger — electronics and appliances marketplace, French content, services/installation and promotion events.",
    explore: "Boulanger services →",
  },
  {
    icon: "fa-solid fa-plug",
    name: "Darty",
    href: "/darty-seller-management/",
    body: "France's Darty — appliances and electronics marketplace, after-sales service positioning and French campaign planning.",
    explore: "Darty services →",
  },
  {
    icon: "fa-solid fa-shoe-prints",
    name: "Spartoo",
    href: "/spartoo-seller-management/",
    body: "Europe's Spartoo — footwear and fashion marketplace, localised listings and seasonal trading across EU markets.",
    explore: "Spartoo services →",
  },
  {
    icon: "fa-solid fa-microchip",
    name: "PcComponentes",
    href: "/pccomponentes-seller-management/",
    body: "Spain's PcComponentes — tech marketplace, Spanish catalogue content, pricing and promotion events.",
    explore: "PcComponentes services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "CDON",
    href: "/cdon-seller-management/",
    body: "The Nordics' CDON marketplace — local-language listings, VAT handling and Nordic campaign planning.",
    explore: "CDON services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Boozt",
    href: "/boozt-seller-management/",
    body: "Nordic fashion at Boozt — curated brand presentation, localised content and seasonal sell-through.",
    explore: "Boozt services →",
  },
  {
    icon: "fa-solid fa-book-open",
    name: "Empik",
    href: "/empik-seller-management/",
    body: "Poland's Empik marketplace — Polish listings, category expansion and promotion calendar trading.",
    explore: "Empik services →",
  },
  {
    icon: "fa-solid fa-laptop",
    name: "x-kom",
    href: "/x-kom-seller-management/",
    body: "Poland's x-kom — tech retail marketplace, specification-led content and price-led campaigns.",
    explore: "x-kom services →",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    name: "Skroutz",
    href: "/skroutz-seller-management/",
    body: "Greece's Skroutz — comparison-led marketplace, feed quality, Greek listings and price competitiveness.",
    explore: "Skroutz services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Kroger Marketplace",
    href: "/kroger-seller-management/",
    body: "Kroger's US marketplace — curated onboarding, grocery-adjacent range fit and fulfilment standards.",
    explore: "Kroger Marketplace services →",
  },
  {
    icon: "fa-solid fa-tv",
    name: "Best Buy Marketplace",
    href: "/best-buy-seller-management/",
    body: "Best Buy's US marketplace — invite-led tech onboarding, specification content and service standards.",
    explore: "Best Buy Marketplace services →",
  },
  {
    icon: "fa-solid fa-hammer",
    name: "Lowe's Marketplace",
    href: "/lowes-seller-management/",
    body: "Lowe's US marketplace — home-improvement range fit, curated onboarding and fulfilment readiness.",
    explore: "Lowe's Marketplace services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Macy's Marketplace",
    href: "/macys-seller-management/",
    body: "Macy's US marketplace — curated fashion and home onboarding, brand presentation and seasonal events.",
    explore: "Macy's Marketplace services →",
  },
  {
    icon: "fa-solid fa-computer",
    name: "Newegg",
    href: "/newegg-seller-management/",
    body: "Newegg's tech marketplace — application-led onboarding, specification depth and US fulfilment options.",
    explore: "Newegg services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "Casas Bahia",
    href: "/casas-bahia-seller-management/",
    body: "Brazil's Casas Bahia marketplace — Portuguese listings, local tax/entity planning and promotion events.",
    explore: "Casas Bahia services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Submarino",
    href: "/submarino-seller-management/",
    body: "Submarino closed into Americanas in 2024 — migration for former sellers: catalogue, CNPJ, Pix and frete.",
    explore: "Submarino migration →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Ripley",
    href: "/ripley-seller-management/",
    body: "Ripley in Chile and Peru — Spanish listings, local entity setup and department-store trading.",
    explore: "Ripley services →",
  },
  {
    icon: "fa-solid fa-screwdriver-wrench",
    name: "Sodimac",
    href: "/sodimac-seller-management/",
    body: "Sodimac home improvement across Chile, Peru and Colombia — curated categories and local operations.",
    explore: "Sodimac services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Liverpool",
    href: "/liverpool-seller-management/",
    body: "Mexico's Liverpool marketplace — Spanish listings, curated categories and seasonal department-store events.",
    explore: "Liverpool services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Coppel",
    href: "/coppel-seller-management/",
    body: "Mexico's Coppel marketplace — Spanish catalogue, value-led range fit and fulfilment planning.",
    explore: "Coppel services →",
  },
  {
    icon: "fa-solid fa-plug",
    name: "Elektra",
    href: "/elektra-seller-management/",
    body: "Mexico's Elektra marketplace — electronics and appliances, Spanish content and promotion trading.",
    explore: "Elektra services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Superbalist",
    href: "/superbalist-seller-management/",
    body: "South Africa's Superbalist fashion — curated brand presentation and local fulfilment.",
    explore: "Superbalist services →",
  },
  {
    icon: "fa-solid fa-warehouse",
    name: "Makro",
    href: "/makro-seller-management/",
    body: "South Africa's Makro — wholesale/retail marketplace range fit and local operations.",
    explore: "Makro services →",
  },
  {
    icon: "fa-solid fa-baby",
    name: "Mumzworld",
    href: "/mumzworld-seller-management/",
    body: "The Gulf's Mumzworld — mother and baby curation, Arabic/English content and local fulfilment.",
    explore: "Mumzworld services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "AIVI (6thStreet)",
    href: "/6thstreet-seller-management/",
    body: "The Gulf's AIVI, formerly 6thStreet — curated Apparel Group fashion, brand acceptance, Arabic/English listings and seasonal trading.",
    explore: "AIVI services →",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    name: "Tradeling",
    href: "/tradeling-seller-management/",
    body: "Tradeling Gulf B2B wholesale — verified business buyers, bulk pricing and trade operations.",
    explore: "Tradeling services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Tesco Marketplace",
    href: "/tesco-seller-management/",
    body: "The UK's Tesco Marketplace — curated application support, tesco.com catalogue content, Clubcard-audience trading, seller fulfilment and promotions.",
    explore: "Tesco Marketplace services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Nordstrom",
    href: "/nordstrom-seller-management/",
    body: "Nordstrom Marketplace in the US — curated application support, catalog and fit content, Nordy Club audience trading, fulfilment, promotions and returns.",
    explore: "Nordstrom services →",
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    name: "Ulta",
    href: "/ulta-seller-management/",
    body: "Ulta UB Marketplace for beauty brands — curated application, shade and ingredient catalog content, Ultamate Rewards audience, US fulfilment and compliance.",
    explore: "Ulta services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Kohl's",
    href: "/kohls-seller-management/",
    body: "Kohl's Marketplace in the US — curated application support, catalog content for family shoppers, value and promotion planning, seller fulfilment and peak seasons.",
    explore: "Kohl's services →",
  },
  {
    icon: "fa-solid fa-palette",
    name: "Michaels",
    href: "/michaels-seller-management/",
    body: "Michaels Marketplace and MakerPlace — project-led catalog content for craft and maker brands, seasonal crafting peaks, US fulfilment and promotions.",
    explore: "Michaels services →",
  },
  {
    icon: "fa-solid fa-scale-balanced",
    name: "Heureka",
    href: "/heureka-seller-management/",
    body: "Heureka across Czechia, Slovakia and CEE — XML feed quality, price-comparison and marketplace trading, local language, VAT, delivery and CPC economics.",
    explore: "Heureka services →",
  },
  {
    icon: "fa-solid fa-bullhorn",
    name: "Kleinanzeigen",
    href: "/kleinanzeigen-seller-management/",
    body: "Germany's Kleinanzeigen — German-language classified ads, business seller setup, local search visibility, safe payment, messaging and pickup or shipping.",
    explore: "Kleinanzeigen services →",
  },
  {
    icon: "fa-solid fa-bullhorn",
    name: "Marktplaats",
    href: "/marktplaats-seller-management/",
    body: "The Netherlands' Marktplaats — Dutch-language classified ads, business seller setup, local search, Gelijk Oversteken safe payment and messaging.",
    explore: "Marktplaats services →",
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    name: "Douglas",
    href: "/douglas-seller-management/",
    body: "Douglas marketplace for beauty brands — curated partner application, premium catalogue content, EU cosmetics compliance, VAT, EPR and gifting peaks.",
    explore: "Douglas services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Qoo10 Japan",
    href: "/qoo10-seller-management/",
    body: "Qoo10 Japan — Japanese listings, Mega Wari campaigns, coupons, K-beauty and fashion merchandising, cross-border shipping and compliance.",
    explore: "Qoo10 Japan services →",
  },
  {
    icon: "fa-solid fa-shoe-prints",
    name: "Dewu / POIZON",
    href: "/dewu-poizon-seller-management/",
    body: "Dewu and POIZON — authentication-ready sneakers, streetwear and luxury, bid pricing, brand authorization and honest local-entity and cross-border limits.",
    explore: "Dewu / POIZON services →",
  },
  {
    icon: "fa-solid fa-gavel",
    name: "Auction.co.kr",
    href: "/auction-korea-seller-management/",
    body: "Auction.co.kr in Korea — Korean listings, ESM operations alongside Gmarket, coupons, Smile Delivery readiness, local registration and campaign trading.",
    explore: "Auction.co.kr services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Ably",
    href: "/ably-seller-management/",
    body: "Ably for Korean fashion — AI-recommendation discovery, Korean styling content, free-shipping economics, sizing and returns, and seasonal drops.",
    explore: "Ably services →",
  },
  {
    icon: "fa-solid fa-diagram-project",
    name: "ONDC",
    href: "/ondc-seller-management/",
    body: "India's ONDC open network — seller-app selection and onboarding, catalog, logistics, pricing and compliance, honestly not a single marketplace.",
    explore: "ONDC services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "JioMart",
    href: "/jiomart-seller-management/",
    body: "India's JioMart — Reliance retail onboarding, grocery and general-merchandise catalog, pricing, fulfilment and compliance for GST-registered sellers.",
    explore: "JioMart services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Woolworths MarketPlus",
    href: "/woolworths-marketplus-seller-management/",
    body: "Woolworths MarketPlus in Australia — curated application support, catalogue content, GST-ready pricing, seller fulfilment, promotions and compliance.",
    explore: "Woolworths MarketPlus services →",
  },
  {
    icon: "fa-solid fa-hammer",
    name: "Bunnings",
    href: "/bunnings-seller-management/",
    body: "Bunnings marketplace in Australia and New Zealand — curated range applications, DIY catalogue data, safety compliance, bulky delivery and promotions.",
    explore: "Bunnings services →",
  },
  {
    icon: "fa-solid fa-shoe-prints",
    name: "Netshoes",
    href: "/netshoes-seller-management/",
    body: "Netshoes in Brazil — Portuguese sporting-goods catalogue, CNPJ and nota fiscal readiness, Pix-era pricing, sizing, freight and campaigns.",
    explore: "Netshoes services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "MadeiraMadeira",
    href: "/madeiramadeira-seller-management/",
    body: "MadeiraMadeira in Brazil — Portuguese furniture catalogue, CNPJ and nota fiscal readiness, bulky logistics, assembly clarity and campaigns.",
    explore: "MadeiraMadeira services →",
  },
  {
    icon: "fa-solid fa-spa",
    name: "ÇiçekSepeti",
    href: "/ciceksepeti-seller-management/",
    body: "ÇiçekSepeti in Türkiye — Turkish occasion listings, florist and gift catalogue, same-day local delivery discipline, peak planning and margin control.",
    explore: "ÇiçekSepeti services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Pazarama",
    href: "/pazarama-seller-management/",
    body: "Pazarama in Türkiye — Turkish listings, İş Bankası ecosystem shoppers, category fit, instalment-led pricing, cargo discipline and campaign planning.",
    explore: "Pazarama services →",
  },
  {
    icon: "fa-solid fa-bullhorn",
    name: "OpenSooq",
    href: "/opensooq-seller-management/",
    body: "OpenSooq across Jordan and the Gulf — Arabic classified listings, featured ads, enquiry handling, safety and scam prevention, and local demand capture.",
    explore: "OpenSooq services →",
  },
  {
    icon: "fa-solid fa-book",
    name: "Dangdang",
    href: "/dangdang-seller-management/",
    body: "Dangdang in China — Chinese book and media listings, local entity or partner readiness, publisher catalogue discipline, campaigns and compliance.",
    explore: "Dangdang services →",
  },
  {
    icon: "fa-solid fa-recycle",
    name: "Zhuanzhuan",
    href: "/zhuanzhuan-seller-management/",
    body: "Zhuanzhuan in China — local-entity readiness, Chinese listings, inspection and grading discipline, pricing, courier operations and compliance for secondhand sellers.",
    explore: "Zhuanzhuan services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Rakuten Rakuma",
    href: "/rakuma-seller-management/",
    body: "Rakuten Rakuma in Japan — local readiness, Japanese listings, condition honesty, Rakuten-points shoppers, anonymous delivery and C2C limits handled honestly.",
    explore: "Rakuten Rakuma services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Yahoo! Fleamarket Japan",
    href: "/yahoo-fleamarket-japan-seller-management/",
    body: "Yahoo! Fleamarket Japan — local readiness, Japanese listings, PayPay shoppers, coupons, anonymous delivery and honest C2C limits.",
    explore: "Yahoo! Fleamarket Japan services →",
  },
  {
    icon: "fa-solid fa-gavel",
    name: "Yahoo! Auctions Japan",
    href: "/yahoo-auctions-japan-seller-management/",
    body: "Yahoo! Auctions Japan — Japanese entity readiness, auction and fixed-price strategy, condition evidence, ratings and compliance.",
    explore: "Yahoo! Auctions Japan services →",
  },
  {
    icon: "fa-solid fa-palette",
    name: "minne",
    href: "/minne-seller-management/",
    body: "minne for handmade makers in Japan — Japanese listings, maker storytelling, seasonal features, domestic shipping, pricing after commission and repeat buyers.",
    explore: "minne services →",
  },
  {
    icon: "fa-solid fa-scissors",
    name: "Creema",
    href: "/creema-seller-management/",
    body: "Creema for creators in Japan — Japanese handmade listings, editorial feature readiness, custom orders, domestic shipping, pricing and follower growth.",
    explore: "Creema services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "BUYMA",
    href: "/buyma-seller-management/",
    body: "BUYMA for personal shoppers and fashion sellers — authentic sourcing, Japanese listings, size and duty clarity, cross-border shipping, pricing and trust.",
    explore: "BUYMA services →",
  },
  {
    icon: "fa-solid fa-shoe-prints",
    name: "SNKRDUNK",
    href: "/snkrdunk-seller-management/",
    body: "SNKRDUNK for Japan sneaker and streetwear resale — authentication readiness, condition grading, market pricing, size liquidity, shipping and account health.",
    explore: "SNKRDUNK services →",
  },  {
    icon: "fa-solid fa-shirt",
    name: "Zigzag",
    href: "/zigzag-seller-management/",
    body: "Zigzag for Korean women's fashion — Korean-language listings, curation and ranking, seasonal drops, promotions, fulfilment and honest local-entity guidance.",
    explore: "Zigzag services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "Ohouse",
    href: "/ohouse-seller-management/",
    body: "Ohouse (Today's House) in Korea — interior community content, Korean furniture and home listings, delivery and installation, promotions and local-entity guidance.",
    explore: "Ohouse services →",
  },
  {
    icon: "fa-solid fa-recycle",
    name: "Bunjang",
    href: "/bunjang-seller-management/",
    body: "Bunjang for Korean secondhand and resale shops — Korean listings, condition grading, safe payment, pricing and local-entity guidance.",
    explore: "Bunjang services →",
  },
  {
    icon: "fa-solid fa-shoe-prints",
    name: "KREAM",
    href: "/kream-seller-management/",
    body: "KREAM in Korea — authenticated sneaker, streetwear and luxury resale, bid and ask pricing, inspection readiness and Korean operations.",
    explore: "KREAM services →",
  },
  {
    icon: "fa-solid fa-scissors",
    name: "idus",
    href: "/idus-seller-management/",
    body: "idus for Korean handmade and craft brands — maker shop setup, Korean listings, made-to-order operations, gifting campaigns and honest local-market advice.",
    explore: "idus services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Kurly",
    href: "/kurly-seller-management/",
    body: "Kurly for premium food and grocery brands in Korea — MD approval readiness, cold-chain operations, Korean product content, freshness and campaign trading.",
    explore: "Kurly services →",
  },
  {
    icon: "fa-solid fa-palette",
    name: "Pinkoi",
    href: "/pinkoi-seller-management/",
    body: "Pinkoi for design and handmade brands — curated shop application, multilingual listings for Taiwan and Asia, gifting campaigns and cross-border operations.",
    explore: "Pinkoi services →",
  },
  {
    icon: "fa-solid fa-gavel",
    name: "Ruten",
    href: "/ruten-seller-management/",
    body: "Ruten in Taiwan — local entity and Traditional Chinese listings, auctions and fixed-price trading, convenience-store pickup and campaigns.",
    explore: "Ruten services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Zalora",
    href: "/zalora-seller-management/",
    body: "Zalora for approved fashion and beauty brands — curated application support, localised catalogues, sizing and returns, campaigns and fulfilment across Southeast Asia.",
    explore: "Zalora services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Cho Tot",
    href: "/cho-tot-seller-management/",
    body: "Cho Tot classifieds in Vietnam — Vietnamese listings, local pricing, condition photography, featured ads, scam prevention and enquiry handling.",
    explore: "Cho Tot services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Kaidee",
    href: "/kaidee-seller-management/",
    body: "Kaidee classifieds in Thailand — Thai-language listings, local pricing, condition photography, featured ads, scam prevention and enquiry handling.",
    explore: "Kaidee services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "ikman",
    href: "/ikman-seller-management/",
    body: "ikman.lk in Sri Lanka — Sinhala, Tamil and English listings, local pricing, condition photography, featured ads and enquiry handling.",
    explore: "ikman services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Hamrobazar",
    href: "/hamrobazar-seller-management/",
    body: "Hamrobazar in Nepal — classified ad strategy, listing content and photos, featured promotions, buyer inquiry handling and trust building.",
    explore: "Hamrobazar services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Pickaboo",
    href: "/pickaboo-seller-management/",
    body: "Pickaboo in Bangladesh — curated onboarding support, electronics and lifestyle catalogue content, warranty and EMI-ready listings, campaign trading and returns discipline.",
    explore: "Pickaboo services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Kmart Australia",
    href: "/kmart-australia-seller-management/",
    body: "Kmart Australia marketplace — curated seller approval readiness, value-led range and pricing, Australian catalogue content, delivery and returns discipline, and peak-season trading.",
    explore: "Kmart Australia services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Myer",
    href: "/myer-seller-management/",
    body: "Myer Market in Australia — curated brand approval, department-store catalogue and imagery standards, sizing and returns for fashion and beauty, and sale-event trading.",
    explore: "Myer services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "THE ICONIC",
    href: "/the-iconic-seller-management/",
    body: "THE ICONIC for approved fashion, beauty and lifestyle brands in Australia and New Zealand — curated onboarding, fit and sizing content, fast-delivery promises and returns discipline.",
    explore: "THE ICONIC services →",
  },
  {
    icon: "fa-solid fa-gamepad",
    name: "Mighty Ape",
    href: "/mighty-ape-seller-management/",
    body: "Mighty Ape Marketplace in New Zealand — seller approval, gaming, collectibles and lifestyle catalogue content, local pricing, dispatch performance and campaign trading.",
    explore: "Mighty Ape services →",
  },
  {
    icon: "fa-solid fa-warehouse",
    name: "The Warehouse NZ",
    href: "/the-warehouse-nz-seller-management/",
    body: "The Warehouse marketplace in New Zealand — curated seller onboarding, value-led general-merchandise range, local catalogue content, delivery promises and returns handling.",
    explore: "The Warehouse NZ services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "The Range",
    href: "/the-range-seller-management/",
    body: "The Range marketplace in the UK — approved-seller onboarding, home, garden and leisure catalogue content, seasonal peaks, bulky delivery and returns discipline.",
    explore: "The Range services →",
  },
  {
    icon: "fa-solid fa-mountain",
    name: "Mountain Warehouse",
    href: "/mountain-warehouse-seller-management/",
    body: "Mountain Warehouse marketplace for approved outdoor brands — curated application support, technical product content and sizing, seasonal trading and returns management.",
    explore: "Mountain Warehouse services →",
  },
  {
    icon: "fa-solid fa-car",
    name: "Halfords",
    href: "/halfords-seller-management/",
    body: "Halfords marketplace in the UK — approved motoring, cycling and leisure sellers, fitment and compatibility content, safety and compliance checks, and peak-season trading.",
    explore: "Halfords services →",
  },
  {
    icon: "fa-solid fa-gift",
    name: "Not On The High Street",
    href: "/not-on-the-high-street-seller-management/",
    body: "Not On The High Street for UK creative businesses — curated application support, personalised-gift listings and imagery, gifting-peak planning and honest fit advice.",
    explore: "Not On The High Street services →",
  },
  {
    icon: "fa-solid fa-gem",
    name: "Wolf & Badger",
    href: "/wolf-and-badger-seller-management/",
    body: "Wolf & Badger for independent fashion, beauty and home brands — curated application and sustainability-criteria readiness, editorial catalogue content and international fulfilment.",
    explore: "Wolf & Badger services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Secret Sales",
    href: "/secret-sales-seller-management/",
    body: "Secret Sales off-price fashion in the UK — approved-brand onboarding, discount and stock strategy that protects full-price channels, catalogue content and campaign trading.",
    explore: "Secret Sales services →",
  },
  {
    icon: "fa-solid fa-bolt",
    name: "BrandAlley",
    href: "/brandalley-seller-management/",
    body: "BrandAlley flash sales in the UK — curated designer and brand campaigns, off-price stock planning, sale-window content and delivery expectations set honestly.",
    explore: "BrandAlley services →",
  },
  {
    icon: "fa-solid fa-scissors",
    name: "Folksy",
    href: "/folksy-seller-management/",
    body: "Folksy for UK-based makers — handmade shop setup, craft listings and photography, made-to-order operations, gifting campaigns and realistic volume advice.",
    explore: "Folksy services →",
  },
  {
    icon: "fa-solid fa-gem",
    name: "Harvey Nichols",
    href: "/harvey-nichols-seller-management/",
    body: "Harvey Nichols luxury partner readiness — concession and curated-brand application support, luxury catalogue and imagery standards, service levels and returns discipline.",
    explore: "Harvey Nichols services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "GALERIA",
    href: "/galeria-seller-management/",
    body: "GALERIA marketplace in Germany — curated department-store seller approval, German catalogue content, fashion and home range planning, delivery and returns.",
    explore: "GALERIA services →",
  },
  {
    icon: "fa-solid fa-hammer",
    name: "OBI",
    href: "/obi-seller-management/",
    body: "OBI marketplace for DIY and garden brands in Germany — approved-seller onboarding, German project-led content, bulky delivery, seasonal peaks and returns.",
    explore: "OBI services →",
  },
  {
    icon: "fa-solid fa-screwdriver-wrench",
    name: "BAUHAUS",
    href: "/bauhaus-seller-management/",
    body: "BAUHAUS partner range in Germany and Europe — curated supplier readiness, DIY catalogue and technical content, trade and project demand, and logistics planning.",
    explore: "BAUHAUS services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "home24",
    href: "/home24-seller-management/",
    body: "home24 furniture and home marketplace in Europe — partner approval, German catalogue content, room and dimension imagery, bulky delivery and damage-rate control.",
    explore: "home24 services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "XXXLutz",
    href: "/xxxlutz-seller-management/",
    body: "XXXLutz online partner range in Germany, Austria and beyond — curated furniture and home onboarding, German content, bulky logistics and sale-event trading.",
    explore: "XXXLutz services →",
  },
  {
    icon: "fa-solid fa-baby",
    name: "limango",
    href: "/limango-seller-management/",
    body: "limango off-price family and children's fashion in Germany — curated brand campaigns, discount stock planning, German catalogue content and returns discipline.",
    explore: "limango services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "BestSecret",
    href: "/bestsecret-seller-management/",
    body: "BestSecret members-only off-price fashion in Germany and Europe — curated designer and brand campaigns, discount stock planning that protects full-price channels, catalogue content and returns discipline.",
    explore: "BestSecret services →",
  },
  {
    icon: "fa-solid fa-mortar-pestle",
    name: "Redcare Pharmacy",
    href: "/redcare-seller-management/",
    body: "Redcare Pharmacy online pharmacy range in Germany and Europe — regulated health and beauty catalogue compliance, German product content, trust signals and careful claims discipline.",
    explore: "Redcare Pharmacy services →",
  },
  {
    icon: "fa-solid fa-paw",
    name: "Fressnapf",
    href: "/fressnapf-seller-management/",
    body: "Fressnapf pet marketplace in Germany and Europe — approved-seller onboarding, German pet-category content, repeat-purchase ranges, delivery of bulky consumables and returns.",
    explore: "Fressnapf services →",
  },
  {
    icon: "fa-solid fa-paw",
    name: "zooplus",
    href: "/zooplus-seller-management/",
    body: "zooplus pet range across Europe — curated supplier readiness, local-language pet content, subscription and repeat-purchase economics, and multi-country logistics planning.",
    explore: "zooplus services →",
  },
  {
    icon: "fa-solid fa-car",
    name: "AUTODOC",
    href: "/autodoc-seller-management/",
    body: "AUTODOC car parts across Europe — vehicle fitment and compatibility data, OE and reference-number accuracy, local-language catalogue content and returns-rate control.",
    explore: "AUTODOC services →",
  },
  {
    icon: "fa-solid fa-rotate",
    name: "refurbed",
    href: "/refurbed-seller-management/",
    body: "refurbed for professional refurbishers in Europe — device grading and quality standards, catalogue accuracy, warranty and returns discipline, and multi-country growth.",
    explore: "refurbed services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Manor",
    href: "/manor-seller-management/",
    body: "Manor marketplace in Switzerland — curated department-store seller approval, German, French and Italian catalogue content, Swiss delivery, customs and returns planning.",
    explore: "Manor services →",
  },
  {
    icon: "fa-solid fa-gavel",
    name: "ricardo.ch",
    href: "/ricardo-ch-seller-management/",
    body: "ricardo.ch auctions and marketplace in Switzerland — professional seller setup, auction and fixed-price strategy, local-language listings, Swiss payment and delivery discipline.",
    explore: "ricardo.ch services →",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    name: "willhaben",
    href: "/willhaben-seller-management/",
    body: "willhaben classifieds and marketplace in Austria — professional seller presence, German listings and imagery, category visibility, secure payment where eligible and scam screening.",
    explore: "willhaben services →",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    name: "Shpock",
    href: "/shpock-seller-management/",
    body: "Shpock second-hand app in Austria and Germany — realistic volume advice, condition-honest listings, local pickup and shipping discipline, and category pricing.",
    explore: "Shpock services →",
  },
  {
    icon: "fa-solid fa-bolt",
    name: "Veepee",
    href: "/veepee-seller-management/",
    body: "Veepee flash sales in France and Europe — curated brand campaigns, off-price stock and allocation planning, sale-window content and delivery expectations set honestly.",
    explore: "Veepee services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Showroomprivé",
    href: "/showroomprive-seller-management/",
    body: "Showroomprivé private sales in France — curated fashion and home campaigns, discount stock planning, French catalogue content, sell-through timing and returns.",
    explore: "Showroomprivé services →",
  },
  {
    icon: "fa-solid fa-gem",
    name: "Galeries Lafayette",
    href: "/galeries-lafayette-seller-management/",
    body: "Galeries Lafayette partner range in France — curated fashion, beauty and home brand readiness, French luxury catalogue standards, service levels and returns discipline.",
    explore: "Galeries Lafayette services →",
  },
  {
    icon: "fa-solid fa-gem",
    name: "Printemps",
    href: "/printemps-seller-management/",
    body: "Printemps luxury partner readiness in France — concession and curated-brand application support, luxury catalogue and imagery standards, and client-service expectations.",
    explore: "Printemps services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "Maisons du Monde",
    href: "/maisons-du-monde-seller-management/",
    body: "Maisons du Monde home marketplace in France and Europe — partner approval, French furniture and decor content, room and dimension imagery, bulky delivery and damage-rate control.",
    explore: "Maisons du Monde services →",
  },
  {
    icon: "fa-solid fa-book-open",
    name: "Cultura",
    href: "/cultura-seller-management/",
    body: "Cultura marketplace in France — books, culture, creative and leisure ranges, French catalogue content, category fit, seasonal peaks and delivery discipline.",
    explore: "Cultura services →",
  },
  {
    icon: "fa-solid fa-bicycle",
    name: "Alltricks",
    href: "/alltricks-seller-management/",
    body: "Alltricks cycling and outdoor marketplace in France — compatibility and sizing content, French specialist catalogue, seasonal sporting calendar and returns control.",
    explore: "Alltricks services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "Conforama",
    href: "/conforama-seller-management/",
    body: "Conforama furniture and home marketplace in France — partner onboarding, French catalogue content, bulky-goods delivery, sale-event trading and returns.",
    explore: "Conforama services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "E.Leclerc",
    href: "/e-leclerc-seller-management/",
    body: "E.Leclerc online partner range in France — curated supplier readiness, French catalogue content, grocery-adjacent and general-merchandise category fit, and logistics planning.",
    explore: "E.Leclerc services →",
  },
  {
    icon: "fa-solid fa-hammer",
    name: "Bricomarché",
    href: "/bricomarche-seller-management/",
    body: "Bricomarché DIY and garden range in France — project-led French content, technical specifications and compatibility data, bulky delivery and seasonal peaks.",
    explore: "Bricomarché services →",
  },
  {
    icon: "fa-solid fa-gavel",
    name: "Tradera",
    href: "/tradera-seller-management/",
    body: "Tradera auctions and fixed-price sales in Sweden — Swedish listings, collectibles and used goods, condition grading, fees, shipping and scam prevention.",
    explore: "Tradera services →",
  },
  {
    icon: "fa-solid fa-newspaper",
    name: "Blocket",
    href: "/blocket-seller-management/",
    body: "Blocket local classifieds in Sweden — Swedish ads for furniture, cars, electronics and used goods, business eligibility, safe payment and collection logistics.",
    explore: "Blocket services →",
  },
  {
    icon: "fa-solid fa-newspaper",
    name: "FINN.no",
    href: "/finn-no-seller-management/",
    body: "FINN.no Torget classifieds in Norway — Norwegian copy, cars and used goods, NOK pricing, customs and VAT outside the EU, safe payment and logistics.",
    explore: "FINN.no services →",
  },
  {
    icon: "fa-solid fa-newspaper",
    name: "DBA",
    href: "/dba-dk-seller-management/",
    body: "DBA (Den Blå Avis) classifieds in Denmark — Danish ads for furniture, cars, electronics and used goods, business eligibility, safe payment and local logistics.",
    explore: "DBA services →",
  },
  {
    icon: "fa-solid fa-newspaper",
    name: "Tori",
    href: "/tori-seller-management/",
    body: "Tori.fi classifieds in Finland — Finnish ads, used and new goods, local pickup, scam-safe messaging, pricing, consumer law, VAT and DAC7.",
    explore: "Tori services →",
  },
  {
    icon: "fa-solid fa-tags",
    name: "Fyndiq",
    href: "/fyndiq-seller-management/",
    body: "Fyndiq bargain marketplace in Sweden — Swedish listings, deal campaigns, product quality, returns, SEK margins, VAT, EPR, GPSR and DAC7.",
    explore: "Fyndiq services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "MODIVO",
    href: "/modivo-seller-management/",
    body: "MODIVO fashion marketplace in Central and Eastern Europe — brand approval, local languages and currencies, sizing, returns and compliance.",
    explore: "MODIVO services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Erli",
    href: "/erli-seller-management/",
    body: "Erli.pl marketplace in Poland — Polish listings, price competition beyond Allegro, parcel-locker delivery, PLN margins and compliance.",
    explore: "Erli services →",
  },
  {
    icon: "fa-solid fa-laptop",
    name: "CEL.ro",
    href: "/cel-ro-seller-management/",
    body: "CEL.ro marketplace in Romania — Romanian listings in RON, electronics and home catalogue, VAT, EPR, GPSR, warranty, cash-on-delivery and returns.",
    explore: "CEL.ro services →",
  },
  {
    icon: "fa-solid fa-tv",
    name: "Altex",
    href: "/altex-seller-management/",
    body: "Altex partner range in Romania — curated retailer-first route, Romanian electronics catalogue, RON pricing, VAT, EPR, WEEE, warranty and service.",
    explore: "Altex services →",
  },
  {
    icon: "fa-solid fa-newspaper",
    name: "Subito",
    href: "/subito-seller-management/",
    body: "Subito classifieds in Italy — Italian listings, local and shipped sales, professional sellers, scam prevention and honest condition grading.",
    explore: "Subito services →",
  },
  {
    icon: "fa-solid fa-laptop",
    name: "ePRICE",
    href: "/eprice-seller-management/",
    body: "ePRICE marketplace in Italy — Italian electronics and home listings, EUR pricing, VAT, EPR, WEEE, GPSR, warranty, delivery and returns.",
    explore: "ePRICE services →",
  },
  {
    icon: "fa-solid fa-bolt",
    name: "Privalia",
    href: "/privalia-seller-management/",
    body: "Privalia flash-sale fashion in Spain, Italy, Mexico and Brazil — campaign slots, stock commitment, reference-price law, sizing and returns.",
    explore: "Privalia services →",
  },
  {
    icon: "fa-solid fa-gem",
    name: "Bloomingdale's",
    href: "/bloomingdales-seller-management/",
    body: "Bloomingdale's curated luxury marketplace in the US — brand approval, editorial presentation, pricing integrity, fulfilment and returns.",
    explore: "Bloomingdale's services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "JCPenney",
    href: "/jcpenney-seller-management/",
    body: "JCPenney curated US retail marketplace — value-minded family brands, coupons and sale pricing, sizing, home and apparel ranges, fulfilment and returns.",
    explore: "JCPenney services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "UO MRKT",
    href: "/uo-mrkt-seller-management/",
    body: "UO MRKT, Urban Outfitters' invite-only marketplace — vintage and independent sellers, one-of-one listings, condition, authenticity, shipping and returns.",
    explore: "UO MRKT services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Belk",
    href: "/belk-seller-management/",
    body: "Belk department-store marketplace in the US — apparel, shoes, beauty and home brands, curated fit, US sizing, drop-ship service, promotions and returns.",
    explore: "Belk services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "Bed Bath & Beyond",
    href: "/bed-bath-and-beyond-seller-management/",
    body: "Bed Bath & Beyond supplier and drop-ship home retail — the Overstock-era online brand, supplier-first routes, home catalogue, freight and returns.",
    explore: "Bed Bath & Beyond services →",
  },
  {
    icon: "fa-solid fa-couch",
    name: "AptDeco",
    href: "/aptdeco-seller-management/",
    body: "AptDeco second-hand furniture in the US — condition-honest listings, realistic resale pricing, local delivery and pickup, and buyer messages.",
    explore: "AptDeco services →",
  },
  {
    icon: "fa-solid fa-users",
    name: "VarageSale",
    href: "/varagesale-seller-management/",
    body: "VarageSale local community marketplace in Canada and the US — verified-member groups, local listings, pickup discipline and honest condition grading.",
    explore: "VarageSale services →",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    name: "Swappa",
    href: "/swappa-seller-management/",
    body: "Swappa used tech in the US — phones, tablets and laptops with IMEI checks, strict condition grading, no broken devices, pricing and shipping.",
    explore: "Swappa services →",
  },
  {
    icon: "fa-solid fa-layer-group",
    name: "TCGplayer",
    href: "/tcgplayer-seller-management/",
    body: "TCGplayer trading cards — Magic, Pokémon and Yu-Gi-Oh! inventory, condition grading, pricing tools, Direct eligibility and order operations.",
    explore: "TCGplayer services →",
  },
  {
    icon: "fa-solid fa-video",
    name: "Fanatics Live",
    href: "/fanatics-live-seller-management/",
    body: "Fanatics Live live shopping for sports cards and collectibles — livestream breaks and auctions, seller approval, fulfilment and audience building.",
    explore: "Fanatics Live services →",
  },
  {
    icon: "fa-solid fa-leaf",
    name: "Palmstreet",
    href: "/palmstreet-seller-management/",
    body: "Palmstreet live shopping in the US, rooted in rare plants — livestream selling, plant and hobby listings, packing fragile stock and shipping.",
    explore: "Palmstreet services →",
  },
  {
    icon: "fa-solid fa-comments",
    name: "CommentSold",
    href: "/commentsold-seller-management/",
    body: "CommentSold live and social selling for retailers — live sales, comment-to-cart checkout, shopping apps, inventory and fulfilment operations.",
    explore: "CommentSold services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Enjoei",
    href: "/enjoei-seller-management/",
    body: "Enjoei second-hand fashion in Brazil — Portuguese listings, condition and authenticity, BRL pricing, shipping labels and buyer trust.",
    explore: "Enjoei services →",
  },
  {
    icon: "fa-solid fa-gamepad",
    name: "KaBuM!",
    href: "/kabum-seller-management/",
    body: "KaBuM! tech and gaming retail in Brazil — hardware and gaming catalogue, Portuguese content, BRL pricing, instalments and delivery discipline.",
    explore: "KaBuM! services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Claroshop",
    href: "/claroshop-seller-management/",
    body: "Claroshop marketplace in Mexico, from the Claro group — Spanish listings, MXN pricing, catalogue quality, fulfilment and returns.",
    explore: "Claroshop services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "Paris.cl",
    href: "/paris-cl-seller-management/",
    body: "Paris.cl, Cencosud's department-store marketplace in Chile — Spanish catalogue, CLP pricing, curated retail fit, delivery and returns.",
    explore: "Paris.cl services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Éxito",
    href: "/exito-seller-management/",
    body: "Éxito marketplace in Colombia — Grupo Éxito retail reach, Spanish listings, COP pricing, grocery and general-merchandise ranges, fulfilment.",
    explore: "Éxito services →",
  },
  {
    icon: "fa-solid fa-motorcycle",
    name: "iFood",
    href: "/ifood-seller-management/",
    body: "iFood delivery in Brazil — restaurants, grocery and pharmacy, Portuguese menus and catalogue, local ranking, promotions and delivery operations.",
    explore: "iFood services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Rappi",
    href: "/rappi-seller-management/",
    body: "Rappi delivery super-app across Latin America — restaurants, grocery and retail, local-language catalogue, promotions and store operations by country.",
    explore: "Rappi services →",
  },
  {
    icon: "fa-solid fa-tv",
    name: "Best Buy Canada",
    href: "/best-buy-canada-seller-management/",
    body: "Best Buy Canada Marketplace — approved electronics and home sellers, CAD pricing, English and French content, warranty, delivery and returns.",
    explore: "Best Buy Canada services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Complex Shop",
    href: "/complex-shop-seller-management/",
    body: "Complex Shop streetwear and sneakers in the US — curated drops, brand fit, launch calendars, sell-through and fulfilment operations.",
    explore: "Complex Shop services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Spreadshop",
    href: "/spreadshop-seller-management/",
    body: "Spreadshop print-on-demand merch — shop setup, design ranges, product and pricing strategy, promotion and creator merch operations.",
    explore: "Spreadshop services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "TeePublic",
    href: "/teepublic-seller-management/",
    body: "TeePublic print-on-demand designs — artwork compliance, tags and search, design volume, pricing and portfolio growth.",
    explore: "TeePublic services →",
  },
  {
    icon: "fa-solid fa-gamepad",
    name: "Steam",
    href: "/steam-seller-management/",
    body: "Steam PC games — Steam Direct, store pages and capsules, wishlists, festivals, pricing, reviews and launch operations.",
    explore: "Steam services →",
  },
  {
    icon: "fa-solid fa-gamepad",
    name: "Epic Games Store",
    href: "/epic-games-store-seller-management/",
    body: "Epic Games Store self-publishing — store pages, ratings and review, pricing, promotions, free-game and launch strategy.",
    explore: "Epic Games Store services →",
  },
  {
    icon: "fa-solid fa-gamepad",
    name: "itch.io",
    href: "/itch-io-seller-management/",
    body: "itch.io indie games and assets — page design, pricing and bundles, game jams, community and direct-to-player sales.",
    explore: "itch.io services →",
  },
  {
    icon: "fa-solid fa-cubes",
    name: "Roblox",
    href: "/roblox-seller-management/",
    body: "Roblox experiences and UGC — discovery, monetisation, avatar items, safety and moderation, analytics and live operations.",
    explore: "Roblox services →",
  },
  {
    icon: "fa-solid fa-cubes",
    name: "Minecraft Marketplace",
    href: "/minecraft-marketplace-seller-management/",
    body: "Minecraft Marketplace for approved partners — content pipelines, certification, Minecoin pricing, placement and updates.",
    explore: "Minecraft Marketplace services →",
  },
  {
    icon: "fa-solid fa-cube",
    name: "Fab",
    href: "/fab-seller-management/",
    body: "Fab, Epic's digital asset marketplace — Unreal and 3D assets, listing quality, licensing, pricing and sales events.",
    explore: "Fab services →",
  },
  {
    icon: "fa-solid fa-cube",
    name: "Unity Asset Store",
    href: "/unity-asset-store-seller-management/",
    body: "Unity Asset Store publishers — asset submission and review, documentation, support, pricing, sales and version updates.",
    explore: "Unity Asset Store services →",
  },
  {
    icon: "fa-solid fa-cube",
    name: "CGTrader",
    href: "/cgtrader-seller-management/",
    body: "CGTrader 3D models — catalogue quality, formats and previews, licensing, pricing, royalties and buyer support.",
    explore: "CGTrader services →",
  },
  {
    icon: "fa-solid fa-cube",
    name: "TurboSquid",
    href: "/turbosquid-seller-management/",
    body: "TurboSquid professional 3D models — CheckMate standards, editorial licensing, catalogue accuracy, pricing and royalties.",
    explore: "TurboSquid services →",
  },
  {
    icon: "fa-solid fa-cube",
    name: "Superhive",
    href: "/superhive-seller-management/",
    body: "Superhive Blender addons and assets — product pages, documentation, compatibility updates, pricing and creator support.",
    explore: "Superhive services →",
  },
  {
    icon: "fa-solid fa-box",
    name: "PttAVM",
    href: "/pttavm-seller-management/",
    body: "PttAVM, Turkey's postal marketplace — Turkish listings, TRY pricing, PTT delivery, campaigns, returns and seller operations.",
    explore: "PttAVM services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Dolap",
    href: "/dolap-seller-management/",
    body: "Dolap secondhand fashion in Turkey — Turkish listings, condition and authenticity, TRY pricing, shipping and buyer trust.",
    explore: "Dolap services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "Letgo Turkey",
    href: "/letgo-turkey-seller-management/",
    body: "Letgo Turkey local classifieds and secondhand goods — Turkish listings, condition honesty, safe meetups and cargo, and scam prevention.",
    explore: "Letgo Turkey services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "Divar",
    href: "/divar-seller-management/",
    body: "Divar Persian classifieds for local Iranian entities only — listings and scam prevention, with sanctions and payment restrictions stated first.",
    explore: "Divar services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "Sheypoor",
    href: "/sheypoor-seller-management/",
    body: "Sheypoor Persian classifieds for local Iranian entities only — smaller reach than Divar, with sanctions and banking restrictions stated first.",
    explore: "Sheypoor services →",
  },
  {
    icon: "fa-solid fa-basket-shopping",
    name: "Basalam",
    href: "/basalam-seller-management/",
    body: "Basalam for local Iranian producers only — Persian listings for regional food and handmade goods, with sanctions and payment restrictions first.",
    explore: "Basalam services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "Yad2",
    href: "/yad2-seller-management/",
    body: "Yad2 Israeli classifieds — Hebrew listings for vehicles, property and secondhand goods, business rules and scam prevention.",
    explore: "Yad2 services →",
  },
  {
    icon: "fa-solid fa-plug",
    name: "B.TECH",
    href: "/btech-seller-management/",
    body: "B.TECH Egypt electronics and appliances — curated approval, Arabic listings, EGP pricing, warranty, cash on delivery and bulky delivery.",
    explore: "B.TECH services →",
  },
  {
    icon: "fa-solid fa-rotate",
    name: "Cartlow",
    href: "/cartlow-seller-management/",
    body: "Cartlow refurbished electronics in the UAE and Gulf — honest grading, warranty, battery and IMEI checks, VAT and counterfeit risk.",
    explore: "Cartlow services →",
  },
  {
    icon: "fa-solid fa-plug",
    name: "eXtra",
    href: "/extra-saudi-seller-management/",
    body: "eXtra Saudi Arabia — retailer-first curated route, Arabic listings, SAR pricing, VAT, SASO and SABER compliance and installation.",
    explore: "eXtra services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "Avito.ma",
    href: "/avito-ma-seller-management/",
    body: "Avito.ma Morocco, distinct from Russia's Avito — French, Arabic and Darija listings, cash on delivery, meetup safety and business rules.",
    explore: "Avito.ma services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "Tayara",
    href: "/tayara-seller-management/",
    body: "Tayara Tunisia classifieds — French and Arabic listings, small-market C2C, cash and meetups, payment limits and scam prevention.",
    explore: "Tayara services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "Ouedkniss",
    href: "/ouedkniss-seller-management/",
    body: "Ouedkniss Algeria classifieds — French and Arabic listings, cash on delivery, wilaya delivery, import and payment restrictions.",
    explore: "Ouedkniss services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "PigiaMe",
    href: "/pigiame-seller-management/",
    body: "PigiaMe Kenya classifieds — English and Swahili listings, M-Pesa discipline, meetup safety and the local C2C ceiling.",
    explore: "PigiaMe services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Afrikrea",
    href: "/afrikrea-seller-management/",
    body: "Afrikrea made-in-Africa fashion and design — curated listings, sizing, lead times, cross-border shipping, duties and print authenticity.",
    explore: "Afrikrea services →",
  },
  {
    icon: "fa-solid fa-hand",
    name: "Livemaster",
    href: "/livemaster-seller-management/",
    body: "Livemaster handmade in Russia — Russian listings and maker capacity, with sanctions, payment and shipping restrictions and lawful planning only.",
    explore: "Livemaster services →",
  },
  {
    icon: "fa-solid fa-seedling",
    name: "Flowwow",
    href: "/flowwow-seller-management/",
    body: "Flowwow florists and gift shops — same-day delivery radius, freshness, perishable stock, peak dates and honest shop economics.",
    explore: "Flowwow services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "Kufar",
    href: "/kufar-seller-management/",
    body: "Kufar Belarus classifieds — Russian and Belarusian listings, local C2C, sanctions and payment restrictions and scam prevention.",
    explore: "Kufar services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "999.md",
    href: "/999-md-seller-management/",
    body: "999.md Moldova — Romanian and Russian listings, Chișinău-first classifieds, honest condition and small-market economics.",
    explore: "999.md services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "List.am",
    href: "/list-am-seller-management/",
    body: "List.am Armenia — Armenian and Russian listings, Yerevan-first classifieds, dram pricing, safe handover and scam prevention.",
    explore: "List.am services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "Tap.az",
    href: "/tap-az-seller-management/",
    body: "Tap.az Azerbaijan — Azerbaijani and Russian listings, Baku-first classifieds, manat pricing and realistic scale.",
    explore: "Tap.az services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Extra.ge",
    href: "/extra-ge-seller-management/",
    body: "Extra.ge Georgia — Georgian listings, curated onboarding to verify, lari pricing and tax, Tbilisi delivery and returns.",
    explore: "Extra.ge services →",
  },
  {
    icon: "fa-solid fa-location-dot",
    name: "Lalafo",
    href: "/lalafo-seller-management/",
    body: "Lalafo Kyrgyzstan and CIS classifieds — Russian and Kyrgyz listings in som, scam prevention, safe meetups and an honest C2C ceiling, with no escrow assumed.",
    explore: "Lalafo services →",
  },
  {
    icon: "fa-solid fa-screwdriver-wrench",
    name: "Epicentr",
    href: "/epicentr-seller-management/",
    body: "Epicentr Ukraine DIY and home — Ukrainian listings in hryvnia, bulky-goods logistics and honest wartime safety, power and delivery limits.",
    explore: "Epicentr services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Shafa.ua",
    href: "/shafa-ua-seller-management/",
    body: "Shafa.ua Ukrainian fashion resale — Ukrainian listings in hryvnia, sizing and condition discipline, parcel and COD routines, and honest wartime limits.",
    explore: "Shafa.ua services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Kasta",
    href: "/kasta-seller-management/",
    body: "Kasta.ua Ukrainian fashion — Ukrainian listings in hryvnia, sizing and returns, parcel delivery and honest wartime operating limits.",
    explore: "Kasta services →",
  },
];

const b2bMarketplaces: PlatformCard[] = [
  {
    icon: "fa-solid fa-industry",
    name: "Alibaba.com",
    href: "/alibaba-b2b-agency/",
    body: "Supplier profile and storefront management, wholesale catalog optimization, Alibaba search visibility, keyword advertising, RFQ and inquiry handling, and international buyer strategy for manufacturers and wholesalers.",
    explore: "Alibaba.com B2B services →",
  },
  {
    icon: "fa-solid fa-warehouse",
    name: "1688",
    href: "/1688-b2b-agency/",
    body: "The domestic Chinese wholesale marketplace. Supplier storefront, tiered pricing, Wangxiaobao advertising and Wangwang inquiry handling.",
    explore: "1688 B2B services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "Made-in-China.com",
    href: "/made-in-china-b2b-agency/",
    body: "Export manufacturers. Showroom and Audited Supplier management, catalog depth, RFQ handling and international buyer acquisition.",
    explore: "Made-in-China.com B2B services →",
  },
  {
    icon: "fa-solid fa-boxes-packing",
    name: "DHgate",
    href: "/dhgate-b2b-agency/",
    body: "Small-lot wholesale and cross-border dropshipping. Lot and tier pricing, sponsored ads, disputes and fulfilment strategy.",
    explore: "DHgate B2B services →",
  },
  {
    icon: "fa-solid fa-boxes-packing",
    name: "Faire",
    href: "/faire-wholesale-management/",
    body: "North American and European wholesale marketplace — brand storefront, retailer acquisition, Faire Direct, promotions and reorder economics.",
    explore: "Faire wholesale services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Ankorstore",
    href: "/ankorstore-wholesale-management/",
    body: "European B2B wholesale marketplace — brand storefront, retailer matching, minimum-order strategy and cross-border wholesale growth.",
    explore: "Ankorstore wholesale services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "IndiaMART",
    href: "/indiamart-b2b-agency/",
    body: "India's largest B2B marketplace — supplier profile and catalog, buy-lead and inquiry handling, and domestic and export buyer acquisition.",
    explore: "IndiaMART B2B services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "Global Sources",
    href: "/global-sources-b2b-agency/",
    body: "China and Hong Kong B2B sourcing platform — supplier storefront, verified catalog, inquiry handling and international buyer acquisition.",
    explore: "Global Sources B2B services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "Europages",
    href: "/europages-b2b-agency/",
    body: "European B2B directory and lead platform — multilingual company profile, catalog visibility and inquiry generation across EU markets.",
    explore: "Europages B2B services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "TradeIndia",
    href: "/tradeindia-b2b-agency/",
    body: "India B2B lead-generation directory — membership tiers, catalog and keyword visibility, enquiry quality and response-speed systems.",
    explore: "TradeIndia services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "EC21",
    href: "/ec21-b2b-agency/",
    body: "Korea-based global B2B platform — supplier storefront, product catalogues and inquiry generation, not checkout orders.",
    explore: "EC21 services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "Thomasnet",
    href: "/thomasnet-b2b-agency/",
    body: "North American industrial sourcing directory — supplier profile, catalog and category visibility for engineers and procurement teams, RFQ handling and advertising.",
    explore: "Thomasnet B2B services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "TradeWheel",
    href: "/tradewheel-b2b-agency/",
    body: "Global B2B trade platform — storefront, product listings, buying-lead targeting and inquiry qualification for manufacturers and exporters.",
    explore: "TradeWheel B2B services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "ExportHub",
    href: "/exporthub-b2b-agency/",
    body: "Export lead platform — supplier storefront, product catalogue, buyer-lead generation and membership strategy for manufacturers and exporters.",
    explore: "ExportHub B2B services →",
  },
  {
    icon: "fa-solid fa-circle-check",
    name: "Go4WorldBusiness",
    href: "/go4worldbusiness-b2b-agency/",
    body: "Verified buy-lead platform — supplier profile, matched requirements, lead qualification and premium membership economics.",
    explore: "Go4WorldBusiness B2B services →",
  },
  {
    icon: "fa-solid fa-map-location-dot",
    name: "wlw",
    href: "/wlw-b2b-agency/",
    body: "Wer liefert was — DACH supplier search. German company profile, product groups, category visibility and inquiry handling for Germany, Austria and Switzerland.",
    explore: "wlw B2B services →",
  },
  {
    icon: "fa-solid fa-sitemap",
    name: "Kompass",
    href: "/kompass-b2b-agency/",
    body: "Global company directory — classification accuracy, company profile, Booster visibility and inquiry generation across country sites.",
    explore: "Kompass B2B services →",
  },
  {
    icon: "fa-solid fa-gears",
    name: "Xometry",
    href: "/xometry-b2b-agency/",
    body: "On-demand manufacturing marketplace — partner capability profile, job matching, quality and delivery performance for CNC, additive and sheet-metal partners.",
    explore: "Xometry B2B services →",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    name: "Qogita",
    href: "/qogita-b2b-agency/",
    body: "European wholesale marketplace — catalogue and pricing, retailer acquisition, compliance and reorder growth, strongest in health and beauty.",
    explore: "Qogita B2B services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "RangeMe",
    href: "/rangeme-b2b-agency/",
    body: "Retail buyer discovery by ECRM — brand page, wholesale pricing proof, sample requests and retail listing growth for consumer brands.",
    explore: "RangeMe B2B services →",
  },  {
    icon: "fa-solid fa-store",
    name: "Udaan",
    href: "/udaan-b2b-agency/",
    body: "Udaan for Indian brands and distributors — B2B catalogue and case-pack pricing, GST-ready onboarding, kirana and retailer demand, credit-aware trading and collections discipline.",
    explore: "Udaan B2B services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "Moglix",
    href: "/moglix-b2b-agency/",
    body: "Moglix for Indian industrial suppliers — MRO catalogue and specification listings, GST-ready onboarding, OEM authorisation, enterprise procurement and SLA discipline.",
    explore: "Moglix B2B services →",
  },
  {
    icon: "fa-solid fa-landmark",
    name: "GeM India",
    href: "/gem-india-b2b-agency/",
    body: "GeM, India's Government e-Marketplace — seller registration, catalog and brand approval, bid and reverse-auction support, compliance and order operations, with no tender guarantees.",
    explore: "GeM India B2B services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "FashionGo",
    href: "/fashiongo-b2b-agency/",
    body: "FashionGo wholesale fashion in the US — brands and Los Angeles fashion vendors selling to boutiques, linesheets, minimums, reorders and retailer acquisition.",
    explore: "FashionGo B2B services →",
  },
  {
    icon: "fa-solid fa-bag-shopping",
    name: "JOOR",
    href: "/joor-b2b-agency/",
    body: "JOOR wholesale platform for fashion brands and retailers — digital linesheets, showroom presentation, orders, terms and retailer relationships.",
    explore: "JOOR B2B services →",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    name: "NuORDER",
    href: "/nuorder-b2b-agency/",
    body: "NuORDER B2B commerce by Lightspeed — wholesale catalogues, linesheets, pre-orders and reorders, retailer onboarding and order operations.",
    explore: "NuORDER B2B services →",
  },
  {
    icon: "fa-solid fa-warehouse",
    name: "Mable",
    href: "/mable-b2b-agency/",
    body: "Mable wholesale marketplace in Australia — brands and suppliers selling to independent retailers, case pricing, minimums, fulfilment and reorders.",
    explore: "Mable B2B services →",
  },
  {
    icon: "fa-solid fa-store",
    name: "Airgoods",
    href: "/airgoods-b2b-agency/",
    body: "Airgoods wholesale for independent retailers in the US, strongest in food and beverage — brand storefront, case pricing, samples and reorder growth.",
    explore: "Airgoods B2B services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "ExportersIndia",
    href: "/exportersindia-b2b-agency/",
    body: "ExportersIndia for Indian manufacturers and exporters — verified supplier profiles, export product listings, buy-lead triage and enquiry management, as directory leads, not guaranteed orders.",
    explore: "ExportersIndia B2B services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "Fibre2Fashion",
    href: "/fibre2fashion-b2b-agency/",
    body: "Fibre2Fashion textile and apparel B2B — supplier profiles, fabric and garment listings, sampling and trade-lead management, not guaranteed orders.",
    explore: "Fibre2Fashion B2B services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "HKTDC Sourcing",
    href: "/hktdc-b2b-agency/",
    body: "HKTDC Sourcing Hong Kong — supplier profiles, product catalogues and enquiry management linked to Hong Kong trade fairs, as trade promotion, not guaranteed orders.",
    explore: "HKTDC Sourcing B2B services →",
  },
  {
    icon: "fa-solid fa-globe",
    name: "Taiwantrade",
    href: "/taiwantrade-b2b-agency/",
    body: "Taiwantrade, the TAITRA portal — Taiwan supplier profiles, product catalogues and enquiry management, as trade promotion and leads, not guaranteed orders.",
    explore: "Taiwantrade B2B services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "DirectIndustry",
    href: "/directindustry-b2b-agency/",
    body: "DirectIndustry industrial listings — product catalogues, technical data, datasheets and quote-request management for manufacturers, as lead generation, not guaranteed orders.",
    explore: "DirectIndustry B2B services →",
  },
  {
    icon: "fa-solid fa-warehouse",
    name: "Sary",
    href: "/sary-b2b-agency/",
    body: "Sary Saudi B2B wholesale — FMCG catalogue, case pricing, delivery coverage and retailer operations, with local entity and eligibility first.",
    explore: "Sary B2B services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "Fictiv",
    href: "/fictiv-b2b-agency/",
    body: "Fictiv manufacturing partners — capability profile, capacity, quality systems, quoting discipline and job delivery, with acceptance and orders never promised.",
    explore: "Fictiv B2B services →",
  },
  {
    icon: "fa-solid fa-industry",
    name: "Hubs",
    href: "/hubs-b2b-agency/",
    body: "Hubs, the Protolabs Network — manufacturing partner readiness, capability, quality, quoting and delivery in a vetted network, with acceptance never promised.",
    explore: "Hubs B2B services →",
  },
  {
    icon: "fa-solid fa-shirt",
    name: "OrangeShine",
    href: "/orangeshine-b2b-agency/",
    body: "OrangeShine Los Angeles wholesale fashion — catalogue, pack pricing, MOQs, buyer verification, credit terms and reorder operations for apparel vendors.",
    explore: "OrangeShine B2B services →",
  },
];

type WorkGroup = { icon: string; title: string; items: string[] };

const workGroups: WorkGroup[] = [
  {
    icon: "fa-solid fa-gears",
    title: "Management & Operations",
    items: [
      "Day-to-day account and store operations",
      "Catalog, pricing and promotion management",
      "Account health and performance monitoring",
    ],
  },
  {
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Search & Visibility",
    items: [
      "Platform-specific keyword research",
      "Listing, attribute and content optimization",
      "Organic ranking and competitor tracking",
    ],
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Advertising & Paid Growth",
    items: [
      "Campaign structure by product and margin band",
      "Bid, budget and search-term management",
      "Measured on contribution, not on ROAS alone",
    ],
  },
  {
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    items: [
      "Product imagery and specification graphics",
      "Enhanced and campaign content",
      "Storefront and brand presentation",
    ],
  },
];

const flowSteps = [
  "Channel strategy",
  "Catalog plan",
  "Pricing & margin",
  "Stock allocation",
  "Channel execution",
  "One P&L",
];

const detailGroups: WorkGroup[] = [
  {
    icon: "fa-solid fa-diagram-project",
    title: "Channel Strategy",
    items: [
      "Which channels earn their place, and which are a distraction at your size",
      "Role of each channel — acquisition, volume, margin or market entry",
      "Sequencing, so you add a channel when the last one is actually working",
    ],
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "One Catalog Plan",
    items: [
      "Master catalog with per-channel variants rather than four separate catalogs",
      "SKU selection by channel — not everything belongs everywhere",
      "Content and imagery produced once and adapted, not rebuilt per platform",
    ],
  },
  {
    icon: "fa-solid fa-scale-balanced",
    title: "Pricing & Margin",
    items: [
      "Price positioning that does not have your channels undercutting each other",
      "Commission, fulfilment and advertising cost modelled per channel",
      "Contribution compared like for like across own store and marketplaces",
    ],
  },
  {
    icon: "fa-solid fa-chart-column",
    title: "One Set of Numbers",
    items: [
      "Channel-level contribution rather than four platform dashboards",
      "Stock allocation decisions made against forecast, not against panic",
      "Reporting your finance team can reconcile without a spreadsheet rebuild",
    ],
  },
];

const fitRows: { goal: string; fit: string }[] = [
  {
    goal: "Launch your first online store",
    fit: "Shopify for speed and simplicity, WooCommerce if you already run WordPress.",
  },
  {
    goal: "Own a complex or B2B catalog",
    fit: "Adobe Commerce (Magento) or BigCommerce, depending on team and budget.",
  },
  {
    goal: "Reach the largest consumer audience",
    fit: "Amazon first, then Walmart in the US and eBay for breadth and secondhand demand.",
  },
  {
    goal: "Sell handmade, vintage or design-led",
    fit: "Etsy, with the shop branding and creative work that platform actually rewards.",
  },
  {
    goal: "Sell through creators and short video",
    fit: "TikTok Shop, run as a creator and affiliate channel rather than a listing channel.",
  },
  {
    goal: "Enter South or Southeast Asia",
    fit: "Daraz for South Asia; Shopee and Lazada across Southeast Asia.",
  },
  {
    goal: "Enter the Gulf or Africa",
    fit: "noon for KSA, the UAE and Egypt; Jumia across Nigeria, Kenya and West Africa.",
  },
  {
    goal: "Sell wholesale to businesses",
    fit: "Alibaba.com, run as a lead and RFQ pipeline rather than a storefront.",
  },
];

const whyUs = [
  {
    icon: "fa-solid fa-store",
    title: "Platform Specialists, Not Generalists",
    body: "The person running your Shopee campaigns is not the person learning Shopee this quarter.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "One Strategy Across Channels",
    body: "Catalog, pricing and stock planned together so your channels stop competing with each other.",
  },
  {
    icon: "fa-solid fa-gears",
    title: "Management and Marketing Together",
    body: "Operations and growth under one team, because on most platforms the two are the same job.",
  },
  {
    icon: "fa-solid fa-calculator",
    title: "We Model Contribution",
    body: "Commission, fulfilment, advertising, returns and promotion cost priced in before we call something profitable.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    body: "Search terms, product-level conversion and platform data drive decisions rather than category folklore.",
  },
  {
    icon: "fa-solid fa-arrows-up-to-line",
    title: "Scalable Support",
    body: "Add a channel or a market without rebuilding your team or your reporting.",
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Reporting",
    body: "One set of numbers per channel, reconcilable against your accounts — not four platform dashboards.",
  },
  {
    icon: "fa-solid fa-key",
    title: "You Own Every Account",
    body: "We work under our own permissions inside your accounts. If we part ways, everything stays with you.",
  },
];

const PLATFORM_CARD_TOTAL =
  storePlatforms.length + globalMarketplaces.length + regionalMarketplaces.length + b2bMarketplaces.length;

function PlatformCards({ cards, category }: { cards: PlatformCard[]; category: string }) {
  return (
    <>
      {cards.map((c) => (
        <article className="plt-card" key={c.name} data-platform-card data-platform-category={category} data-platform-name={c.name.toLowerCase()}>
          <div className="plt-card-head">
            <span className="plt-tile plt-tile-blue">
              <i className={c.icon} aria-hidden="true" />
            </span>
            <h3>
              <Link href={c.href}>{c.name}</Link>
            </h3>
          </div>
          <p>{c.body}</p>
          <p className="plt-explore">
            <Link href={c.href}>{c.explore}</Link>
          </p>
        </article>
      ))}
    </>
  );
}

export default function PlatformsPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero plt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-screwdriver-wrench">Platforms &amp; Marketplaces</Pill>
              <h1>eCommerce Platforms and Marketplaces We Work With</h1>
              <p className="lead">
                Four hundred and eighty-four platforms, each with a dedicated team and a page explaining exactly
                how we work on it — seventy-six store platforms, three hundred and seventy-one consumer marketplaces and thirty-seven
                B2B wholesale marketplaces, managed under one strategy rather than as separate
                silos.
              </p>
              <ul className="check-list">
                {trustBadges.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="btn-row plt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a channel
                  audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="plt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/platforms-hero.webp"
                  alt="Team working together on laptops around a table"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="plt-hero-stats">
                {heroStats.map((s) => (
                  <div className="plt-hero-stat" key={s.label}>
                    <span className="plt-hero-stat-icon">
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
          <PlatformsHubFilter total={PLATFORM_CARD_TOTAL} />
        </div>
      </section>

      {/* 2. Store platforms */}
      <section className="section section-soft plt-page" data-platform-section>
        <div className="container">
          <div className="plt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Own Store
            </Pill>
            <h2>Store platforms</h2>
            <p className="lead">
              Your own store is the only channel where you own the customer relationship, the
              data and the margin structure. These are the seventy-six platforms we manage end to end —
              store operations, marketing, SEO, paid media, CRO, retention and development. If
              the choice is still open, our comparison of{" "}
              <Link href="/guides/comparisons/best-ecommerce-platform-for-seo/">
                the best eCommerce platform for SEO
              </Link>{" "}
              sets six of them against the technical decisions that determine organic performance.
            </p>
          </div>
          <div className="plt-store-grid">
            <PlatformCards cards={storePlatforms} category="store" />
          </div>
          <p className="plt-closing">
            Every store platform page links through to the specialist service behind it —{" "}
            <Link href="/ecommerce-management/">management</Link>,{" "}
            <Link href="/ecommerce-marketing/">marketing</Link>,{" "}
            <Link href="/ecommerce-seo/">SEO</Link>,{" "}
            <Link href="/ecommerce-ppc/">PPC</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link>,{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>,{" "}
            <Link href="/ecommerce-development/">development</Link> and{" "}
            <Link href="/ecommerce-creative-content/">creative</Link>.
          </p>
        </div>
      </section>

      {/* 3. Global marketplaces */}
      <section className="section plt-page" data-platform-section>
        <div className="container">
          <div className="plt-head">
            <Pill icon="fa-solid fa-headset" center>
              Global Reach
            </Pill>
            <h2>Global marketplaces</h2>
            <p className="lead">
              Marketplaces where the audience is international and the competition is everyone.
              Different ranking mechanics, different advertising systems and different
              operational obligations from your own store — and from each other.
            </p>
          </div>
          <div className="plt-mkt-grid">
            <PlatformCards cards={globalMarketplaces} category="global" />
          </div>
        </div>
      </section>

      {/* 4. Regional marketplaces */}
      <section className="section section-soft plt-page" data-platform-section>
        <div className="container">
          <div className="plt-head">
            <Pill icon="fa-solid fa-store" center>
              Regional
            </Pill>
            <h2>Regional marketplaces</h2>
            <p className="lead">
              Marketplaces that dominate a specific region and behave nothing like their Western
              equivalents. Campaign calendars, cash-on-delivery economics, local-language search
              and seller-score mechanics all change how the channel has to be run.
            </p>
          </div>
          <div className="plt-mkt-grid">
            <PlatformCards cards={regionalMarketplaces} category="regional" />
          </div>
          <p className="plt-closing">
            Selling across two or more regions? The catalog, pricing and campaign calendars are
            worth planning together rather than one marketplace at a time.
          </p>
        </div>
      </section>

      {/* 5. B2B & wholesale marketplaces */}
      <section className="section plt-page" data-platform-section>
        <div className="container">
          <div className="plt-head">
            <Pill icon="fa-solid fa-users" center>
              Wholesale
            </Pill>
            <h2>B2B &amp; wholesale marketplaces</h2>
            <p className="lead">
              B2B changes the funnel entirely. Thirty-seven platforms — directories, lead marketplaces
              and transactional wholesale — where the path runs search, inquiry or order,
              quotation, negotiation and eventually a wholesale relationship. It needs a
              different playbook, and we run it as one.
            </p>
          </div>
          <div className="plt-b2b-grid">
            <PlatformCards cards={b2bMarketplaces} category="b2b" />
          </div>
          <p className="plt-closing">
            The core funnel here is visibility → buyer inquiry or RFQ → qualified lead →
            negotiation → wholesale order — not the retail path of visibility → listing → cart
            → purchase.
          </p>
        </div>
      </section>

      {/* 6. What we do on every platform */}
      <section className="section plt-page">
        <div className="container">
          <div className="plt-head">
            <Pill icon="fa-solid fa-compass" center>
              The Work
            </Pill>
            <h2>What we do on every platform</h2>
            <p className="lead">
              The platform changes the mechanics; it does not change the disciplines. Every page
              above is built on the same eight capabilities, weighted differently depending on
              what that platform actually rewards.
            </p>
          </div>
          <div className="plt-work-grid">
            {workGroups.map((g) => (
              <article className="plt-work-card" key={g.title}>
                <div className="plt-card-head">
                  <span className="plt-tile plt-tile-blue">
                    <i className={g.icon} aria-hidden="true" />
                  </span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="plt-closing">
            Each capability has its own service page with the full methodology behind it. The
            platform pages show how it is applied; the service pages show how it works.
          </p>
        </div>
      </section>

      {/* 7. How the channels fit together */}
      <section className="section plt-page">
        <div className="container">
          <div className="plt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Together
            </Pill>
            <h2>How the channels fit together</h2>
            <p className="lead">
              Most growing brands end up on three or four channels. Run as separate silos they
              compete with each other on price, cannibalise each other on stock and produce four
              sets of numbers nobody can reconcile. Run as one channel mix, they do not.
            </p>
          </div>
          <div className="plt-flow" aria-label="Process flow">
            {flowSteps.map((s, i) => (
              <span key={s} className="plt-flow-item">
                <h4 className="plt-flow-chip">{s}</h4>
                {i < flowSteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right plt-flow-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="plt-detail-grid">
            {detailGroups.map((g) => (
              <article className="plt-detail-card" key={g.title}>
                <div className="plt-card-head">
                  <span className="plt-tile plt-tile-blue">
                    <i className={g.icon} aria-hidden="true" />
                  </span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="plt-closing">
            This is the work our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> and{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link> services do underneath
            every platform page above.
          </p>
        </div>
      </section>

      {/* 8. Choosing a platform by business goal */}
      <section className="section plt-page">
        <div className="container">
          <div className="plt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Choosing a platform by business goal</h2>
            <p className="lead">
              If you are deciding where to sell next rather than how to sell better where you
              already are, start here. These are the questions we work through in a channel
              audit.
            </p>
          </div>
          <div className="plt-compare-head">
            <h4>If your goal is…</h4>
            <h4>The platform that usually fits</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`plt-compare-row${i % 2 === 1 ? " plt-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Why brands work with us across platforms */}
      <section className="section section-soft plt-page">
        <div className="container">
          <div className="plt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why brands work with us across platforms</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence on any
              of them.
            </p>
          </div>
          <div className="plt-why-grid">
            {whyUs.map((w) => (
              <article className="plt-why-card" key={w.title}>
                <div className="plt-card-head">
                  <span className="plt-tile plt-tile-blue">
                    <i className={w.icon} aria-hidden="true" />
                  </span>
                  <h3>{w.title}</h3>
                </div>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section plt-page">
        <div className="container">
          <div className="plt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Platform FAQs</h2>
            <p className="lead">
              Eight questions that come up in most channel conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 11. Final CTA */}
      <section className="section plt-page final-cta-blue plt-cta">
        <div className="container">
          <h2>Not sure which channels are actually worth your time?</h2>
          <p className="lead">
            Book a channel audit. We will look at your current platforms, your catalog and your
            real contribution per channel, and tell you which one to fix first and which one to
            add next — whether or not you hire us.
          </p>
          <div className="btn-row plt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a channel audit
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
