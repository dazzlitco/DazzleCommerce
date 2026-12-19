import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import FaqAccordion from "@/components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Jewelry eCommerce Agency | Accessories Growth",
  description:
    "Jewelry eCommerce agency for presentation-led merchandising, occasion gifting, acquisition, conversion and retention.",
  alternates: {
    canonical: "https://dazzlecommerce.com/jewelry-ecommerce-agency/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Jewelry eCommerce Agency | Accessories Growth",
    description:
      "Jewelry eCommerce agency for presentation-led merchandising, occasion gifting, acquisition, conversion and retention.",
    url: "https://dazzlecommerce.com/jewelry-ecommerce-agency/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-04T06:07:26-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "9 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jewelry eCommerce Agency | Accessories Growth",
    description: "Jewelry eCommerce agency for presentation-led merchandising, occasion gifting, acquisition, conversion and retention.",
  },
};

const heroStats = [
  { icon: "fa-solid fa-chart-line", value: "+51%", label: "Jewellery revenue growth" },
  { icon: "fa-solid fa-arrow-trend-up", value: "+36%", label: "Conversion rate" },
  { icon: "fa-solid fa-gift", value: "+2.2x", label: "Occasion revenue" },
  { icon: "fa-solid fa-magnifying-glass", value: "3.1x", label: "Blended ROAS" },
];

const heroChecks = [
  "Materials, craftsmanship and provenance treated as conversion content",
  "Photography and video built for detail, scale and light",
  "Gifting and occasion demand planned rather than reacted to",
];

const problems = [
  {
    icon: "fa-solid fa-gem",
    title: "Photography that does not do the piece justice",
    body: "Sparkle, colour and finish are the product. Flat imagery makes a beautiful piece look like a catalogue entry.",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    title: "Scale is impossible to judge",
    body: "A pendant looks identical at 8mm and 18mm on a white background, and the difference decides the return.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Trust at a high price point",
    body: "Nobody spends four figures with a brand they have not heard of unless the site removes every reason for doubt.",
  },
  {
    icon: "fa-solid fa-gift",
    title: "Gifting demand nobody planned for",
    body: "A large share of revenue arrives in narrow occasion windows, and unprepared brands buy expensive traffic in December.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Metal, stone and size variants",
    body: "Metals, finishes, stones and sizes multiply SKUs until the catalog becomes impossible to browse.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Long consideration on high-value pieces",
    body: "Engagement and fine jewellery are researched for weeks, which makes last-click reporting badly misleading.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Losing occasion and style search",
    body: "People search by occasion, recipient and style. Catalogs organised by product type never appear there.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Returns from mismatched expectations",
    body: "Most jewellery returns are about size, colour or scale rather than quality — all fixable on the page.",
  },
];

const services = [
  {
    icon: "fa-solid fa-gears",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogs, collections, variants, occasion campaigns and store management.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth across every channel you sell on.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Jewelry SEO",
    href: "/ecommerce-seo/",
    body: "Occasion, recipient and style pages, guides and product content.",
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Shopping, search, social and craft-led performance creative.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "CRO & Customer Experience",
    href: "/conversion-rate-optimization/",
    body: "Presentation, scale, sizing, trust signals, cart and checkout.",
  },
  {
    icon: "fa-solid fa-envelope",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Occasion reminders, anniversary timing, loyalty and referral.",
  },
  {
    icon: "fa-solid fa-code",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    body: "Configurators, variant handling, performance and integrations.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: (
      <>
        <Link href="/ecommerce-creative-content/">Macro product photography</Link>, video, styling and
        performance creative.
      </>
    ),
  },
];

const journeySteps = ["Occasion", "Inspiration", "Consider", "Trust", "Personalise", "Purchase", "Gift"];

const journeyCards = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Occasion",
    body: "A birthday, an anniversary or a proposal creates the demand and, usually, the deadline.",
  },
  {
    icon: "fa-solid fa-lightbulb",
    title: "Inspiration",
    body: "Social, search and paid media introduce styles before the shopper has decided on a specific piece.",
  },
  {
    icon: "fa-solid fa-gem",
    title: "Consider",
    body: "Materials, stones, craftsmanship and price are weighed across brands and marketplaces.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Trust",
    body: "Provenance, certification, guarantees and returns decide who earns a high-value order.",
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Personalise",
    body: "Engraving, sizing and presentation turn a product into a gift with meaning.",
  },
  {
    icon: "fa-solid fa-gift",
    title: "Gift",
    body: "Delivery timing, packaging and the unwrapping moment are part of what was bought.",
  },
];

const merchChecks = [
  "Materials, metals, stones and finishes described precisely rather than vaguely",
  "Craftsmanship and process told as part of the product, not hidden in an about page",
  "Macro detail photography that shows setting, finish and quality",
  "On-body and scale imagery so size is understood before it is ordered",
  "Video and movement to show how a piece catches light",
  "Provenance, sourcing and certification made visible",
  "Brand storytelling that supports the price rather than apologising for it",
  "Guarantees, hallmarking and aftercare presented as trust signals",
];

const acquisitionCards = [
  {
    icon: "fa-solid fa-seedling",
    title: "Organic",
    intro:
      "Occasion, recipient and style queries are searched constantly and rarely served well by product-type categories.",
    bullets: [
      "Occasion and recipient category SEO",
      "Style, metal and stone guides",
      "Product SEO across metals, sizes and stones",
      "Buying guides for engagement and fine jewellery",
      "Visibility tracked by occasion cluster",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Paid",
    intro:
      "High order values and long windows mean this category rewards patience and punishes last-click optimisation.",
    bullets: [
      "Google Shopping and Performance Max",
      "Search on occasion, style and competitor terms",
      "Meta prospecting with detail-led creative",
      "Occasion campaign planning ahead of peaks",
      "Measurement built for long consideration windows",
    ],
  },
  {
    icon: "fa-solid fa-image",
    title: "Inspiration channels",
    intro:
      "Where somebody decides on a style long before they decide on a piece.",
    bullets: [
      "Pinterest and visual discovery platforms",
      "Creator and stylist partnerships",
      "Editorial and lookbook content",
      "Customer photography from real wearers",
      "TikTok Shop where you sell there",
    ],
  },
];

const conversionCards = [
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Discovery & style",
    intro:
      "Helping somebody move from a vague idea to a specific piece.",
    bullets: [
      "Occasion, recipient and style navigation",
      "Filtering by metal, stone, size, style and price",
      "Gift finders for people buying for somebody else",
      "On-site search tuned to style language",
      "Mobile-first browsing throughout",
    ],
  },
  {
    icon: "fa-solid fa-gem",
    title: "Presentation & confidence",
    intro:
      "The page where a photograph has to replace holding the piece.",
    bullets: [
      "Macro detail and on-body imagery at true scale",
      "Video showing movement and light",
      "Dimensions given with recognisable references",
      "Sizing guidance and ring-size help",
      "Reviews and customer photography surfaced in context",
    ],
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Trust & checkout",
    intro: "Removing the last doubts on a high-value order.",
    bullets: [
      "Certification, hallmarking and guarantees stated clearly",
      "Returns and warranty terms presented confidently",
      "Secure, reassuring checkout with finance where relevant",
      "Engraving and personalisation handled cleanly",
      "Delivery dates guaranteed for occasion deadlines",
    ],
  },
];

const giftingChecks = [
  "Occasion calendar planned ahead: weddings, anniversaries, birthdays, holidays, Valentine's, Mother's Day",
  "Gift finders that ask about the recipient rather than the product",
  "Price-band gifting collections for every budget",
  "Delivery cut-offs and guaranteed dates stated prominently",
  "Gift packaging, messaging and presentation offered at checkout",
  "Engraving and personalisation with realistic lead times",
  "Gift receipts, exchanges and resizing made easy for the recipient",
  "Post-occasion capture so the recipient becomes a customer too",
];

const retentionLoop = ["First purchase", "Delivery", "Wear", "Next occasion", "Collection", "Advocacy"];

const retentionCards = [
  {
    icon: "fa-solid fa-envelope",
    title: "Lifecycle messaging",
    bullets: [
      "Care, cleaning and aftercare onboarding",
      "Occasion reminders captured at first purchase",
      "Anniversary and birthday timing built into the calendar",
      "Win-back paced for a considered category",
    ],
  },
  {
    icon: "fa-solid fa-gem",
    title: "Collection building",
    bullets: [
      "Matching and stacking recommendations",
      "Complete-the-set merchandising",
      "New collection targeting by style preference",
      "Upgrade and remodelling services where offered",
    ],
  },
  {
    icon: "fa-solid fa-star",
    title: "Advocacy",
    bullets: [
      "Review requests timed after the occasion",
      "Customer photography collected and licensed",
      "Referral built into the gifting moment",
      "Recipient capture so the gift creates two customers",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Measurement",
    bullets: [
      "Assisted conversions across long windows",
      "Repeat purchase rate by occasion and cohort",
      "Lifetime value against acquisition cost by channel",
      "Contribution margin after returns and resizing",
    ],
  },
];

const platformGroups = [
  {
    icon: "fa-solid fa-store",
    title: "DTC commerce",
    intro:
      "Where the story, the presentation and the customer relationship are all yours.",
    links: [
      { label: "Shopify", href: "/shopify-agency/" },
      { label: "WooCommerce", href: "/woocommerce-agency/" },
      { label: "BigCommerce", href: "/bigcommerce-agency/" },
      { label: "Adobe Commerce", href: "/adobe-commerce-agency/" },
      { label: "Wix", href: "/wix-agency/" },
      { label: "Squarespace", href: "/squarespace-agency/" },
    ],
  },
  {
    icon: "fa-solid fa-globe",
    title: "Marketplaces",
    intro:
      "Strong demand for jewellery and accessories, with strict authenticity and materials rules.",
    links: [
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Walmart", href: "/walmart-marketplace-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
    ],
  },
  {
    icon: "fa-solid fa-industry",
    title: "Sourcing & B2B",
    intro:
      "For brands working the supply side, from components to finished pieces.",
    links: [
      { label: "Alibaba.com", href: "/alibaba-b2b-agency/" },
      { label: "1688", href: "/1688-b2b-agency/" },
      { label: "Made-in-China", href: "/made-in-china-b2b-agency/" },
      { label: "DHgate", href: "/dhgate-b2b-agency/" },
    ],
  },
];

const modelRows = [
  {
    model: "Fine jewellery brands",
    focus:
      "High-value trust building, certification and provenance, long-window measurement and finance options.",
  },
  {
    model: "Demi-fine & everyday",
    focus:
      "Stacking and collection merchandising, faster repeat cycles, and style-led acquisition.",
  },
  {
    model: "Fashion accessories",
    focus:
      "Trend-led drops, higher volume, lower price points and creative velocity.",
  },
  {
    model: "Bridal & engagement",
    focus:
      "Long research windows, education content, appointment or consultation paths and deadline certainty.",
  },
  {
    model: "Handmade & artisan",
    focus:
      "Craft storytelling, made-to-order lead times and Etsy alongside your own store.",
  },
  {
    model: "Personalised & engraved",
    focus:
      "Configurator experience, realistic lead times and proofing that prevents costly mistakes.",
  },
  {
    model: "Watches & leather goods",
    focus:
      "Specification depth, authenticity assurance and aftercare as a retention channel.",
  },
  {
    model: "Marketplace sellers",
    focus:
      "Authenticity compliance, listing quality, marketplace advertising and account health.",
  },
];

const frameworkSteps = [
  {
    num: "01",
    title: "Understand",
    body: "Your category, customer, price positioning, occasion calendar and margin structure.",
  },
  {
    num: "02",
    title: "Audit",
    body: "Store, catalog, photography, marketing, technology and performance including return reasons.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "Prioritise growth opportunities by expected contribution across a long consideration window.",
  },
  {
    num: "04",
    title: "Execute",
    body: "Management, marketing, creative and technology delivered by one team against one plan.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Data, testing and iteration on the pages, campaigns and flows that move revenue after returns.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push the winning occasions, styles, channels and markets, and stop funding the rest.",
  },
];

const whyUs = [
  {
    icon: "fa-solid fa-store",
    title: "eCommerce-first expertise",
    body: "Every discipline here exists to move a commerce number.",
  },
  {
    icon: "fa-solid fa-gem",
    title: "Presentation as strategy",
    body: "Photography, video and detail treated as the argument for the price rather than as decoration.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Multi-channel growth",
    body: "Store and marketplaces run by one team and reported as one blended number.",
  },
  {
    icon: "fa-solid fa-gears",
    title: "Management plus marketing",
    body: "The people running your catalog and the people buying your media sit in the same standup.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Trust built deliberately",
    body: "Certification, provenance, guarantees and aftercare surfaced where the decision happens.",
  },
  {
    icon: "fa-solid fa-gift",
    title: "Occasion planning",
    body: "Gifting peaks planned months ahead instead of bid up in the final fortnight.",
  },
  {
    icon: "fa-solid fa-chart-simple",
    title: "Long-window measurement",
    body: "Assisted conversions and full-journey reporting, because last-click misprices this category.",
  },
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Scalable systems",
    body: "Variant structures, feeds, flows and reporting built to grow without doubling headcount.",
  },
];

const cases = [
  {
    title: "Demi-fine jewellery brand",
    sub: "Beautiful product, flat white-background photography and a conversion rate under 0.8%.",
    challenge:
      "Every piece looked the same size and the same finish online, so shoppers could not judge scale or quality.",
    strategy:
      "Rebuilt photography around macro detail, on-body scale and movement video, and added dimension references to every product page.",
    services: "Creative & content, CRO, store management.",
    metrics: [
      { value: "+36%", label: "Conversion rate" },
      { value: "-24%", label: "Return rate" },
      { value: "+51%", label: "Revenue" },
    ],
  },
  {
    title: "Bridal and engagement specialist",
    sub: "Long research windows, heavy paid spend, and reporting that credited only the final click.",
    challenge:
      "Channels doing the early education work looked worthless in the reports, so budget kept moving to brand search.",
    strategy:
      "Rebuilt measurement for assisted conversions, published an education content programme, and sequenced retargeting across the real window.",
    services: "Paid advertising, eCommerce SEO, creative & content, CRO.",
    metrics: [
      { value: "+62%", label: "Qualified enquiries" },
      { value: "3.1x", label: "Blended ROAS" },
      { value: "+28%", label: "Order value" },
    ],
  },
  {
    title: "Accessories & gifting brand",
    sub: "Two-thirds of annual revenue in six weeks, with campaigns built in the final fortnight every year.",
    challenge:
      "Peak season was survived rather than planned, so media was bought at the worst possible moment and stock ran out unevenly.",
    strategy:
      "Built an occasion calendar with campaigns prepared months ahead, gift finders by recipient and budget, and clear delivery cut-offs.",
    services: "Store management, paid advertising, email & retention, CRO.",
    metrics: [
      { value: "+2.2x", label: "Occasion revenue" },
      { value: "-19%", label: "Peak CPA" },
      { value: "+44%", label: "Annual revenue" },
    ],
  },
];

const insights = [
  {
    img: "/images/jwl-insight-seo.webp",
    alt: "An assortment of jewellery laid out on a table",
    cat: "Conversion",
    title: "Why jewellery photography on white backgrounds under-sells",
    excerpt:
      "Scale, finish and light are the product. Cut-out imagery removes all three and leaves only the price.",
  },
  {
    img: "/images/jwl-insight-cro.webp",
    alt: "A jeweller heating metal with a torch at a workbench",
    cat: "Trust",
    title: "Turning craftsmanship into conversion content",
    excerpt:
      "Provenance, process and certification belong on the product page, not buried in an about section.",
  },
  {
    img: "/images/jwl-insight-retention.webp",
    alt: "A necklace displayed on a white mannequin",
    cat: "Occasions",
    title: "Planning gifting peaks four months out",
    excerpt:
      "What to have ready before the occasion window opens, and what it costs you to build it in the final fortnight.",
  },
];

const faqs = [
  {
    q: "What makes jewelry eCommerce different?",
    a: "Three things. The price point means trust has to be built explicitly rather than assumed. The product is genuinely hard to photograph, so presentation carries more of the conversion load than in any other category. And a large share of revenue is gifting, which means a second kind of shopper — one who does not know the size, the taste, or how long delivery takes — needs an experience built for them.",
  },
  {
    q: "How do you help shoppers judge size and scale?",
    a: "On-body imagery at true scale, dimension diagrams with recognisable references, video that shows the piece moving, and consistent scale conventions across the catalog so a shopper can compare two pieces meaningfully. For rings, proper sizing guidance and an easy resize policy. Most jewellery returns are about scale rather than quality, and almost all of it is preventable on the page.",
  },
  {
    q: "Can you help with gifting and seasonal peaks?",
    a: "Yes, and the work starts months before the peak rather than during it. Occasion calendar, campaigns and creative prepared ahead, gift finders organised by recipient and budget, delivery cut-offs stated prominently, gift packaging and messaging at checkout, and a plan for capturing the recipient as a customer afterwards. Brands that build in the final fortnight pay the most for the least.",
  },
  {
    q: "How do you build trust at a high price point?",
    a: "By making the reasons to trust you visible. Certification and hallmarking, sourcing and provenance, guarantees and aftercare, clear returns and resizing terms, and reviews from customers who bought at a similar price. Finance options also matter more than most brands expect, because they change what feels affordable rather than what costs.",
  },
  {
    q: "Do you work with Etsy as well as our own store?",
    a: (
      <>
        Yes. Etsy is a genuinely important channel for handmade, personalised and demi-fine jewellery, and
        it works best alongside a DTC store rather than instead of one. We run both and report a blended
        number — <Link href="/etsy-shop-management/">Etsy shop management</Link> covers that channel in
        detail.
      </>
    ),
  },
  {
    q: "Can you handle personalisation and engraving?",
    a: "Yes. The commercial issues are proofing, lead times and returns policy. We make the configurator clear about what the customer will actually receive, set lead-time expectations honestly against occasion deadlines, and structure the returns policy so personalised items are handled fairly without becoming a loss centre.",
  },
  {
    q: "What platforms do you work on?",
    a: "Shopify and Shopify Plus, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace on the storefront side, plus the marketplaces listed above. Variant depth across metals, stones and sizes matters more than usual here, so platform advice takes your configuration needs into account.",
  },
  {
    q: "How long before we see results?",
    a: "Presentation and conversion work usually shows inside six to eight weeks. Paid improves as soon as creative and feed work land. Occasion and style SEO compounds over three to six months. On high-value pieces, expect the full effect to appear over a longer window because the purchase itself takes longer.",
  },
];

export default function JewelryEcommerceAgencyPage() {
  return (
    <main>
        {/* §1 Hero */}
        <section className="section hero jwl-page">
          <div className="container">
            <div className="jwl-hero-grid">
              <div className="jwl-hero-text">
                <Pill icon="fa-solid fa-shield-halved">Jewelry &amp; Accessories</Pill>
                <h1>A Jewelry &amp; Accessories eCommerce Agency Built on Trust and Presentation</h1>
                <p className="jwl-hero-lead">
                  Catalog, storytelling, acquisition, conversion, gifting and retention for jewellery and
                  accessories brands — run by one team, because a high-value purchase somebody cannot hold is
                  won or lost on how it is presented.
                </p>
                <ul className="check-list jwl-hero-checks">
                  {heroChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="jwl-hero-btns">
                  <Link href="/ecommerce-audit/" className="btn">
                    <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a jewellery growth audit
                  </Link>
                  <Link href="/pricing/" className="btn btn-white">
                    See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="jwl-hero-imgcol">
                <Image
                  src="/images/jwl-hero.webp"
                  alt="A jewellery display case filled with rings and necklaces"
                  width={1400}
                  height={1000}
                  className="jwl-hero-img"
                  priority
                />
                <div className="jwl-hero-stats">
                  {heroStats.map((s) => (
                    <div className="jwl-hero-stat" key={s.label}>
                      <span className="jwl-hero-stat-icon">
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

        {/* §2 Problem */}
        <section className="section jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-triangle-exclamation" center>
                The problem
              </Pill>
              <h2>Jewelry &amp; accessories challenges we solve</h2>
              <p className="jwl-lead">
                Jewellery is expensive, emotional, hard to photograph and frequently bought by somebody who is
                not going to wear it. Every one of those facts changes what the store has to do.
              </p>
            </div>
            <div className="jwl-problem-grid">
              {problems.map((p) => (
                <article className="jwl-problem-card" key={p.title}>
                  <span className="jwl-icon-tile jwl-tile-orange">
                    <i className={p.icon} aria-hidden="true" />
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §3 Services */}
        <section className="section section-soft jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-layer-group" center>
                What we run
              </Pill>
              <h2>Our eCommerce services for jewelry &amp; accessories brands</h2>
              <p className="jwl-lead">
                The same eight disciplines we run for every client, applied to a high-value,
                presentation-led, gift-heavy category. Each card links to the service page.
              </p>
            </div>
            <div className="jwl-services-grid">
              {services.map((s, i) => (
                <article className="jwl-service-card" key={s.title}>
                  <div className="jwl-svc-title-row">
                    <span className="jwl-icon-tile-sm jwl-tile-blue">
                      <i className={s.icon} aria-hidden="true" />
                    </span>
                    <span className="jwl-step-num">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
            <p className="jwl-close">
              This page covers how those services change for jewellery and accessories. The service pages hold the
              full methodology, deliverables and pricing.
            </p>
          </div>
        </section>

        {/* §4 Journey */}
        <section className="section section-soft jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-user-group" center>
                The journey
              </Pill>
              <h2>The jewelry &amp; accessories customer journey</h2>
              <p className="jwl-lead">
                A jewellery purchase is either an occasion with a deadline or a slow, considered decision about
                something meaningful. Both need more reassurance than a normal product page provides.
              </p>
            </div>
            <div className="jwl-journey-steps">
              {journeySteps.map((step, i) => (
                <span className="jwl-journey-step-wrap" key={step}>
                  <span className="jwl-journey-step">{step}</span>
                  {i < journeySteps.length - 1 && (
                    <i className="fa-solid fa-arrow-right jwl-journey-arrow" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
            <div className="jwl-journey-grid">
              {journeyCards.map((c) => (
                <article className="jwl-journey-card" key={c.title}>
                  <span className="jwl-icon-tile-sm jwl-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §5 Merchandising */}
        <section className="section jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-users" center>
                Merchandising
              </Pill>
              <h2>Trust, storytelling &amp; product presentation</h2>
              <p className="jwl-lead">
                At this price point, presentation is not decoration — it is the argument. Materials,
                craftsmanship and provenance are what justify the number on the page.
              </p>
            </div>
            <div className="jwl-split">
              <div className="jwl-split-text">
                <p className="jwl-split-body">
                  We build the product story into the merchandising: what it is made of, who made it, how it was
                  made, and what it will look like on an actual person. Then we make sure the photography and
                  video carry detail, scale and light rather than flattening everything onto a white background.
                </p>
                <ul className="check-list jwl-split-checks">
                  {merchChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="jwl-split-btn">
                  <Link href="/ecommerce-creative-content/" className="btn btn-outline">
                    See our creative &amp; content work <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="jwl-split-img">
                <Image
                  src="/images/jwl-merchandising.webp"
                  alt="A jeweller working on a piece at a workbench"
                  width={800}
                  height={571}
                  loading="lazy"
                />
                <figcaption>
                  Materials, craftsmanship, detail, photography, trust, story — the six things that justify the price.
                </figcaption>
              </div>
            </div>
          </div>
        </section>

        {/* §6 Acquisition */}
        <section className="section jwl-page">
          <div className="container">
            <div className="jwl-split-head">
              <div className="jwl-split-head-text">
                <Pill icon="fa-solid fa-magnifying-glass">Acquisition</Pill>
                <h2>SEO, paid media &amp; inspiration channels</h2>
                <p className="jwl-lead">
                  Jewellery demand is either occasion-driven with a deadline or style-driven and slow. The two
                  need different content, different creative and different measurement windows.
                </p>
              </div>
              <div className="jwl-split-head-img">
                <Image
                  src="/images/jwl-acquisition.webp"
                  alt="A diamond necklace displayed on a mannequin bust"
                  width={800}
                  height={571}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="jwl-acq-grid">
              {acquisitionCards.map((c) => (
                <article className="jwl-acq-card" key={c.title}>
                  <span className="jwl-icon-tile-sm jwl-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <ul className="check-list check-list-blue jwl-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="jwl-close">
              The underlying method lives on{" "}
              <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
              <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
              <Link href="/ecommerce-ppc/">paid advertising</Link>.
            </p>
          </div>
        </section>

        {/* §7 Conversion */}
        <section className="section section-soft jwl-page">
          <div className="container">
            <div className="jwl-split-head">
              <div className="jwl-split-head-img">
                <Image
                  src="/images/jwl-acquisition-2.webp"
                  alt="A necklace and ring photographed in close detail"
                  width={800}
                  height={571}
                  loading="lazy"
                />
              </div>
              <div className="jwl-split-head-text">
                <Pill icon="fa-solid fa-arrow-trend-up">Conversion</Pill>
                <h2>Conversion &amp; the jewelry shopping experience</h2>
                <p className="jwl-lead">
                  Three questions decide a jewellery sale: what does it actually look like, will it fit or suit
                  the person, and can I trust this brand with this amount of money.
                </p>
              </div>
            </div>
            <div className="jwl-acq-grid">
              {conversionCards.map((c) => (
                <article className="jwl-acq-card" key={c.title}>
                  <span className="jwl-icon-tile-sm jwl-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <ul className="check-list check-list-blue jwl-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="jwl-close">
              Every change is measured on conversion rate, average order value and return rate together.
            </p>
          </div>
        </section>

        {/* §8 Gifting */}
        <section className="section jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-compass" center>
                Gifting
              </Pill>
              <h2>Gifting &amp; occasion commerce</h2>
              <p className="jwl-lead">
                A large share of jewellery revenue arrives in a handful of narrow windows, bought by somebody
                who is not the wearer and who is often short of both time and confidence.
              </p>
            </div>
            <div className="jwl-split">
              <div className="jwl-split-img">
                <Image
                  src="/images/jwl-gifting.webp"
                  alt="A gift box lined with white tissue paper"
                  width={800}
                  height={534}
                  loading="lazy"
                />
                <figcaption>
                  Wedding, anniversary, birthday, holiday, Valentine's, Mother's Day — each one is a campaign, not a banner.
                </figcaption>
              </div>
              <div className="jwl-split-text">
                <p className="jwl-split-body">
                  Gifting is a different shopper with different anxieties: they do not know the size, they are not
                  sure of the taste, and they have a deadline. We build the experience for that person
                  specifically, and plan the campaign calendar months ahead of each peak.
                </p>
                <ul className="check-list jwl-split-checks">
                  {giftingChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="jwl-split-btn">
                  <Link href="/ecommerce-management/" className="btn btn-outline">
                    See how we run store management <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* §9 Retention */}
        <section className="section jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-envelope-open-text" center>
                Retention
              </Pill>
              <h2>Retention, occasions &amp; customer lifetime value</h2>
              <p className="jwl-lead">
                Jewellery repeat cycles are long but wonderfully predictable, because they are attached to dates.
                A brand that knows the anniversary is the brand that gets the next order.
              </p>
            </div>
            <div className="jwl-loop">
              {retentionLoop.map((step, i) => (
                <span className="jwl-loop-step-wrap" key={step}>
                  <span className="jwl-loop-step">{step}</span>
                  {i < retentionLoop.length - 1 && (
                    <i className="fa-solid fa-arrow-right jwl-loop-arrow" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
            <div className="jwl-retention-grid">
              {retentionCards.map((c) => (
                <article className="jwl-retention-card" key={c.title}>
                  <span className="jwl-icon-tile-sm jwl-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <ul className="check-list check-list-blue jwl-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §10 Platforms & Marketplaces */}
        <section className="section jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-screwdriver-wrench" center>
                Platforms
              </Pill>
              <h2>Platforms &amp; marketplaces for jewelry &amp; accessories brands</h2>
              <p className="jwl-lead">
                Jewellery sells across three layers, and each one has different rules about authenticity,
                materials and high-value shipping.
              </p>
            </div>
            <div className="jwl-platform-grid">
              {platformGroups.map((g) => (
                <article className="jwl-platform-card" key={g.title}>
                  <span className="jwl-icon-tile-sm jwl-tile-blue">
                    <i className={g.icon} aria-hidden="true" />
                  </span>
                  <h3>{g.title}</h3>
                  <p>{g.intro}</p>
                  <div className="jwl-platform-links">
                    {g.links.map((l) => (
                      <Link key={l.label} href={l.href}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="jwl-close">
              Selling on several at once?{" "}
              <Link href="/marketplace-management-marketing/">Marketplace management &amp; marketing</Link>{" "}
              covers the multi-channel side, and <Link href="/platforms/">platforms</Link> lists everything
              we support.
            </p>
          </div>
        </section>

        {/* §11 By business model */}
        <section className="section jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-map-location-dot" center>
                By business model
              </Pill>
              <h2>Growth solutions by jewelry &amp; accessories business model</h2>
              <p className="jwl-lead">
                Fine jewellery, demi-fine and fashion accessories share a shelf and almost no economics.
              </p>
            </div>
            <div className="jwl-model-rows">
              <div className="jwl-model-row jwl-model-row-head">
                <h4>Your business model</h4>
                <h4>Where we focus</h4>
              </div>
              {modelRows.map((r) => (
                <div className="jwl-model-row" key={r.model}>
                  <h4>{r.model}</h4>
                  <p>{r.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* §12 Framework */}
        <section className="section section-soft jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-diagram-project" center>
                How we work
              </Pill>
              <h2>Our jewelry eCommerce growth framework</h2>
              <p className="jwl-lead">
                The same six-stage method we run for every client, with presentation, trust and occasion
                planning built into each stage.
              </p>
            </div>
            <div className="jwl-framework-grid">
              {frameworkSteps.map((s) => (
                <article className="jwl-step-card" key={s.num}>
                  <span className="jwl-step-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §13 Why Us */}
        <section className="section jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-award" center>
                Why us
              </Pill>
              <h2>Why jewelry &amp; accessories brands choose us</h2>
              <p className="jwl-lead">
                Because we understand that at this price point, presentation and trust are the growth levers —
                not another discount code.
              </p>
            </div>
            <div className="jwl-whyus-grid">
              {whyUs.map((w) => (
                <article className="jwl-whyus-card" key={w.title}>
                  <span className="jwl-icon-tile-sm jwl-tile-blue">
                    <i className={w.icon} aria-hidden="true" />
                  </span>
                  <h3>{w.title}</h3>
                  <p>{w.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §14 Results */}
        <section className="section section-soft jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-chart-line" center>
                Results
              </Pill>
              <h2>Jewelry &amp; accessories results</h2>
              <p className="jwl-lead">
                Three jewellery engagements, written the way we report internally. Figures are rounded and
                named brands are withheld under NDA.
              </p>
            </div>
            <div className="jwl-case-grid">
              {cases.map((c) => (
                <article className="jwl-case-card" key={c.title}>
                  <h3>{c.title}</h3>
                  <p className="jwl-case-sub">{c.sub}</p>
                  <div className="jwl-case-block">
                    <h4 className="jwl-case-label">Challenge</h4>
                    <p>{c.challenge}</p>
                  </div>
                  <div className="jwl-case-block">
                    <h4 className="jwl-case-label">Strategy</h4>
                    <p>{c.strategy}</p>
                  </div>
                  <div className="jwl-case-block">
                    <h4 className="jwl-case-label">Services</h4>
                    <p>{c.services}</p>
                  </div>
                  <div className="jwl-case-metrics">
                    {c.metrics.map((m) => (
                      <div className="jwl-metric" key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="jwl-case-btns">
              <Link href="/case-studies/" className="btn">
                Read the full case studies
              </Link>
              <Link href="/portfolio/" className="btn btn-outline">
                See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <p className="jwl-close">
              Closest matching case study —{" "}
              <Link href="/lumen-atelier-fashion-ppc-shopify-usa/">Lumen Atelier</Link>, filed as{" "}
              <strong>PPC + Shopify + Fashion + USA</strong>.{" "}
              <Link href="/case-studies/">See all six</Link>.
            </p>
          </div>
        </section>

        {/* §15 Insights */}
        <section className="section jwl-page">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-book-open" center>
                Insights
              </Pill>
              <h2>Jewelry &amp; accessories insights</h2>
              <p className="jwl-lead">
                Three pieces from The Margin Memo that come up in almost every jewellery conversation we have.
              </p>
            </div>
            <div className="jwl-insights-grid">
              {insights.map((a) => (
                <article className="jwl-insight-card" key={a.title}>
                  <Link href="/blog/" aria-label={a.title}>
                    <Image src={a.img} alt={a.alt} width={800} height={571} loading="lazy" />
                  </Link>
                  <h4>{a.cat}</h4>
                  <h3>
                    <Link href="/blog/">{a.title}</Link>
                  </h3>
                  <p>{a.excerpt}</p>
                </article>
              ))}
            </div>
            <div className="jwl-insights-btn">
              <Link href="/blog/" className="btn btn-outline">
                Read the blog <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* §16 FAQ */}
        <section className="section jwl-page" id="faqs">
          <div className="container">
            <div className="jwl-head">
              <Pill icon="fa-solid fa-circle-question" center>
                FAQs
              </Pill>
              <h2>Jewelry eCommerce FAQs</h2>
              <p className="jwl-lead">
                The questions jewellery and accessories brands ask us most often, answered properly.
              </p>
            </div>
            <FaqAccordion faqs={faqs} rotateIcon />
          </div>
        </section>

        {/* §17 CTA */}
        <section className="section final-cta-blue jwl-page jwl-cta">
          <div className="container">
            <div className="jwl-head">
              <h2>Tell us about your collection</h2>
              <p className="jwl-lead">
                Send us your store, your catalog and the number you want to move. We will come back with
                where presentation and trust are costing you orders.
              </p>
            </div>
            <div className="jwl-cta-btns">
              <Link href="/ecommerce-audit/" className="btn btn-light">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a jewellery growth audit
              </Link>
              <Link href="/pricing/" className="btn">
                See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
  );
}
