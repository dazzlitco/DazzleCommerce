import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Lumen Atelier on Working With Dazzle Commerce",
  description:
    "Violet Hina, Head of Growth at Lumen Atelier, on why three agencies restructured an ad account that was never the constraint holding the brand back.",
  alternates: {
    canonical: "https://dazzlecommerce.com/testimonials/lumen-atelier-review/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Lumen Atelier on Working With Dazzle Commerce",
    description:
      "Violet Hina, Head of Growth at Lumen Atelier, on why three agencies restructured an ad account that was never the constraint holding the brand back.",
    url: "https://dazzlecommerce.com/testimonials/lumen-atelier-review/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-12T21:47:05-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumen Atelier on Working With Dazzle Commerce",
    description: "Violet Hina, Head of Growth at Lumen Atelier, on why three agencies restructured an ad account that was never the constraint holding the brand back.",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead: string }) {
  return (
    <div className="tlm-head">
      <p className="tlm-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      <p className="tlm-lead">{lead}</p>
    </div>
  );
}

const workCards: { icon: string; title: string; href: string; body: string }[] = [
  {
    icon: "fa-solid fa-quote-left",
    title: "Lumen Atelier case study",
    href: "/lumen-atelier-fashion-ppc-shopify-usa/",
    body: "The full methodology, the baseline, the sequencing and what we would do differently.",
  },
  {
    icon: "fa-solid fa-pen-nib",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "The production rhythm that replaced the seasonal shoot — the change that mattered most here.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    body: "Campaign structure, bidding and budget allocation, rebuilt around margin after returns.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    body: "Sizing guidance and product detail work, aimed at the ranges the returns were coming from.",
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    body: "Channel planning around a creative calendar rather than a seasonal one.",
  },
  {
    icon: "fa-solid fa-shirt",
    title: "Fashion & Apparel",
    href: "/fashion-ecommerce-agency/",
    body: "How we work with apparel brands, where returns decide whether a campaign was profitable.",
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

export default function LumenAtelierReviewPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section tlm-page tlm-hero" id="tlm-hero">
        <div className="container">
          <p className="tlm-breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <Link href="/testimonials/">Testimonials</Link> <span aria-hidden="true">›</span>{" "}
            Lumen Atelier
          </p>
          <div className="tlm-tags">
            <Link href="/testimonials/" className="tlm-tag">
              Client review
            </Link>
            <Link href="/ecommerce-ppc/" className="tlm-tag">
              Paid media &amp; creative
            </Link>
          </div>
          <h1>Lumen Atelier on Working with Dazzle Commerce</h1>
          <p className="tlm-hero-intro">
            A US womenswear brand nine months into a decline nobody could explain, on an ad
            account three agencies had already audited and called healthy. Violet Hina on what
            the fourth one found.
          </p>
          <div className="tlm-reviewer">
            <span className="tlm-avatar" aria-hidden="true">
              VH
            </span>
            <div>
              <p className="tlm-reviewer-name">Reviewed by Violet Hina</p>
              <p className="tlm-reviewer-role">Head of Growth, Lumen Atelier</p>
            </div>
          </div>
          <div className="tlm-facts">
            <div className="tlm-fact">
              <p className="tlm-fact-label">SECTOR</p>
              <p className="tlm-fact-value">Fashion &amp; Apparel</p>
            </div>
            <div className="tlm-fact">
              <p className="tlm-fact-label">PLATFORM</p>
              <p className="tlm-fact-value">Shopify</p>
            </div>
            <div className="tlm-fact">
              <p className="tlm-fact-label">MARKET</p>
              <p className="tlm-fact-value">United States</p>
            </div>
            <div className="tlm-fact">
              <p className="tlm-fact-label">ENGAGEMENT</p>
              <p className="tlm-fact-value">Ongoing retainer</p>
            </div>
          </div>
          <div className="tlm-hero-btns">
            <Link href="/lumen-atelier-fashion-ppc-shopify-usa/" className="tm-btn tm-btn-blue">
              <i className="fa-solid fa-file-lines" aria-hidden="true" /> Read the case study
            </Link>
            <Link href="/testimonials/" className="tlm-btn-outline">
              All client reviews <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tlm-hero-imgcol">
            <Image
              src="/images/tlm-hero.webp"
              alt="Rails of colourful garments in a fashion boutique"
              width={1920}
              height={1280}
              className="tlm-hero-img"
              priority
            />
            <p className="tlm-caption">
              Four collections a year, and a creative pipeline that had been built for one.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Expert view */}
      <section className="section tlm-page tlm-expert" id="tlm-expert">
        <div className="container">
          <div className="tlm-expert-card">
            <p className="tlm-expert-label">EXPERT VIEW</p>
            <p className="tlm-expert-quote">
              &ldquo;Three agencies had told us the account needed restructuring. The account
              was fine. We were asking it to sell four collections a year with one shoot
              behind it.&rdquo;
            </p>
            <p className="tlm-expert-attr">Violet Hina &middot; Head of Growth, Lumen Atelier</p>
          </div>
          <p className="tlm-expert-note">
            Published with the client&rsquo;s approval following the engagement review. This
            line also appears on the{" "}
            <Link href="/lumen-atelier-fashion-ppc-shopify-usa/">
              Lumen Atelier case study
            </Link>
            .
          </p>
        </div>
      </section>

      {/* §3 Before the call */}
      <section className="section section-soft tlm-page" id="tlm-before">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-headset", text: "Before the call" }}
            h2="Why they went looking for an agency"
            lead="Nine months of decline and three audits that all said the same unhelpful thing."
          />
          <div className="tlm-split">
            <div className="tlm-split-text">
              <p className="tlm-quote">
                &ldquo;Paid had done most of our acquisition since launch, and it had been
                falling for three quarters.&rdquo;
              </p>
              <p className="tlm-body">
                Every audit we commissioned came back saying the structure was sound, which
                is the least useful thing you can be told when the number is going the wrong
                way. Campaign structure clean, audiences reasonable, bidding appropriate,
                performance down again.
              </p>
              <p className="tlm-body">
                We had scaled the product operation to four collections a year without
                scaling anything around it, but nobody had connected those two facts, least
                of all us.
              </p>
            </div>
            <div className="tlm-split-img">
              <Image
                src="/images/tlm-dashboard.webp"
                alt="Laptop showing paid media performance analytics"
                width={1920}
                height={1280}
                className="tlm-split-img-el"
              />
              <p className="tlm-caption">
                Three quarters of steady decline on an account that passed every audit it was
                given.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §4 First */}
      <section className="section tlm-page" id="tlm-first">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "First" }}
            h2="What they had already tried"
            lead="Three agencies, three restructures, and a creative refresh that was not one."
          />
          <div className="tlm-narrow">
            <p className="tlm-quote">
              &ldquo;Broader audiences, then narrower ones. Two new bid strategies. A creative
              refresh that meant re-cropping the same shoot.&rdquo;
            </p>
            <p className="tlm-body">
              All of it moved the number for about a fortnight, which we read as evidence
              that the changes were working and needed more time. It was evidence of
              something else entirely, and the pattern was sitting in our own reporting the
              whole while.
            </p>
          </div>
        </div>
      </section>

      {/* §5 Onboarding */}
      <section className="section section-soft tlm-page" id="tlm-onboarding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Onboarding" }}
            h2="The first ninety days, from their side"
            lead="Two charts nobody had drawn, from data three other agencies already held."
          />
          <div className="tlm-split">
            <div className="tlm-split-img">
              <Image
                src="/images/tlm-charts.webp"
                alt="Performance charts shown on a tablet beside a laptop"
                width={1920}
                height={1280}
                className="tlm-split-img-el"
              />
              <p className="tlm-caption">
                Performance plotted against creative age. Every asset decayed on the same
                curve regardless of budget or audience.
              </p>
            </div>
            <div className="tlm-split-text">
              <p className="tlm-quote">
                &ldquo;They plotted performance against the age of each asset, and recalculated
                the whole account net of returns.&rdquo;
              </p>
              <p className="tlm-body">
                Neither of those required access to anything we had not already handed over
                three times. That was the uncomfortable part. It was not that the data was
                missing; it was that nobody had asked the question the data answered.
              </p>
              <p className="tlm-body">
                They also told us in the first fortnight that the fix would sit largely on
                our side of the table, which I did not enjoy hearing and turned out to be
                true.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §6 The finding */}
      <section className="section tlm-page" id="tlm-finding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-route", text: "The finding" }}
            h2="What surprised them"
            lead="A creative supply problem wearing a media problem’s clothes."
          />
          <div className="tlm-split">
            <div className="tlm-split-text">
              <p className="tlm-quote">
                &ldquo;Every asset decayed on the same curve. Strong for eleven to fourteen
                days, then a steady fall, regardless of budget or audience.&rdquo;
              </p>
              <p className="tlm-body">
                Once you see that chart you cannot unsee it. We were not losing to the
                algorithm or to competitors. We were running out of things to say, four times
                a year, on a schedule you could set a calendar by.
              </p>
              <p className="tlm-body">
                The second surprise was worse. Two ranges we treated as our best performers
                were among our worst once returns were counted, because we reported on gross
                revenue and a dress that comes back still books as a sale on the way out.
              </p>
            </div>
            <div className="tlm-split-img">
              <Image
                src="/images/tlm-studio.webp"
                alt="A photo studio set dressed for a product shoot"
                width={1920}
                height={1280}
                className="tlm-split-img-el"
              />
              <p className="tlm-caption">
                One shoot per season feeding a channel that consumes creative in fortnights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §7 Outcome */}
      <section className="section section-soft tlm-page" id="tlm-outcome">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-chart-line", text: "Outcome" }}
            h2="What changed"
            lead="Measured across two quarters. Cost per acquisition is stated net of returns, because on a fashion account a gross figure flatters every campaign that sells the wrong size."
          />
          <div className="tlm-stat-grid">
            <div className="tlm-stat-card">
              <h3>-31%</h3>
              <h4>Cost per acquisition</h4>
              <p>Net of returns, blended across search and social</p>
            </div>
            <div className="tlm-stat-card">
              <h3>+24%</h3>
              <h4>New customer revenue</h4>
              <p>First-time buyers, not repeat</p>
            </div>
            <div className="tlm-stat-card">
              <h3>-9pt</h3>
              <h4>Return rate</h4>
              <p>On the ranges driving most returns</p>
            </div>
            <div className="tlm-stat-card">
              <h3>6 wks</h3>
              <h4>To payback</h4>
              <p>On the engagement fee</p>
            </div>
          </div>
          <p className="tlm-outcome-quote">
            &ldquo;The account structure barely moved. What changed was how much creative
            reached it.&rdquo;
          </p>
          <div className="tlm-center-btn tlm-outcome-btn">
            <Link href="/lumen-atelier-fashion-ppc-shopify-usa/" className="tlm-btn-outline">
              See how these were measured{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §8 Their advice */}
      <section className="section tlm-page" id="tlm-advice">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Their advice" }}
            h2="What they would tell another brand considering us"
            lead="Offered as advice to a peer rather than praise for us."
          />
          <div className="tlm-narrow">
            <p className="tlm-quote">
              &ldquo;If you sell clothing, ask on the first call whether they report net of
              returns.&rdquo;
            </p>
            <p className="tlm-body">
              The answer tells you most of what you need to know about whether the next
              twelve months will be real. We had three agencies optimise happily towards
              gross revenue, and every one of them was pointing our budget at the ranges
              that came back.
            </p>
          </div>
        </div>
      </section>

      {/* §9 The criticism */}
      <section className="section section-soft tlm-page" id="tlm-criticism">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "The criticism" }}
            h2="What they would change"
            lead="Every review on this site carries one of these. We publish them unedited."
          />
          <div className="tlm-narrow">
            <p className="tlm-quote">
              &ldquo;The creative cadence they set is demanding, and a lot of it lands on the
              brand rather than the agency.&rdquo;
            </p>
            <p className="tlm-body">
              We under-resourced our side for the first two months and the plan waited on
              us, not on them. That was our failure to staff it, but it was also not stated
              plainly enough at the proposal stage. I would want it written as a headcount
              requirement, in numbers, before anyone signs &mdash; because &ldquo;we will
              need more creative&rdquo; and &ldquo;you will need a full-time
              producer&rdquo; are very different sentences.
            </p>
          </div>
        </div>
      </section>

      {/* §10 In summary */}
      <section className="section tlm-page" id="tlm-summary">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Rated highest, rated lowest"
            lead="No stars. Reviews of our own business, hosted on our own site, are not independent and we are not going to dress them up as though they were."
          />
          <div className="tlm-rated-grid">
            <div className="tlm-rated tlm-rated-high">
              <p className="tlm-rated-label">RATED HIGHEST</p>
              <p className="tlm-rated-text">
                Finding the constraint in data three other agencies already had, and being
                willing to say the account was fine when the obvious commercial move was to
                sell us a restructure.
              </p>
            </div>
            <div className="tlm-rated tlm-rated-low">
              <p className="tlm-rated-label">RATED LOWEST</p>
              <p className="tlm-rated-text">
                Under-stating what the creative rhythm asks of the client team. It belongs
                in the proposal as a headcount number, not as a line about ambition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §11 The work behind this review */}
      <section className="section section-soft tlm-page tlm-work" id="tlm-work">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-quote-left", text: "The work behind this review" }}
            h2="What actually ran on this account"
            lead="Four service lines, one team, one plan. Each links to how we run that service generally."
          />
          <div className="tlm-work-grid">
            {workCards.map((card) => (
              <div className="tlm-work-card" key={card.title}>
                <div className="tlm-work-head">
                  <span className="tlm-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p className="tlm-work-body">{card.body}</p>
                <p className="tlm-read-more">
                  <Link href={card.href}>Read more &rarr;</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §12 More client stories */}
      <section className="section tlm-page" id="tlm-stories">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-users", text: "More client stories" }}
            h2="Other engagements, in their own words"
            lead="Reviews are being published one at a time. Where a review is not live yet, the case study is the fuller account."
          />
          <div className="tlm-story-grid">
            {storyCards.map((card) => (
              <div className="tlm-story-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="tlm-story-img"
                />
                <p className="tlm-story-label">{card.label}</p>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p className="tlm-story-body">{card.body}</p>
              </div>
            ))}
          </div>
          <div className="tlm-center-btn tlm-guides-btn">
            <Link href="/guides/" className="tlm-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §13 Final CTA */}
      <section className="section final-cta-blue tlm-page tlm-cta" id="tlm-cta">
        <div className="container">
          <div className="tlm-head">
            <h2>Sure the account is the problem?</h2>
            <p className="tlm-lead">
              Start with the free audit. We will tell you whether the constraint is the
              media, the creative or the product data &mdash; including when the honest
              answer is that your account is already fine.
            </p>
          </div>
          <div className="tlm-cta-btns">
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
