import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kitchenary on Working With Dazzle Commerce",
  description:
    "A US cookware brand with strong national demand and flat profit. Priya Raghavan on writing a brief to scale paid media and being told, politely, that it was the wrong thing to ask for.",
  alternates: {
    canonical: "https://dazzlecommerce.com/testimonials/kitchenary-review/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Kitchenary on Working With Dazzle Commerce",
    description:
      "A US cookware brand with strong national demand and flat profit. Priya Raghavan on writing a brief to scale paid media and being told, politely, that it was the wrong thing to ask for.",
    url: "https://dazzlecommerce.com/testimonials/kitchenary-review/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-12T00:26:32-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kitchenary on Working With Dazzle Commerce",
    description: "A US cookware brand with strong national demand and flat profit. Priya Raghavan on writing a brief to scale paid media and being told, politely, that it was the wrong thing to ask for.",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead: string }) {
  return (
    <div className="trk-head">
      <p className="trk-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      <p className="trk-lead">{lead}</p>
    </div>
  );
}

const workCards: { icon: string; title: string; href: string; body: string }[] = [
  {
    icon: "fa-solid fa-file-lines",
    title: "Kitchenary case study",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    body: "The full methodology, the baseline, the sequencing and what we would do differently.",
  },
  {
    icon: "fa-solid fa-gears",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogue, pricing, the shipping model and channel health — the service that owned the change that mattered here.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    body: "Paid search, shopping and social, restructured to buy contribution margin rather than revenue.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    body: "Presenting new delivery terms early and specifically, so raising a threshold did not cost conversion.",
  },
  {
    icon: "fa-solid fa-store",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    body: "One pricing policy across store and marketplace, replacing an unattended repricer.",
  },
  {
    icon: "fa-brands fa-shopify",
    title: "Shopify & Amazon",
    href: "/shopify-agency/",
    body: "The channels this ran on. No replatform was required, and none was proposed.",
  },
];

const storyCards: {
  img: string;
  alt: string;
  label: string;
  title: string;
  href: string;
  body: string;
}[] = [
  {
    img: "/images/cs-nut-evidence.webp",
    alt: "Supplement gummies photographed on a bright background",
    label: "CLIENT REVIEW",
    title: "NutriBlend on working with Dazzle Commerce",
    href: "/testimonials/nutriblend-review/",
    body: "A UK supplements brand that came to us planning to cut acquisition spend, and finished the quarter raising it.",
  },
  {
    img: "/images/trk-packing.webp",
    alt: "Seller packing marketplace orders beside a laptop showing account performance",
    label: "CLIENT REVIEW",
    title: "Vac & Vacuums on working with Dazzle Commerce",
    href: "/testimonials/vac-vacuums-review/",
    body: "An appliance brand competing against its own resellers, where the returns and the price war shared a cause.",
  },
  {
    img: "/images/trk-team.webp",
    alt: "Team reviewing performance charts while presenting client results",
    label: "ALL REVIEWS",
    title: "What it is actually like to work with us",
    href: "/testimonials/",
    body: "Every quote we publish, each sitting next to the work that produced it.",
  },
];

export default function KitchenaryReviewPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section trk-page trk-hero" id="trk-hero">
        <div className="container">
          <p className="trk-breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <Link href="/testimonials/">Testimonials</Link> <span aria-hidden="true">›</span>{" "}
            Kitchenary
          </p>
          <div className="trk-tags">
            <Link href="/testimonials/" className="trk-tag">
              Client review
            </Link>
            <Link href="/ecommerce-management/" className="trk-tag">
              eCommerce management
            </Link>
          </div>
          <h1>Kitchenary on Working with Dazzle Commerce</h1>
          <p className="trk-hero-intro">
            A US cookware brand with strong national demand and flat profit. Priya Raghavan on
            writing a brief to scale paid media and being told, politely, that it was the wrong
            thing to ask for.
          </p>
          <div className="trk-reviewer">
            <span className="trk-avatar" aria-hidden="true">
              PR
            </span>
            <div>
              <p className="trk-reviewer-name">Reviewed by Priya Raghavan</p>
              <p className="trk-reviewer-role">eCommerce Director, Kitchenary</p>
            </div>
          </div>
          <div className="trk-facts">
            <div className="trk-fact">
              <p className="trk-fact-label">SECTOR</p>
              <p className="trk-fact-value">Home &amp; Furniture</p>
            </div>
            <div className="trk-fact">
              <p className="trk-fact-label">PLATFORM</p>
              <p className="trk-fact-value">Shopify &amp; Amazon</p>
            </div>
            <div className="trk-fact">
              <p className="trk-fact-label">MARKET</p>
              <p className="trk-fact-value">United States</p>
            </div>
            <div className="trk-fact">
              <p className="trk-fact-label">ENGAGEMENT</p>
              <p className="trk-fact-value">16 weeks, ongoing</p>
            </div>
          </div>
          <div className="trk-hero-btns">
            <Link href="/kitchenary-home-kitchen-shopify-usa/" className="tm-btn tm-btn-blue">
              <i className="fa-solid fa-file-lines" aria-hidden="true" /> Read the case study
            </Link>
            <Link href="/testimonials/" className="trk-btn-outline">
              All client reviews <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="trk-hero-imgcol">
            <Image
              src="/images/trk-hero.webp"
              alt="A cookware set arranged on floating shelves"
              width={1920}
              height={1280}
              className="trk-hero-img"
              priority
            />
            <p className="trk-caption">
              Several hundred SKUs, a healthy top line, and a shipping rule written when the range
              was small and light.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Expert view */}
      <section className="section trk-page trk-expert" id="trk-expert">
        <div className="container">
          <div className="trk-expert-card">
            <p className="trk-expert-label">EXPERT VIEW</p>
            <p className="trk-expert-quote">
              &ldquo;Every order now carries its own delivery cost, which sounds like an
              accounting change and turned out to be the whole strategy. Volume held, the margin
              came back, and we stopped paying to ship heavy things a long way for nothing.&rdquo;
            </p>
            <p className="trk-expert-attr">Priya Raghavan &middot; eCommerce Director, Kitchenary</p>
          </div>
          <p className="trk-expert-note">
            Published with the client&rsquo;s approval following the engagement review. The{" "}
            <Link href="/kitchenary-home-kitchen-shopify-usa/">case study</Link> sets out how
            each figure below was measured.
          </p>
        </div>
      </section>

      {/* §3 Before the call */}
      <section className="section section-soft trk-page" id="trk-before">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-headset", text: "Before the call" }}
            h2="Why they went looking for an agency"
            lead="Revenue was the number we could see. Margin was the number we could not."
          />
          <div className="trk-split">
            <div className="trk-split-text">
              <p className="trk-quote">
                &ldquo;Top line was up every quarter and profit had not moved in two years.&rdquo;
              </p>
              <p className="trk-body">
                The brief I wrote said scale paid media, because that is what you write when
                revenue is the number on the dashboard and margin is the number nobody has
                assembled. We had grown from a single-category cookware brand into a full kitchen
                range with several hundred SKUs, and the operating model underneath had never been
                revisited.
              </p>
              <p className="trk-body">
                The pricing, the shipping rules and the channel decisions had all been made when
                the range was small and light. By the time I was writing that brief, none of those
                conditions were true any more.
              </p>
            </div>
            <div className="trk-split-img">
              <Image
                src="/images/trk-report.webp"
                alt="Comparing a printed report against a laptop"
                width={1920}
                height={1280}
                className="trk-split-img-el"
              />
              <p className="trk-caption">
                Two years of growing revenue and flat profit. The two reports had never been put
                in the same view.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §4 First */}
      <section className="section trk-page" id="trk-first">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "First" }}
            h2="What they had already tried"
            lead="Including the one that taught us the wrong lesson for eighteen months."
          />
          <div className="trk-narrow">
            <p className="trk-quote">
              &ldquo;Two rounds of media restructuring with a previous agency, both of which
              improved the metrics we were looking at.&rdquo;
            </p>
            <p className="trk-body">
              We also raised the free-shipping threshold once, saw conversion drop within a
              fortnight, and rolled it straight back. That experience sat in the team&rsquo;s
              memory as proof that our customers would not accept a higher threshold &mdash;
              which was the wrong conclusion drawn from a badly executed change, and it cost us a
              year and a half.
            </p>
          </div>
        </div>
      </section>

      {/* §5 Onboarding */}
      <section className="section section-soft trk-page" id="trk-onboarding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Onboarding" }}
            h2="The first ninety days, from their side"
            lead="Three weeks of instrumentation before anything shipped."
          />
          <div className="trk-split">
            <div className="trk-split-img">
              <Image
                src="/images/trk-desk.webp"
                alt="Calculator, glasses and folders on a desk used for order value calculations"
                width={1920}
                height={1280}
                className="trk-split-img-el"
              />
              <p className="trk-caption">
                Carriage, packaging, returns and marketplace fees assembled into one view, before
                a single campaign was touched.
              </p>
            </div>
            <div className="trk-split-text">
              <p className="trk-quote">
                &ldquo;They rebuilt the profit and loss per order rather than per channel, and
                would not change anything on the site until they trusted the baseline.&rdquo;
              </p>
              <p className="trk-body">
                That meant pulling carriage, packaging, returns and marketplace fees into one
                view, which is less work than it sounds and had somehow never been done. They said
                the sequence up front rather than after we asked for it, which I have come to
                appreciate more than I did at the time.
              </p>
              <p className="trk-body">
                You can read{" "}
                <Link href="/how-we-work/">how they run the first thirty days</Link>. It is an
                accurate description of what happened here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §6 The finding */}
      <section className="section trk-page" id="trk-finding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-route", text: "The finding" }}
            h2="What surprised them"
            lead="Geography was the whole story, and nobody had split the data that way."
          />
          <div className="trk-split">
            <div className="trk-split-text">
              <p className="trk-quote">
                &ldquo;Orders travelling more than two shipping zones cost roughly three times as
                much to deliver, and made up close to a third of our volume.&rdquo;
              </p>
              <p className="trk-body">
                Once that was visible, the campaign rankings inverted. Our best performers on
                revenue were among our worst on margin, and they were best performers precisely
                because they sold heavy items to far-away places. We had been buying our own
                worst orders, efficiently, for two years.
              </p>
              <p className="trk-body">
                The second finding was quieter and just as expensive: our Amazon listings were
                priced independently of the store, so in several categories we were undercutting
                our own margin channel and paying a marketplace fee for the privilege.
              </p>
            </div>
            <div className="trk-split-img">
              <Image
                src="/images/trk-truck.webp"
                alt="Freight truck travelling a United States highway under a dramatic sky"
                width={1920}
                height={1280}
                className="trk-split-img-el"
              />
              <p className="trk-caption">
                A third of volume travelling more than two zones, at roughly three times the
                delivery cost. None of it visible in a per-channel report.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §7 Outcome */}
      <section className="section section-soft trk-page" id="trk-outcome">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-chart-line", text: "Outcome" }}
            h2="What changed"
            lead="Measured against the same ninety-day period a year earlier, not against the month before the engagement started."
          />
          <div className="trk-stat-grid">
            <div className="trk-stat-card">
              <h3>+38%</h3>
              <h4>Contribution margin</h4>
              <p>Blended, net of carriage and returns</p>
            </div>
            <div className="trk-stat-card">
              <h3>-21%</h3>
              <h4>Blended acquisition cost</h4>
              <p>Across paid search, shopping and social</p>
            </div>
            <div className="trk-stat-card">
              <h3>+12%</h3>
              <h4>Repeat purchase rate</h4>
              <p>Measured on a 90-day window</p>
            </div>
            <div className="trk-stat-card">
              <h3>9 wks</h3>
              <h4>To payback</h4>
              <p>On the engagement fee</p>
            </div>
          </div>
          <p className="trk-outcome-quote">
            &ldquo;Volume held. What changed is how much of it we kept.&rdquo;
          </p>
          <div className="trk-center-btn trk-outcome-btn">
            <Link href="/kitchenary-home-kitchen-shopify-usa/" className="trk-btn-outline">
              See how these were measured{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §8 Their advice */}
      <section className="section trk-page" id="trk-advice">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Their advice" }}
            h2="What they would tell another brand considering us"
            lead="Offered as advice to a peer rather than praise for us."
          />
          <div className="trk-narrow">
            <p className="trk-quote">&ldquo;Give them the finance data on day one.&rdquo;</p>
            <p className="trk-body">
              We held ours back for a fortnight out of habit &mdash; not policy, habit &mdash;
              and a fortnight is exactly what it cost us. The analysis that changed our business
              was only possible because somebody eventually exported the carrier invoices, which
              is not a document anyone had ever asked a marketing team for.
            </p>
          </div>
        </div>
      </section>

      {/* §9 The criticism */}
      <section className="section section-soft trk-page" id="trk-criticism">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "The criticism" }}
            h2="What they would change"
            lead="Every review on this site carries one of these. We publish them unedited."
          />
          <div className="trk-narrow">
            <p className="trk-quote">
              &ldquo;Raising the shipping threshold was the change we had already tried and
              failed at.&rdquo;
            </p>
            <p className="trk-body">
              Knowing that, I would have wanted the conversion work on how delivery terms are
              presented scheduled ahead of the threshold change rather than alongside it. As it
              was, both landed in the same fortnight and I spent two weeks waiting to find out
              whether we were repeating our own mistake in front of the board.
            </p>
            <p className="trk-body">
              It worked. That is not the same as it having been comfortable, and the sequencing
              was avoidable.
            </p>
          </div>
        </div>
      </section>

      {/* §10 In summary */}
      <section className="section trk-page" id="trk-summary">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Rated highest, rated lowest"
            lead="No stars. Reviews of our own business, hosted on our own site, are not independent and we are not going to dress them up as though they were."
          />
          <div className="trk-rated-grid">
            <div className="trk-rated trk-rated-high">
              <p className="trk-rated-label">RATED HIGHEST</p>
              <p className="trk-rated-text">
                Refusing to act before the reporting was trustworthy, and saying so in week one
                rather than week six. They also rejected the brief we wrote, which took more
                confidence than the previous two agencies had.
              </p>
            </div>
            <div className="trk-rated trk-rated-low">
              <p className="trk-rated-label">RATED LOWEST</p>
              <p className="trk-rated-text">
                Sequencing around the shipping threshold. The supporting conversion work should
                have landed ahead of the change rather than with it, given we had failed at
                exactly that change before.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §11 The work behind this review */}
      <section className="section section-soft trk-page trk-work" id="trk-work">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-quote-left", text: "The work behind this review" }}
            h2="What actually ran on this account"
            lead="Four service lines, one team, one plan. Each links to how we run that service generally."
          />
          <div className="trk-work-grid">
            {workCards.map((card) => (
              <div className="trk-work-card" key={card.title}>
                <div className="trk-work-head">
                  <span className="trk-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p className="trk-work-body">{card.body}</p>
                <p className="trk-read-more">
                  <Link href={card.href}>Read more &rarr;</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §12 More client stories */}
      <section className="section trk-page" id="trk-stories">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-users", text: "More client stories" }}
            h2="Other engagements, in their own words"
            lead="Reviews are being published one at a time. Where a review is not live yet, the case study is the fuller account."
          />
          <div className="trk-story-grid">
            {storyCards.map((card) => (
              <div className="trk-story-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="trk-story-img"
                />
                <p className="trk-story-label">{card.label}</p>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p className="trk-story-body">{card.body}</p>
              </div>
            ))}
          </div>
          <div className="trk-center-btn trk-guides-btn">
            <Link href="/guides/" className="trk-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §13 Final CTA */}
      <section className="section final-cta-blue trk-page trk-cta" id="trk-cta">
        <div className="container">
          <div className="trk-head">
            <h2>Revenue growing and profit standing still?</h2>
            <p className="trk-lead">
              Start with the free audit. We will rebuild the numbers per order rather than per
              channel, show you what that changes, and tell you whether we are the right team to
              act on it.
            </p>
          </div>
          <div className="trk-cta-btns">
            <Link href="/book-a-strategy-call/" className="tm-btn tm-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book Your Free
              Strategy Call
            </Link>
            <Link href="/pricing/" className="tm-btn tm-btn-ghost">
              See Pricing &amp; Packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
