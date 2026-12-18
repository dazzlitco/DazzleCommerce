import type { Metadata } from "next";
import Link from "next/link";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "Site Map | Dazzle Commerce",
  description:
    "Every page, section and article on the Dazzle Commerce website: services, industries, case studies, blog posts, locations and legal policies.",
  alternates: { canonical: "https://dazzlecommerce.com/site-map/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/site-map/",
    siteName: "Dazzle Commerce",
    title: "Site Map | Dazzle Commerce",
    description:
      "Every page, section and article on the Dazzle Commerce website: services, industries, case studies, blog posts, locations and legal policies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Site Map | Dazzle Commerce",
    description:
      "Every page, section and article on the Dazzle Commerce website: services, industries, case studies, blog posts, locations and legal policies.",
  },
};

type SitemapEntry = { title: string; href: string; desc: string };
type SitemapGroup = { title: string; id: string; icon: string; entries: SitemapEntry[] };

// Full index copied word-for-word from clone-plan/site-map-extraction.md,
// which was extracted from https://dazzlecommerce.com/site-map/ on
// 2026-11-23. Order, titles, descriptions and hrefs match the live page,
// including its deliberate duplicates (pages listed under two groups).
const groups: SitemapGroup[] = [
  {
    title: "Main Pages",
    icon: "fa-solid fa-house",
    id: "main-pages",
    entries: [
      { title: "Home", href: "/", desc: "eCommerce management and marketing agency overview" },
      { title: "About Us", href: "/about-us/", desc: "Our story, team, values, certifications and milestones" },
      { title: "How We Work", href: "/how-we-work/", desc: "Onboarding, operating rhythm, prioritisation and reporting" },
      { title: "Our Technology Stack", href: "/our-technology-stack/", desc: "Nine tool categories, what each must do, and who owns every account" },
      { title: "Contact", href: "/contact/", desc: "Book a free strategy call or request a growth audit" },
      { title: "Free eCommerce Audit", href: "/ecommerce-audit/", desc: "What we audit, what you receive, how it works and the request form" },
      { title: "eCommerce Growth Assessment", href: "/ecommerce-growth-assessment/", desc: "The twelve-point framework in full, with every threshold, to run yourself" },
      { title: "Book a Strategy Call", href: "/book-a-strategy-call/", desc: "Thirty minutes with the strategist who would run your account, summary included" },
      { title: "Request a Proposal", href: "/request-a-proposal/", desc: "Scope, sequence, price and named people, written in five working days" },
      { title: "Pricing & Packages", href: "/pricing/", desc: "Package tiers, inclusions and how we scope your monthly investment" },
      { title: "Careers", href: "/careers/", desc: "Open roles, our values, hiring process and general application" },
      { title: "SEO Specialist", href: "/careers/seo-specialist/", desc: "Remote, full-time — eCommerce SEO" },
      { title: "PPC Specialist", href: "/careers/ppc-specialist/", desc: "Remote, full-time — paid media" },
      { title: "eCommerce Account Manager", href: "/careers/ecommerce-account-manager/", desc: "Remote, full-time — client success" },
      { title: "eCommerce Management", href: "/ecommerce-management/", desc: "Store, catalog, marketing, CRO, operations and reporting" },
      { title: "eCommerce Marketing", href: "/ecommerce-marketing/", desc: "Search, paid media, social, email and conversion as one plan" },
      { title: "eCommerce SEO", href: "/ecommerce-seo/", desc: "Technical, category, product and content SEO for online stores" },
      { title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", desc: "Google Ads, Shopping, Performance Max, Meta and Amazon Ads" },
      { title: "Conversion Rate Optimization", href: "/conversion-rate-optimization/", desc: "Research-led CRO across product, cart and checkout" },
      { title: "Email & Retention Marketing", href: "/email-retention-marketing/", desc: "Lifecycle flows, segmentation, loyalty and win-back programs" },
      { title: "eCommerce Development & Technology", href: "/ecommerce-development/", desc: "Platform builds, migrations, integrations, speed and reliability" },
      { title: "eCommerce Creative & Content", href: "/ecommerce-creative-content/", desc: "Product imagery, ad creative, video, copywriting and listing content" },
    ],
  },
  {
    title: "Services",
    icon: "fa-solid fa-layer-group",
    id: "services",
    entries: [
      { title: "All Services", href: "/services/", desc: "The full range of eCommerce services we deliver" },
      { title: "eCommerce Management", href: "/services/#management", desc: "Listings, catalog, operations and account management" },
      { title: "eCommerce Marketing", href: "/services/#marketing", desc: "SEO, PPC, marketplace ads, email, social and CRO" },
      { title: "Development & Technology", href: "/ecommerce-development/", desc: "Shopify, WooCommerce, migrations and performance" },
      { title: "Marketplace Management & Marketing", href: "/marketplace-management-marketing/", desc: "Account operations, listings, SEO, ads and expansion across 12 marketplaces" },
      { title: "International eCommerce Expansion", href: "/international-ecommerce-expansion/", desc: "Market selection, localisation, marketplaces and cross-border operations" },
      { title: "Creative & Content", href: "/ecommerce-creative-content/", desc: "Photography, video, A+ content and copywriting" },
      { title: "Product Photography", href: "/ecommerce-product-photography/", desc: "Catalogue, lifestyle, 360 and fit imagery, shot to channel specs" },
      { title: "eCommerce App Development", href: "/ecommerce-app-development/", desc: "Shopping apps, progressive web apps and private platform apps" },
      { title: "eCommerce Web Design", href: "/ecommerce-web-design/", desc: "UX research, templates, design systems and accessibility" },
      { title: "Platforms We Support", href: "/platforms/", desc: "All 384 store platforms and marketplaces, each with its own page" },
    ],
  },
  {
    title: "Industries",
    icon: "fa-solid fa-layer-group",
    id: "industries",
    entries: [
      { title: "Industries We Serve", href: "/industries/", desc: "All ten categories and how the work changes in each" },
      { title: "Fashion & Apparel", href: "/fashion-ecommerce-agency/", desc: "Collections, fit and returns, season and drop calendars" },
      { title: "Beauty & Cosmetics", href: "/beauty-ecommerce-agency/", desc: "Routine merchandising, shade matching, UGC and replenishment" },
      { title: "Health & Wellness", href: "/health-wellness-ecommerce-agency/", desc: "Evidence, claim-safe advertising and subscription retention" },
      { title: "Home & Furniture", href: "/home-furniture-ecommerce-agency/", desc: "Visual discovery, dimensions and delivery experience" },
      { title: "Electronics & Technology", href: "/electronics-ecommerce-agency/", desc: "Specification data, comparison and accessory attach rate" },
      { title: "Food & Beverages", href: "/food-beverage-ecommerce-agency/", desc: "Consumption cycles, subscription and freshness logistics" },
      { title: "Sports & Fitness", href: "/sports-fitness-ecommerce-agency/", desc: "Goal-led discovery, kit building and community commerce" },
      { title: "Jewelry & Accessories", href: "/jewelry-ecommerce-agency/", desc: "Presentation, trust signals and gifting occasions" },
      { title: "Automotive & Parts", href: "/automotive-ecommerce-agency/", desc: "Vehicle fitment, catalog data and wrong-part returns" },
      { title: "B2B & Wholesale", href: "/b2b-wholesale-ecommerce-agency/", desc: "Account pricing, quoting, purchase orders and reordering" },
    ],
  },
  {
    title: "Locations",
    icon: "fa-solid fa-location-dot",
    id: "locations",
    entries: [
      { title: "eCommerce Agency USA", href: "/ecommerce-agency-usa/", desc: "National reach with regional execution across DTC and marketplaces" },
      { title: "eCommerce Agency UK", href: "/ecommerce-agency-uk/", desc: "A mature market where delivery expectations set the baseline" },
      { title: "eCommerce Agency Canada", href: "/ecommerce-agency-canada/", desc: "Concentrated demand and cross-border US selling" },
      { title: "eCommerce Agency Australia", href: "/ecommerce-agency-australia/", desc: "Metro demand, freight economics and delivery experience" },
      { title: "eCommerce Agency Europe", href: "/international-ecommerce-expansion/", desc: "Multi-country commerce, localisation and cross-border logistics" },
      { title: "eCommerce Agency India", href: "/ecommerce-agency-india/", desc: "Store management, marketplace growth, SEO, PPC, CRO and retention, with RTO and prepaid conversion treated as revenue work" },
      { title: "eCommerce SEO London", href: "/ecommerce-agency-london/", desc: "Search, Shopify development, marketplaces, PPC, CRO and retention for established UK brands" },
      { title: "eCommerce Agency GCC", href: "/ecommerce-agency-dubai/", desc: "Gulf marketplaces, Arabic experiences and cash on delivery" },
      { title: "eCommerce Agency MENA", href: "/international-ecommerce-expansion/", desc: "Regional planning, Arabic localisation and payment trust" },
      { title: "eCommerce Agency APAC", href: "/international-ecommerce-expansion/", desc: "A fragmented region planned market by market" },
      { title: "eCommerce Agency Southeast Asia", href: "/international-ecommerce-expansion/", desc: "Shopee, Lazada, TikTok Shop and live commerce" },
      { title: "eCommerce Agency Latin America", href: "/international-ecommerce-expansion/", desc: "Marketplace-led growth and instalment payments" },
      { title: "Locations We Serve", href: "/locations-we-serve/", desc: "Every market we work in, in one place" },
    ],
  },
  {
    title: "Platforms & Marketplaces",
    icon: "fa-solid fa-store",
    id: "platforms-marketplaces",
    entries: [
      { title: "Platforms We Work With", href: "/platforms/", desc: "All 384 store platforms and marketplaces we manage" },
      { title: "Shopify", href: "/shopify-agency/", desc: "Shopify and Shopify Plus management, marketing and development" },
      { title: "WooCommerce", href: "/woocommerce-agency/", desc: "WooCommerce store management, maintenance and growth" },
      { title: "BigCommerce", href: "/bigcommerce-agency/", desc: "BigCommerce management, multi-storefront and headless work" },
      { title: "Adobe Commerce (Magento)", href: "/adobe-commerce-agency/", desc: "Adobe Commerce and Magento management, B2B and development" },
      { title: "Amazon", href: "/amazon-agency/", desc: "Account, catalog, Amazon SEO, PPC, A+ content and brand store" },
      { title: "Walmart Marketplace", href: "/walmart-marketplace-management/", desc: "Seller Center, listing quality and Walmart Connect advertising" },
      { title: "eBay", href: "/ebay-store-management/", desc: "Listing management, Promoted Listings and seller performance" },
      { title: "Etsy", href: "/etsy-shop-management/", desc: "Etsy SEO, listing creative, shop branding and Etsy Ads" },
      { title: "TikTok Shop", href: "/tiktok-shop-agency/", desc: "Creator and affiliate marketing, LIVE commerce and shop ads" },
      { title: "Daraz", href: "/daraz-seller-management/", desc: "South Asia — PK, LK, BD, NP and MM marketplace management" },
      { title: "Shopee", href: "/shopee-seller-management/", desc: "Southeast Asia — campaigns, vouchers, Shopee Ads and Live" },
      { title: "Lazada", href: "/lazada-seller-management/", desc: "Southeast Asia — Sponsored Solutions, campaigns and catalog" },
      { title: "noon", href: "/noon-seller-management/", desc: "KSA, UAE and Egypt — Seller Lab, bilingual listings and ads" },
      { title: "Jumia", href: "/jumia-seller-management/", desc: "Africa — Seller Score, catalog, advertising and campaigns" },
      { title: "AliExpress", href: "/aliexpress-seller-management/", desc: "Cross-border growth, localisation, pricing and global catalog" },
      { title: "Alibaba.com", href: "/alibaba-b2b-agency/", desc: "B2B wholesale — supplier profile, RFQ and buyer acquisition" },
      { title: "Wix", href: "/wix-agency/", desc: "Wix and Wix Studio store management, marketing, SEO, CRO and Velo development" },
      { title: "Squarespace", href: "/squarespace-agency/", desc: "Squarespace Commerce management, marketing, SEO, CRO and custom development" },
      { title: "1688", href: "/1688-b2b-agency/", desc: "Domestic Chinese wholesale — storefront, tiered pricing and inquiry handling" },
      { title: "Made-in-China", href: "/made-in-china-b2b-agency/", desc: "Export manufacturers — showroom, audit status, RFQ and buyer acquisition" },
      { title: "DHgate", href: "/dhgate-b2b-agency/", desc: "Small-lot wholesale and cross-border — lot pricing, ads and fulfilment" },
      { title: "Mercado Libre", href: "/mercado-libre-seller-management/", desc: "Latin America marketplace management" },
      { title: "Temu", href: "/temu-seller-management/", desc: "Global value marketplace seller management" },
      { title: "Allegro", href: "/allegro-seller-management/", desc: "Poland and Central Europe marketplace management" },
      { title: "bol.com", href: "/bol-com-seller-management/", desc: "Netherlands and Belgium marketplace management" },
      { title: "Zalando", href: "/zalando-seller-management/", desc: "Pan-European fashion marketplace management" },
      { title: "OTTO", href: "/otto-seller-management/", desc: "Germany marketplace management" },
      { title: "Kaufland", href: "/kaufland-seller-management/", desc: "Germany and Central Europe marketplace management" },
      { title: "Trendyol", href: "/trendyol-seller-management/", desc: "Türkiye, Europe and Gulf marketplace management" },
      { title: "Rakuten", href: "/rakuten-seller-management/", desc: "Japan marketplace management" },
      { title: "Coupang", href: "/coupang-seller-management/", desc: "South Korea marketplace management" },
      { title: "Flipkart", href: "/flipkart-seller-management/", desc: "India marketplace management" },
      { title: "Tmall Global", href: "/tmall-global-seller-management/", desc: "China cross-border marketplace management" },
      { title: "Shein Marketplace", href: "/shein-seller-management/", desc: "Shein Marketplace seller management" },
      { title: "Wayfair", href: "/wayfair-seller-management/", desc: "Wayfair seller management" },
      { title: "Cdiscount", href: "/cdiscount-seller-management/", desc: "Cdiscount seller management" },
      { title: "eMAG", href: "/emag-seller-management/", desc: "eMAG seller management" },
      { title: "Hepsiburada", href: "/hepsiburada-seller-management/", desc: "Hepsiburada seller management" },
      { title: "Vinted", href: "/vinted-seller-management/", desc: "Vinted seller management" },
      { title: "JD Worldwide", href: "/jd-worldwide-seller-management/", desc: "JD Worldwide seller management" },
      { title: "Naver Shopping", href: "/naver-shopping-seller-management/", desc: "Naver Shopping seller management" },
      { title: "Meesho", href: "/meesho-seller-management/", desc: "Meesho seller management" },
      { title: "Tokopedia", href: "/tokopedia-seller-management/", desc: "Tokopedia seller management" },
      { title: "Takealot", href: "/takealot-seller-management/", desc: "Takealot seller management" },
      { title: "Kaspi", href: "/kaspi-seller-management/", desc: "Kaspi seller management" },
      { title: "Magalu", href: "/magalu-seller-management/", desc: "Magalu seller management" },
      { title: "Falabella", href: "/falabella-seller-management/", desc: "Falabella seller management" },
      { title: "Myntra", href: "/myntra-seller-management/", desc: "Myntra seller management" },
      { title: "Pinduoduo", href: "/pinduoduo-seller-management/", desc: "Pinduoduo seller management" },
      { title: "Douyin", href: "/douyin-seller-management/", desc: "Douyin seller management" },
      { title: "Tiki", href: "/tiki-seller-management/", desc: "Tiki seller management" },
      { title: "Kogan", href: "/kogan-seller-management/", desc: "Kogan seller management" },
      { title: "Namshi", href: "/namshi-seller-management/", desc: "Namshi seller management" },
      { title: "Alza", href: "/alza-seller-management/", desc: "Alza seller management" },
      { title: "Digitec Galaxus", href: "/digitec-galaxus-seller-management/", desc: "Digitec Galaxus seller management" },
      { title: "ASOS Marketplace", href: "/asos-marketplace-seller-management/", desc: "ASOS Marketplace seller management" },
      { title: "About You", href: "/about-you-seller-management/", desc: "About You seller management" },
      { title: "PrestaShop", href: "/prestashop-agency/", desc: "PrestaShop store management, multilingual SEO and growth" },
      { title: "OpenCart", href: "/opencart-agency/", desc: "OpenCart store management, extensions and growth" },
      { title: "Ecwid", href: "/ecwid-agency/", desc: "Ecwid by Lightspeed store management and multichannel growth" },
      { title: "Webflow Ecommerce", href: "/webflow-ecommerce-agency/", desc: "Webflow Ecommerce design, CMS builds, management and growth" },
      { title: "Salesforce Commerce Cloud", href: "/salesforce-commerce-cloud-agency/", desc: "Salesforce Commerce Cloud B2C and B2B storefront management and growth" },
      { title: "Salla", href: "/salla-agency/", desc: "Salla store management and growth in Saudi Arabia" },
      { title: "Zid", href: "/zid-agency/", desc: "Zid store management and growth in Saudi Arabia" },
      { title: "Instagram Shopping", href: "/instagram-shopping-management/", desc: "Instagram Shopping management" },
      { title: "Facebook Shops", href: "/facebook-shops-management/", desc: "Facebook Shops management" },
      { title: "Pinterest Shopping", href: "/pinterest-shopping-management/", desc: "Pinterest Shopping management" },
      { title: "YouTube Shopping", href: "/youtube-shopping-management/", desc: "YouTube Shopping management" },
      { title: "Faire", href: "/faire-wholesale-management/", desc: "Faire wholesale marketplace management" },
      { title: "Ankorstore", href: "/ankorstore-wholesale-management/", desc: "Ankorstore wholesale marketplace management" },
      { title: "IndiaMART", href: "/indiamart-b2b-agency/", desc: "IndiaMART B2B marketplace management" },
      { title: "Chewy", href: "/chewy-seller-management/", desc: "Chewy seller management" },
      { title: "Mercari", href: "/mercari-seller-management/", desc: "Mercari seller management" },
      { title: "Depop", href: "/depop-seller-management/", desc: "Depop seller management" },
      { title: "Gmarket", href: "/gmarket-seller-management/", desc: "Gmarket seller management" },
      { title: "VTEX", href: "/vtex-agency/", desc: "VTEX store management, composable commerce and growth" },
      { title: "Poshmark", href: "/poshmark-seller-management/", desc: "Poshmark seller management" },
      { title: "StockX", href: "/stockx-seller-management/", desc: "StockX seller management" },
      { title: "Houzz", href: "/houzz-seller-management/", desc: "Houzz seller management" },
      { title: "Instacart", href: "/instacart-seller-management/", desc: "Instacart seller management" },
      { title: "Blinkit", href: "/blinkit-seller-management/", desc: "Blinkit seller management" },
      { title: "Global Sources", href: "/global-sources-b2b-agency/", desc: "Global Sources B2B agency" },
      { title: "Europages", href: "/europages-b2b-agency/", desc: "Europages B2B agency" },
      { title: "Shopware", href: "/shopware-agency/", desc: "Shopware agency services" },
      { title: "commercetools", href: "/commercetools-agency/", desc: "commercetools agency services" },
      { title: "Lightspeed", href: "/lightspeed-agency/", desc: "Lightspeed agency services" },
      { title: "Carousell", href: "/carousell-seller-management/", desc: "Carousell seller management" },
      { title: "Snapchat Shopping", href: "/snapchat-shopping-management/", desc: "Snapchat Shopping management" },
      { title: "Whatnot", href: "/whatnot-seller-management/", desc: "Whatnot seller management" },
      { title: "GOAT", href: "/goat-seller-management/", desc: "GOAT seller management" },
      { title: "Zepto", href: "/zepto-seller-management/", desc: "Zepto seller management" },
      { title: "BigBasket", href: "/bigbasket-seller-management/", desc: "BigBasket seller management" },
      { title: "Nykaa", href: "/nykaa-seller-management/", desc: "Nykaa seller management" },
      { title: "Ajio", href: "/ajio-seller-management/", desc: "Ajio seller management" },
      { title: "Trade Me", href: "/trade-me-seller-management/", desc: "Trade Me seller management" },
      { title: "ManoMano", href: "/manomano-seller-management/", desc: "ManoMano seller management" },
      { title: "MediaMarkt", href: "/mediamarkt-seller-management/", desc: "MediaMarkt seller management" },
      { title: "Fnac", href: "/fnac-seller-management/", desc: "Fnac seller management" },
      { title: "Talabat", href: "/talabat-seller-management/", desc: "Talabat seller management" },
      { title: "Konga", href: "/konga-seller-management/", desc: "Konga seller management" },
      { title: "DoorDash", href: "/doordash-seller-management/", desc: "DoorDash seller management" },
      { title: "Grailed", href: "/grailed-seller-management/", desc: "Grailed seller management" },
      { title: "iHerb", href: "/iherb-seller-management/", desc: "iHerb seller management" },
      { title: "Blibli", href: "/blibli-seller-management/", desc: "Blibli seller management" },
      { title: "11Street", href: "/11street-seller-management/", desc: "11Street seller management" },
      { title: "Yahoo Shopping Japan", href: "/yahoo-shopping-japan-management/", desc: "Yahoo Shopping Japan management" },
      { title: "TradeIndia", href: "/tradeindia-b2b-agency/", desc: "TradeIndia B2B agency" },
      { title: "Coolblue", href: "/coolblue-seller-management/", desc: "Coolblue seller management" },
      { title: "La Redoute", href: "/la-redoute-seller-management/", desc: "La Redoute seller management" },
      { title: "Leroy Merlin", href: "/leroy-merlin-seller-management/", desc: "Leroy Merlin seller management" },
      { title: "Decathlon Marketplace", href: "/decathlon-marketplace-management/", desc: "Decathlon Marketplace management" },
      { title: "Argos", href: "/argos-seller-management/", desc: "Argos seller management" },
      { title: "Target Plus", href: "/target-plus-seller-management/", desc: "Target Plus seller management" },
      { title: "Taobao", href: "/taobao-seller-management/", desc: "Taobao seller management" },
      { title: "Americanas", href: "/americanas-seller-management/", desc: "Americanas seller management" },
      { title: "Linio", href: "/linio-seller-management/", desc: "Linio seller management" },
      { title: "Dafiti", href: "/dafiti-seller-management/", desc: "Dafiti seller management" },
      { title: "n11", href: "/n11-seller-management/", desc: "n11 seller management" },
      { title: "El Corte Inglés", href: "/el-corte-ingles-seller-management/", desc: "El Corte Inglés seller management" },
      { title: "Worten", href: "/worten-seller-management/", desc: "Worten seller management" },
      { title: "Swiggy Instamart", href: "/swiggy-instamart-seller-management/", desc: "Swiggy Instamart seller management" },
      { title: "Mudah", href: "/mudah-seller-management/", desc: "Mudah seller management" },
      { title: "Sharaf DG", href: "/sharaf-dg-seller-management/", desc: "Sharaf DG seller management" },
      { title: "Ounass", href: "/ounass-seller-management/", desc: "Ounass seller management" },
      { title: "Carrefour Marketplace", href: "/carrefour-marketplace-management/", desc: "Carrefour Marketplace seller management" },
      { title: "Xiaohongshu (RED)", href: "/xiaohongshu-seller-management/", desc: "Xiaohongshu (RED) seller management" },
      { title: "Kuaishou", href: "/kuaishou-seller-management/", desc: "Kuaishou seller management" },
      { title: "WeChat Mini Programs", href: "/wechat-mini-programs-management/", desc: "WeChat Mini Programs seller management" },
      { title: "EC21", href: "/ec21-b2b-agency/", desc: "EC21 seller management" },
      { title: "Wehkamp", href: "/wehkamp-seller-management/", desc: "Wehkamp seller management" },
      { title: "Kilimall", href: "/kilimall-seller-management/", desc: "Kilimall seller management" },
      { title: "Zando", href: "/zando-seller-management/", desc: "Zando seller management" },
      { title: "Currys", href: "/currys-seller-management/", desc: "Currys seller management" },
      { title: "John Lewis", href: "/john-lewis-seller-management/", desc: "John Lewis seller management" },
      { title: "Next", href: "/next-seller-management/", desc: "Next seller management" },
      { title: "Boots", href: "/boots-seller-management/", desc: "Boots seller management" },
      { title: "Hornbach", href: "/hornbach-seller-management/", desc: "Hornbach seller management" },
      { title: "Castorama", href: "/castorama-seller-management/", desc: "Castorama seller management" },
      { title: "Medusa", href: "/medusa-agency/", desc: "Medusa agency" },
      { title: "Saleor", href: "/saleor-agency/", desc: "Saleor agency" },
      { title: "Vendure", href: "/vendure-agency/", desc: "Vendure agency" },
      { title: "Swell", href: "/swell-agency/", desc: "Swell agency" },
      { title: "Elastic Path", href: "/elastic-path-agency/", desc: "Elastic Path agency" },
      { title: "Spryker", href: "/spryker-agency/", desc: "Spryker agency" },
      { title: "SAP Commerce", href: "/sap-commerce-agency/", desc: "SAP Commerce agency" },
      { title: "OroCommerce", href: "/orocommerce-agency/", desc: "OroCommerce agency" },
      { title: "Duda", href: "/duda-agency/", desc: "Duda agency" },
      { title: "Shift4Shop", href: "/shift4shop-agency/", desc: "Shift4Shop agency" },
      { title: "Volusion", href: "/volusion-agency/", desc: "Volusion agency" },
      { title: "Big Cartel", href: "/big-cartel-agency/", desc: "Big Cartel agency" },
      { title: "Gumroad", href: "/gumroad-agency/", desc: "Gumroad agency" },
      { title: "Square Online", href: "/square-online-agency/", desc: "Square Online agency" },
      { title: "Kajabi", href: "/kajabi-agency/", desc: "Kajabi agency" },
      { title: "Teachable", href: "/teachable-agency/", desc: "Teachable agency" },
      { title: "Podia", href: "/podia-agency/", desc: "Podia agency" },
      { title: "SamCart", href: "/samcart-agency/", desc: "SamCart agency" },
      { title: "ThriveCart", href: "/thrivecart-agency/", desc: "ThriveCart agency" },
      { title: "ClickFunnels", href: "/clickfunnels-agency/", desc: "ClickFunnels agency" },
      { title: "GoHighLevel", href: "/gohighlevel-agency/", desc: "GoHighLevel agency" },
      { title: "Weebly", href: "/weebly-agency/", desc: "Weebly agency" },
      { title: "Jimdo", href: "/jimdo-agency/", desc: "Jimdo agency" },
      { title: "Framer", href: "/framer-agency/", desc: "Framer agency" },
      { title: "Commerce Layer", href: "/commerce-layer-agency/", desc: "Commerce Layer agency" },
      { title: "Fabric", href: "/fabric-agency/", desc: "Fabric agency" },
      { title: "Kibo", href: "/kibo-agency/", desc: "Kibo agency" },
      { title: "Bloomreach", href: "/bloomreach-agency/", desc: "Bloomreach agency" },
      { title: "Sylius", href: "/sylius-agency/", desc: "Sylius agency" },
      { title: "Spree", href: "/spree-agency/", desc: "Spree agency" },
      { title: "Bagisto", href: "/bagisto-agency/", desc: "Bagisto agency" },
      { title: "CS-Cart", href: "/cs-cart-agency/", desc: "CS-Cart agency" },
      { title: "X-Cart", href: "/x-cart-agency/", desc: "X-Cart agency" },
      { title: "Drupal Commerce", href: "/drupal-commerce-agency/", desc: "Drupal Commerce agency" },
      { title: "Microsoft Dynamics Commerce", href: "/microsoft-dynamics-commerce-agency/", desc: "Microsoft Dynamics Commerce agency" },
      { title: "Oracle Commerce", href: "/oracle-commerce-agency/", desc: "Oracle Commerce agency" },
      { title: "HCL Commerce", href: "/hcl-commerce-agency/", desc: "HCL Commerce agency" },
      { title: "Wildberries", href: "/wildberries-seller-management/", desc: "Wildberries seller management" },
      { title: "Ozon", href: "/ozon-seller-management/", desc: "Ozon seller management" },
      { title: "Yandex Market", href: "/yandex-market-seller-management/", desc: "Yandex Market seller management" },
      { title: "MegaMarket", href: "/megamarket-seller-management/", desc: "MegaMarket seller management" },
      { title: "Lamoda", href: "/lamoda-seller-management/", desc: "Lamoda seller management" },
      { title: "Avito", href: "/avito-seller-management/", desc: "Avito seller management" },
      { title: "VK Market", href: "/vk-market-seller-management/", desc: "VK Market seller management" },
      { title: "M.Video", href: "/mvideo-seller-management/", desc: "M.Video seller management" },
      { title: "Citilink", href: "/citilink-seller-management/", desc: "Citilink seller management" },
      { title: "DNS Shop", href: "/dns-shop-seller-management/", desc: "DNS Shop seller management" },
      { title: "Rozetka", href: "/rozetka-seller-management/", desc: "Rozetka seller management" },
      { title: "Prom.ua", href: "/prom-ua-seller-management/", desc: "Prom.ua seller management" },
      { title: "Uzum Market", href: "/uzum-market-seller-management/", desc: "Uzum Market seller management" },
      { title: "Satu.kz", href: "/satu-kz-seller-management/", desc: "Satu.kz seller management" },
      { title: "Facebook Marketplace", href: "/facebook-marketplace-seller-management/", desc: "Facebook Marketplace seller management" },
      { title: "Craigslist", href: "/craigslist-seller-management/", desc: "Craigslist seller management" },
      { title: "Kijiji", href: "/kijiji-seller-management/", desc: "Kijiji seller management" },
      { title: "Leboncoin", href: "/leboncoin-seller-management/", desc: "Leboncoin seller management" },
      { title: "OLX", href: "/olx-seller-management/", desc: "OLX seller management" },
      { title: "Gumtree", href: "/gumtree-seller-management/", desc: "Gumtree seller management" },
      { title: "Jiji", href: "/jiji-seller-management/", desc: "Jiji seller management" },
      { title: "Sahibinden", href: "/sahibinden-seller-management/", desc: "Sahibinden seller management" },
      { title: "Wallapop", href: "/wallapop-seller-management/", desc: "Wallapop seller management" },
      { title: "Xianyu", href: "/xianyu-seller-management/", desc: "Xianyu seller management" },
      { title: "Karrot", href: "/karrot-seller-management/", desc: "Karrot seller management" },
      { title: "Dubizzle", href: "/dubizzle-seller-management/", desc: "Dubizzle seller management" },
      { title: "Bikroy", href: "/bikroy-seller-management/", desc: "Bikroy seller management" },
      { title: "Haraj", href: "/haraj-seller-management/", desc: "Haraj seller management" },
      { title: "Bob Shop", href: "/bob-shop-seller-management/", desc: "Bob Shop seller management" },
      { title: "Catawiki", href: "/catawiki-seller-management/", desc: "Catawiki seller management" },
      { title: "OfferUp", href: "/offerup-seller-management/", desc: "OfferUp seller management" },
      { title: "Farfetch", href: "/farfetch-seller-management/", desc: "Farfetch seller management" },
      { title: "Mytheresa", href: "/mytheresa-seller-management/", desc: "Mytheresa seller management" },
      { title: "SSENSE", href: "/ssense-seller-management/", desc: "SSENSE seller management" },
      { title: "Vestiaire Collective", href: "/vestiaire-collective-seller-management/", desc: "Vestiaire Collective seller management" },
      { title: "The RealReal", href: "/the-realreal-seller-management/", desc: "The RealReal seller management" },
      { title: "ThredUp", href: "/thredup-seller-management/", desc: "ThredUp seller management" },
      { title: "Reverb", href: "/reverb-seller-management/", desc: "Reverb seller management" },
      { title: "Discogs", href: "/discogs-seller-management/", desc: "Discogs seller management" },
      { title: "AbeBooks", href: "/abebooks-seller-management/", desc: "AbeBooks seller management" },
      { title: "1stDibs", href: "/1stdibs-seller-management/", desc: "1stDibs seller management" },
      { title: "Chairish", href: "/chairish-seller-management/", desc: "Chairish seller management" },
      { title: "Artsy", href: "/artsy-seller-management/", desc: "Artsy seller management" },
      { title: "Redbubble", href: "/redbubble-seller-management/", desc: "Redbubble seller management" },
      { title: "Society6", href: "/society6-seller-management/", desc: "Society6 seller management" },
      { title: "Zazzle", href: "/zazzle-seller-management/", desc: "Zazzle seller management" },
      { title: "Creative Market", href: "/creative-market-seller-management/", desc: "Creative Market seller management" },
      { title: "Envato Market", href: "/envato-market-seller-management/", desc: "Envato Market seller management" },
      { title: "Thomasnet", href: "/thomasnet-b2b-agency/", desc: "Thomasnet B2B agency" },
      { title: "TradeWheel", href: "/tradewheel-b2b-agency/", desc: "TradeWheel B2B agency" },
      { title: "ExportHub", href: "/exporthub-b2b-agency/", desc: "ExportHub B2B agency" },
      { title: "Go4WorldBusiness", href: "/go4worldbusiness-b2b-agency/", desc: "Go4WorldBusiness B2B agency" },
      { title: "wlw", href: "/wlw-b2b-agency/", desc: "wlw B2B agency" },
      { title: "Kompass", href: "/kompass-b2b-agency/", desc: "Kompass B2B agency" },
      { title: "Xometry", href: "/xometry-b2b-agency/", desc: "Xometry B2B agency" },
      { title: "Qogita", href: "/qogita-b2b-agency/", desc: "Qogita B2B agency" },
      { title: "RangeMe", href: "/rangeme-b2b-agency/", desc: "RangeMe B2B agency" },
      { title: "Digikala", href: "/digikala-seller-management/", desc: "Digikala seller management" },
      { title: "HKTVmall", href: "/hktvmall-seller-management/", desc: "HKTVmall seller management" },
      { title: "PChome", href: "/pchome-seller-management/", desc: "PChome seller management" },
      { title: "Momo", href: "/momo-seller-management/", desc: "Momo seller management" },
      { title: "ZOZOTOWN", href: "/zozotown-seller-management/", desc: "ZOZOTOWN seller management" },
      { title: "Musinsa", href: "/musinsa-seller-management/", desc: "Musinsa seller management" },
      { title: "SSG.com", href: "/ssg-seller-management/", desc: "SSG.com seller management" },
      { title: "LotteON", href: "/lotteon-seller-management/", desc: "LotteON seller management" },
      { title: "Snapdeal", href: "/snapdeal-seller-management/", desc: "Snapdeal seller management" },
      { title: "Tata CLiQ", href: "/tata-cliq-seller-management/", desc: "Tata CLiQ seller management" },
      { title: "FirstCry", href: "/firstcry-seller-management/", desc: "FirstCry seller management" },
      { title: "Pepperfry", href: "/pepperfry-seller-management/", desc: "Pepperfry seller management" },
      { title: "Vipshop", href: "/vipshop-seller-management/", desc: "Vipshop seller management" },
      { title: "Suning", href: "/suning-seller-management/", desc: "Suning seller management" },
      { title: "Fruugo", href: "/fruugo-seller-management/", desc: "Fruugo seller management" },
      { title: "OnBuy", href: "/onbuy-seller-management/", desc: "OnBuy seller management" },
      { title: "Debenhams", href: "/debenhams-seller-management/", desc: "Debenhams seller management" },
      { title: "B&Q", href: "/bandq-seller-management/", desc: "B&Q seller management" },
      { title: "Superdrug", href: "/superdrug-seller-management/", desc: "Superdrug seller management" },
      { title: "Check24", href: "/check24-seller-management/", desc: "Check24 seller management" },
      { title: "Conrad", href: "/conrad-seller-management/", desc: "Conrad seller management" },
      { title: "Breuninger", href: "/breuninger-seller-management/", desc: "Breuninger seller management" },
      { title: "Auchan", href: "/auchan-seller-management/", desc: "Auchan seller management" },
      { title: "Boulanger", href: "/boulanger-seller-management/", desc: "Boulanger seller management" },
      { title: "Darty", href: "/darty-seller-management/", desc: "Darty seller management" },
      { title: "Spartoo", href: "/spartoo-seller-management/", desc: "Spartoo seller management" },
      { title: "PcComponentes", href: "/pccomponentes-seller-management/", desc: "PcComponentes seller management" },
      { title: "CDON", href: "/cdon-seller-management/", desc: "CDON seller management" },
      { title: "Boozt", href: "/boozt-seller-management/", desc: "Boozt seller management" },
      { title: "Empik", href: "/empik-seller-management/", desc: "Empik seller management" },
      { title: "x-kom", href: "/x-kom-seller-management/", desc: "x-kom seller management" },
      { title: "Skroutz", href: "/skroutz-seller-management/", desc: "Skroutz seller management" },
      { title: "Kroger Marketplace", href: "/kroger-seller-management/", desc: "Kroger Marketplace seller management" },
      { title: "Best Buy Marketplace", href: "/best-buy-seller-management/", desc: "Best Buy Marketplace seller management" },
      { title: "Lowe's Marketplace", href: "/lowes-seller-management/", desc: "Lowe's Marketplace seller management" },
      { title: "Macy's Marketplace", href: "/macys-seller-management/", desc: "Macy's Marketplace seller management" },
      { title: "Newegg", href: "/newegg-seller-management/", desc: "Newegg seller management" },
      { title: "Casas Bahia", href: "/casas-bahia-seller-management/", desc: "Casas Bahia seller management" },
      { title: "Submarino", href: "/submarino-seller-management/", desc: "Submarino seller management" },
      { title: "Ripley", href: "/ripley-seller-management/", desc: "Ripley seller management" },
      { title: "Sodimac", href: "/sodimac-seller-management/", desc: "Sodimac seller management" },
      { title: "Liverpool", href: "/liverpool-seller-management/", desc: "Liverpool seller management" },
      { title: "Coppel", href: "/coppel-seller-management/", desc: "Coppel seller management" },
      { title: "Elektra", href: "/elektra-seller-management/", desc: "Elektra seller management" },
      { title: "Superbalist", href: "/superbalist-seller-management/", desc: "Superbalist seller management" },
      { title: "Makro", href: "/makro-seller-management/", desc: "Makro seller management" },
      { title: "Mumzworld", href: "/mumzworld-seller-management/", desc: "Mumzworld seller management" },
      { title: "6thStreet", href: "/6thstreet-seller-management/", desc: "6thStreet seller management" },
      { title: "Tradeling", href: "/tradeling-seller-management/", desc: "Tradeling seller management" },
      { title: "Google Merchant Center", href: "/google-merchant-center-management/", desc: "Google Merchant Center management" },
      { title: "Tiendanube / Nuvemshop", href: "/tiendanube-agency/", desc: "Tiendanube and Nuvemshop agency" },
      { title: "Tesco Marketplace", href: "/tesco-seller-management/", desc: "Tesco Marketplace seller management" },
      { title: "Nordstrom", href: "/nordstrom-seller-management/", desc: "Nordstrom seller management" },
      { title: "Ulta", href: "/ulta-seller-management/", desc: "Ulta seller management" },
      { title: "Kohl's", href: "/kohls-seller-management/", desc: "Kohl's seller management" },
      { title: "Michaels", href: "/michaels-seller-management/", desc: "Michaels seller management" },
      { title: "Groupon", href: "/groupon-seller-management/", desc: "Groupon seller management" },
      { title: "Wish", href: "/wish-seller-management/", desc: "Wish seller management" },
      { title: "Back Market", href: "/back-market-seller-management/", desc: "Back Market seller management" },
      { title: "Heureka", href: "/heureka-seller-management/", desc: "Heureka seller management" },
      { title: "Kleinanzeigen", href: "/kleinanzeigen-seller-management/", desc: "Kleinanzeigen seller management" },
      { title: "Marktplaats", href: "/marktplaats-seller-management/", desc: "Marktplaats seller management" },
      { title: "Chrono24", href: "/chrono24-seller-management/", desc: "Chrono24 seller management" },
      { title: "Douglas", href: "/douglas-seller-management/", desc: "Douglas seller management" },
      { title: "Qoo10 Japan", href: "/qoo10-seller-management/", desc: "Qoo10 Japan seller management" },
      { title: "Dewu / POIZON", href: "/dewu-poizon-seller-management/", desc: "Dewu / POIZON seller management" },
      { title: "Auction.co.kr", href: "/auction-korea-seller-management/", desc: "Auction.co.kr seller management" },
      { title: "Ably", href: "/ably-seller-management/", desc: "Ably seller management" },
      { title: "Cafe24", href: "/cafe24-agency/", desc: "Cafe24 agency" },
      { title: "SHOPLINE", href: "/shopline-agency/", desc: "SHOPLINE agency" },
      { title: "ONDC", href: "/ondc-seller-management/", desc: "ONDC seller management" },
      { title: "JioMart", href: "/jiomart-seller-management/", desc: "JioMart seller management" },
      { title: "Woolworths MarketPlus", href: "/woolworths-marketplus-seller-management/", desc: "Woolworths MarketPlus seller management" },
      { title: "Bunnings", href: "/bunnings-seller-management/", desc: "Bunnings seller management" },
      { title: "Netshoes", href: "/netshoes-seller-management/", desc: "Netshoes seller management" },
      { title: "MadeiraMadeira", href: "/madeiramadeira-seller-management/", desc: "MadeiraMadeira seller management" },
      { title: "ÇiçekSepeti", href: "/ciceksepeti-seller-management/", desc: "ÇiçekSepeti seller management" },
      { title: "Pazarama", href: "/pazarama-seller-management/", desc: "Pazarama seller management" },
      { title: "OpenSooq", href: "/opensooq-seller-management/", desc: "OpenSooq seller management" },
      { title: "Dangdang", href: "/dangdang-seller-management/", desc: "Dangdang seller management" },
      { title: "Zhuanzhuan", href: "/zhuanzhuan-seller-management/", desc: "Zhuanzhuan seller management" },
      { title: "Rakuten Rakuma", href: "/rakuma-seller-management/", desc: "Rakuten Rakuma seller management" },
      { title: "Yahoo! Fleamarket Japan", href: "/yahoo-fleamarket-japan-seller-management/", desc: "Yahoo! Fleamarket Japan seller management" },
      { title: "Yahoo! Auctions Japan", href: "/yahoo-auctions-japan-seller-management/", desc: "Yahoo! Auctions Japan seller management" },
      { title: "minne", href: "/minne-seller-management/", desc: "minne seller management" },
      { title: "Creema", href: "/creema-seller-management/", desc: "Creema seller management" },
      { title: "BUYMA", href: "/buyma-seller-management/", desc: "BUYMA seller management" },
      { title: "SNKRDUNK", href: "/snkrdunk-seller-management/", desc: "SNKRDUNK seller management" },
      { title: "Youzan", href: "/youzan-agency/", desc: "Youzan agency" },
      { title: "Weimob", href: "/weimob-agency/", desc: "Weimob agency" },
      { title: "SHOPLAZZA", href: "/shoplazza-agency/", desc: "SHOPLAZZA agency" },
      { title: "BASE Japan", href: "/base-japan-agency/", desc: "BASE Japan agency" },
      { title: "Zigzag", href: "/zigzag-seller-management/", desc: "Zigzag seller management" },
      { title: "Ohouse", href: "/ohouse-seller-management/", desc: "Ohouse seller management" },
      { title: "Bunjang", href: "/bunjang-seller-management/", desc: "Bunjang seller management" },
      { title: "KREAM", href: "/kream-seller-management/", desc: "KREAM seller management" },
      { title: "idus", href: "/idus-seller-management/", desc: "idus seller management" },
      { title: "Kurly", href: "/kurly-seller-management/", desc: "Kurly seller management" },
      { title: "Pinkoi", href: "/pinkoi-seller-management/", desc: "Pinkoi seller management" },
      { title: "Ruten", href: "/ruten-seller-management/", desc: "Ruten seller management" },
      { title: "Zalora", href: "/zalora-seller-management/", desc: "Zalora seller management" },
      { title: "Cho Tot", href: "/cho-tot-seller-management/", desc: "Cho Tot seller management" },
      { title: "Kaidee", href: "/kaidee-seller-management/", desc: "Kaidee seller management" },
      { title: "ikman", href: "/ikman-seller-management/", desc: "ikman seller management" },
      { title: "Hamrobazar", href: "/hamrobazar-seller-management/", desc: "Hamrobazar seller management" },
      { title: "Pickaboo", href: "/pickaboo-seller-management/", desc: "Pickaboo seller management" },
      { title: "Udaan", href: "/udaan-b2b-agency/", desc: "Udaan B2B agency" },
      { title: "Moglix", href: "/moglix-b2b-agency/", desc: "Moglix B2B agency" },
      { title: "GeM India", href: "/gem-india-b2b-agency/", desc: "GeM India B2B agency" },
      { title: "STORES.jp", href: "/stores-japan-agency/", desc: "STORES.jp agency" },
      { title: "MakeShop", href: "/makeshop-agency/", desc: "MakeShop agency" },
      { title: "Dukaan", href: "/dukaan-agency/", desc: "Dukaan agency" },
      { title: "Kmart Australia", href: "/kmart-australia-seller-management/", desc: "Kmart Australia seller management" },
      { title: "Myer", href: "/myer-seller-management/", desc: "Myer seller management" },
      { title: "THE ICONIC", href: "/the-iconic-seller-management/", desc: "THE ICONIC seller management" },
      { title: "Mighty Ape", href: "/mighty-ape-seller-management/", desc: "Mighty Ape seller management" },
      { title: "The Warehouse NZ", href: "/the-warehouse-nz-seller-management/", desc: "The Warehouse NZ seller management" },
      { title: "The Range", href: "/the-range-seller-management/", desc: "The Range seller management" },
      { title: "Mountain Warehouse", href: "/mountain-warehouse-seller-management/", desc: "Mountain Warehouse seller management" },
      { title: "Halfords", href: "/halfords-seller-management/", desc: "Halfords seller management" },
      { title: "Not On The High Street", href: "/not-on-the-high-street-seller-management/", desc: "Not On The High Street seller management" },
      { title: "Wolf & Badger", href: "/wolf-and-badger-seller-management/", desc: "Wolf & Badger seller management" },
      { title: "Secret Sales", href: "/secret-sales-seller-management/", desc: "Secret Sales seller management" },
      { title: "BrandAlley", href: "/brandalley-seller-management/", desc: "BrandAlley seller management" },
      { title: "Folksy", href: "/folksy-seller-management/", desc: "Folksy seller management" },
      { title: "Harvey Nichols", href: "/harvey-nichols-seller-management/", desc: "Harvey Nichols seller management" },
      { title: "GALERIA", href: "/galeria-seller-management/", desc: "GALERIA seller management" },
      { title: "OBI", href: "/obi-seller-management/", desc: "OBI seller management" },
      { title: "BAUHAUS", href: "/bauhaus-seller-management/", desc: "BAUHAUS seller management" },
      { title: "home24", href: "/home24-seller-management/", desc: "home24 seller management" },
      { title: "XXXLutz", href: "/xxxlutz-seller-management/", desc: "XXXLutz seller management" },
      { title: "limango", href: "/limango-seller-management/", desc: "limango seller management" },
      { title: "BestSecret", href: "/bestsecret-seller-management/", desc: "BestSecret seller management" },
      { title: "Redcare Pharmacy", href: "/redcare-seller-management/", desc: "Redcare Pharmacy seller management" },
      { title: "Fressnapf", href: "/fressnapf-seller-management/", desc: "Fressnapf seller management" },
      { title: "zooplus", href: "/zooplus-seller-management/", desc: "zooplus seller management" },
      { title: "AUTODOC", href: "/autodoc-seller-management/", desc: "AUTODOC seller management" },
      { title: "refurbed", href: "/refurbed-seller-management/", desc: "refurbed seller management" },
      { title: "Manor", href: "/manor-seller-management/", desc: "Manor seller management" },
      { title: "ricardo.ch", href: "/ricardo-ch-seller-management/", desc: "ricardo.ch seller management" },
      { title: "willhaben", href: "/willhaben-seller-management/", desc: "willhaben seller management" },
      { title: "Shpock", href: "/shpock-seller-management/", desc: "Shpock seller management" },
      { title: "Veepee", href: "/veepee-seller-management/", desc: "Veepee seller management" },
      { title: "Showroomprivé", href: "/showroomprive-seller-management/", desc: "Showroomprivé seller management" },
      { title: "Galeries Lafayette", href: "/galeries-lafayette-seller-management/", desc: "Galeries Lafayette seller management" },
      { title: "Printemps", href: "/printemps-seller-management/", desc: "Printemps seller management" },
      { title: "Maisons du Monde", href: "/maisons-du-monde-seller-management/", desc: "Maisons du Monde seller management" },
      { title: "Cultura", href: "/cultura-seller-management/", desc: "Cultura seller management" },
      { title: "Alltricks", href: "/alltricks-seller-management/", desc: "Alltricks seller management" },
      { title: "Conforama", href: "/conforama-seller-management/", desc: "Conforama seller management" },
      { title: "E.Leclerc", href: "/e-leclerc-seller-management/", desc: "E.Leclerc seller management" },
      { title: "Bricomarché", href: "/bricomarche-seller-management/", desc: "Bricomarché seller management" },
    ],
  },
  {
    title: "Proof & Expertise",
    icon: "fa-solid fa-briefcase",
    id: "proof-expertise",
    entries: [
      { title: "Case Studies", href: "/case-studies/", desc: "Client results with the methodology behind them" },
      { title: "Industries", href: "/industries/", desc: "Category-specific strategy across nine verticals" },
      { title: "Locations We Serve", href: "/locations-we-serve/", desc: "USA, UK, Canada, Australia and the UAE" },
      { title: "Testimonials", href: "/testimonials/", desc: "Client testimonials by service, results snapshot and client stories" },
      { title: "NutriBlend review", href: "/testimonials/nutriblend-review/", desc: "Marisa Chen, VP Growth, on a brief we rejected and a delivery date that fixed the churn" },
      { title: "Vac & Vacuums review", href: "/testimonials/vac-vacuums-review/", desc: "Devin Okafor, Founder, on one catalogue behind both a price war and a returns problem" },
      { title: "Kitchenary review", href: "/testimonials/kitchenary-review/", desc: "Priya Raghavan, eCommerce Director, on revenue growing while profit stood still" },
      { title: "Lumen Atelier review", href: "/testimonials/lumen-atelier-review/", desc: "Violet Hina, Head of Growth, on three agencies restructuring an account that was never the problem" },
      { title: "Sabaa Beauty review", href: "/testimonials/sabaa-beauty-review/", desc: "Shams Al-Gharbi, Managing Director, on an Arabic menu over an English catalogue and the cost at the door" },
      { title: "Verdano Foods review", href: "/testimonials/verdano-foods-review/", desc: "William Josh, Operations Director, on quoting a longer delivery window and watching conversion rise" },
      { title: "Partners", href: "/partners/", desc: "Referral, white-label, technology and affiliate partnership programs" },
      { title: "Portfolio", href: "/portfolio/", desc: "Twelve selected engagements with baselines, work shipped and results" },
      { title: "Kitchenary case study", href: "/kitchenary-home-kitchen-shopify-usa/", desc: "Management + Shopify + Home & Furniture + USA" },
      { title: "Lumen Atelier case study", href: "/lumen-atelier-fashion-ppc-shopify-usa/", desc: "PPC + Shopify + Fashion & Apparel + USA" },
      { title: "Vac & Vacuums case study", href: "/vac-vacuums-amazon-marketplace-europe/", desc: "Marketplace + Amazon + Electronics + Europe" },
      { title: "NutriBlend case study", href: "/nutriblend-supplements-retention-uk/", desc: "Retention + WooCommerce + Wellness + UK" },
      { title: "Sabaa Beauty case study", href: "/sabaa-beauty-noon-seo-gcc/", desc: "SEO + Noon + Beauty + Gulf" },
      { title: "Verdano Foods case study", href: "/verdano-foods-bigcommerce-cro-australia/", desc: "CRO + BigCommerce + Food + Australia" },
    ],
  },
  {
    title: "Resources",
    icon: "fa-solid fa-book",
    id: "resources",
    entries: [
      { title: "Resources", href: "/resources/", desc: "Insights, guides, case studies and tools in one index" },
      { title: "Insights", href: "/blog/", desc: "Ten articles across seven eCommerce disciplines" },
      { title: "Guides", href: "/guides/", desc: "Procedures you can run yourself, published in full" },
      { title: "Comparisons", href: "/guides/comparisons/", desc: "Head-to-head platform and marketplace comparisons, with a decision at the end" },
      { title: "Shopify vs WooCommerce", href: "/guides/comparisons/shopify-vs-woocommerce/", desc: "Cost, maintenance, SEO, checkout, scale and the cost of switching later" },
      { title: "Amazon vs Walmart Marketplace", href: "/guides/comparisons/amazon-vs-walmart-marketplace/", desc: "Demand, fees, listings, advertising, fulfilment and operational load" },
      { title: "Best eCommerce Platform for SEO", href: "/guides/comparisons/best-ecommerce-platform-for-seo/", desc: "Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and headless on URL control, facets, speed and migration risk" },
      { title: "Etsy SEO Tools Compared", href: "/guides/comparisons/etsy-seo-tools/", desc: "Six Etsy SEO tools compared on price, limits and what each is actually good at, with no affiliate links" },
      { title: "Checklists", href: "/resources/checklists/", desc: "Working checklists for SEO, conversion and marketplace listings" },
      { title: "eCommerce SEO Checklist", href: "/resources/checklists/ecommerce-seo-checklist/", desc: "Forty-two checks across indexation, architecture, product pages and content" },
      { title: "eCommerce CRO Checklist", href: "/resources/checklists/ecommerce-cro-checklist/", desc: "Forty checks on product page, basket, checkout and measurement" },
      { title: "Amazon Listing Checklist", href: "/resources/checklists/amazon-listing-checklist/", desc: "Thirty-eight checks to run before putting advertising behind a listing" },
      { title: "Shopify SEO Checklist", href: "/resources/checklists/shopify-seo-checklist/", desc: "Forty-two checks written for Shopify: duplicate paths, handles, theme speed and app bloat" },
      { title: "eCommerce Launch Checklist", href: "/resources/checklists/ecommerce-launch-checklist/", desc: "Forty-two checks before a new store takes its first order, starting with the commercial model" },
      { title: "eCommerce Migration Checklist", href: "/resources/checklists/ecommerce-migration-checklist/", desc: "Forty-two checks for a replatform, starting with the redirect map" },
      { title: "Website Audit Checklist", href: "/resources/checklists/website-audit-checklist/", desc: "Forty-two technical checks across crawlability, indexation, performance and measurement" },
      { title: "Product Page Optimization Checklist", href: "/resources/checklists/product-page-optimization-checklist/", desc: "Forty-two checks on the buying decision, imagery, copy, variants, reviews and search visibility" },
      { title: "eCommerce PPC Checklist", href: "/resources/checklists/ecommerce-ppc-checklist/", desc: "Forty-two Google Ads checks from conversion tracking through to break-even ROAS" },
      { title: "Templates", href: "/resources/templates/", desc: "Downloadable XLSX and DOCX files with working formulas" },
      { title: "Keyword Research Template", href: "/resources/templates/keyword-research-template/", desc: "Keyword list, page map and cluster workbook with opportunity scoring" },
      { title: "eCommerce KPI Dashboard Template", href: "/resources/templates/ecommerce-kpi-dashboard-template/", desc: "Monthly trading, channel mix and contribution margin workbook" },
      { title: "Product Description Template", href: "/resources/templates/product-description-template/", desc: "Structured product copy brief with specification and SEO fields" },
      { title: "eCommerce Content Calendar", href: "/resources/templates/ecommerce-content-calendar/", desc: "Fifty-two dated weeks with trading dates, content pillars and status counters" },
      { title: "Google Shopping Campaign Template", href: "/resources/templates/google-shopping-campaign-template/", desc: "Six campaign structures compared, a build sheet and the negative lists to create first" },
      { title: "eCommerce Audit Template", href: "/resources/templates/ecommerce-audit-template/", desc: "A findings workbook that scores severity, confidence and effort and ranks automatically" },
      { title: "eCommerce Marketing Plan Template", href: "/resources/templates/ecommerce-marketing-plan-template/", desc: "A nine-section plan document with a twelve-month channel budget workbook" },
      { title: "SEO Audit Template", href: "/resources/templates/seo-audit-template/", desc: "An eight-section client-facing audit report with five findings and a ninety-day sequence" },
      { title: "Product Page Brief Template", href: "/resources/templates/product-page-brief-template/", desc: "Copy, shot list, variants, proof, search requirements and twelve acceptance criteria" },
      { title: "PPC Budget Template", href: "/resources/templates/ppc-budget-template/", desc: "Campaign-level pacing with projected month-end spend and variance" },
      { title: "CRO Testing Template", href: "/resources/templates/cro-testing-template/", desc: "A test log that sizes tests before they run and judges them with a two-proportion z test" },
      { title: "Email Calendar Template", href: "/resources/templates/email-calendar-template/", desc: "A send plan with results, a nine-flow lifecycle inventory and cadence rules" },
      { title: "Marketplace Listing Template", href: "/resources/templates/marketplace-listing-template/", desc: "Listing copy with live character checks against Amazon, eBay, Walmart and Etsy limits" },
      { title: "Competitor Analysis Template", href: "/resources/templates/competitor-analysis-template/", desc: "Ten competitors across fourteen dimensions, with gap scoring and priority" },
      { title: "International Expansion Template", href: "/resources/templates/international-expansion-template/", desc: "A market selection scorecard with contribution margin and break-even ROAS per market" },
      { title: "Glossary", href: "/resources/glossary/", desc: "An A to Z of 104 eCommerce terms, defined by practitioners" },
      { title: "ROAS", href: "/resources/glossary/roas/", desc: "Return on ad spend: formula, worked example and break-even calculation" },
      { title: "ACoS", href: "/resources/glossary/acos/", desc: "Advertising cost of sale, TACoS and break-even ACoS explained" },
      { title: "Average Order Value", href: "/resources/glossary/average-order-value/", desc: "AOV: the formula, the three levers, and when raising it costs money" },
      { title: "eCommerce (definition)", href: "/resources/glossary/ecommerce/", desc: "What eCommerce covers, the models inside it and the terms that sit next to it" },
      { title: "Statistics", href: "/resources/statistics/", desc: "Sourced eCommerce market data, every figure with publisher, year and sample" },
      { title: "Tools & Calculators", href: "/tools/", desc: "Twenty free tools: Amazon FBA, Shopify and Etsy fees, revenue, margin, discounts, order value, ROAS, TACoS, ROI, lifetime value, PPC budgets, meta descriptions and product copy" },
      { title: "Break-even ROAS calculator", href: "/tools/break-even-roas-calculator/", desc: "The return on ad spend a campaign must beat before it makes money" },
      { title: "Cart abandonment calculator", href: "/tools/cart-abandonment-calculator/", desc: "What abandoned checkouts are worth, in contribution rather than revenue" },
      { title: "Break-even ACoS calculator", href: "/tools/break-even-acos-calculator/", desc: "Your Amazon break-even after referral fees and FBA, plus the TACoS equivalent" },
      { title: "eCommerce Profit Margin Calculator", href: "/tools/ecommerce-profit-margin-calculator/", desc: "Calculator — gross margin, contribution per order and net profit after marketing, from six inputs" },
      { title: "eCommerce ROI Calculator", href: "/tools/ecommerce-roi-calculator/", desc: "Calculator — return on a marketing investment using contribution, with the ROAS shown for contrast" },
      { title: "ROAS Calculator", href: "/tools/roas-calculator/", desc: "Calculator — channel, combined and blended ROAS, and how much revenue the platforms count twice" },
      { title: "Customer Acquisition Cost Calculator", href: "/tools/customer-acquisition-cost-calculator/", desc: "Calculator — blended and paid CAC, the break-even your margin supports, and payback in orders" },
      { title: "Customer Lifetime Value Calculator", href: "/tools/customer-lifetime-value-calculator/", desc: "Calculator — lifetime value on contribution, discounted to today, with the LTV to CAC ratio" },
      { title: "Conversion Rate Calculator", href: "/tools/conversion-rate-calculator/", desc: "Calculator — the headline rate plus four step rates, so the leaking step is visible" },
      { title: "Amazon TACoS Calculator", href: "/tools/amazon-tacos-calculator/", desc: "Calculator — TACoS beside ACoS and organic share, with the break-even your margin carries" },
      { title: "Discount & Profit Calculator", href: "/tools/discount-profit-calculator/", desc: "Calculator — margin after a discount and the extra volume needed to stand still" },
      { title: "LTV Calculator", href: "/tools/ltv-calculator/", desc: "Calculator — lifetime value from a repeat purchase rate, with how much lands in your horizon" },
      { title: "PPC Budget Calculator", href: "/tools/ppc-budget-calculator/", desc: "Calculator — the paid media budget a revenue target needs, plus the ROAS it implies" },
      { title: "Average Order Value Calculator", href: "/tools/average-order-value-calculator/", desc: "Calculator — AOV, items per order, item price and whether your delivery threshold works" },
      { title: "eCommerce Revenue Calculator", href: "/tools/ecommerce-revenue-calculator/", desc: "Calculator — revenue from sessions, conversion and order value, projected at your growth rate" },
      { title: "Amazon FBA Profit Calculator", href: "/tools/amazon-fba-profit-calculator/", desc: "Calculator — profit per FBA unit after every Amazon fee, with break-even ACoS and return on cost" },
      { title: "Shopify Profit Calculator", href: "/tools/shopify-profit-calculator/", desc: "Calculator — contribution per order and the monthly orders your plan and apps require" },
      { title: "Etsy Fee Calculator", href: "/tools/etsy-fee-calculator/", desc: "Calculator — listing, transaction, payment processing, regulatory and Offsite Ads fees by country" },
      { title: "Meta Description Generator", href: "/tools/meta-description-generator/", desc: "Generator — five meta description drafts with character and pixel counts and a Google snippet preview" },
      { title: "Product Description Generator", href: "/tools/product-description-generator/", desc: "Generator — a listing title measured against marketplace limits, bullet points and two description lengths" },
      { title: "Cart Abandonment Statistics", href: "/resources/statistics/cart-abandonment/", desc: "The abandonment rate, every stated reason, and what each one costs to fix" },
      { title: "eCommerce Conversion Rate Benchmarks", href: "/resources/statistics/ecommerce-conversion-rate/", desc: "Conversion rate benchmarks by device, channel and category, each with its original source and year" },
      { title: "The Complete Guide to Shopify SEO", href: "/guides/shopify-seo/", desc: "Complete guide — eight chapters on Shopify URL structure, collections, technical SEO and measurement" },
      { title: "The Complete Guide to Etsy SEO", href: "/guides/etsy-seo/", desc: "Complete guide — eight chapters on Etsy search, tags, listing quality and the service signals" },
      { title: "The Complete Guide to eCommerce Marketing", href: "/guides/ecommerce-marketing/", desc: "Complete guide — eight chapters on constraints, unit economics, channels, conversion, retention and measurement" },
      { title: "The Complete Guide to eCommerce SEO", href: "/guides/ecommerce-seo/", desc: "Complete guide — eight chapters on demand mapping, category architecture, facets, product content and measurement" },
      { title: "eCommerce PPC & Paid Advertising Guide", href: "/guides/ecommerce-ppc/", desc: "Complete guide — eight chapters on profit targets, account structure, Shopping feeds, paid social and pacing" },
      { title: "eCommerce Conversion Rate Optimization Guide", href: "/guides/ecommerce-cro/", desc: "Complete guide — eight chapters on funnel diagnosis, category, product, checkout, speed and sized testing" },
      { title: "eCommerce Customer Retention & Email Marketing Guide", href: "/guides/customer-retention/", desc: "Complete guide — eight chapters on customer value, cohorts, segmentation, the five flows and deliverability" },
      { title: "Marketplace Selling & Growth Guide", href: "/guides/marketplace-selling/", desc: "Complete guide — eight chapters on channel fit, fees, listings, ranking, retail media and operations" },
      { title: "International eCommerce Expansion Guide", href: "/guides/international-expansion/", desc: "Complete guide — eight chapters on readiness, market selection, landed cost, hreflang, localisation and logistics" },
      { title: "eCommerce Growth Guide", href: "/guides/ecommerce-growth/", desc: "Complete guide — eight chapters on the growth equation, stages, order value, cash, forecasting and cadence" },
      { title: "eCommerce Growth Assessment", href: "/ecommerce-growth-assessment/", desc: "Guide — the diagnosis we run before touching a budget" },
      { title: "Why eCommerce Audits Find the Wrong Problem", href: "/blog/why-ecommerce-audits-find-the-wrong-problem/", desc: "Timing, message order and how to measure recovery honestly" },
      { title: "Marketplace Launch Checklist", href: "/blog/marketplace-expansion-checklist/", desc: "Guide — five readiness gates before a second marketplace" },
      { title: "The Product Page Standard", href: "/blog/nine-product-page-elements-that-move-conversion/", desc: "Guide — nine elements that move conversion, four that do not" },
      { title: "Cutting Amazon ACoS", href: "/blog/cut-amazon-acos-campaign-architecture/", desc: "Campaign architecture that lowers cost without losing volume" },
      { title: "Category Pages in eCommerce SEO", href: "/blog/category-pages-are-undervalued-in-ecommerce-seo/", desc: "The page layer that carries most commercial search demand" },
      { title: "Getting Products Cited by AI Assistants", href: "/blog/get-products-cited-by-ai-assistants/", desc: "Structured data, content and review signals that make a catalogue quotable" },
      { title: "The Abandoned Cart Flow Structure", href: "/blog/abandoned-cart-flow-structure/", desc: "Timing, message order and how to measure recovery honestly" },
      { title: "Feed Optimisation in Google Shopping", href: "/blog/feed-optimisation-google-shopping/", desc: "Why product data decides more performance than bidding does" },
      { title: "When to Outsource eCommerce Management", href: "/blog/when-to-outsource-ecommerce-management/", desc: "When to hire, when to appoint and when neither will help" },
      { title: "Why ROAS Reports Hide Margin Problems", href: "/blog/why-roas-reports-hide-margin-problems/", desc: "Rebuilding reporting around contribution margin" },
      { title: "The Margin Memo Newsletter", href: "/blog/#newsletter", desc: "A fortnightly email for eCommerce operators" },
      { title: "Topic archives", href: "/resources/#res-topics", desc: "Seven discipline archives: operations, marketplaces, SEO, PPC, conversion, retention and AI search" },
      { title: "FAQs", href: "/faqs/", desc: "Answers to 33 questions about how we work" },
    ],
  },
  {
    title: "Legal & Policies",
    icon: "fa-solid fa-lock",
    id: "legal-policies",
    entries: [
      { title: "Privacy Policy", href: "/privacy-policy/", desc: "How we collect, use and protect personal data" },
      { title: "Cookies Policy", href: "/cookies-policy/", desc: "Every cookie this site sets and how to control it" },
      { title: "GDPR Compliance", href: "/gdpr-compliance/", desc: "Our obligations and your rights under the GDPR" },
      { title: "Affiliate Disclaimer", href: "/affiliate-disclaimer/", desc: "Commercial relationships and how we disclose them" },
      { title: "Site Map", href: "/site-map/", desc: "This page" },
    ],
  },
  {
    title: "For Search Engines",
    icon: "fa-solid fa-magnifying-glass",
    id: "for-search-engines",
    entries: [
      { title: "XML Sitemap", href: "/sitemap.xml", desc: "Machine-readable sitemap submitted to search engines" },
      { title: "robots.txt", href: "/robots.txt", desc: "Crawler directives for this site" },
    ],
  },
];

export default function SiteMapPage() {
  return (
    <>
      {/* 1. Hero — H1 + intro only, on flat #F7F9FC, centered (live). */}
      <section className="section sm-page sm-hero">
        <div className="container">
          <div className="sm-hero-inner">
            <h1>Site Map</h1>
            <p className="sm-hero-intro">
              Every page on this site, grouped and described. If you are looking
              for something specific and cannot find it here,{" "}
              <Link href="/contact/">tell us</Link> and we will point you at it.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Sitemap index — centered header (pill + H2 + note) above a 3-col
          grid of white group cards; entries are plain blue links with a
          one-line grey description, not cards (live). */}
      <section className="section sm-page sm-index">
        <div className="container">
          <div className="sm-index-head">
            <Pill icon="fa-solid fa-layer-group" center>
              All Pages
            </Pill>
            <h2 className="sm-h2">352 destinations across nine groups</h2>
            <p className="sm-index-note">
              Human-readable version. Search engines should use the{" "}
              <Link href="/sitemap.xml">XML sitemap</Link>.
            </p>
          </div>
          <div className="sm-groups">
            {groups.map((g) => (
              <article className="sm-group-card" key={g.id} id={g.id}>
                <div className="sm-group-head">
                  <span className="sm-group-icon" aria-hidden="true">
                    <i className={g.icon} />
                  </span>
                  <h3>{g.title}</h3>
                </div>
                {g.entries.map((e) => (
                  <div className="sm-entry" key={`${g.id}-${e.href}-${e.title}`}>
                    <h6 className="sm-entry-title">
                      <Link href={e.href}>{e.title}</Link>
                    </h6>
                    <h6 className="sm-entry-desc">{e.desc}</h6>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How this site is structured — left-aligned on #F7F9FC (live). */}
      <section className="section section-soft sm-page sm-structure">
        <div className="container">
          <div className="sm-structure-inner">
            <h2 className="sm-structure-h2">How this site is structured</h2>
            <p>
              The information architecture follows how eCommerce brands actually
              evaluate an agency, rather than how agencies like to describe
              themselves. <strong>Services</strong> answers what we do,{" "}
              <strong>Case Studies</strong> answers whether it works,{" "}
              <strong>Industries</strong> and <strong>Locations</strong> answer
              whether it works for someone like you, and <strong>About</strong>{" "}
              answers who would be doing it.
            </p>
            <p>
              Every page carries a unique meta title and description, a single
              H1, a logical heading hierarchy, descriptive alt text on images
              and structured data appropriate to its type — Organization and
              FAQPage on the home page, Service on the services page,
              BreadcrumbList throughout.
            </p>
            <h3>Accessibility</h3>
            <p>
              The site targets WCAG 2.1 AA: semantic landmarks, a skip link,
              visible focus states, keyboard-operable navigation and accordions,
              colour contrast checked against the palette, and full support for
              prefers-reduced-motion. If you hit an accessibility barrier, email{" "}
              <a href="mailto:hello@dazzlecommerce.com">hello@dazzlecommerce.com</a>{" "}
              and we will fix it.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Final CTA — blue gradient panel (live), white calendar button +
          ghost button, horizontal check row. */}
      <section className="section final-cta final-cta-blue sm-page sm-cta">
        <div className="container">
          <h2>Found what you were looking for?</h2>
          <p className="lead">
            If not, a two-minute conversation usually beats another twenty
            minutes of clicking around.
          </p>
          <div className="btn-row">
            <Link className="tm-btn tm-btn-white" href="/book-a-strategy-call/">
              <i className="fa-regular fa-calendar-days" aria-hidden="true" />
              Book a Free Strategy Call
            </Link>
            <Link className="tm-btn tm-btn-ghost sm-ghost" href="/">
              Back to Home
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <ul className="sm-checks">
            {[
              "Free 30-minute call",
              "No long-term contracts",
              "Actionable audit you keep",
            ].map((item) => (
              <li key={item}>
                <i className="fa-regular fa-circle-check" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
