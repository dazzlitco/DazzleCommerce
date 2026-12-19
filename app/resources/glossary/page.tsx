import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Glossary: A to Z of Terms | Dazzle Commerce",
  description:
    "An A to Z eCommerce glossary written by practitioners: 104 terms defined plainly, with full pages on the metrics that decide decisions.",
  alternates: { canonical: "https://dazzlecommerce.com/resources/glossary/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/glossary/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Glossary: A to Z of Terms | Dazzle Commerce",
    description:
      "An A to Z eCommerce glossary written by practitioners: 104 terms defined plainly, with full pages on the metrics that decide decisions.",
    modifiedTime: "2026-09-11T11:50:01-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Glossary: A to Z of Terms | Dazzle Commerce",
    description:
      "An A to Z eCommerce glossary written by practitioners: 104 terms defined plainly, with full pages on the metrics that decide decisions.",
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
    <div className="gls-head">
      <p className="gls-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="gls-lead">{lead}</p>
    </div>
  );
}

const heroChecks = [
  "Written by the team running the accounts, not generated in bulk",
  "Each definition says why the term matters, not just what it stands for",
  "Growing on demand rather than padded to hit a number",
];

const standardChecks = [
  "What the term means, in one or two sentences",
  "Why it matters, or the mistake people make with it",
  "A full page where there is a formula or a decision behind it",
  "No entries generated in bulk to inflate the count",
  "New terms added when they earn a place, not on a schedule",
];

type FullCard = {
  img: string;
  width: number;
  height: number;
  alt: string;
  badge: string;
  title: string;
  href: string | null;
  body: string;
  checks: string[] | null;
  linkLabel: string | null;
};

const fullCards: FullCard[] = [
  {
    img: "/images/gdx-pdp.webp",
    width: 1792,
    height: 1344,
    alt: "Customer browsing an online shopping site on a laptop before deciding to buy",
    badge: "Published",
    title: "eCommerce",
    href: "/resources/glossary/ecommerce/",
    body: "The definition, the seven business models the word actually covers, how an online sale works end to end, and where each model usually loses money.",
    checks: ["Seven models, side by side", "The five stages of a sale", "What counts, and what does not"],
    linkLabel: "Read the definition →",
  },
  {
    img: "/images/tbr-roas.webp",
    width: 1600,
    height: 1000,
    alt: "Hands working through margin calculations with charts and a calculator",
    badge: "Published",
    title: "ROAS",
    href: "/resources/glossary/roas/",
    body: "Return on ad spend: the formula, a worked example, what a good figure actually depends on, and why it can look healthy on an unprofitable channel.",
    checks: ["Formula and worked example", "Break-even ROAS from your own margin", "Why blended beats platform-reported"],
    linkLabel: "Read the comparison →",
  },
  {
    img: "/images/tpm-acos.webp",
    width: 1920,
    height: 1200,
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    badge: "Published",
    title: "ACoS",
    href: "/resources/glossary/acos/",
    body: "Advertising cost of sale on Amazon: how it is calculated, how it relates to TACoS, and how to work out the level your margin can support.",
    checks: ["ACoS, TACoS and the difference", "Break-even ACoS calculation", "What to do when it is too high"],
    linkLabel: "Read the comparison →",
  },
  {
    img: "/images/gls-aov.webp",
    width: 1920,
    height: 1280,
    alt: "Calculator, glasses and folders on a desk used for order value calculations",
    badge: "Published",
    title: "Average order value",
    href: "/resources/glossary/average-order-value/",
    body: "AOV: the formula, the three levers that move it, and why raising it can lower profit if you move the wrong one.",
    checks: ["Formula and worked example", "Three ways to move it", "When raising AOV costs you money"],
    linkLabel: "Read the comparison →",
  },
  {
    img: "/images/ecommerce-audit-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    badge: "In production",
    title: "Customer acquisition cost",
    href: null,
    body: "What an order really costs to buy once agency, tool and creative costs are included, and how it relates to lifetime value.",
    checks: null,
    linkLabel: null,
  },
  {
    img: "/images/email-retention-marketing-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Phone showing unread email notifications",
    badge: "In production",
    title: "Customer lifetime value",
    href: null,
    body: "Why a lifetime value calculated on revenue is misleading, and how to choose the window it is measured over.",
    checks: null,
    linkLabel: null,
  },
  {
    img: "/images/crg-checkout.webp",
    width: 1536,
    height: 1024,
    alt: "Online checkout screen showing payment details and cart",
    badge: "In production",
    title: "Conversion rate",
    href: null,
    body: "What the number hides when it is blended, and which segments actually tell you something you can act on.",
    checks: null,
    linkLabel: null,
  },
];

const tileLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const offLetters = new Set(["J", "X", "Y"]);

type Term = {
  title: string;
  href: string | null;
  body: string;
  fullHref: string | null;
  fullLabel: string | null;
};

const letters: { letter: string; count: string; terms: Term[] }[] = [
  { letter: "A", count: "8 terms", terms: [
    { title: "A/B test", href: null, body: "A controlled comparison of two versions of a page or email, where traffic is split and the difference in outcome is measured. Useful only when you have enough traffic to reach a conclusion in a sensible timeframe.", fullHref: null, fullLabel: null },
    { title: "Abandoned cart", href: null, body: "A basket a shopper filled and left without buying. The rate is a symptom rather than a problem: the cause is usually a cost, a delivery date or a form that appeared too late.", fullHref: null, fullLabel: null },
    { title: "ACoS", href: "/resources/glossary/acos/", body: "Advertising cost of sale. Amazon advertising spend divided by the revenue that advertising produced, expressed as a percentage.", fullHref: "/resources/glossary/acos/", fullLabel: "Full definition →" },
    { title: "A+ Content", href: null, body: "Amazon’s enhanced description format for brand-registered sellers, allowing images, comparison modules and richer layout in place of plain text.", fullHref: null, fullLabel: null },
    { title: "Attribution", href: null, body: "The set of rules deciding which marketing touchpoint gets credit for a sale. Every model is a simplification, and the disagreement between models is usually larger than people expect.", fullHref: null, fullLabel: null },
    { title: "Average order value", href: "/resources/glossary/average-order-value/", body: "Revenue divided by the number of orders over the same period. One of the three levers on revenue, alongside traffic and conversion rate.", fullHref: "/resources/glossary/average-order-value/", fullLabel: "Full definition →" },
    { title: "ASIN", href: null, body: "Amazon Standard Identification Number. The ten-character code identifying a product on Amazon, shared by every seller offering that product.", fullHref: null, fullLabel: null },
    { title: "Affiliate marketing", href: null, body: "Paying a commission to third parties who send you sales. Cost is variable and tied to outcome, which makes it attractive, but attribution overlap with other channels is a persistent problem.", fullHref: null, fullLabel: null }
  ] },
  { letter: "B", count: "6 terms", terms: [
    { title: "Backorder", href: null, body: "An order accepted for stock you do not currently hold, to be fulfilled when it arrives. Handled well it protects revenue; handled badly it produces cancellations and support load.", fullHref: null, fullLabel: null },
    { title: "Bounce rate", href: null, body: "The share of sessions that end without a second interaction. In eCommerce it is a weak signal on its own, because a satisfied visitor can leave after one page.", fullHref: null, fullLabel: null },
    { title: "Brand Registry", href: null, body: "Amazon’s programme for verified brand owners, unlocking enhanced content, additional reporting and tools for reporting listing infringements.", fullHref: null, fullLabel: null },
    { title: "Break-even ROAS", href: null, body: "The return on ad spend at which a campaign covers its costs exactly. Calculated from your contribution margin, and the number that tells you whether a ROAS target is ambitious or absurd.", fullHref: null, fullLabel: null },
    { title: "Bundling", href: null, body: "Selling several products together at a single price. Raises average order value when the combination makes sense to the shopper and lowers conversion when it does not.", fullHref: null, fullLabel: null },
    { title: "Buy box", href: null, body: "The purchase panel on a marketplace product page. On listings with several sellers, only one holds it at a time, and holding it is close to a precondition for selling at all.", fullHref: null, fullLabel: null }
  ] },
  { letter: "C", count: "13 terms", terms: [
    { title: "CAC", href: null, body: "Customer acquisition cost. Total spend on acquiring customers divided by the number of customers acquired. Blended CAC includes agency, tool and creative costs; most reported figures do not.", fullHref: null, fullLabel: null },
    { title: "Canonical tag", href: null, body: "An HTML element naming the preferred version of a page when several URLs show similar content. Wrong canonicals are among the most common and most damaging technical SEO errors.", fullHref: null, fullLabel: null },
    { title: "Cart abandonment rate", href: null, body: "The share of created baskets that never became orders. Useful as a trend rather than against a benchmark, because the definition varies between platforms.", fullHref: null, fullLabel: null },
    { title: "Catalogue", href: null, body: "The complete set of products, variants and attributes a business sells. Catalogue quality quietly determines search, filtering, advertising and marketplace performance.", fullHref: null, fullLabel: null },
    { title: "Chargeback", href: null, body: "A payment reversed by the cardholder’s bank after a dispute. Costs the transaction, the goods and a fee, and a high rate threatens your payment processing.", fullHref: null, fullLabel: null },
    { title: "Churn rate", href: null, body: "The share of subscribers or repeat customers lost over a period. In subscription commerce it usually clusters at a specific delivery number rather than spreading evenly.", fullHref: null, fullLabel: null },
    { title: "Click-through rate", href: null, body: "Clicks divided by impressions. In search it reflects how well a title and description match intent; in advertising it is a creative and targeting signal rather than a business outcome.", fullHref: null, fullLabel: null },
    { title: "Cohort analysis", href: null, body: "Grouping customers by when they first purchased and following each group over time. The clearest way to see whether retention is genuinely improving or the base is just growing.", fullHref: null, fullLabel: null },
    { title: "Contribution margin", href: null, body: "What remains from net revenue after cost of goods, fulfilment and marketing. The number that decides whether growth was worth having, and the one most eCommerce reporting omits.", fullHref: null, fullLabel: null },
    { title: "Conversion rate", href: null, body: "Orders divided by sessions over the same period. Meaningful segmented by device, channel and landing page; misleading as a single blended figure.", fullHref: null, fullLabel: null },
    { title: "Cost of goods sold", href: null, body: "What the products themselves cost you, landed. Excludes marketing and usually excludes fulfilment, which is why gross margin overstates profitability.", fullHref: null, fullLabel: null },
    { title: "Cross-sell", href: null, body: "Recommending a complementary product alongside the one being bought. Works when the recommendation is genuinely related and erodes trust when it is filler.", fullHref: null, fullLabel: null },
    { title: "Customer lifetime value", href: null, body: "The total contribution a customer produces over the whole relationship. Only useful when calculated on contribution rather than revenue, and on a defined window rather than forever.", fullHref: null, fullLabel: null }
  ] },
  { letter: "D", count: "4 terms", terms: [
    { title: "Dayparting", href: null, body: "Varying advertising bids or budgets by time of day or day of week. Worth doing where purchase behaviour genuinely varies, and a distraction where it does not.", fullHref: null, fullLabel: null },
    { title: "Dropshipping", href: null, body: "Selling products a supplier ships directly to your customer. Low capital requirement, low margin, and you own the customer experience without controlling it.", fullHref: null, fullLabel: null },
    { title: "Dynamic pricing", href: null, body: "Adjusting prices automatically in response to demand, competition or stock. Powerful on marketplaces and dangerous without a floor, because repricers race each other downward.", fullHref: null, fullLabel: null },
    { title: "Duplicate content", href: null, body: "The same or near-identical text appearing on several URLs, on your site or across retailers. In eCommerce it is usually supplier product copy, and it is why your page has no argument for ranking.", fullHref: null, fullLabel: null }
  ] },
  { letter: "E", count: "4 terms", terms: [
    { title: "eCommerce", href: "/resources/glossary/ecommerce/", body: "Buying and selling goods or services over the internet, including the payment and fulfilment that complete the transaction. One word covering seven quite different business models.", fullHref: null, fullLabel: null },
    { title: "eCommerce platform", href: null, body: "The software your storefront runs on: Shopify, WooCommerce, BigCommerce, Adobe Commerce and others. The choice decides what changes cost and how fast you can trade.", fullHref: null, fullLabel: null },
    { title: "Email flow", href: null, body: "An automated sequence triggered by behaviour rather than sent on a date, such as a welcome, browse abandonment or win-back series. Usually outperforms campaign email per send.", fullHref: null, fullLabel: null },
    { title: "Enhanced brand content", href: null, body: "A general term for richer product page content on marketplaces, of which Amazon’s A+ Content is the best known example.", fullHref: null, fullLabel: null },
    { title: "Exit rate", href: null, body: "The share of sessions that ended on a given page. Useful for finding where a journey breaks, provided you account for pages where leaving is the normal outcome.", fullHref: null, fullLabel: null }
  ] },
  { letter: "F", count: "5 terms", terms: [
    { title: "FBA", href: null, body: "Fulfilment by Amazon. You send stock to Amazon and they pick, pack, ship and handle returns. Buys Prime eligibility and ties up working capital in their warehouses.", fullHref: null, fullLabel: null },
    { title: "First-party data", href: null, body: "Data collected directly from your own customers and site. More durable than third-party data and increasingly the foundation of both targeting and measurement.", fullHref: null, fullLabel: null },
    { title: "Free shipping threshold", href: null, body: "The order value above which delivery is free. One of the highest-leverage numbers in eCommerce, and one most stores set once and never revisit against carriage cost.", fullHref: null, fullLabel: null },
    { title: "Fulfilment", href: null, body: "Everything between an order being placed and arriving: picking, packing, shipping and returns. Frequently the largest cost line after goods, and frequently absent from marketing reporting.", fullHref: null, fullLabel: null },
    { title: "Product feed", href: null, body: "A structured file of your catalogue sent to shopping channels and marketplaces. Feed quality decides what can be advertised and how it is matched to queries.", fullHref: null, fullLabel: null }
  ] },
  { letter: "G", count: "3 terms", terms: [
    { title: "Gross margin", href: null, body: "Revenue minus cost of goods, as a percentage of revenue. Useful for pricing decisions and insufficient for marketing decisions, because it ignores fulfilment and media.", fullHref: null, fullLabel: null },
    { title: "Google Merchant Center", href: null, body: "Where your product feed is submitted for Google Shopping. Feed errors here silently remove products from advertising, often without anyone noticing.", fullHref: null, fullLabel: null },
    { title: "GTIN", href: null, body: "Global Trade Item Number, the family of standard product identifiers including EAN and UPC. Required by most shopping channels and marketplaces for product matching.", fullHref: null, fullLabel: null }
  ] },
  { letter: "H", count: "2 terms", terms: [
    { title: "Headless commerce", href: null, body: "Separating the storefront from the commerce engine, so the front end is built independently. Buys flexibility at the cost of complexity, and is rarely the constraint a store actually has.", fullHref: null, fullLabel: null },
    { title: "Hreflang", href: null, body: "Markup telling search engines which language and regional version of a page to serve. Getting it wrong sends the wrong market’s page to your customers.", fullHref: null, fullLabel: null }
  ] },
  { letter: "I", count: "3 terms", terms: [
    { title: "Impression share", href: null, body: "The proportion of available advertising impressions you actually received. Tells you how much headroom a campaign has before you need new demand rather than more budget.", fullHref: null, fullLabel: null },
    { title: "Incrementality", href: null, body: "Whether marketing produced sales that would not have happened anyway. The question attribution cannot answer, and the reason branded search ROAS looks so good.", fullHref: null, fullLabel: null },
    { title: "Inventory turnover", href: null, body: "How many times stock is sold and replaced in a period. Low turnover ties up cash and triggers storage costs, particularly in marketplace fulfilment programmes.", fullHref: null, fullLabel: null }
  ] },
  { letter: "K", count: "3 terms", terms: [
    { title: "Keyword cannibalisation", href: null, body: "Two or more pages competing for the same search intent, so each performs worse than one would. The most common and most expensive error in eCommerce keyword research.", fullHref: null, fullLabel: null },
    { title: "Keyword difficulty", href: null, body: "A tool’s estimate of how hard a term is to rank for. Comparable between rows in the same tool and not comparable between tools or against an absolute.", fullHref: null, fullLabel: null },
    { title: "KPI", href: null, body: "A measure chosen because a decision depends on it. A number nobody would act on differently is a metric, not a KPI, and reporting it dilutes attention.", fullHref: null, fullLabel: null }
  ] },
  { letter: "L", count: "5 terms", terms: [
    { title: "Landing page", href: null, body: "The page a visitor arrives on. In eCommerce it is far more often a product or category page than a homepage, which is where most optimisation attention still goes.", fullHref: null, fullLabel: null },
    { title: "Last-click attribution", href: null, body: "Giving all credit to the final touchpoint before purchase. Simple, universally understood, and systematically biased toward the channels that close rather than those that create demand.", fullHref: null, fullLabel: null },
    { title: "Lifecycle marketing", href: null, body: "Communication mapped to where a customer is in their relationship with you rather than to a campaign calendar. Usually the highest-return email work available.", fullHref: null, fullLabel: null },
    { title: "Listing quality score", href: null, body: "Walmart Marketplace’s published measure of listing completeness and quality. Unusually transparent among marketplaces, because it tells you exactly what to fix.", fullHref: null, fullLabel: null },
    { title: "Long-tail keyword", href: null, body: "A longer, more specific search phrase with lower volume and usually higher intent. In eCommerce these are frequently where the profitable demand hides.", fullHref: null, fullLabel: null }
  ] },
  { letter: "M", count: "5 terms", terms: [
    { title: "MAP pricing", href: null, body: "Minimum advertised price. A policy setting the lowest price a reseller may advertise, used to stop a brand’s own channel network racing itself to the bottom.", fullHref: null, fullLabel: null },
    { title: "Marketplace", href: null, body: "A platform where multiple sellers list products to a shared audience, such as Amazon, Walmart, eBay, Noon or Shopee. You rent the demand and accept the rules.", fullHref: null, fullLabel: null },
    { title: "Merchandising", href: null, body: "Deciding what is shown, where and in what order across categories, search results and recommendations. The commercial craft behind a catalogue rather than a technical function.", fullHref: null, fullLabel: null },
    { title: "MER", href: null, body: "Marketing efficiency ratio. Total revenue divided by total marketing spend. Cannot double-count across channels, which is why it is more reliable than summed platform ROAS.", fullHref: null, fullLabel: null },
    { title: "Multi-channel", href: null, body: "Selling through more than one route to market, typically your own store plus one or more marketplaces. Multiplies operational load faster than it multiplies revenue.", fullHref: null, fullLabel: null }
  ] },
  { letter: "N", count: "2 terms", terms: [
    { title: "Net revenue", href: null, body: "Revenue after returns and refunds. The correct starting point for every margin calculation, and routinely replaced by gross revenue in reporting.", fullHref: null, fullLabel: null },
    { title: "Negative keyword", href: null, body: "A term you explicitly exclude from advertising. Usually the fastest way to reduce wasted spend on an account nobody has pruned.", fullHref: null, fullLabel: null }
  ] },
  { letter: "O", count: "4 terms", terms: [
    { title: "Omnichannel", href: null, body: "Operating store, marketplace, social and physical retail as one experience with shared stock and customer data, rather than as separate businesses that share a logo.", fullHref: null, fullLabel: null },
    { title: "Open rate", href: null, body: "The share of delivered emails recorded as opened. Increasingly unreliable as a measure since privacy features began pre-loading images, and better treated as a rough trend.", fullHref: null, fullLabel: null },
    { title: "Order management system", href: null, body: "The system that takes an order from placement through to fulfilment across channels and warehouses. Becomes necessary at about the point spreadsheets start failing quietly.", fullHref: null, fullLabel: null },
    { title: "Organic traffic", href: null, body: "Visitors arriving from unpaid search results. Slower to build than paid traffic and, unlike paid traffic, it does not stop the day you stop spending.", fullHref: null, fullLabel: null }
  ] },
  { letter: "P", count: "7 terms", terms: [
    { title: "Payment gateway", href: null, body: "The service authorising and processing card payments. Its acceptance rate, supported methods and fees all affect conversion and margin directly.", fullHref: null, fullLabel: null },
    { title: "PDP", href: null, body: "Product detail page. Where most eCommerce conversion is decided, and where the largest share of optimisation effort usually should go.", fullHref: null, fullLabel: null },
    { title: "PIM", href: null, body: "Product information management. The system holding product attributes, copy and media centrally so every channel reads the same data.", fullHref: null, fullLabel: null },
    { title: "PLP", href: null, body: "Product listing page, also called a category or collection page. Carries most commercial search demand and receives the least attention in most stores.", fullHref: null, fullLabel: null },
    { title: "Pre-order", href: null, body: "Taking payment or commitment before stock exists. Useful for demand testing and cash flow, and damaging to trust when the promised date slips.", fullHref: null, fullLabel: null },
    { title: "Programmatic advertising", href: null, body: "Buying display or video inventory through automated auctions. Rarely the first channel an eCommerce brand should add, and often the first one an agency proposes.", fullHref: null, fullLabel: null },
    { title: "Price parity", href: null, body: "Rules requiring your price on one channel to match or better your price elsewhere. Common on marketplaces, and a constraint on pricing strategy rather than a preference.", fullHref: null, fullLabel: null }
  ] },
  { letter: "Q", count: "1 terms", terms: [
    { title: "Quality score", href: null, body: "An advertising platform’s estimate of how relevant your ad, keyword and landing page are to a query. It affects what you pay per click, so it is a cost lever as well as a quality signal.", fullHref: null, fullLabel: null }
  ] },
  { letter: "R", count: "8 terms", terms: [
    { title: "Repeat purchase rate", href: null, body: "The share of customers who buy again within a defined window. The single most informative retention number, and the one that decides how much you can afford to acquire.", fullHref: null, fullLabel: null },
    { title: "Replatforming", href: null, body: "Moving a store from one eCommerce platform to another. Expensive, disruptive and frequently undertaken to solve a problem the platform was not causing.", fullHref: null, fullLabel: null },
    { title: "Retargeting", href: null, body: "Advertising to people who have already visited. Reliable-looking in reporting, because it is shown to people already likely to return, which makes incrementality the real question.", fullHref: null, fullLabel: null },
    { title: "Returns rate", href: null, body: "The share of orders or revenue returned. Measure by value rather than by order count, because the expensive returns hide when you count units.", fullHref: null, fullLabel: null },
    { title: "Revenue per session", href: null, body: "Revenue divided by sessions. Catches the changes that raise conversion while lowering order value, which conversion rate alone will report as a success.", fullHref: null, fullLabel: null },
    { title: "Rich results", href: null, body: "Search results enhanced with price, availability, reviews or images, generated from structured data. Inaccurate markup is worse than none.", fullHref: null, fullLabel: null },
    { title: "ROAS", href: "/resources/glossary/roas/", body: "Return on ad spend. Revenue attributed to advertising divided by the cost of that advertising.", fullHref: "/resources/glossary/roas/", fullLabel: "Full definition →" },
    { title: "Robots.txt", href: null, body: "A file telling crawlers which parts of a site they may request. A single wrong line here can remove a store from search entirely.", fullHref: null, fullLabel: null }
  ] },
  { letter: "S", count: "7 terms", terms: [
    { title: "Schema markup", href: null, body: "Structured data added to a page so search engines can interpret products, prices, reviews and breadcrumbs reliably rather than inferring them.", fullHref: null, fullLabel: null },
    { title: "Session", href: null, body: "One visit to your site, bounded by inactivity or date. The denominator in conversion rate, and defined slightly differently by every analytics tool.", fullHref: null, fullLabel: null },
    { title: "SKU", href: null, body: "Stock keeping unit. Your internal code for one specific sellable variant. Clean SKU discipline underpins inventory, feeds, marketplaces and reporting.", fullHref: null, fullLabel: null },
    { title: "Social commerce", href: null, body: "Buying that happens inside a social platform rather than on your own site, including TikTok Shop and in-app checkout. Strong reach, weak customer data.", fullHref: null, fullLabel: null },
    { title: "Structured data", href: null, body: "A general term for machine-readable markup describing page content, of which schema.org vocabulary is the standard implementation.", fullHref: null, fullLabel: null },
    { title: "Subscription commerce", href: null, body: "Selling on a recurring schedule. Economics depend almost entirely on churn, and churn usually depends on whether the delivery interval matches consumption.", fullHref: null, fullLabel: null },
    { title: "Suppressed listing", href: null, body: "A marketplace listing hidden from search because it fails a requirement. Invisible to shoppers, and frequently invisible to the seller until sales drop.", fullHref: null, fullLabel: null }
  ] },
  { letter: "T", count: "5 terms", terms: [
    { title: "TACoS", href: null, body: "Total advertising cost of sale. Amazon advertising spend divided by total sales including organic, which shows whether advertising is building organic rank or replacing it.", fullHref: null, fullLabel: null },
    { title: "Tag manager", href: null, body: "A tool for deploying tracking scripts without a developer. Convenient, and a common cause of slow storefronts when nobody audits what accumulated in it.", fullHref: null, fullLabel: null },
    { title: "Time to first byte", href: null, body: "How long the server takes to start responding. A hosting and application measure rather than a front-end one, and a common hidden cause of poor performance scores.", fullHref: null, fullLabel: null },
    { title: "Transaction fee", href: null, body: "A charge per sale levied by a platform or marketplace, separate from payment processing. Small individually and significant at volume.", fullHref: null, fullLabel: null },
    { title: "Third-party seller", href: null, body: "A seller offering products on a marketplace they do not own. On shared listings, the reason a brand can lose the buy box on its own product.", fullHref: null, fullLabel: null }
  ] },
  { letter: "U", count: "3 terms", terms: [
    { title: "Upsell", href: null, body: "Offering a higher-value version of the product being considered. Works before the decision is made and irritates after it.", fullHref: null, fullLabel: null },
    { title: "UTM parameter", href: null, body: "Tags appended to a URL so analytics can attribute the visit to a campaign. Inconsistent tagging is the most common reason channel reporting cannot be trusted.", fullHref: null, fullLabel: null },
    { title: "Unit economics", href: null, body: "What a single order earns and costs, including goods, fulfilment, payment fees and acquisition. If these do not work, scale makes the problem larger rather than smaller.", fullHref: null, fullLabel: null }
  ] },
  { letter: "V", count: "3 terms", terms: [
    { title: "Variant", href: null, body: "A specific version of a product, such as a size or colour. How variants are structured affects search, feeds, marketplaces and returns.", fullHref: null, fullLabel: null },
    { title: "Sales velocity", href: null, body: "How quickly a product sells over a period. On marketplaces it is a major ranking input, which is why launches and stockouts have effects that outlast them.", fullHref: null, fullLabel: null },
    { title: "Voice of customer", href: null, body: "Research drawn from what customers actually say: reviews, support tickets, return reasons and surveys. The cheapest conversion research available, and usually unused.", fullHref: null, fullLabel: null }
  ] },
  { letter: "W", count: "2 terms", terms: [
    { title: "WFS", href: null, body: "Walmart Fulfillment Services. Walmart’s equivalent of FBA, handling storage, pick, pack and returns for marketplace sellers.", fullHref: null, fullLabel: null },
    { title: "Win-back campaign", href: null, body: "Communication aimed at customers who have lapsed. Effective when timed to the purchase cycle and wasteful when sent on a fixed schedule long after the decision was made.", fullHref: null, fullLabel: null }
  ] },
  { letter: "Z", count: "1 terms", terms: [
    { title: "Zero-party data", href: null, body: "Information a customer gives you deliberately, such as preferences or sizing. More reliable than inferred data and increasingly valuable as tracking degrades.", fullHref: null, fullLabel: null }
  ] }
];

const deeper = [
  {
    num: "01",
    label: "TO ASSESS",
    title: "Checklists",
    href: "/resources/checklists/",
    body: "Run one against your store to find out which of these terms describes a problem you currently have.",
    linkLabel: "Browse the checklists →",
  },
  {
    num: "02",
    label: "TO CALCULATE",
    title: "Templates",
    href: "/resources/templates/",
    body: "Working spreadsheets that compute contribution margin, blended CAC and the rest from your own numbers.",
    linkLabel: "Browse the templates →",
  },
  {
    num: "03",
    label: "TO UNDERSTAND",
    title: "Guides",
    href: "/guides/",
    body: "Chapter-length explanations where a definition is not enough and a full treatment is warranted.",
    linkLabel: "Browse the guides →",
  },
  {
    num: "04",
    label: "TO GET AN ANSWER",
    title: "Free eCommerce audit",
    href: "/ecommerce-audit/",
    body: "We calculate these metrics on your account and tell you which ones are the constraint on growth.",
    linkLabel: "Request an audit →",
  },
];

const services = [
  {
    icon: "fa-rectangle-ad",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    body: "ROAS, ACoS, CAC, impression share and the rest of the advertising vocabulary, applied to real budgets.",
  },
  {
    icon: "fa-magnifying-glass-chart",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    body: "Canonicals, cannibalisation, structured data and the technical terms that decide organic visibility.",
  },
  {
    icon: "fa-chart-line",
    title: "eCommerce management",
    href: "/ecommerce-management/",
    body: "Contribution margin, unit economics, inventory turnover and the numbers a business is actually run on.",
  },
];

const faqs: Faq[] = [
  {
    q: "Why only 104 terms?",
    a: "Because every one is written rather than generated. A glossary of five hundred bulk-produced definitions ranks for a while and helps nobody, and it is exactly the thing search engines have spent several years learning to discount. We add terms when they earn a place.",
  },
  {
    q: "How do you decide which terms get a full page?",
    a: "A term gets its own page when there is a formula, a calculation decision or a common misreading attached to it. ROAS earns a page because people act on it incorrectly. Wishlist does not, because knowing what it means is the whole of it.",
  },
  {
    q: "Can I suggest a term?",
    a: (
      <>
        Yes, and it is the main way this list grows. Tell us through the{" "}
        <Link href="/contact/">contact page</Link> which term you were looking for and did
        not find, and it moves to the top of the queue.
      </>
    ),
  },
  {
    q: "Are the definitions specific to any platform?",
    a: "Mostly no. Where a term only exists on one platform, such as ASIN, A+ Content, WFS or listing quality score, the definition says so rather than pretending it is universal.",
  },
  {
    q: "Do you include benchmark figures?",
    a: "Only where we can source them honestly. Most published eCommerce benchmarks are averages across wildly different categories, price points and traffic mixes, which makes them poor comparisons for any specific business. Where we give a figure, we say where it came from.",
  },
  {
    q: "How often is this updated?",
    a: "Terms are revised when practice changes rather than on a schedule. Marketplace terminology moves fastest, because the platforms rename their own programmes regularly.",
  },
  {
    q: "Can I use these definitions elsewhere?",
    a: "Quote them, link them, put them in your internal documentation. We would ask that you do not republish the whole list as your own glossary, which helps nobody including you.",
  },
  {
    q: "Where should I start if all of this is new?",
    a: (
      <>
        With <Link href="/resources/glossary/average-order-value/">average order value</Link>,
        conversion rate and contribution margin. Between them they explain most of what a
        store needs to watch, and the rest of the vocabulary attaches to them.
      </>
    ),
  },
];

export default function GlossaryIndexPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="gls-page gls-hero" id="glossary-hero">
        <div className="container">
          <p className="gls-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <span>Glossary</span>
          </p>
          <div className="gls-hero-row">
            <div className="gls-hero-text">
              <p className="gls-eyebrow">
                <i className="fa-solid fa-book" aria-hidden="true" />
                <span>Reference</span>
              </p>
              <h1>The eCommerce Glossary</h1>
              <p className="gls-hero-intro">
                104 terms, defined the way they are actually used in trading decisions rather
                than the way they appear in a textbook. Where a term carries a formula or a
                decision behind it, there is a full page explaining how to calculate it and
                what to do about the answer.
              </p>
              <ul className="gls-checks gls-checks-green">
                {heroChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <div className="gls-hero-btns">
                <a href="#gl-a" className="gls-btn">
                  <i className="fa-solid fa-scale-balanced" aria-hidden="true" /> Jump to A
                </a>
                <a href="#gls-full" className="gls-btn-outline">
                  Full definitions <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="gls-hero-img-col">
              <Image
                src="/images/resx-glossary.webp"
                width={1536}
                height={1024}
                alt="Turning the pages of a reference book at a desk"
              />
              <p className="gls-caption">
                A glossary is only useful if the definitions survive contact with a real
                decision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 The standard */}
      <section className="section gls-page gls-standard" id="glossary-standard">
        <div className="container">
          <SectionHead
            icon="fa-lightbulb"
            eyebrow="The standard"
            h2="What a definition has to do to appear here"
            lead="There is no shortage of eCommerce glossaries. Most are a list of expanded acronyms, which is the least useful part of knowing a term."
          />
          <div className="gls-standard-row">
            <div className="gls-standard-img-col">
              <Image
                src="/images/gls-howto.webp"
                width={1920}
                height={1280}
                alt="An open dictionary with a pen marking the page"
              />
              <p className="gls-caption">
                The test: could somebody use this definition in a meeting without needing a
                second source?
              </p>
            </div>
            <div className="gls-standard-text">
              <p className="gls-standard-body">
                Knowing that ROAS stands for return on ad spend helps nobody. Knowing that it
                can look healthy while a channel loses money, and why, changes what you do on
                Monday. Every definition here is written to carry that second part.
              </p>
              <ul className="gls-checks gls-checks-green">
                {standardChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="gls-standard-closing">
                We would rather publish 104 terms that are genuinely useful than five hundred
                that are padding. If a term you need is missing,{" "}
                <Link href="/contact/">tell us</Link> and we will write it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Full definitions */}
      <section className="section gls-page gls-full" id="gls-full">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Full definitions"
            h2="Terms with a page of their own"
            lead="Where a term has a formula, a benchmark question and a decision attached, one or two sentences is not enough."
          />
          <div className="gls-full-grid">
            {fullCards.map((c) => (
              <article className="gls-full-card" key={c.title}>
                <Image src={c.img} width={c.width} height={c.height} alt={c.alt} />
                <p className="gls-badge">{c.badge}</p>
                <h3>{c.href ? <Link href={c.href}>{c.title}</Link> : c.title}</h3>
                <p>{c.body}</p>
                {c.checks ? (
                  <ul className="gls-checks gls-checks-blue">
                    {c.checks.map((t) => (
                      <li key={t}>
                        <i className="fa-solid fa-circle-check" aria-hidden="true" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {c.href && c.linkLabel ? (
                  <p className="gls-card-link">
                    <Link href={c.href}>{c.linkLabel}</Link>
                  </p>
                ) : (
                  <p className="gls-note">In production — not yet published</p>
                )}
              </article>
            ))}
          </div>
          <p className="gls-closing">
            More full definitions are written when the shorter entry stops being enough.
            TACoS, product feed, SKU and marketplace are next.
          </p>
        </div>
      </section>

      {/* §4 A to Z */}
      <section className="section gls-page gls-atoz" id="glossary-atoz">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="A to Z"
            h2="Every term, alphabetically"
            lead="Use the letter row to jump. Terms with a full page of their own are linked."
          />
          <div className="gls-tiles">
            {tileLetters.map((l) =>
              offLetters.has(l) ? (
                <span className="gls-tile gls-tile-off" key={l}>
                  {l}
                </span>
              ) : (
                <a className="gls-tile" href={`#gl-${l.toLowerCase()}`} key={l}>
                  {l}
                </a>
              ),
            )}
          </div>
          {letters.map((g) => (
            <div className="gls-letter" id={`gl-${g.letter.toLowerCase()}`} key={g.letter}>
              <div className="gls-letter-head">
                <h2>{g.letter}</h2>
                <p>{g.count}</p>
              </div>
              <div className="gls-term-grid">
                {g.terms.map((t) => (
                  <article className="gls-term-card" key={t.title}>
                    <h3>{t.href ? <Link href={t.href}>{t.title}</Link> : t.title}</h3>
                    <p>{t.body}</p>
                    {t.fullHref && t.fullLabel ? (
                      <p className="gls-card-link">
                        <Link href={t.fullHref}>{t.fullLabel}</Link>
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* §5 Going deeper */}
      <section className="section gls-page gls-deeper" id="glossary-deeper">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Going deeper"
            h2="Where the terms turn into work"
            lead="A glossary answers what something is. These answer what to do about it."
          />
          <div className="gls-step-grid">
            {deeper.map((s) => (
              <article className="gls-step-card" key={s.title}>
                <div className="gls-step-top">
                  <p className="gls-step-num">{s.num}</p>
                  <p className="gls-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="gls-card-link">
                  <Link href={s.href}>{s.linkLabel}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §6 Related services */}
      <section className="section gls-page gls-services" id="glossary-services">
        <div className="container">
          <SectionHead
            icon="fa-signs-post"
            eyebrow="Related services"
            h2="The teams these terms belong to"
            lead="Most of the vocabulary here maps to one of three disciplines."
          />
          <div className="gls-service-grid">
            {services.map((s) => (
              <article className="gls-service-card" key={s.title}>
                <div className="gls-icon-head">
                  <span className="gls-icon-tile">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p>{s.body}</p>
                <p className="gls-card-link">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section gls-page gls-faq" id="glossary-faq">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="About this glossary"
            lead="What people ask about how it is built and maintained."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Final CTA */}
      <section className="section final-cta-blue gls-page gls-cta" id="glossary-cta">
        <div className="container">
          <div className="gls-head">
            <h2>Know the terms, unsure which one is your problem?</h2>
            <p className="gls-lead">
              A free eCommerce audit calculates these metrics on your own account and tells
              you which of them is actually constraining growth, ranked by revenue impact.
            </p>
            <div className="gls-cta-btns">
              <Link href="/ecommerce-audit/" className="gls-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get your free
                eCommerce audit
              </Link>
              <Link href="/contact/" className="gls-cta-btn-ghost">
                Talk to our team <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
