import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "HKTDC Sourcing Agency | Hong Kong Suppliers & Trade Fairs",
  description: "List on HKTDC Sourcing with verified Hong Kong supplier profiles, fair-ready catalogues and buyer enquiry follow-up. Lead generation, not checkout.",
  alternates: { canonical: "https://dazzlecommerce.com/hktdc-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/hktdc-b2b-agency/", siteName: "Dazzle Commerce",
    title: "HKTDC Sourcing Agency | Hong Kong Suppliers & Trade Fairs", description: "List on HKTDC Sourcing with verified Hong Kong supplier profiles, fair-ready catalogues and buyer enquiry follow-up. Lead generation, not checkout.",
  },
  twitter: {
    card: "summary_large_image", title: "HKTDC Sourcing Agency | Hong Kong Suppliers & Trade Fairs", description: "List on HKTDC Sourcing with verified Hong Kong supplier profiles, fair-ready catalogues and buyer enquiry follow-up. Lead generation, not checkout.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [{"q": "How do I sell on HKTDC Sourcing — where do I start?", "a": "Start with eligibility and a supplier account under the Hong Kong Trade Development Council's current rules, then build the company profile, publish products by model, and work the enquiries that follow. There is no basket to check out of: a buyer finds you in sourcing search or around a Hong Kong fair, messages you, and samples, contract, payment and freight are settled directly between your two companies."}, {"q": "How do I list on HKTDC Sourcing if we already exhibit?", "a": "Your exhibitor presence and your online catalogue should be one story, not two. We align booth lines, new launches and model numbers with what is published online before buyers plan their Hong Kong itinerary, then keep both current after the show so a buyer who collected your card can verify the exact item at home."}, {"q": "Who is eligible — is it only for Hong Kong companies?", "a": "HKTDC exists to promote Hong Kong trade, so Hong Kong-registered suppliers and its exhibitors are the core, including Hong Kong firms whose production sits across the border in mainland China. Package, verification and category rules change, so we confirm your business registration and standing against the live criteria before quoting any catalogue work — and say so plainly if you do not qualify."}, {"q": "What are the HKTDC Sourcing fees and membership costs in general?", "a": "Expect some combination of a sourcing or advertising package, optional promotional placements, and — for exhibitors — booth, travel and sample costs that usually dwarf the online fee. Exact prices are published or quoted by HKTDC and vary by package and fair. We budget the online and fair spend together and judge renewal on qualified buyers met, not impressions."}, {"q": "Does a listing mean HKTDC endorses or guarantees us?", "a": "No. Verification and a statutory trade body's platform lend credibility, but HKTDC is not a party to your contract and does not hold the buyer's money. Buyers still audit factories, test samples and check certificates for their own market. We never present a listing as an endorsement, and you should be wary of anyone who does."}, {"q": "Which products suit this channel best?", "a": "The fair calendar tells you: electronics, toys and games, gifts and premium, houseware, jewellery, watches, lighting, fashion and licensed goods are natural territory, especially ODM consumer lines where design, packaging and seasonal timing matter. A commodity sold purely on the lowest ex-works price will usually find a harder fight elsewhere."}, {"q": "How should we handle enquiries during fair week?", "a": "Fast, and in one queue. Buyers compare suppliers in hotel rooms between appointments; an answer that arrives after they fly home competes with shortlists already made. We triage online messages alongside booth leads, book meetings where useful, and log sample and quotation promises while the conversation is fresh."}, {"q": "Can you promise orders from Hong Kong buyers?", "a": "No — and that honesty is deliberate. Orders turn on design, compliance in the destination market, MOQ, tooling, lead time and price. What we control is being findable, complete and quick to respond, with reporting that shows enquiries, qualified buyers, samples and quotations separately."}];

const heroStats = [{"icon": "fa-solid fa-location-dot", "value": "Hong Kong", "label": "HKTDC trade-promotion platform"}, {"icon": "fa-solid fa-people-group", "value": "HKCEC fairs", "label": "Electronics to gifts and jewellery"}, {"icon": "fa-solid fa-envelope-open-text", "value": "Enquiries", "label": "Buyer messages, never a checkout"}, {"icon": "fa-solid fa-id-card", "value": "HK suppliers", "label": "Eligibility checked before build"}];

const heroChecks = ["Built for Hong Kong suppliers and exhibitors — including HK firms manufacturing in the Greater Bay Area — not sold to anyone with a credit card", "Catalogue timed to the fair diary, so buyers find your new lines before they board a flight to Hong Kong", "Plain about the model: HKTDC introduces buyers; samples, terms, payment and shipment remain yours to win"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [{"icon": "fa-solid fa-door-closed", "title": "New booth, last year's catalogue", "body": "Buyers research online first and find discontinued models."}, {"icon": "fa-solid fa-file-circle-exclamation", "title": "Hong Kong eligibility assumed", "body": "Work scoped before anyone reads the current supplier rules."}, {"icon": "fa-solid fa-certificate", "title": "Showcase-only listings", "body": "A handful of hero items where buyers search by model and feature."}, {"icon": "fa-solid fa-gavel", "title": "Certificates for the wrong destination", "body": "A test report displayed with no thought for EU, US or Gulf rules."}, {"icon": "fa-solid fa-dollar-sign", "title": "Retail MOQs left to guesswork", "body": "Chain buyers cannot tell if a trial quantity is even possible."}, {"icon": "fa-solid fa-clock", "title": "ODM claims without tooling detail", "body": "Customisation promised, mould cost and timeline nowhere."}, {"icon": "fa-solid fa-file-invoice", "title": "Inbox opened after the fair", "body": "Messages answered once buyers are home and committed elsewhere."}, {"icon": "fa-solid fa-truck-fast", "title": "Every message quoted in full", "body": "Price-fishers consuming the week your real buyers needed."}, {"icon": "fa-solid fa-shield-halved", "title": "One product, three identities", "body": "Duplicate listings with conflicting dimensions and materials."}, {"icon": "fa-solid fa-box-open", "title": "FOB where, exactly?", "body": "No port, trade term or production window attached to the price."}, {"icon": "fa-solid fa-chart-pie", "title": "Cards in a drawer", "body": "Booth contacts and online enquiries never sharing a pipeline."}, {"icon": "fa-solid fa-handshake", "title": "Renewed on page views", "body": "A package judged by traffic instead of buyers worth meeting."}];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [{"num": "01", "icon": "fa-solid fa-gears", "title": "HKTDC Sourcing Account Management", "href": "/ecommerce-management/", "body": "Eligibility, verification documents, package settings and a weekly rhythm for profile, listings and messages — heavier in the run-up to your fairs."}, {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Fair-Ready Product Catalogue", "body": "Models, materials, dimensions, packaging, MOQs and ODM terms published in searchable text, with launches live before the show opens."}, {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer And Category Research", "href": "/ecommerce-seo/", "body": "Which importers, chains and premium buyers actually attend Hong Kong for your category, and what they compare you against."}, {"num": "04", "icon": "fa-solid fa-handshake", "title": "Enquiry Triage & Fair Follow-Up", "body": "Online messages and booth leads screened together, meetings booked, samples chased and polite noes sent early."}, {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing, Tooling & Terms", "body": "Mould amortisation, packaging, freight from Hong Kong or Shenzhen, payment terms and package cost in one margin model."}, {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Photography & Sell Sheets", "href": "/ecommerce-creative-content/", "body": "Lifestyle and detail imagery, gift-box and retail-pack shots, and line sheets a buyer can forward internally."}, {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Sample To Shipment Operations", "body": "Sample approval, production checks, export packing and dispatch tracked against the buyer's in-store date."}, {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Reporting & Adjacent Channels", "href": "/ecommerce-marketing/", "body": "Qualified buyers by fair and by month, then sensible additions such as Global Sources or direct outreach."}];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [{"icon": "fa-solid fa-magnifying-glass", "title": "Fair-Led Research", "items": ["Your category mapped against the Hong Kong fair that draws its buyers", "Exhibitor neighbours compared on design, MOQ and price architecture", "Seasonal deadlines worked backwards from in-store dates"]}, {"icon": "fa-solid fa-align-left", "title": "Listing Content", "items": ["Model number, materials, dimensions and functions in plain text", "Retail packaging, carton quantities and barcode readiness stated", "Certificates matched to the markets they actually cover", "ODM and private-label options with real minimums"]}, {"icon": "fa-solid fa-sitemap", "title": "Catalogue Structure", "items": ["Ranges grouped the way a chain buyer builds a shelf", "Colour and size variants kept under one honest model", "New launches flagged; retired lines taken down promptly", "Package listing limits spent on lines that can ship"]}, {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Ongoing Optimisation", "items": ["Incomplete or rejected listings repaired at source", "Enquiry patterns reviewed after every fair", "Weak lines swapped for proven sellers", "Prices revisited when freight or currency moves"]}];

const operationsLists: string[][] = [["Profile, package and verification documents kept current", "Listings refreshed ahead of each relevant fair", "Competitor exhibitors watched between shows"], ["Messages answered within an agreed window, fair week included", "Sample and line-sheet requests logged with owners", "Spam and copycat fishing kept away from your sales team"], ["Production and inspection milestones chased to the ship date", "Invoices, deposits and balances followed up", "One weekly pipeline: booth, online and repeat buyers"]];

const organicLists: string[][] = [["Categories and keywords buyers use when planning a Hong Kong trip", "Model-level completeness rather than brochure screenshots", "English copy a European or American buyer can act on"], ["Visibility earned through sourcing search and fair-season attention", "Verified company details and current certificates as trust signals", "Factory and showroom evidence where it is genuinely yours"], ["Hong Kong office and mainland production described accurately", "Launches timed to when buyers start shortlisting", "Rival listings checked before each show, not after"]];

const paidLists: string[][] = [["The full bill: sourcing package, booth, samples, photography and freight", "Promotional placements bought only where the category justifies them", "No placement sold to you as guaranteed orders"], ["Tooling and packaging costs separated from unit price", "Discount floors agreed before a chain buyer negotiates", "Freight costed from the actual port of loading"], ["Deposits and credit terms set before production starts", "Spend measured in qualified meetings and quotations", "Renewal decided after the fair debrief, with numbers"]];

const healthLists: string[][] = [["Verification, certificates and package expiry diarised", "Hidden, duplicate or incomplete listings flagged", "Sample, quotation and ship-date deadlines tracked"], ["Copycat and price-only enquiries screened out", "Deposit, credit and chargeback exposure watched", "Neighbouring exhibitors' prices and designs noted"], ["Safety and labelling rules checked by destination", "Fair dates and seasonal cut-offs in the calendar", "Exceptions reported briefly, with a recommended fix"]];

const creativeLists: string[][] = [["Clean packshots plus in-use imagery for every hero model", "Detail shots that show finish, stitching or mechanism", "Showroom and production photographs that prove scale", "Certificates legible, in scope and in date"], ["Line sheets and price lists by buyer type", "Gift-box, display and carton options photographed", "Sample kits tracked to the person who received them", "One dated asset library your team can reuse at the booth"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [{"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Greater Bay production"}, {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Retail-ready packshots"}, {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Test reports & certificates"}, {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Pre-shipment inspection"}, {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Showroom & capability"}, {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Fair-season demand"}, {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Cartons & dispatch"}, {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Booth and factory video"}];

const journeyLabels = ["Found before the fair", "Met or messaged", "Sample approved", "In store on time"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [{"title": "Discoverable", "items": ["Current range online before buyers travel", "MOQs and ODM terms visible without asking", "Verified Hong Kong company details"]}, {"title": "Shortlisted", "items": ["Design and packaging a chain can picture on shelf", "Certificates right for the buyer's market", "Replies while the buyer is still in town"]}, {"title": "Ordered", "items": ["Tooling, deposit and lead time unambiguous", "Landed cost known before sign-off", "Trial quantities where they make sense"]}, {"title": "Reordered", "items": ["Seasonal deadlines hit without drama", "Defects handled, not argued about", "Next season's lines shown early"]}];

const campaignTimeline = ["Fair diary", "Catalogue", "Samples", "Show week", "Shipment", "Debrief"];

const campaignCards: OpsCard[] = [{"icon": "fa-solid fa-calendar-days", "title": "The Fair Diary", "items": ["Electronics, toys, gifts or jewellery dates planned a year out", "Listings and samples ready before buyers book flights", "Factory capacity checked against seasonal peaks"]}, {"icon": "fa-solid fa-handshake", "title": "Show-Week Mechanics", "items": ["Meetings booked from online enquiries in advance", "Booth leads captured with what was promised", "Quotations sent while buyers are still comparing"]}, {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["New designs led with, proven lines kept visible", "Licensing and territory restrictions respected", "Private-label offers aimed at chains, not everyone"]}, {"icon": "fa-solid fa-chart-line", "title": "After The Show", "items": ["Qualified buyers, samples and orders by market", "Contribution after booth, package and samples", "Lessons carried into the next fair's range"]}];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [{"num": "01", "title": "Eligibility Audit", "body": "Hong Kong registration, package, profile, listings and past enquiries reviewed. If you do not qualify, we tell you before charging for a build."}, {"num": "02", "title": "Category Research", "body": "Who flies in for your category, what they buy, and where your price and MOQ sit against exhibitor neighbours."}, {"num": "03", "title": "Fair-Year Plan", "body": "Twelve months built around your shows and seasonal cut-offs, with named owners for catalogue, samples and follow-up."}, {"num": "04", "title": "Catalogue Build", "body": "Verified profile, model-level listings, certificates and terms published well ahead of the next fair."}, {"num": "05", "title": "Work The Enquiries", "body": "Screened messages, booked meetings, tracked samples and quotations with floors you agreed in advance."}, {"num": "06", "title": "Ship And Return", "body": "In-store dates protected first; then the next season, the next fair or an adjacent B2B channel."}];

const fitRows = [{"goal": "Get listed properly in Hong Kong", "fit": "Eligibility, verification and a verified supplier profile in your company's legal name."}, {"goal": "Make the booth pay twice", "fit": "The same range selling online before, during and long after fair week."}, {"goal": "Stop losing on compliance", "fit": "Certificates mapped to destination markets before samples ship."}, {"goal": "Reach chain and premium buyers", "fit": "Listings written for importers and retailers, not casual browsers."}, {"goal": "Tame fair-week chaos", "fit": "Booth cards and online messages in one followed-up pipeline."}, {"goal": "Price ODM safely", "fit": "Tooling, packaging, freight and credit inside every quotation."}, {"goal": "Hit seasonal dates", "fit": "Production and inspection tracked backwards from in-store deadlines."}, {"goal": "Add channels beyond HKTDC", "fit": "Global Sources, Alibaba and direct wholesale on one plan — part of the 484 platforms we support (76 storefronts, 371 consumer marketplaces and 37 B2B)."}];

const whyUs = [{"icon": "fa-solid fa-store", "title": "Hong Kong Logic", "body": "Re-export, ODM and fair-driven buying — not generic marketplace habits transplanted."}, {"icon": "fa-solid fa-handshake", "title": "No Order Promises", "body": "HKTDC introduces buyers; anyone guaranteeing orders is misusing its name."}, {"icon": "fa-solid fa-filter", "title": "Fair-Week Speed", "body": "Replies and quotations while buyers are still in Hong Kong."}, {"icon": "fa-solid fa-file-invoice", "title": "Model-Level Data", "body": "Shortlists are made on dimensions, packaging and MOQs, not slogans."}, {"icon": "fa-solid fa-calculator", "title": "Honest Costing", "body": "Booth and package judged together, because that is how buyers arrive."}, {"icon": "fa-solid fa-calendar-days", "title": "Seasonal Discipline", "body": "Cut-offs for Christmas, spring and back-to-school diarised, not remembered."}, {"icon": "fa-solid fa-shield-halved", "title": "Your Registration", "body": "Account and leads stay in your Hong Kong company's name."}, {"icon": "fa-solid fa-layer-group", "title": "Beyond One Platform", "body": "HKTDC alongside Global Sources and direct buyers, one catalogue."}];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [{"name": "Illustrative: Consumer Electronics Exhibitor", "sub": "HKTDC Sourcing — audio and smart-home lines, chain buyers", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Catalogue before the Electronics Fair", "challenge": "A smart booth and an online range two seasons old, certificates unmatched to markets.", "services": "Model-level listings, compliance mapping and fair-week triage.", "strategy": "Launches published before buyers travelled; approvals shown per destination.", "result": "Meetings were booked from online enquiries instead of hoped for at the aisle.", "metrics": [{"value": "Pre-fair", "label": "Launches"}, {"value": "By market", "label": "Approvals"}, {"value": "Booked", "label": "Meetings"}]}, {"name": "Illustrative: Gifts And Premium Supplier", "sub": "HKTDC Sourcing — corporate gifts, premium buyers", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "ODM terms made plain", "challenge": "Attractive designs, but tooling, logo methods and minimums nowhere to be found.", "services": "Listing data, packaging photography and quotation floors.", "strategy": "Customisation options stated with real minimums and timelines.", "result": "Premium buyers could cost a campaign without a week of email tennis.", "metrics": [{"value": "Stated", "label": "Tooling"}, {"value": "Real", "label": "Minimums"}, {"value": "Faster", "label": "Quotes"}]}, {"name": "Illustrative: Jewellery House", "sub": "HKTDC Sourcing — fine and fashion jewellery, retailers", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Trust and materials setup", "challenge": "Beautiful imagery with no metals, weights, stones or sample policy.", "services": "Specification data, trade screening and sample tracking.", "strategy": "Materials declared per design; samples gated on credentials.", "result": "Serious retailers got answers quickly; casual enquiries were filtered politely.", "metrics": [{"value": "Declared", "label": "Materials"}, {"value": "Gated", "label": "Samples"}, {"value": "Screened", "label": "Enquiries"}]}];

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
    <div className="hkd-card-head">
      <span className="hkd-tile hkd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hkd-list-card">
      <div className="hkd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HktdcB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hkd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">HKTDC Sourcing B2B Agency</Pill>
              <h1>HKTDC Sourcing Agency: Hong Kong Listings That Work Before, During and After the Fair</h1>
              <p className="lead">The Hong Kong Trade Development Council promotes the city's trade and stages fairs that pull buyers in from every continent. HKTDC Sourcing is its online counterpart: verified Hong Kong supplier profiles and product listings that buyers search while planning a trip, during fair week and once they are home. We build and work that presence — as lead generation, honestly, because there is no checkout and no guaranteed order at the end of it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hkd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your HKTDC Sourcing audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hkd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hkd-hero-stats">
                {heroStats.map((s) => (
                  <div className="hkd-hero-stat" key={s.label}>
                    <span className="hkd-hero-stat-icon">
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
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where Hong Kong supplier listings usually fall down</h2>
            <p className="lead">Most underperforming accounts are not bad companies. They are good exhibitors whose online range is stale, whose certificates do not match the buyer's market, or whose inbox goes quiet exactly when buyers are in town.</p>
          </div>
          <div className="hkd-prob-grid">
            {problems.map((pr) => (
              <article className="hkd-prob-card" key={pr.title}>
                <span className="hkd-tile hkd-tile-orange hkd-tile-lg">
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
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>What we run for HKTDC Sourcing suppliers</h2>
            <p className="lead">Eight services, sequenced the way Hong Kong buying actually happens: eligibility and catalogue first, then the fair, then the follow-up that decides whether either was worth it.</p>
          </div>
          <div className="hkd-services-grid">
            {services.map((sv) => (
              <article className="hkd-service-card" key={sv.num}>
                <p className="hkd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hkd-closing">Also selling elsewhere? See <Link href="/global-sources-b2b-agency/">Global Sources</Link>, <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Enquiries, booth leads and the week that matters</h2>
            <p className="lead">Response speed is a competitive weapon here. A buyer comparing five suppliers over dinner will shortlist the ones who answered with prices, MOQs and a sample date.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hkd-closing">The same disciplined operating rhythm as our <Link href="/ecommerce-management/">eCommerce management</Link> service, bent around fair dates.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>A catalogue buyers can plan a trip around</h2>
            <p className="lead">Chain and premium buyers do their homework. Model numbers, materials, packaging and minimums in searchable text are what get you onto an itinerary.</p>
          </div>
          <div className="hkd-ops-grid">
            {catalogCards.map((c) => (
              <article className="hkd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hkd-closing">When we audit Hong Kong accounts, the blocker is rarely the product. It is currency, compliance or terms — all fixable before the next show.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being found in sourcing search</h2>
            <p className="lead">No tricks: complete listings, the right categories, current certificates and timing your launches to when buyers start looking.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hkd-closing">Sourcing search is not Google. For the web side, see our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Package, booth and the real cost of a buyer</h2>
            <p className="lead">Judge the online package and the booth together. Separating them flatters whichever one you are trying to defend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hkd-closing">Nobody can buy you a chain listing. Where advertising genuinely exists, our approach is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Imagery for design-led consumer goods</h2>
            <p className="lead">Design-led goods are bought with the eyes first and the spreadsheet second. Eight asset types, in the order buyers ask for them.</p>
          </div>
          <div className="hkd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hkd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hkd-bullets-card">
            <div className="hkd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hkd-closing">How we shoot and organise it all is on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hkd-page hkd-navy">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From hotel-room shortlist to repeat season</h2>
            <p className="lead">You cannot control a chain's range review. You can control being current, compliant, quick and easy to reorder from.</p>
          </div>
          <div className="hkd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hkd-journey-item">
                <h4 className="hkd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hkd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hkd-conv-grid">
            {conversionCards.map((c) => (
              <article className="hkd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hkd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hkd-closing hkd-closing-navy">Chasing every message equally is how fair week gets wasted. Screen hard, answer the real buyers first.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Verification, certificates and seasonal risk</h2>
            <p className="lead">The quiet monitoring that prevents expensive surprises: expiring documents, duplicate listings, copycat enquiries and seasonal cut-offs.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>The Hong Kong fair year, planned properly</h2>
            <p className="lead">Hong Kong demand arrives in waves around its fairs. Preparation before each wave beats frantic uploads during it.</p>
          </div>
          <div className="hkd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hkd-timeline-item">
                <h4 className="hkd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hkd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hkd-ops-grid">
            {campaignCards.map((c) => (
              <article className="hkd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hkd-closing">Fairs are won in the eight weeks before them, not in the four days of them.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How an engagement runs</h2>
            <p className="lead">Six steps, with eligibility deliberately first — there is no point polishing a catalogue you are not entitled to publish.</p>
          </div>
          <div className="hkd-steps-grid">
            {steps.map((st) => (
              <article className="hkd-step-card" key={st.num}>
                <p className="hkd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hkd-closing">An incomplete catalogue plus a slow inbox is the most expensive combination in Hong Kong sourcing. Fix foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Start from the problem you actually have</h2>
            <p className="lead">Pick the outcome for this season. Most suppliers need currency and follow-up, not more listings.</p>
          </div>
          <div className="hkd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hkd-compare-row${i % 2 === 1 ? " hkd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why Hong Kong suppliers use us</h2>
            <p className="lead">Eight checkable reasons, none of them a promise of orders.</p>
          </div>
          <div className="hkd-why-grid">
            {whyUs.map((w) => (
              <article className="hkd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative HKTDC programmes</h2>
            <p className="lead">Three illustrative programmes, described without invented clients, statistics or HKTDC endorsement.</p>
          </div>
          <div className="hkd-case-grid">
            {cases.map((c) => (
              <article className="hkd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hkd-case-sub">{c.sub}</p>
                <Image className="hkd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hkd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hkd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hkd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hkd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hkd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hkd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hkd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hkd-case-btns">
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
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>HKTDC Sourcing questions, answered straight</h2>
            <p className="lead">Eligibility, fees, how to list and what enquiries are really worth. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hkd-page final-cta-blue hkd-cta">
        <div className="container">
          <h2>Check your eligibility before you spend anything</h2>
          <p className="lead">Book an HKTDC Sourcing audit. We will check your Hong Kong eligibility, profile, catalogue currency, certificates, MOQs and fair follow-up, then name the two fixes that matter most — whether or not you hire us.</p>
          <div className="btn-row hkd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your HKTDC Sourcing audit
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
