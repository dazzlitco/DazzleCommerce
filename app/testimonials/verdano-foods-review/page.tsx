import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Verdano Foods on Working With Dazzle Commerce",
  description:
    "William Josh, Operations Director at Verdano Foods, on being told to quote a longer delivery window, and why conversion rose when they did.",
  alternates: {
    canonical: "https://dazzlecommerce.com/testimonials/verdano-foods-review/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Verdano Foods on Working With Dazzle Commerce",
    description:
      "William Josh, Operations Director at Verdano Foods, on being told to quote a longer delivery window, and why conversion rose when they did.",
    url: "https://dazzlecommerce.com/testimonials/verdano-foods-review/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-12T21:47:06-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Verdano Foods on Working With Dazzle Commerce",
    description: "William Josh, Operations Director at Verdano Foods, on being told to quote a longer delivery window, and why conversion rose when they did.",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead: string }) {
  return (
    <div className="tvd-head">
      <p className="tvd-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      <p className="tvd-lead">{lead}</p>
    </div>
  );
}

const workCards: { icon: string | null; title: string; href: string; body: string }[] = [
  {
    icon: null,
    title: "Verdano Foods case study",
    href: "/verdano-foods-bigcommerce-cro-australia/",
    body: "The full methodology, the baseline, the sequencing and what we would do differently.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    body: "Moving cost and delivery timing forward in the journey — the change that mattered most here.",
  },
  {
    icon: "fa-solid fa-code",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    body: "The estimate engine wiring carrier performance data into the storefront.",
  },
  {
    icon: null,
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Shipping thresholds, carrier mix and the operating rhythm around both.",
  },
  {
    icon: "fa-solid fa-envelope-open-text",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Post-purchase communication rebuilt around an estimate the business could actually keep.",
  },
  {
    icon: null,
    title: "BigCommerce",
    href: "/bigcommerce-agency/",
    body: "The platform this ran on. No replatform was required, and none was proposed.",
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
    img: "/images/trk-hero.webp",
    alt: "A cookware set arranged on floating shelves",
    label: "CLIENT REVIEW",
    title: "Kitchenary on working with Dazzle Commerce",
    href: "/testimonials/kitchenary-review/",
    body: "A US cookware brand whose revenue grew while profit stayed flat, and where the money was actually going.",
  },
  {
    img: "/images/cs-nut-evidence.webp",
    alt: "Supplement gummies photographed on a bright background",
    label: "CLIENT REVIEW",
    title: "NutriBlend on working with Dazzle Commerce",
    href: "/testimonials/nutriblend-review/",
    body: "A UK supplements brand that came to us planning to cut acquisition spend, and finished the quarter raising it.",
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

export default function VerdanoFoodsReviewPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section tvd-page tvd-hero" id="tvd-hero">
        <div className="container">
          <p className="tvd-breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <Link href="/testimonials/">Testimonials</Link> <span aria-hidden="true">›</span>{" "}
            Verdano Foods
          </p>
          <div className="tvd-tags">
            <Link href="/testimonials/" className="tvd-tag">
              Client review
            </Link>
            <Link href="/conversion-rate-optimization/" className="tvd-tag">
              Conversion optimisation
            </Link>
          </div>
          <h1>Verdano Foods on Working with Dazzle Commerce</h1>
          <p className="tvd-hero-intro">
            An Australian food brand losing orders at the final step of checkout and
            fielding complaints about the ones it took. William Josh on the recommendation
            that sounded like a mistake.
          </p>
          <div className="tvd-reviewer">
            <span className="tvd-avatar" aria-hidden="true">
              WJ
            </span>
            <div>
              <p className="tvd-reviewer-name">Reviewed by William Josh</p>
              <p className="tvd-reviewer-role">Operations Director, Verdano Foods</p>
            </div>
          </div>
          <div className="tvd-facts">
            <div className="tvd-fact">
              <p className="tvd-fact-label">SECTOR</p>
              <p className="tvd-fact-value">Food &amp; Beverage</p>
            </div>
            <div className="tvd-fact">
              <p className="tvd-fact-label">PLATFORM</p>
              <p className="tvd-fact-value">BigCommerce</p>
            </div>
            <div className="tvd-fact">
              <p className="tvd-fact-label">MARKET</p>
              <p className="tvd-fact-value">Australia</p>
            </div>
            <div className="tvd-fact">
              <p className="tvd-fact-label">ENGAGEMENT</p>
              <p className="tvd-fact-value">Two quarters, ongoing</p>
            </div>
          </div>
          <div className="tvd-hero-btns">
            <Link href="/verdano-foods-bigcommerce-cro-australia/" className="tm-btn tm-btn-blue">
              <i className="fa-solid fa-file-lines" aria-hidden="true" /> Read the case study
            </Link>
            <Link href="/testimonials/" className="tvd-btn-outline">
              All client reviews <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tvd-hero-imgcol">
            <Image
              src="/images/tvd-hero.webp"
              alt="A box of groceries packed on a wooden table"
              width={1920}
              height={1280}
              className="tvd-hero-img"
              priority
            />
            <p className="tvd-caption">
              Chilled and ambient ranges, two very different delivery problems, and one
              checkout trying to cover both.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Expert view */}
      <section className="section tvd-page tvd-expert" id="tvd-expert">
        <div className="container">
          <div className="tvd-expert-card">
            <p className="tvd-expert-label">EXPERT VIEW</p>
            <p className="tvd-expert-quote">
              &ldquo;We spent two years trying to get faster. We should have spent two
              weeks getting accurate. Quoting three days and hitting it beat quoting two
              and missing.&rdquo;
            </p>
            <p className="tvd-expert-attr">William Josh &middot; Operations Director, Verdano Foods</p>
          </div>
          <p className="tvd-expert-note">
            Published with the client&rsquo;s approval following the engagement review. This
            line also appears on the{" "}
            <Link href="/verdano-foods-bigcommerce-cro-australia/">Verdano Foods case study</Link>
            .
          </p>
        </div>
      </section>

      {/* §3 Before the call */}
      <section className="section section-soft tvd-page" id="tvd-before">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-headset", text: "Before the call" }}
            h2="Why they went looking for an agency"
            lead="A leaking checkout and a full support inbox, assumed to be two separate jobs."
          />
          <div className="tvd-split">
            <div className="tvd-split-text">
              <p className="tvd-quote">
                &ldquo;Checkout was losing people at the final step, and our support inbox
                was full of customers asking where their delivery was.&rdquo;
              </p>
              <p className="tvd-body">
                We assumed those were two problems, and that the second one belonged to me.
                We had started as a chilled-only brand serving two metropolitan areas,
                where next-day delivery was straightforward and the promise was easy to
                keep. Then we added an ambient range and national coverage, and kept the
                promise.
              </p>
              <p className="tvd-body">
                By the time we called anyone, one delivery commitment was covering two
                product types with completely different logistics, shipping to postcodes
                from inner-city Sydney to regional Western Australia.
              </p>
            </div>
            <div className="tvd-split-img">
              <Image
                src="/images/tvd-checkout.webp"
                alt="Laptop with glasses and payment cards representing an abandoned online checkout"
                width={1920}
                height={1280}
                className="tvd-split-img-el"
              />
              <p className="tvd-caption">
                Abandonment concentrated at the final step, where shipping cost and
                delivery timing appeared for the first time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §4 First */}
      <section className="section tvd-page" id="tvd-first">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "First" }}
            h2="What they had already tried"
            lead="Two years of solving a logistics problem with logistics."
          />
          <div className="tvd-narrow">
            <p className="tvd-quote">
              &ldquo;Two courier changes in eighteen months, and a faster chilled service
              into regional postcodes that cost more than the orders were worth.&rdquo;
            </p>
            <p className="tvd-body">
              Every one of those felt obviously correct at the time. If the complaint is
              that delivery is late, you buy a faster delivery. It took somebody from
              outside to point out that nobody had actually complained about the speed.
            </p>
          </div>
        </div>
      </section>

      {/* §5 Onboarding */}
      <section className="section section-soft tvd-page" id="tvd-onboarding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Onboarding" }}
            h2="The first ninety days, from their side"
            lead="Two datasets, laid over each other, describing the same customers."
          />
          <div className="tvd-split">
            <div className="tvd-split-img">
              <Image
                src="/images/tvd-charts.webp"
                alt="Tablet showing eCommerce performance charts on a desk"
                width={1920}
                height={1280}
                className="tvd-split-img-el"
              />
              <p className="tvd-caption">
                Abandonment split by postcode band and product type, then matched against
                the complaint log line for line.
              </p>
            </div>
            <div className="tvd-split-text">
              <p className="tvd-quote">
                &ldquo;They split checkout abandonment by postcode band and product type,
                then laid the complaint log over the top.&rdquo;
              </p>
              <p className="tvd-body">
                Metropolitan ambient orders were fine. Chilled orders outside the metro
                corridors were where both problems lived, and they were the same orders. We
                had been looking at a conversion report and a support report and had never
                once put them side by side, because they belonged to different people.
              </p>
              <p className="tvd-body">
                The data needed to quote accurately was already in our carrier reports. It
                had simply never reached the product page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §6 The finding */}
      <section className="section tvd-page" id="tvd-finding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-route", text: "The finding" }}
            h2="What surprised them"
            lead="Being told to quote a longer delivery window."
          />
          <div className="tvd-split">
            <div className="tvd-split-text">
              <p className="tvd-quote">
                &ldquo;Every instinct said that would cost us conversion. It raised
                it.&rdquo;
              </p>
              <p className="tvd-body">
                Customers outside the cities were not upset that delivery took four days.
                They were upset that we had promised two. Almost every delivery complaint
                in the log came from a postcode where the two-day promise had never been
                realistic, and the ones that converted best after the change were exactly
                those postcodes.
              </p>
              <p className="tvd-body">
                The average quoted delivery window on our store is longer now than it was
                before the engagement started. That sentence still makes our marketing team
                uncomfortable and it is the most profitable thing we did all year.
              </p>
            </div>
            <div className="tvd-split-img">
              <Image
                src="/images/tvd-truck.webp"
                alt="Freight truck crossing a vast landscape under a dramatic sky"
                width={1920}
                height={1280}
                className="tvd-split-img-el"
              />
              <p className="tvd-caption">
                Regional postcodes where a two-day promise was never achievable &mdash; and
                where accuracy, not speed, was what converted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §7 Outcome */}
      <section className="section section-soft tvd-page" id="tvd-outcome">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-chart-line", text: "Outcome" }}
            h2="What changed"
            lead="Measured across two quarters against a pre-engagement baseline, with complaints counted per hundred orders rather than in absolute terms."
          />
          <div className="tvd-stat-grid">
            <div className="tvd-stat-card">
              <h3>+41%</h3>
              <h4>Conversion rate</h4>
              <p>Sessions to completed orders</p>
            </div>
            <div className="tvd-stat-card">
              <h3>-23%</h3>
              <h4>Delivery complaints</h4>
              <p>Contacts per hundred orders</p>
            </div>
            <div className="tvd-stat-card">
              <h3>+19%</h3>
              <h4>Average order value</h4>
              <p>Driven by the threshold redesign</p>
            </div>
            <div className="tvd-stat-card">
              <h3>8 wks</h3>
              <h4>To payback</h4>
              <p>On the engagement fee</p>
            </div>
          </div>
          <p className="tvd-outcome-quote">
            &ldquo;The quoted delivery window got longer during this engagement, not
            shorter. Conversion still rose.&rdquo;
          </p>
          <div className="tvd-center-btn tvd-outcome-btn">
            <Link href="/verdano-foods-bigcommerce-cro-australia/" className="tvd-btn-outline">
              See how these were measured{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §8 Their advice */}
      <section className="section tvd-page" id="tvd-advice">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Their advice" }}
            h2="What they would tell another brand considering us"
            lead="Offered as advice to a peer rather than praise for us."
          />
          <div className="tvd-narrow">
            <p className="tvd-quote">
              &ldquo;Before you buy a new system, ask what is already sitting in the
              systems you have.&rdquo;
            </p>
            <p className="tvd-body">
              The data that fixed this was in our carrier performance reports the whole
              time. We had spent two years and two courier contracts trying to buy our way
              out of a problem that needed a query and a template change.
            </p>
          </div>
        </div>
      </section>

      {/* §9 The criticism */}
      <section className="section section-soft tvd-page" id="tvd-criticism">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "The criticism" }}
            h2="What they would change"
            lead="Every review on this site carries one of these. We publish them unedited."
          />
          <div className="tvd-narrow">
            <p className="tvd-quote">
              &ldquo;Telling the commercial team our delivery promise was about to get
              slower was not a comfortable meeting, and I ran it on my own.&rdquo;
            </p>
            <p className="tvd-body">
              I had a slide deck I had been sent and an argument I had not built. The
              analysis was theirs and the case should have been theirs to present too. I
              would want the agency in that room next time &mdash; not to protect me, but
              because the people asking the hardest questions deserved answers from
              whoever did the work.
            </p>
          </div>
        </div>
      </section>

      {/* §10 In summary */}
      <section className="section tvd-page" id="tvd-summary">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Rated highest, rated lowest"
            lead="No stars. Reviews of our own business, hosted on our own site, are not independent and we are not going to dress them up as though they were."
          />
          <div className="tvd-rated-grid">
            <div className="tvd-rated tvd-rated-high">
              <p className="tvd-rated-label">RATED HIGHEST</p>
              <p className="tvd-rated-text">
                A recommendation that contradicted two years of internal strategy, with
                the evidence to carry it. They also found the answer in data we already
                owned rather than selling us something new.
              </p>
            </div>
            <div className="tvd-rated tvd-rated-low">
              <p className="tvd-rated-label">RATED LOWEST</p>
              <p className="tvd-rated-text">
                Leaving the internal argument to the client. If the agency builds the
                case, the agency should help present it to the people who have to live
                with it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §11 The work behind this review */}
      <section className="section section-soft tvd-page tvd-work" id="tvd-work">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-quote-left", text: "The work behind this review" }}
            h2="What actually ran on this account"
            lead="Four service lines, one team, one plan. Each links to how we run that service generally."
          />
          <div className="tvd-work-grid">
            {workCards.map((card) => (
              <div className="tvd-work-card" key={card.title}>
                <div className="tvd-work-head">
                  {card.icon ? (
                    <span className="tvd-icon-tile">
                      <i className={card.icon} aria-hidden="true" />
                    </span>
                  ) : null}
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p className="tvd-work-body">{card.body}</p>
                <p className="tvd-read-more">
                  <Link href={card.href}>Read more &rarr;</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §12 More client stories */}
      <section className="section tvd-page" id="tvd-stories">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-users", text: "More client stories" }}
            h2="Other engagements, in their own words"
            lead="Six reviews and six case studies, each pair covering the same engagement from opposite sides of the table."
          />
          <div className="tvd-story-grid">
            {storyCards.map((card) => (
              <div className="tvd-story-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="tvd-story-img"
                />
                <p className="tvd-story-label">{card.label}</p>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p className="tvd-story-body">{card.body}</p>
              </div>
            ))}
          </div>
          <div className="tvd-center-btn tvd-guides-btn">
            <Link href="/guides/" className="tvd-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §13 Final CTA */}
      <section className="section final-cta-blue tvd-page tvd-cta" id="tvd-cta">
        <div className="container">
          <div className="tvd-head">
            <h2>Losing orders at the last step?</h2>
            <p className="tvd-lead">
              Start with the free audit. We will show you where the checkout is leaking,
              what the fix is worth, and whether we are the right team to do it.
            </p>
          </div>
          <div className="tvd-cta-btns">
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
