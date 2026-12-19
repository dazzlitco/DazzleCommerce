import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "What Is eCommerce? Definition and the 7 Models",
  description:
    "eCommerce defined, plus the seven business models the word covers, how an online sale actually works, and where each model usually loses money.",
  alternates: { canonical: "https://dazzlecommerce.com/resources/glossary/ecommerce/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/glossary/ecommerce/",
    siteName: "Dazzle Commerce",
    title: "What Is eCommerce? Definition and the 7 Models",
    description:
      "eCommerce defined, plus the seven business models the word covers, how an online sale actually works, and where each model usually loses money.",
    modifiedTime: "2026-10-09T09:56:16",
  },
  twitter: {
    card: "summary_large_image",
    title: "What Is eCommerce? Definition and the 7 Models",
    description:
      "eCommerce defined, plus the seven business models the word covers, how an online sale actually works, and where each model usually loses money.",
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
    <div className="glec-head">
      <p className="glec-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="glec-lead">{lead}</p>
    </div>
  );
}

const modelCards = [
  {
    title: "Selling online",
    body: "A storefront you own, a marketplace listing, a social shop, or all three at once. The channel decides who owns the customer relationship and the data, which is the difference that matters most later.",
  },
  {
    title: "Taking payment",
    body: "A gateway, wallet or marketplace handling the money, plus the fees, chargebacks and currency conversion that come with it. Payment costs are a real line in eCommerce margin, not an afterthought.",
  },
  {
    title: "Fulfilling the order",
    body: "Picking, packing, shipping, tracking and handling returns. This is the part most new entrants underestimate, and the part that decides whether a profitable-looking order was actually profitable.",
  },
];

const tableRows: [string, string, string][] = [
  [
    "B2C",
    "Selling to consumers, usually through your own storefront. The default meaning of the word.",
    "Acquisition cost rising faster than order value, because the first order rarely pays for itself.",
  ],
  [
    "D2C",
    "A brand selling its own products direct, with no retailer or distributor in between.",
    "Owning marketing, fulfilment and service that a retailer used to absorb, at a margin that assumed they still would.",
  ],
  [
    "Marketplace",
    "Selling as a third-party seller on Amazon, Walmart, eBay, Etsy, noon or similar.",
    "You rent the demand and never own the customer. Fees, buy-box competition and policy changes are outside your control.",
  ],
  [
    "B2B",
    "Selling to other businesses: trade pricing, quotes, purchase orders and approval workflows.",
    "Consumer software bent into a procurement process it was never designed for.",
  ],
  [
    "Subscription",
    "Recurring delivery or access, billed on a cycle rather than per order.",
    "Churn measured too late. The economics live in month four, not in the first order.",
  ],
  [
    "Wholesale",
    "Selling in bulk to retailers or distributors who then sell on to the end customer.",
    "Thin margins and long payment terms, with your brand presented by somebody who did not build it.",
  ],
  [
    "Dropshipping",
    "Listing products a supplier ships on your behalf, so you hold no inventory.",
    "No control over stock, shipping times or quality, and nothing proprietary to defend when a competitor lists the same product.",
  ],
  [
    "Most real businesses",
    "Run two or three of these at once — typically D2C plus one or two marketplaces.",
    "Reporting that cannot separate them, so nobody knows which channel is actually funding the others.",
  ],
];

const stageCards = [
  {
    title: "Discovery and consideration",
    body: "Somebody searches, scrolls or asks an assistant, lands on a category or product page, and decides whether to keep reading. Most eCommerce traffic leaves here, which is why category pages matter more than most stores assume.",
  },
  {
    title: "Checkout and payment",
    body: "The basket, the delivery options and the payment step. Roughly seven in ten baskets are abandoned, and the most common stated reason is extra costs appearing too late rather than anything about the product.",
  },
  {
    title: "Fulfilment and what happens after",
    body: "Pick, pack, ship, track, and handle the return if it comes back. This stage decides whether the customer orders again, which is where the economics of every model above are actually settled.",
  },
];

const countsCards = [
  {
    icon: "fa-globe",
    title: "It is not the same as a website",
    bullets: [
      "A site that takes enquiries but not payment is lead generation",
      "A brochure site with a phone number is not an online store",
      "The transaction, not the web presence, is what makes it eCommerce",
      "This is why eCommerce SEO and ordinary SEO are different disciplines",
    ],
  },
  {
    icon: "fa-store",
    title: "It is not only your own website",
    bullets: [
      "Marketplace sales are eCommerce, and for many brands the majority of it",
      "Social and live-shopping checkouts count too",
      "So do B2B portals, which are often the largest line and the least discussed",
      "Any channel where money changes hands online belongs in the same P&L",
    ],
  },
  {
    icon: "fa-gears",
    title: "eCommerce is an operation, not a channel",
    bullets: [
      "Payment, stock, shipping and returns all have to work, every day",
      "Marketing is the smaller half of the job for most established stores",
      "A brilliant campaign on a broken fulfilment process loses money faster",
      "This is why the operational floor gets fixed before the spend is scaled",
    ],
  },
  {
    icon: "fa-arrows-left-right",
    title: "The word hides enormous differences in scale",
    bullets: [
      "A fifty-product store and a fifty-thousand-SKU catalogue share a word and nothing else",
      "Advice written for one is routinely wrong for the other",
      "Published benchmarks average both together, which is why they disagree",
      "Ask what catalogue size a figure came from before you use it",
    ],
  },
];

const confusionCards = [
  {
    icon: "fa-bullhorn",
    title: "Treating it as a marketing problem",
    body: "Most stores that stall are not short of traffic. They are losing the traffic they already pay for at the category page, the delivery message or the checkout. Marketing spend amplifies whatever the store already does, including the parts that lose money.",
  },
  {
    icon: "fa-shuffle",
    title: "Assuming the models are interchangeable",
    body: "Marketplace economics, D2C economics and B2B economics reward almost opposite behaviour. A business that wins on Amazon by competing on the buy box and a brand that wins D2C by owning the customer relationship are not doing the same job, and advice rarely transfers between them.",
  },
  {
    icon: "fa-chart-simple",
    title: "Measuring revenue instead of contribution",
    body: "Online revenue is the easiest number to grow and the least informative. Once payment fees, fulfilment, returns and acquisition cost are taken out, plenty of growing eCommerce businesses are making less money than they were a year earlier.",
  },
];

const termCards: { title: string; href: string | null; body: string }[] = [
  {
    title: "Average order value",
    href: "/resources/glossary/average-order-value/",
    body: "Revenue divided by orders. The number that decides whether your acquisition cost is affordable, and the least painful of the three growth levers.",
  },
  {
    title: "Conversion rate",
    href: null,
    body: "Orders divided by sessions. Published averages sit between roughly 1.4% and 2.9% depending on who is measuring and what they count.",
  },
  {
    title: "Contribution margin",
    href: null,
    body: "What is left from net revenue after goods, fulfilment, payment fees and returns. The figure that tells you whether an order was worth taking.",
  },
  {
    title: "GMV",
    href: null,
    body: "Gross merchandise value: the total value of goods sold through a channel before fees, returns and cancellations. Not revenue, and frequently quoted as though it were.",
  },
  {
    title: "Fulfilment",
    href: null,
    body: "Everything between the order being placed and the parcel arriving, including the return journey. The half of eCommerce that is not marketing.",
  },
  {
    title: "ROAS",
    href: "/resources/glossary/roas/",
    body: "Revenue attributed to advertising divided by its cost. The most quoted figure in eCommerce advertising and the easiest to misread.",
  },
];

const faqs: Faq[] = [
  {
    q: "What is eCommerce, in one sentence?",
    a: "eCommerce is the buying and selling of goods or services over the internet, including the payment and fulfilment that complete the transaction. If money changes hands online and something has to be delivered or granted afterwards, it is eCommerce.",
  },
  {
    q: "What does eCommerce mean?",
    a: "Literally, electronic commerce. In everyday use it means trade conducted online rather than in a shop or over the phone. What eCommerce means in practice depends entirely on the model: a D2C brand, a third-party marketplace seller and a B2B distributor all describe what they do with the same word and run almost nothing in common.",
  },
  {
    q: "What is an eCommerce business?",
    a: "Asked either way — what is eCommerce business, or what is an eCommerce business — the answer is the same: a business whose revenue comes from selling online. It holds or sources products, lists them on a storefront or a marketplace, takes payment and fulfils orders. The distinguishing feature of an eCommerce business rather than a business with a website is that the transaction itself happens online, which makes stock, payment, shipping and returns core operations rather than back-office ones.",
  },
  {
    q: "How does eCommerce work?",
    a: "In five stages. A customer discovers you through search, social, a marketplace or an ad; they consider the product on a category and product page; they check out and pay through a gateway or the marketplace; the order is picked, packed and shipped; and then they either return it or come back and buy again. Each stage loses some proportion of the people who entered it, and the stage losing the most is the one worth fixing first.",
  },
  {
    q: "What are the main types of eCommerce?",
    a: "Seven are worth distinguishing: B2C, D2C, marketplace selling, B2B, subscription, wholesale and dropshipping. The table above sets out what each one means and where each one usually goes wrong. The classic textbook list — B2C, B2B, C2C, C2B — is tidier but less useful, because it does not separate selling through your own storefront from selling on somebody else’s marketplace, and that is the distinction that changes how a business is run.",
  },
  {
    q: "Is selling on Amazon eCommerce?",
    a: (
      <>
        Yes. Third-party marketplace selling is eCommerce, and for a great many brands it is the
        majority of their online revenue. It is a different model from selling through your own
        store: the marketplace owns the demand, the customer relationship and the data, and it sets
        the fees and the rules. Most established businesses run both, which is why{" "}
        <Link href="/marketplace-management-marketing/">marketplace management</Link> and storefront
        work usually sit in the same plan.
      </>
    ),
  },
  {
    q: "What is the difference between eCommerce and retail?",
    a: "Retail is the activity; eCommerce is one channel for it. A retailer with shops and a website is doing both, and the useful distinction is operational rather than definitional: in a shop the customer does the picking and takes the goods away, while in eCommerce you pick, pack, ship and absorb the return. That single difference is where most of the margin gap between the two channels comes from.",
  },
  {
    q: "Is eCommerce still worth getting into?",
    a: (
      <>
        That depends on the model and the margin, not on the channel. Established brands with a
        product people reorder and a margin that survives fulfilment have a straightforward case.
        Reselling commodity products at thin margins against marketplace competition is a much
        harder business than it was, and dropshipping the same items as everybody else is harder
        still. If you are already trading and want to know where your own numbers actually stand,
        the <Link href="/ecommerce-audit/">free eCommerce audit</Link> measures it.
      </>
    ),
  },
];

const relatedCards = [
  {
    img: "/images/ecs-measure.webp",
    width: 1536,
    height: 1024,
    alt: "Analytics dashboard open on a laptop showing organic landing page performance",
    label: "STATISTICS",
    title: "eCommerce Statistics",
    href: "/resources/statistics/",
    body: "Market size, growth, device share and returns, each with its original source and year attached.",
  },
  {
    img: "/images/tlm-dashboard.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing an eCommerce performance dashboard on a clean desk",
    label: "GLOSSARY",
    title: "The full eCommerce glossary",
    href: "/resources/glossary/",
    body: "Every term we use in reporting, defined the way we actually use it rather than the way a textbook does.",
  },
  {
    img: "/images/ecs-hero.webp",
    width: 1792,
    height: 1120,
    alt: "Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win",
    label: "GUIDE",
    title: "The guide library",
    href: "/guides/",
    body: "Eight complete guides on SEO, CRO, PPC, retention, marketplaces and expansion, published in full.",
  },
];

export default function GlossaryEcommercePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="glec-page glec-hero" id="glec-hero">
        <div className="container">
          <p className="glec-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/resources/glossary/">Glossary</Link> &nbsp;›&nbsp;{" "}
            <span>eCommerce</span>
          </p>
          <div className="glec-hero-pills">
            <Link href="/resources/glossary/" className="glec-hero-pill">
              Definition
            </Link>
            <Link href="/services/" className="glec-hero-pill">
              Fundamentals
            </Link>
          </div>
          <h1>What Is eCommerce? The Definition, and the Seven Models It Covers</h1>
          <div className="glec-definition">
            <p className="glec-definition-label">DEFINITION</p>
            <p className="glec-definition-body">
              eCommerce is the buying and selling of goods or services over the internet, together
              with the payment, fulfilment and customer-service operations that make the
              transaction possible. The word covers a shop selling fifty products and a marketplace
              moving millions of them.
            </p>
          </div>
          <p className="glec-hero-support">
            Which is why the definition on its own is nearly useless. What matters in practice is
            which eCommerce model you are running, because the seven on this page have different
            margin structures, different operational demands and almost nothing in common beyond
            the word.
          </p>
          <div className="glec-hero-btns">
            <a href="#glec-example" className="glec-btn">
              <i className="fa-solid fa-square-root-variable" aria-hidden="true" /> The seven
              models
            </a>
            <a href="#glec-breakeven" className="glec-btn-outline">
              How a sale actually works <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="glec-hero-img-col">
            <Image
              src="/images/gdx-pdp.webp"
              width={1792}
              height={1344}
              alt="Customer browsing an online shopping site on a laptop before deciding to buy"
              priority
            />
            <p className="glec-caption">
              The definition is simple. The operations behind it are where businesses succeed or
              fail.
            </p>
          </div>
        </div>
      </section>

      {/* §2 The models */}
      <section className="section glec-page glec-models" id="glec-formula">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The models"
            h2="What eCommerce actually means in practice"
            lead="One definition, three moving parts, and seven business models underneath it. Most of what people disagree about when they say eCommerce is really a disagreement about which model they mean."
          />
          <div className="glec-formula-panel">
            <p className="glec-formula-label">DEFINITION</p>
            <h2>eCommerce = selling online + taking payment + fulfilling the order</h2>
          </div>
          <div className="glec-card-grid">
            {modelCards.map((c) => (
              <article className="glec-mini-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glec-note">
            Remove any one of the three and it is not eCommerce. A website that takes enquiries but
            not payment is lead generation; a marketplace listing you never ship is not a business.
          </p>
        </div>
      </section>

      {/* §3 Seven models */}
      <section className="section glec-page glec-seven" id="glec-example">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Seven models"
            h2="The seven eCommerce models, and why the distinction matters"
            lead="All seven are eCommerce. They differ in who the buyer is, how the margin is structured, and what usually goes wrong. Most established businesses run two or three of them at once without separating them in reporting."
          />
          <div className="glec-table-wrap">
            <div className="glec-table">
              <div className="glec-table-row glec-table-head">
                <p>Model</p>
                <p>What it means</p>
                <p>Where it usually goes wrong</p>
              </div>
              {tableRows.map((r, i) => (
                <div
                  className={`glec-table-row${i % 2 === 1 ? " glec-table-alt" : ""}${
                    i === tableRows.length - 1 ? " glec-table-last" : ""
                  }`}
                  key={r[0]}
                >
                  <p className="glec-table-line">{r[0]}</p>
                  <p>{r[1]}</p>
                  <p>{r[2]}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="glec-note glec-note-lg">
            Seven models, one word. When somebody asks what eCommerce means, the useful answer is a
            question back: selling to whom, through whose channel, and who ships it?
          </p>
        </div>
      </section>

      {/* §4 How it works */}
      <section className="section glec-page glec-how" id="glec-breakeven">
        <div className="container">
          <SectionHead
            icon="fa-chart-simple"
            eyebrow="How it works"
            h2="How eCommerce works, from search to delivered order"
            lead="The part the definition leaves out. Every online sale passes through the same five stages, and each one is a place where the order can be lost."
          />
          <div className="glec-formula-panel">
            <p className="glec-formula-label">THE SEQUENCE</p>
            <h2>Discovery → Consideration → Checkout → Fulfilment → Retention</h2>
          </div>
          <div className="glec-card-grid">
            {stageCards.map((c) => (
              <article className="glec-mini-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glec-note">
            The stages are the same whether you sell seven products or seventy thousand. What
            changes with scale is how much of each stage is a template decision rather than a human
            one.
          </p>
        </div>
      </section>

      {/* §5 What counts */}
      <section className="section glec-page glec-counts" id="glec-why">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What counts"
            h2="What counts as eCommerce, and what does not"
            lead="The boundaries matter because they decide which benchmarks and which advice apply to you."
          />
          <div className="glec-counts-grid">
            {countsCards.map((c) => (
              <article className="glec-icon-card glec-counts-card" key={c.title}>
                <span className="glec-icon-tile">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <ul className="glec-checks glec-checks-blue">
                  {c.bullets.map((b) => (
                    <li key={b}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="glec-note glec-note-lg">
            The useful question is never what eCommerce means. It is which model you are running,
            at what catalogue size, and which of the five stages is losing you the most money.
          </p>
        </div>
      </section>

      {/* §6 Common confusions */}
      <section className="section glec-page glec-confusions" id="glec-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Common confusions"
            h2="Three things people get wrong about eCommerce"
            lead="Each of these comes up in conversations with brands that are already trading, not just with beginners."
          />
          <div className="glec-confusion-grid">
            {confusionCards.map((c) => (
              <article className="glec-icon-card glec-confusion-card" key={c.title}>
                <span className="glec-icon-tile">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glec-note">
            Our article on{" "}
            <Link href="/blog/why-roas-reports-hide-margin-problems/">
              why ROAS reports hide margin problems
            </Link>{" "}
            works through the third one with the arithmetic.
          </p>
        </div>
      </section>

      {/* §7 Related terms */}
      <section className="section glec-page glec-terms" id="glec-terms">
        <div className="container">
          <SectionHead
            icon="fa-signs-post"
            eyebrow="Related terms"
            h2="Terms that travel with this one"
            lead="The vocabulary you will meet immediately after this definition."
          />
          <div className="glec-term-grid">
            {termCards.map((c) => (
              <article className="glec-term-card" key={c.title}>
                <h3>{c.href ? <Link href={c.href}>{c.title}</Link> : c.title}</h3>
                <p>{c.body}</p>
                {c.href ? (
                  <p className="glec-card-link">
                    <Link href={c.href}>Full definition →</Link>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
          <div className="glec-centre-btn">
            <Link href="/resources/glossary/" className="glec-btn-outline">
              The full glossary <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §8 FAQ */}
      <section className="section glec-page glec-faq" id="glec-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="eCommerce FAQs"
            lead="The questions behind most of the searches that reach this page."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §9 Related resources */}
      <section className="section glec-page glec-related" id="glec-related">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go once the definition is out of the way."
          />
          <div className="glec-related-grid">
            {relatedCards.map((c) => (
              <article className="glec-related-card" key={c.title}>
                <Image src={c.img} width={c.width} height={c.height} alt={c.alt} />
                <h3 className="glec-related-label">{c.label}</h3>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <div className="glec-centre-btn">
            <Link href="/guides/" className="glec-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §10 Final CTA */}
      <section className="section final-cta-blue glec-page glec-cta" id="glossary-ecommerce-cta">
        <div className="container">
          <div className="glec-head">
            <h2>Already trading and want to know where you actually stand?</h2>
            <p className="glec-lead">
              Definitions are the easy part. A free eCommerce audit measures your own five stages —
              discovery, consideration, checkout, fulfilment and retention — and tells you which
              one is costing you the most, whether or not you ever work with us.
            </p>
            <div className="glec-cta-btns">
              <Link href="/ecommerce-audit/" className="glec-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get your free
                eCommerce audit
              </Link>
              <Link href="/services/" className="glec-cta-btn-ghost">
                See what we do <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
