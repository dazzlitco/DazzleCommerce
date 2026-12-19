import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import NewsletterForm from "./NewsletterForm";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "Eleven eCommerce insight articles from the team doing the work: Amazon FBA fees, audits, ACoS, category SEO, product pages, feeds, cart flows and margin.";

export const metadata: Metadata = {
  title: "eCommerce Insights: SEO, PPC, CRO & Marketplaces",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/blog/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Insights: SEO, PPC, CRO & Marketplaces",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Insights: SEO, PPC, CRO & Marketplaces",
    description: DESC,
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "3 minutes",
  },
};

function Eyebrow({
  icon,
  children,
  dark,
}: {
  icon: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <p className={`blogx-eyebrow${dark ? " blogx-eyebrow-dark" : ""}`}>
      <i className={`fa-solid ${icon}`} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

type Post = {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  href: string;
  img: string;
  alt: string;
};

const POSTS: Post[] = [
  {
    category: "Marketplaces",
    title: "Is Amazon FBA Worth It? The Fees, the Maths and an Honest Verdict",
    excerpt:
      "The full FBA fee structure, a worked $39.99 example, the products Prime fulfilment suits and the ones it punishes, and an 8-point check to run before your first shipment.",
    date: "December 19, 2026",
    href: "/blog/is-amazon-fba-worth-it/",
    img: "/images/blog-fba-warehouse.webp",
    alt: "A large fulfilment warehouse aisle with palletised cartons on tall racking",
  },
  {
    category: "Operations",
    title: "Why Most eCommerce Audits Find the Wrong Problem",
    excerpt:
      "A twelve-point audit sequence for eCommerce accounts, covering measurement, margin, demand, conversion, channels and retention, and the three constraints it surfaces most often.",
    date: "August 12, 2026",
    href: "/blog/why-ecommerce-audits-find-the-wrong-problem/",
    img: "/images/ecommerce-audit-hero.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
  },
  {
    category: "Marketplaces",
    title:
      "How to Cut Amazon ACoS Without Losing Volume: A Campaign Architecture Guide",
    excerpt:
      "A five-tier Amazon campaign architecture that lets you cut wasted ad spend without cutting the volume that pays for it, with the segmentation, bidding and sequencing rules behind it.",
    date: "August 5, 2026",
    href: "/blog/cut-amazon-acos-campaign-architecture/",
    img: "/images/tli-acos.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
  },
  {
    category: "Conversion Optimization",
    title:
      "Nine Product Page Elements That Move Conversion (and Four That Do Not)",
    excerpt:
      "The nine product page elements that reliably move eCommerce conversion, the four that rarely do, and a simple test for telling which group a proposed change belongs in.",
    date: "July 28, 2026",
    href: "/blog/nine-product-page-elements-that-move-conversion/",
    img: "/images/gdx-pdp.webp",
    alt: "Shopper comparing product details on a laptop while browsing an online store",
  },
  {
    category: "eCommerce SEO",
    title: "Category Pages Are the Most Undervalued Asset in eCommerce SEO",
    excerpt:
      "Why category and collection pages carry more commercial search demand than product pages, what is missing from most of them, and how to decide which faceted combinations deserve their own page.",
    date: "July 21, 2026",
    href: "/blog/category-pages-are-undervalued-in-ecommerce-seo/",
    img: "/images/ecommerce-seo-hero.webp",
    alt: "Laptop showing a search engine results page used to research category page demand",
  },
  {
    category: "AI Search",
    title: "Getting Your Products Cited by ChatGPT, Gemini and Amazon Rufus",
    excerpt:
      "How AI assistants decide which products to cite, and the structured data, content and review signals that make an eCommerce catalogue quotable rather than merely indexed.",
    date: "July 14, 2026",
    href: "/blog/get-products-cited-by-ai-assistants/",
    img: "/images/blog-ai.webp",
    alt: "Hand holding a smartphone showing an AI assistant used to research product recommendations",
  },
  {
    category: "Retention",
    title:
      "The Abandoned Cart Flow Structure That Recovers 12 to 18% of Lost Revenue",
    excerpt:
      "The abandoned cart sequence structure that recovers meaningful revenue, including timing, message order, the discount question, and how to measure recovery without double counting.",
    date: "July 7, 2026",
    href: "/blog/abandoned-cart-flow-structure/",
    img: "/images/resx-cart.webp",
    alt: "Laptop with glasses and payment cards representing an abandoned online checkout",
  },
  {
    category: "PPC & Paid Media",
    title: "Feed Optimisation Is the Highest-Leverage Work in Google Shopping",
    excerpt:
      "Why product feed quality decides more Google Shopping performance than bidding does, the order to fix fields in, and how to measure feed work without crediting it to the campaign.",
    date: "June 30, 2026",
    href: "/blog/feed-optimisation-google-shopping/",
    img: "/images/resx-feed.webp",
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
  },
  {
    category: "Operations",
    title: "When to Outsource eCommerce Management (and When Not To)",
    excerpt:
      "An honest read on when an in-house eCommerce team is the right answer, when an agency is, and the three situations where neither will fix the underlying problem.",
    date: "June 23, 2026",
    href: "/blog/when-to-outsource-ecommerce-management/",
    img: "/images/uk-insight-strategy.webp",
    alt: "eCommerce team discussing strategy and reporting around a meeting table",
  },
  {
    category: "Marketplaces",
    title: "A Realistic Checklist for Launching on Walmart, eBay or Etsy",
    excerpt:
      "What actually has to be true before launching on a second marketplace, from catalogue readiness and fulfilment promises to cross-channel pricing policy and a realistic first ninety days.",
    date: "June 16, 2026",
    href: "/blog/marketplace-expansion-checklist/",
    img: "/images/tvv-warehouse.webp",
    alt: "Warehouse team preparing marketplace orders for dispatch",
  },
  {
    category: "Operations",
    title: "Why Your Agency ROAS Report Is Hiding a Margin Problem",
    excerpt:
      "ROAS ignores returns, carriage, fees and cost of goods. How to rebuild eCommerce reporting around contribution margin without losing the channel view, and what to ask your agency.",
    date: "June 9, 2026",
    href: "/blog/why-roas-reports-hide-margin-problems/",
    img: "/images/tbr-roas.webp",
    alt: "Hands working through margin calculations with charts and a calculator",
  },
];

const CATEGORIES = [
  { name: "AI Search", count: "1 article", href: "/category/ai-search/" },
  {
    name: "Conversion Optimization",
    count: "1 article",
    href: "/category/cro/",
  },
  { name: "eCommerce SEO", count: "1 article", href: "/category/ecommerce-seo/" },
  { name: "Marketplaces", count: "3 articles", href: "/category/marketplaces/" },
  { name: "Operations", count: "3 articles", href: "/category/operations/" },
  {
    name: "PPC & Paid Media",
    count: "1 article",
    href: "/category/ppc-paid-media/",
  },
  { name: "Retention", count: "1 article", href: "/category/retention/" },
];

const POPULAR = [
  { post: POSTS[2], date: "5 Aug 2026" },
  { post: POSTS[3], date: "28 Jul 2026" },
  { post: POSTS[4], date: "21 Jul 2026" },
  { post: POSTS[5], date: "14 Jul 2026" },
];

const ELSEWHERE = [
  {
    icon: "fa-layer-group",
    title: "Resources hub",
    body: "The parent index: insights, guides, case studies and the tools still in production, in one place.",
    href: "/resources/",
  },
  {
    icon: "fa-map",
    title: "Guides",
    body: "Three procedures with a defined output — a ranked constraint, a launch decision, a scored set of pages.",
    href: "/guides/",
  },
  {
    icon: "fa-chart-line",
    title: "Case studies",
    body: "Six engagements with the constraint we found, the work we did and the numbers that moved.",
    href: "/case-studies/",
  },
  {
    icon: "fa-briefcase",
    title: "Portfolio",
    body: "Twelve engagements in brief across Shopify, Amazon, Walmart and BigCommerce.",
    href: "/portfolio/",
  },
];

const FAQS: Faq[] = [
  {
    q: "How often do you publish?",
    a: <p>Roughly two long form pieces a month. We write when we have something tested worth saying rather than to a content calendar, which is why there is no weekly filler here.</p>,
  },
  {
    q: "Who writes the articles?",
    a: <p>The specialists who do the work: our heads of marketplaces, SEO, CRO, retention and paid media. Every article is attributed to a named author and reviewed by a second practitioner before publishing.</p>,
  },
  {
    q: "Can I republish or quote your articles?",
    a: <p>Quote freely with attribution and a link. For full republication, syndication or use in training material, email us and we will usually say yes with a written permission.</p>,
  },
  {
    q: "Do you accept guest posts?",
    a: <p>No. Every article here comes from work we have actually done on client accounts, which is the whole point.</p>,
  },
  {
    q: "Where do the statistics in your articles come from?",
    a: <p>Unless a source is cited, figures come from aggregated, anonymised data across Dazzle Commerce client accounts. We state sample size where it is small enough to matter.</p>,
  },
];

export default function BlogIndexPage() {
  return (
    <div className="blogx-page">
      {/* Hero: pale #F7F9FC 64/72, inner 76% left */}
      <section className="blogx-hero">
        <div className="container">
          <div className="blogx-hero-inner">
            <p className="blogx-breadcrumb">
              <Link href="/">Home</Link>
              {" › "}
              <Link href="/resources/">Resources</Link>
              {" › "}
              Insights
            </p>
            <Eyebrow icon="fa-newspaper">Resources · Insights</Eyebrow>
            <h1>eCommerce Insights, Written by the People Doing the Work</h1>
            <p className="blogx-hero-intro">
              No listicles, no recycled statistics. Every article here comes
              from tests we have run and accounts we manage, including the
              experiments that failed.
            </p>
            <ul className="blogx-hero-checks">
              <li>
                <i className="fa-solid fa-check" aria-hidden="true" />
                <span>11 in-depth articles</span>
              </li>
              <li>
                <i className="fa-solid fa-check" aria-hidden="true" />
                <span>Written by named practitioners</span>
              </li>
              <li>
                <i className="fa-solid fa-check" aria-hidden="true" />
                <span>Two long reads a month</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Featured: white 96/96, centred header, large card */}
      <section className="blogx-featured">
        <div className="container">
          <div className="blogx-head">
            <Eyebrow icon="fa-star">Featured Article</Eyebrow>
            <h2>This Month’s Long Read</h2>
            <p className="blogx-lead">
              The diagnostic our strategists run before a single budget
              decision is made.
            </p>
          </div>
          <div className="blogx-featured-card">
            <div className="blogx-featured-media">
              <Image
                src="/images/ecommerce-audit-hero.webp"
                alt="Senior strategists reviewing eCommerce performance charts during an audit session"
                width={1200}
                height={800}
              />
            </div>
            <div className="blogx-featured-text">
              <p className="blogx-featured-label">
                Editor’s Choice  /  12 August 2026
              </p>
              <h3>Why Most eCommerce Audits Find the Wrong Problem</h3>
              <p className="blogx-featured-excerpt">
                Most stores do not have a traffic problem. They have a
                constraint problem, and it is almost never the one the founder
                expects.
              </p>
              <p className="blogx-featured-byline">
                By Amara Reyes, Founder and Managing Director
              </p>
              <Link
                className="blogx-btn-blue"
                href="/blog/why-ecommerce-audits-find-the-wrong-problem/"
              >
                <span>Read the article</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest: pale 96/96, centred header, posts widget 3-col */}
      <section className="blogx-latest">
        <div className="container">
          <div className="blogx-head">
            <Eyebrow icon="fa-clock">Latest Articles</Eyebrow>
            <h2>Recent Posts From the Team</h2>
            <p className="blogx-lead">
              Everything here is long enough to be useful. Browse by topic
              below if you are looking for something specific.
            </p>
          </div>
          <div className="blogx-posts-grid">
            {POSTS.map((post) => (
              <article className="blogx-post-card" key={post.href}>
                <div className="blogx-post-thumb">
                  <Link href={post.href} aria-hidden="true" tabIndex={-1}>
                    <Image
                      src={post.img}
                      alt={post.alt}
                      width={800}
                      height={500}
                    />
                  </Link>
                  <span className="blogx-post-badge">{post.category}</span>
                </div>
                <div className="blogx-post-text">
                  <h3 className="blogx-post-title">
                    <Link href={post.href}>{post.title}</Link>
                  </h3>
                  <p className="blogx-post-excerpt">{post.excerpt}</p>
                  <Link
                    className="blogx-post-read"
                    href={post.href}
                    aria-label={`Read more about ${post.title}`}
                  >
                    Read the article
                  </Link>
                </div>
                <div className="blogx-post-meta">
                  <span>Dazzle Commerce</span>
                  <span className="blogx-post-sep" aria-hidden="true">
                    •
                  </span>
                  <span>{post.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categories: white 96/96, centred header, 7 cards (no icons on live) */}
      <section className="blogx-categories">
        <div className="container">
          <div className="blogx-head">
            <Eyebrow icon="fa-layer-group">Browse by Category</Eyebrow>
            <h2>Find What You Actually Need</h2>
            <p className="blogx-lead">
              Seven topics, mapped to the seven places eCommerce revenue is
              usually lost.
            </p>
          </div>
          <div className="blogx-cat-row">
            {CATEGORIES.map((cat) => (
              <div className="blogx-cat-card" key={cat.href}>
                <h3>{cat.name}</h3>
                <p className="blogx-cat-count">{cat.count}</p>
                <Link className="blogx-btn-outline" href={cat.href}>
                  <span>Browse</span>
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular: pale 96/96, header left / 2x2 cards right */}
      <section className="blogx-popular">
        <div className="container">
          <div className="blogx-popular-row">
            <div className="blogx-side-head">
              <Eyebrow icon="fa-fire">Popular Posts</Eyebrow>
              <h2>Editor’s Choice</h2>
              <p className="blogx-side-lead">
                The four articles our clients forward to their teams most
                often. Start here if you are new.
              </p>
            </div>
            <div className="blogx-popular-cards">
              {POPULAR.map(({ post, date }) => (
                <div className="blogx-popular-card" key={post.href}>
                  <div className="blogx-popular-thumb">
                    <Image
                      src={post.img}
                      alt={post.alt}
                      width={400}
                      height={300}
                    />
                  </div>
                  <div className="blogx-popular-text">
                    <h3>{post.title}</h3>
                    <p className="blogx-popular-date">{date}</p>
                    <Link className="blogx-btn-outline" href={post.href}>
                      <span>Read</span>
                      <i
                        className="fa-solid fa-arrow-right"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter: navy #091325 96/96, centred, working form */}
      <section className="blogx-newsletter">
        <div className="container">
          <div className="blogx-news-inner">
            <Eyebrow icon="fa-envelope" dark>
              Newsletter
            </Eyebrow>
            <h2>One eCommerce Email a Month. Worth Opening.</h2>
            <p className="blogx-news-copy">
              A summary of what we tested that month, what worked, what did
              not, and one thing worth doing in your store this week. No
              sequences, no upsells, unsubscribe in one click.
            </p>
            <NewsletterForm />
            <p className="blogx-news-privacy">
              We handle your data as described in our{" "}
              <Link href="/privacy-policy/">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ (header left / accordion right) + Elsewhere, white 96/96 */}
      <section className="blogx-faq-elsewhere">
        <div className="container">
          <div className="blogx-faq-row">
            <div className="blogx-faq-head">
              <Eyebrow icon="fa-circle-question">Blog FAQs</Eyebrow>
              <h2>About This Blog</h2>
              <p className="blogx-side-lead">
                Publishing cadence, authorship, sourcing and reuse.
              </p>
              <Link className="blogx-btn-outline blogx-ask-btn" href="/contact/">
                <span>Ask us directly</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <div className="blogx-faq-accordion">
              <FaqAccordion faqs={FAQS} />
            </div>
          </div>
          <div className="blogx-elsewhere">
            <div className="blogx-elsewhere-head">
              <Eyebrow icon="fa-signs-post">Elsewhere in Resources</Eyebrow>
              <h2>The rest of the library</h2>
              <p className="blogx-elsewhere-lead">
                Insights is one of four branches. Guides give you a procedure,
                case studies show the work, and the hub indexes all of it.
              </p>
            </div>
            <div className="blogx-elsewhere-grid">
              {ELSEWHERE.map((card) => (
                <div className="blogx-elsewhere-card" key={card.href}>
                  <Link className="blogx-elsewhere-link" href={card.href}>
                    <span className="blogx-elsewhere-tile">
                      <i
                        className={`fa-solid ${card.icon}`}
                        aria-hidden="true"
                      />
                    </span>
                    <h3>{card.title}</h3>
                  </Link>
                  <p>{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA: navy #091325 section 96/96 (no gradient on live) */}
      <section className="blogx-cta">
        <div className="container">
          <div className="blogx-cta-inner">
            <Eyebrow icon="fa-seedling" dark>
              Let’s Grow Together
            </Eyebrow>
            <h2>Reading About It Is Step One</h2>
            <p className="blogx-cta-copy">
              If any of these articles described your store, book a free
              strategy call. We will tell you which of them applies and what
              we would do about it.
            </p>
            <div className="blogx-cta-btns">
              <Link className="blogx-btn-blue" href="/book-a-strategy-call/">
                <span>Book a Free Strategy Call</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
              <Link className="blogx-btn-ghost" href="/case-studies/">
                <span>See Our Case Studies</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
