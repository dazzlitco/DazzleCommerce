import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Privalia Seller Management | Flash-Sale Fashion Spain, Italy, Mexico & Brazil",
  description: "Privalia seller management for flash-sale fashion brands: campaign slots, stock commitment, reference-price law, brand authorisation, sizing and returns in Spain, Italy, Mexico and Brazil.",
  alternates: { canonical: "https://dazzlecommerce.com/privalia-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/privalia-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Privalia Seller Management | Flash-Sale Fashion Spain, Italy, Mexico & Brazil",
    description: "Privalia seller management for flash-sale fashion brands: campaign slots, stock commitment, reference-price law, brand authorisation, sizing and returns in Spain, Italy, Mexico and Brazil.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privalia Seller Management | Flash-Sale Fashion Spain, Italy, Mexico & Brazil",
    description: "Privalia seller management for flash-sale fashion brands: campaign slots, stock commitment, reference-price law, brand authorisation, sizing and returns in Spain, Italy, Mexico and Brazil.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can we simply open a Privalia shop and list everything?",
    "a": "No. Privalia is built around curated, time-limited brand campaigns rather than an open always-on marketplace, and any longer-running formats are still approved. You pitch a brand, a range and stock; the buyers decide whether, when and in which country it runs."
  },
  {
    "q": "What stock does a flash sale actually need?",
    "a": "Depth in the sizes people wear, not a warehouse of extra-smalls. Campaigns are judged on sell-through, so a broken size curve, thin quantities or stock you may also sell elsewhere will damage the next slot more than it helps this one. Stock committed to a campaign should be ring-fenced."
  },
  {
    "q": "How are reference prices and discounts policed?",
    "a": "Seriously. In the EU, price-reduction announcements generally must reference the lowest prior price in a defined period, and Spain and Italy enforce their own consumer rules; Mexico and Brazil have their own advertising and consumer protections. Keep dated evidence of the genuine prior price for every line, and never inflate a 'before' price to flatter a discount."
  },
  {
    "q": "Do we need brand authorisation?",
    "a": "Yes, in practice. Own the brand, or hold written rights that cover discounted online sale in that specific country. Grey imports, unauthorised outlet stock and licences that stop at a border are the fastest route to a refused or cancelled campaign."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically negotiated commercial terms or category-dependent commission, plus freight into the campaign flow, returns that land after the event, markdown on what did not sell and any promotional contribution. Model the campaign as a whole, not the headline discount."
  },
  {
    "q": "Spain and Italy, or Mexico and Brazil too?",
    "a": "Treat them as separate businesses. Language, sizing habits, climate, tax, import duties, payment expectations and returns logistics all differ, and a Spanish campaign file does not become a Brazilian one by translation. Most brands prove one market first."
  },
  {
    "q": "Will flash sales cannibalise our full-price store?",
    "a": "They can, if you discount current-season lines your own customers just bought. Past-season, overstock and made-for-outlet ranges, clearly separated and honestly described, are how brands clear stock without training everyone to wait."
  },
  {
    "q": "What happens to stock that does not sell?",
    "a": "It is still yours, and now it is older. Agree the exit before the campaign — return, re-run, outlet or write-down — and price that possibility into the deal rather than discovering it afterwards."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bolt",
    "value": "Flash sales",
    "label": "Campaigns, not shelves"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "Days, not seasons",
    "label": "Slots are short and earned"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "Fashion first",
    "label": "Apparel, footwear and home"
  },
  {
    "icon": "fa-solid fa-earth-europe",
    "value": "ES · IT · MX · BR",
    "label": "Four markets, four rulebooks"
  }
];

const heroChecks = [
  "This is not an always-on shelf: Privalia trades in time-limited brand campaigns, so you are pitching for a slot, committing stock to it and being judged on sell-through within days",
  "Reference prices must be real and provable — EU price-reduction rules and local consumer law in Spain, Italy, Mexico and Brazil punish an invented 'before' price",
  "Brand authorisation is the entry ticket: if you do not own the brand or hold written rights to sell it at a discount in that country, we will tell you before anyone builds a catalogue"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A slot treated as a shelf",
    "body": "Always-on thinking applied to a campaign that lasts days."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Invented reference prices",
    "body": "A 'before' price nobody ever charged, and no evidence if challenged."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Authorisation that stops at a border",
    "body": "Rights for one country assumed to cover four."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Broken size curves",
    "body": "Depth in the extremes, nothing in the sizes members wear."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Stock sold twice",
    "body": "Committed units also live on your own site during the campaign."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Current season at outlet prices",
    "body": "Full-price customers taught to wait for the club."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Sizing in the wrong system",
    "body": "Spanish, Italian, Mexican and Brazilian shoppers left to guess."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Campaign imagery from a feed",
    "body": "Flat packshots competing with brands that shot the campaign."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Silence during dispatch",
    "body": "Members accept a wait; they do not accept no tracking."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns after the event",
    "body": "No plan for size returns landing weeks later."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "One file, four countries",
    "body": "Tax, labelling and language assumed to travel."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No exit for the unsold",
    "body": "The remainder discovered in a warehouse, older and dearer."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Privalia Campaign & Slot Management",
    "body": "Brand pitch, slot negotiation, stock commitment and the campaign rhythm across Spain, Italy, Mexico and Brazil.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Campaign Catalogue & Size Curves",
    "body": "Ranges built for sell-through: sizes, colours, fabric, season and honest reference prices."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Privalia Discovery & Member Demand",
    "body": "Brand search, category placement and the email and app moments that actually open a campaign.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Campaign Visibility",
    "body": "Featured placement and offer mechanics where offered, modelled against what the stock must return.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Rebajas, Buen Fin & Season Planning",
    "body": "Rebajas, saldi, Black Friday, Buen Fin and changeovers planned while stock can still be moved."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Campaign Photography & Creative",
    "body": "Imagery that makes past-season stock look like a find, not a clearance bin.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Sell-Through & Basket Optimization",
    "body": "Size availability, sets and price points tuned for a window measured in days.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Outlet Strategy",
    "body": "Sell-through and remainder by line, plus a route across flash-sale clubs and your own outlet.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand research in the words bargain-literate members actually use — brand names, size, category and the discount itself",
      "Competitor range, price architecture and presentation analysis across womenswear, menswear, footwear, sport, beauty and home",
      "Gatekeeping mapped before work starts: brand authorisation, campaign-slot approval and a stock commitment the buyers believe"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles that put brand, product and the deciding detail first, without keyword stuffing",
      "Complete product data: size and fit, fabric composition, colour, care, country of origin and exactly which season the piece comes from",
      "Fit, scale and what is — and is not — included, stated before purchase",
      "Copy written for a members' flash-sale club, not pasted from a general marketplace feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by size and colour the way shoppers filter and compare",
      "Category placement matched to how Privalia organises womenswear, menswear, footwear, sport, beauty and home",
      "Core lines, seasonal pieces and sets kept distinct rather than merged",
      "Dead, duplicate and out-of-season listings retired on a documented cycle"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, returns and campaign sell-through tracked line by line",
      "Return and review reasons feeding size, colour and description fixes",
      "Price and availability changes rolled out everywhere at once",
      "A standing review cycle, so the catalogue never quietly rots"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — brand authorisation, campaign-slot approval and a stock commitment the buyers believe, range presentation and the trading calendar",
    "Catalogue, imagery and attribute maintenance included",
    "Pricing watched against the brand's own full-price store, outlet pricing and rival flash-sale clubs"
  ],
  [
    "Customer care coordination in the tone bargain-literate members expect from a members' flash-sale club",
    "Dispatch and delivery monitoring: consolidated campaign dispatch, where shoppers accept a wait but not silence or a missed promise",
    "Returns handled with root-cause tracking — size-driven fashion returns that arrive after the campaign has closed"
  ],
  [
    "Promotion and a live campaign window maintenance, planned rather than improvised",
    "Reporting on campaign sell-through, returns and net margin after every deduction",
    "Optimization queued weekly and prioritised by revenue and risk"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms drawn from brand names, size, category and the discount itself",
    "Titles and attributes built for Privalia filters, not generic SEO",
    "Attribute completeness, which quietly decides filter visibility"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery treated as a click-through factor, not decoration",
    "Ratings and reviews earned without incentives that break the rules"
  ],
  [
    "Price judged against the brand's own full-price store, outlet pricing and rival flash-sale clubs, delivery and returns included",
    "Content refreshed ahead of a live campaign window",
    "Competitor tracking across Veepee, Showroomprivé, Zalando Lounge, your own outlet and full-price store"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, stock depth and unsold committed stock and broken size curves",
    "Sponsored or featured visibility where the platform offers it and your category is eligible",
    "Sets and attachments that raise basket value without cheapening the brand"
  ],
  [
    "Timing built around rebajas and saldi, Black Friday, Buen Fin in Mexico, Christmas, spring and autumn changeovers and the brand campaigns in between",
    "Creative and copy prepared for each moment, not recycled",
    "Launch support separated from always-on trading"
  ],
  [
    "Discount depth modelled against commission or commercial terms, freight and size-driven fashion returns that arrive after the campaign has closed",
    "Budget split honestly across Privalia and Veepee, Showroomprivé, Zalando Lounge, your own outlet and full-price store",
    "Promotion measured on net margin and repeat behaviour, not gross orders"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, complaints and service signals monitored with an escalation route",
    "Listing status — anything flagged, suppressed or out of step with reference-price and discount law, textile labelling, VAT or local tax, EPR and GPSR in Europe, and consumer and import rules in Mexico and Brazil",
    "Dispatch, tracking and delivery performance"
  ],
  [
    "Returns tracking with cause analysis: size-driven fashion returns that arrive after the campaign has closed",
    "Stock depth and unsold committed stock and broken size curves monitored before they become write-offs",
    "Pricing watched against the brand's own full-price store, outlet pricing and rival flash-sale clubs"
  ],
  [
    "Compliance maintenance: reference-price and discount law, textile labelling, VAT or local tax, EPR and GPSR in Europe, and consumer and import rules in Mexico and Brazil",
    "Calendar awareness across rebajas and saldi, Black Friday, Buen Fin in Mexico, Christmas, spring and autumn changeovers and the brand campaigns in between",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Racks of brightly coloured shirts and dresses in a clothing store",
    "title": "Campaign ranges"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded teal top, cap, sunglasses and navy sneakers on coral",
    "title": "Sport and sneakers"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Cream shirt, brown wallet, glasses, watch and a clog laid flat",
    "title": "Menswear and accessories"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "White shelves of blue and white skincare tubes and bottles",
    "title": "Beauty campaigns"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Grey sofa and round coffee table in a living room with garden windows",
    "title": "Home events"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets and rings on cream stands in a jewellery display",
    "title": "Jewellery and watches"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral-coloured clothes stacked in an open cardboard box",
    "title": "Stock and dispatch"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a clothing grid in a shopping mall",
    "title": "App-first members"
  }
];

const creativeLists: string[][] = [
  [
    "On-model campaign imagery, not supplier packshots",
    "Size, fit and fabric graphics in the local sizing system",
    "Colour-accurate shots of every colourway actually in stock",
    "Detail crops: stitching, lining, sole, hardware"
  ],
  [
    "Campaign banners built for app and email, where members arrive",
    "Season and occasion context without pretending stock is new",
    "Home and beauty sets shown at real scale",
    "Short fit and movement clips for footwear and dresses"
  ]
];

const journeyLabels = [
  "Campaign alert",
  "Brand check",
  "Size available?",
  "Buy before it closes"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price set against the brand's own full-price store, outlet pricing and rival flash-sale clubs",
      "Core lines beside seasonal and set offers in womenswear, menswear, footwear, sport, beauty and home",
      "Promotion depth planned, never panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives comparison in a members' flash-sale club",
      "Size and fit, fabric composition, colour, care, country of origin and exactly which season the piece comes from in plain sight",
      "Honest availability, especially in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "A reference price that can be documented, and a season stated honestly",
      "Fit, materials and limitations stated before purchase",
      "Delivery and returns promises you can actually keep"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Ranges bargain-literate members come back for, season after season",
      "Newness and replenishment timed to the calendar",
      "Loyalty built on fit and availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Pitch",
  "Slot & stock",
  "Catalogue ready",
  "Campaign live",
  "Dispatch",
  "Remainder"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Flash-Sale Calendar",
    "items": [
      "Rebajas and saldi, Black Friday, Buen Fin in Mexico, Christmas, spring and autumn changeovers and the brand campaigns in between",
      "Ranges built around each moment rather than one range stretched across the year",
      "Stock and carrier capacity planned against a live campaign window"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and unsold committed stock and broken size curves in the numbers",
      "Markdown cadence by line, with an exit before the season turns",
      "Price monitoring against the brand's own full-price store, outlet pricing and rival flash-sale clubs during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled only where eligible and worthwhile",
      "Imagery and copy refreshed ahead of peak",
      "New lines introduced inside existing traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after terms, freight and size-driven fashion returns that arrive after the campaign has closed",
      "Repeat behaviour from event buyers",
      "Learnings fed into the next season while they are still true"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Brand rights, stock age, size curves, reference-price evidence and country readiness. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Member demand and rival campaigns, plus a campaign model with terms, freight, returns and the unsold remainder in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month slot plan around rebajas, Buen Fin and changeovers, separated from full-price trading."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, sizing and imagery fixed before a slot is pitched, not during it."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign visibility and price points tuned for the window, then watched daily while it runs."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Sell-through and returns reviewed campaign by campaign, then the next country only when the first one works."
  }
];

const fitRows = [
  {
    "goal": "Clear past-season stock",
    "fit": "A campaign range with real size depth and provable reference prices."
  },
  {
    "goal": "Win a first slot",
    "fit": "Brand pitch, authorisation file and a stock commitment buyers can believe."
  },
  {
    "goal": "Protect full-price trading",
    "fit": "Clear separation of outlet, past-season and current lines."
  },
  {
    "goal": "Fix broken size curves",
    "fit": "Depth rebuilt around the sizes members actually buy."
  },
  {
    "goal": "Enter Italy after Spain",
    "fit": "Local sizing, language, labelling and tax done properly, not translated."
  },
  {
    "goal": "Test Mexico or Brazil",
    "fit": "Import, tax, payment and returns economics modelled before stock moves."
  },
  {
    "goal": "Reduce campaign returns",
    "fit": "Fit data, local sizing and honest fabric and season copy."
  },
  {
    "goal": "Run clubs alongside each other",
    "fit": "One stock truth across Privalia, rival clubs and your own outlet."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Campaign-First Thinking",
    "body": "We plan in slots and sell-through, because that is how this channel judges you."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Gate",
    "body": "No authorisation or no size depth means no campaign; we say so before the pitch."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Price-Law Discipline",
    "body": "Reference prices documented line by line, ready to be challenged."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Brand",
    "body": "Outlet stock separated from full-price, so clearance does not become your identity."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Slots pitched while the stock is still worth a member's attention."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by size and colour, not campaign totals that hide the problem."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net return after terms, freight, returns and the remainder."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Flash-sale clubs, marketplaces and your own store from one stock file."
  }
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
    "name": "Spanish womenswear brand",
    "sub": "Privalia — Spain",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Racks of rust and orange dresses in a boutique with floral wallpaper",
    "gallery": "Size-curve rebuild",
    "challenge": "Good dresses in sizes nobody wore, pitched as a full range.",
    "services": "Stock audit, campaign catalogue and pricing.",
    "strategy": "Depth concentrated in core sizes, reference prices documented, on-model imagery reshot.",
    "result": "A campaign that sold through instead of returning to the warehouse.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Cleaner",
        "label": "Remainder"
      }
    ]
  },
  {
    "name": "Sneaker and sport range",
    "sub": "Privalia — Italy",
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Grey shoes, black T-shirt, sunglasses, wallet, phone and watch on dark cloth",
    "gallery": "Slot discipline",
    "challenge": "Current lines discounted beside the brand's own full-price launch.",
    "services": "Range separation and slot planning.",
    "strategy": "Past-season colourways only, Italian sizing, stock ring-fenced for the window.",
    "result": "Clearance without a fight with full-price retail.",
    "metrics": [
      {
        "value": "Protected",
        "label": "Full-price store"
      },
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      }
    ]
  },
  {
    "name": "Apparel brand, first Latin campaign",
    "sub": "Privalia — Mexico",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned dresses on rails in a loft store with fashion sketches",
    "gallery": "Country readiness",
    "challenge": "A Spanish campaign file sent south unchanged.",
    "services": "Localisation, tax and logistics planning.",
    "strategy": "Mexican sizing and copy, import costs in the model, Buen Fin timing.",
    "result": "A first campaign priced on real landed cost.",
    "metrics": [
      {
        "value": "Realistic",
        "label": "Landed margin"
      },
      {
        "value": "Earlier",
        "label": "Slot readiness"
      },
      {
        "value": "Fewer",
        "label": "Surprises"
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
    <div className="prv-card-head">
      <span className="prv-tile prv-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="prv-list-card">
      <div className="prv-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PrivaliaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero prv-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Privalia Seller Management</Pill>
              <h1>Privalia Seller Management for Brands That Can Clear Stock Without Clearing Their Margin</h1>
              <p className="lead">Privalia is a members' flash-sale club, born in Spain and trading also in Italy, Mexico and Brazil, where brands appear in time-limited campaigns at a discount and then disappear. Members arrive from an alert, check the brand, check their size and decide in minutes. That makes it a superb clearance and recruitment channel and a brutal one for thin stock, invented reference prices or brands you do not hold rights to. We build campaigns that earn the next slot.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row prv-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Privalia audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="prv-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of brightly coloured clothing in a loft boutique with a black staircase"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="prv-hero-stats">
                {heroStats.map((s) => (
                  <div className="prv-hero-stat" key={s.label}>
                    <span className="prv-hero-stat-icon">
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
      <section className="section prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Privalia seller challenges we solve</h2>
            <p className="lead">Most refused or disappointing campaigns fail before they open: rights that do not cover the country, size curves with nothing in the middle, or a discount built on a price nobody charged.</p>
          </div>
          <div className="prv-prob-grid">
            {problems.map((pr) => (
              <article className="prv-prob-card" key={pr.title}>
                <span className="prv-tile prv-tile-orange prv-tile-lg">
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
      <section className="section section-soft prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Privalia services</h2>
            <p className="lead">Eight services in the order a campaign buyer will judge you: authorisation and stock, catalogue and sizing, then visibility, sell-through and the remainder.</p>
          </div>
          <div className="prv-services-grid">
            {services.map((sv) => (
              <article className="prv-service-card" key={sv.num}>
                <p className="prv-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="prv-closing">Running other flash-sale clubs and outlets too? See <Link href="/platforms/">all platforms we support</Link> for the wider clearance picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Flash-sale account and campaign management</h2>
            <p className="lead">Daily operations at campaign tempo — ring-fenced stock, consolidated dispatch, tracking members can follow and returns that arrive long after the banner comes down.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="prv-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, compressed into campaign windows.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Campaign listings &amp; catalogue optimization</h2>
            <p className="lead">Size, fit, fabric, colour and season are the listing. In a short campaign window there is no time for a shopper to email you a question.</p>
          </div>
          <div className="prv-ops-grid">
            {catalogCards.map((c) => (
              <article className="prv-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="prv-closing">On many ranges we review, the size curve is the whole story: plenty of stock, almost none of it in the sizes members wear. Fixing depth beats deepening the discount.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Privalia discovery &amp; member visibility</h2>
            <p className="lead">Discovery is an alert, an app home screen and a brand name, not a search engine. Being findable inside the campaign matters more than keywords nobody types.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="prv-closing">Club discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Privalia promotions &amp; paid visibility</h2>
            <p className="lead">Visibility levers exist where the club offers them, and the discount is itself the media. The skill is pricing the window, not shouting louder.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="prv-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always inside discount-advertising law.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; campaign creative</h2>
            <p className="lead">Past-season stock photographed badly looks like a clearance bin. Shot properly, it looks like a find. Eight asset types below.</p>
          </div>
          <div className="prv-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="prv-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="prv-bullets-card">
            <div className="prv-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="prv-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section prv-page prv-navy">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Sell-through &amp; basket performance optimization</h2>
            <p className="lead">You do not control checkout or the countdown, so conversion is upstream: the right sizes in stock, a believable reference price and imagery that settles fit.</p>
          </div>
          <div className="prv-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="prv-journey-item">
                <h4 className="prv-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right prv-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="prv-conv-grid">
            {conversionCards.map((c) => (
              <article className="prv-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list prv-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="prv-closing prv-closing-navy">A member who finds her size at a believable price buys in minutes. Availability in core sizes quietly out-earns another ten points of discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, dispatch &amp; campaign performance</h2>
            <p className="lead">The monitoring layer. Sell-through by size, dispatch promises and price-law evidence decide whether you are invited back.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, rebajas &amp; flash-sale peaks</h2>
            <p className="lead">Rebajas and saldi, Black Friday, Buen Fin in Mexico, Christmas and the changeovers — with brand campaigns pitched into the gaps, not against them.</p>
          </div>
          <div className="prv-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="prv-timeline-item">
                <h4 className="prv-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right prv-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="prv-ops-grid">
            {campaignCards.map((c) => (
              <article className="prv-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="prv-closing">Rebajas and Buen Fin are won on stock committed and photographed months earlier, not on a pitch sent during the sale.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Privalia growth process</h2>
            <p className="lead">Six steps, with rights and stock deliberately first. Photographing a range you may not discount in that country is money in the wrong order.</p>
          </div>
          <div className="prv-steps-grid">
            {steps.map((st) => (
              <article className="prv-step-card" key={st.num}>
                <p className="prv-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="prv-closing">Discounting a badly sized range harder only clears the middle and strands the rest. Rights, depth and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Privalia services by business goal</h2>
            <p className="lead">Start from the outcome: a first slot, a warehouse cleared, or a second country that does not repeat the first one's mistakes.</p>
          </div>
          <div className="prv-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`prv-compare-row${i % 2 === 1 ? " prv-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Privalia</h2>
            <p className="lead">Eight reasons you can check. Ask us which of your lines we would refuse to put in a campaign, and why.</p>
          </div>
          <div className="prv-why-grid">
            {whyUs.map((w) => (
              <article className="prv-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Privalia results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for womenswear, sport and home — directional outcomes only, never guaranteed slots, sell-through or discounts. Full write-ups on the case studies page.</p>
          </div>
          <div className="prv-case-grid">
            {cases.map((c) => (
              <article className="prv-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="prv-case-sub">{c.sub}</p>
                <Image className="prv-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="prv-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="prv-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="prv-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="prv-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="prv-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="prv-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="prv-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row prv-case-btns">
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
      <section className="section prv-page">
        <div className="container">
          <div className="prv-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Privalia FAQs</h2>
            <p className="lead">Eight questions that come up in most Privalia conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section prv-page final-cta-blue prv-cta">
        <div className="container">
          <h2>Pitch the slot with stock that can actually sell through</h2>
          <p className="lead">Book a Privalia audit. We will review brand rights by country, stock age and size curves, reference-price evidence and campaign economics, and tell you which ranges belong in a flash sale, which belong elsewhere and what to fix first — whether or not you hire us.</p>
          <div className="btn-row prv-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Privalia audit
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
