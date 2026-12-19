import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "NutriBlend on Working With Dazzle Commerce",
  description:
    "Marisa Chen, VP Growth at NutriBlend, on why a UK supplements brand planning to cut acquisition spend finished the quarter raising it instead.",
  alternates: {
    canonical: "https://dazzlecommerce.com/testimonials/nutriblend-review/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "NutriBlend on Working With Dazzle Commerce",
    description:
      "Marisa Chen, VP Growth at NutriBlend, on why a UK supplements brand planning to cut acquisition spend finished the quarter raising it instead.",
    url: "https://dazzlecommerce.com/testimonials/nutriblend-review/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-12T00:10:39-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "NutriBlend on Working With Dazzle Commerce",
    description: "Marisa Chen, VP Growth at NutriBlend, on why a UK supplements brand planning to cut acquisition spend finished the quarter raising it instead.",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead: string }) {
  return (
    <div className="tnr-head">
      <p className="tnr-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      <p className="tnr-lead">{lead}</p>
    </div>
  );
}

const workCards: { icon: string; title: string; href: string; body: string }[] = [
  {
    icon: "fa-solid fa-file-lines",
    title: "NutriBlend case study",
    href: "/nutriblend-supplements-retention-uk/",
    body: "The full methodology, the baseline, the sequencing and what we would do differently.",
  },
  {
    icon: "fa-solid fa-envelope-open-text",
    title: "Email & Retention Marketing",
    href: "/email-retention-marketing/",
    body: "Lifecycle, onboarding, pre-delivery prompts and win-back — the service that owned the change that mattered here.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    body: "The account area and cancellation flow, where a pause became easier to choose than a cancel.",
  },
  {
    icon: "fa-solid fa-pen-nib",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Usage guidance and routine content, replacing the discount-led emails that had trained subscribers to wait.",
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    body: "Resetting the acquisition budget against cohort value once subscriber life extended.",
  },
  {
    icon: "fa-brands fa-wordpress",
    title: "WooCommerce",
    href: "/woocommerce-agency/",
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
    img: "/images/tnr-kitchenary.webp",
    alt: "Modern stainless steel kitchenware set styled for an online store",
    label: "CLIENT REVIEW",
    title: "Kitchenary on working with Dazzle Commerce",
    href: "/testimonials/kitchenary-review/",
    body: "A US cookware brand whose revenue grew while profit stayed flat, and the shipping rule behind it.",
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

export default function NutriBlendReviewPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section tnr-page tnr-hero" id="tnr-hero">
        <div className="container">
          <p className="tnr-breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <Link href="/testimonials/">Testimonials</Link> <span aria-hidden="true">›</span>{" "}
            NutriBlend
          </p>
          <div className="tnr-tags">
            <Link href="/testimonials/" className="tnr-tag">
              Client review
            </Link>
            <Link href="/email-retention-marketing/" className="tnr-tag">
              Retention &amp; subscription
            </Link>
          </div>
          <h1>NutriBlend on Working with Dazzle Commerce</h1>
          <p className="tnr-hero-intro">
            A UK supplements brand that came to us planning to cut acquisition spend, and
            finished the first quarter raising it. Marisa Chen on the engagement &mdash;
            including the month she thought we were moving too slowly.
          </p>
          <div className="tnr-reviewer">
            <span className="tnr-avatar" aria-hidden="true">
              MC
            </span>
            <div>
              <p className="tnr-reviewer-name">Reviewed by Marisa Chen</p>
              <p className="tnr-reviewer-role">VP Growth, NutriBlend</p>
            </div>
          </div>
          <div className="tnr-facts">
            <div className="tnr-fact">
              <p className="tnr-fact-label">SECTOR</p>
              <p className="tnr-fact-value">Health &amp; Wellness</p>
            </div>
            <div className="tnr-fact">
              <p className="tnr-fact-label">PLATFORM</p>
              <p className="tnr-fact-value">WooCommerce</p>
            </div>
            <div className="tnr-fact">
              <p className="tnr-fact-label">MARKET</p>
              <p className="tnr-fact-value">United Kingdom</p>
            </div>
            <div className="tnr-fact">
              <p className="tnr-fact-label">ENGAGEMENT</p>
              <p className="tnr-fact-value">14 weeks, ongoing</p>
            </div>
          </div>
          <div className="tnr-hero-btns">
            <Link href="/nutriblend-supplements-retention-uk/" className="tm-btn tm-btn-blue">
              <i className="fa-solid fa-file-lines" aria-hidden="true" /> Read the case study
            </Link>
            <Link href="/testimonials/" className="tnr-btn-outline">
              All client reviews <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tnr-hero-imgcol">
            <Image
              src="/images/tnr-hero.webp"
              alt="Two colleagues reviewing performance data on a laptop at a shared desk"
              width={1920}
              height={1280}
              className="tnr-hero-img"
              priority
            />
            <p className="tnr-caption">
              Reviewing subscriber cohort performance against the delivery calendar &mdash; the
              comparison that reframed the engagement.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Expert view */}
      <section className="section tnr-page tnr-expert" id="tnr-expert">
        <div className="container">
          <div className="tnr-expert-card">
            <p className="tnr-expert-label">EXPERT VIEW</p>
            <p className="tnr-expert-quote">
              &ldquo;We were about to cut acquisition spend. It turned out we could afford to
              raise it &mdash; we just had to stop shipping people a tub they had not
              finished.&rdquo;
            </p>
            <p className="tnr-expert-attr">Founder &middot; NutriBlend</p>
          </div>
          <p className="tnr-expert-note">
            Published with the client&rsquo;s approval following the engagement review. This
            line also appears on the{" "}
            <Link href="/nutriblend-supplements-retention-uk/">NutriBlend case study</Link>.
          </p>
        </div>
      </section>

      {/* §3 Before the call */}
      <section className="section section-soft tnr-page" id="tnr-before">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-headset", text: "Before the call" }}
            h2="Why they went looking for an agency"
            lead="The brief that arrived was not the brief that was needed."
          />
          <div className="tnr-split">
            <div className="tnr-split-text">
              <p className="tnr-quote">
                &ldquo;Our acquisition numbers had been fine for two years and then they
                weren&rsquo;t. Media got more expensive, we discounted the offer to compensate,
                and the lifetime value figure the whole model rested on quietly stopped being
                true.&rdquo;
              </p>
              <p className="tnr-body">
                We weren&rsquo;t looking for a growth agency. We were looking for someone to
                make paid media cheaper &mdash; which, with hindsight, is a request to treat
                the symptom rather than the illness. The number we could see was cost per
                acquisition, so that is the number the brief was written about.
              </p>
            </div>
            <div className="tnr-split-img">
              <Image
                src="/images/tnr-store.webp"
                alt="Store owner reviewing sales data for an online business that has stopped growing"
                width={1920}
                height={1280}
                className="tnr-split-img-el"
              />
              <p className="tnr-caption">
                Two years of comfortable numbers, then three quarters where nothing the team
                tried held for longer than six weeks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §4 First */}
      <section className="section tnr-page" id="tnr-first">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "First" }}
            h2="What they had already tried"
            lead="Four things, each of which worked for about six weeks."
          />
          <div className="tnr-narrow">
            <p className="tnr-quote">
              &ldquo;We cut creative spend, tested three new offers and moved a chunk of budget
              from social to search. Each one helped for a while and then stopped.&rdquo;
            </p>
            <p className="tnr-body">
              Nobody had gone back to the retention side, because retention wasn&rsquo;t where
              the number looked wrong &mdash; or so we thought. The churn figure on our
              dashboard had been broadly flat for a year. It turned out that figure was
              measuring the wrong thing, but you do not go looking inside a number that is not
              moving.
            </p>
          </div>
        </div>
      </section>

      {/* §5 Onboarding */}
      <section className="section section-soft tnr-page" id="tnr-onboarding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Onboarding" }}
            h2="The first ninety days, from their side"
            lead="What the first month actually felt like from the client&rsquo;s seat."
          />
          <div className="tnr-split">
            <div className="tnr-split-text">
              <p className="tnr-quote">
                &ldquo;The first fortnight is the part I&rsquo;d warn other founders about:
                they didn&rsquo;t build anything.&rdquo;
              </p>
              <p className="tnr-body">
                They separated failed payments from real cancellations, rebuilt lifetime value
                net of refunds, and came back to tell us our churn number was wrong. It was
                smaller than we had been reporting, which is not the good news it sounds like
                &mdash; it meant we had spent a year managing against a figure that was not
                real.
              </p>
              <p className="tnr-body">
                Everything after that moved quickly, and the order it moved in was not
                negotiable. They would not raise acquisition spend until the retention work had
                landed, and they said so in week one rather than week six. You can read{" "}
                <Link href="/how-we-work/">how they run the first thirty days</Link> and it is,
                for what it is worth, what actually happened.
              </p>
            </div>
            <div className="tnr-split-img">
              <Image
                src="/images/tnr-charts.webp"
                alt="Team reviewing financial charts and channel reporting on tablets in an office"
                width={1920}
                height={1280}
                className="tnr-split-img-el"
              />
              <p className="tnr-caption">
                Three weeks of reporting work before anything shipped. It is the least
                satisfying invoice of the engagement and the one that made the rest possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §6 The finding */}
      <section className="section tnr-page" id="tnr-finding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-route", text: "The finding" }}
            h2="What surprised them"
            lead="The answer was a delivery date sitting in a different system."
          />
          <div className="tnr-split">
            <div className="tnr-split-img">
              <Image
                src="/images/tnr-box.webp"
                alt="Online store owner holding a packaged customer order"
                width={1920}
                height={1280}
                className="tnr-split-img-el"
              />
              <p className="tnr-caption">
                The cancellation curve and the delivery calendar overlapped almost exactly, once
                anyone thought to lay one over the other.
              </p>
            </div>
            <div className="tnr-split-text">
              <p className="tnr-quote">
                &ldquo;Our powders last about forty days and we were shipping every
                thirty.&rdquo;
              </p>
              <p className="tnr-body">
                Subscribers were stacking up tubs they hadn&rsquo;t opened, and somewhere around
                the third delivery they did the maths and cancelled. That was our entire churn
                problem, described in one sentence.
              </p>
              <p className="tnr-body">
                The consumption data and the shipping calendar had been sitting in two different
                systems for three years and nobody had put them side by side. Not the previous
                agency, not our own team, and certainly not me.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §7 Outcome */}
      <section className="section section-soft tnr-page" id="tnr-outcome">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-chart-line", text: "Outcome" }}
            h2="What changed"
            lead="Measured on twelve-month cohorts against a pre-engagement baseline. The methodology behind each figure is published on the case study."
          />
          <div className="tnr-stat-grid">
            <div className="tnr-stat-card">
              <h3>+29%</h3>
              <h4>Subscriber lifetime value</h4>
              <p>Net of refunds and payment failures, not gross value at signup</p>
            </div>
            <div className="tnr-stat-card">
              <h3>-34%</h3>
              <h4>Month-three churn</h4>
              <p>The window where cancellations had been clustering</p>
            </div>
            <div className="tnr-stat-card">
              <h3>+18%</h3>
              <h4>Revenue per email</h4>
              <p>Across the rebuilt lifecycle programme</p>
            </div>
            <div className="tnr-stat-card">
              <h3>11 wks</h3>
              <h4>To payback</h4>
              <p>On the engagement fee</p>
            </div>
          </div>
          <p className="tnr-outcome-quote">
            &ldquo;The outcome none of us predicted is that we spend more on acquisition now
            than we did on the day we called them.&rdquo;
          </p>
          <div className="tnr-center-btn tnr-outcome-btn">
            <Link href="/nutriblend-supplements-retention-uk/" className="tnr-btn-outline">
              See how these were measured{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §8 Their advice */}
      <section className="section tnr-page" id="tnr-advice">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Their advice" }}
            h2="What they would tell another brand considering us"
            lead="Offered as advice to a peer rather than praise for us."
          />
          <div className="tnr-narrow">
            <p className="tnr-quote">&ldquo;Be ready to have your brief rejected.&rdquo;</p>
            <p className="tnr-body">
              We asked for cheaper media and were told the media wasn&rsquo;t the problem. If
              you want an agency that executes the brief you hand over, this isn&rsquo;t it.
              If you want one that argues with it first, it is.
            </p>
            <p className="tnr-body">
              The second thing I&rsquo;d say is give them the boring data early. The finding
              that changed our business came out of a consumption report and a shipping export,
              neither of which anyone had ever asked us for.
            </p>
          </div>
        </div>
      </section>

      {/* §9 The criticism */}
      <section className="section section-soft tnr-page" id="tnr-criticism">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "The criticism" }}
            h2="What they would change"
            lead="Every review on this site carries one of these. We publish them unedited."
          />
          <div className="tnr-narrow">
            <p className="tnr-quote">
              &ldquo;The first month felt slow from the inside.&rdquo;
            </p>
            <p className="tnr-body">
              We were paying for analysis while nothing shipped, and I raised it twice &mdash;
              once politely and once less so. They were right and I was wrong, and I would
              still ask any agency to put something in front of you in week two, even if it is
              only the reporting, because the silence is hard to sit with when you are the one
              funding it.
            </p>
          </div>
        </div>
      </section>

      {/* §10 In summary */}
      <section className="section tnr-page" id="tnr-summary">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Rated highest, rated lowest"
            lead="No stars. Reviews of our own business, hosted on our own site, are not independent and we are not going to dress them up as though they were."
          />
          <div className="tnr-rated-grid">
            <div className="tnr-rated tnr-rated-high">
              <p className="tnr-rated-label">RATED HIGHEST</p>
              <p className="tnr-rated-text">
                Willingness to reject the brief, and reporting that holds up when you
                interrogate it. The churn figure we had been managing against turned out to be
                wrong, and they found that in week one rather than telling us what we wanted to
                hear.
              </p>
            </div>
            <div className="tnr-rated tnr-rated-low">
              <p className="tnr-rated-label">RATED LOWEST</p>
              <p className="tnr-rated-text">
                Pace in month one. They will not manufacture a quick answer to make the first
                invoice feel better, and if you need visible movement early, that will be
                uncomfortable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §11 The work behind this review */}
      <section className="section section-soft tnr-page tnr-work" id="tnr-work">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-quote-left", text: "The work behind this review" }}
            h2="What actually ran on this account"
            lead="Four service lines, one team, one plan. Each links to how we run that service generally."
          />
          <div className="tnr-work-grid">
            {workCards.map((card) => (
              <div className="tnr-work-card" key={card.title}>
                <div className="tnr-work-head">
                  <span className="tnr-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p className="tnr-work-body">{card.body}</p>
                <p className="tnr-read-more">
                  <Link href={card.href}>Read more &rarr;</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §12 More client stories */}
      <section className="section tnr-page" id="tnr-stories">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-users", text: "More client stories" }}
            h2="Other engagements, told end to end"
            lead="Individual reviews for these clients are being published one at a time. Until each one lands, the case study is the fuller account."
          />
          <div className="tnr-story-grid">
            {storyCards.map((card) => (
              <div className="tnr-story-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="tnr-story-img"
                />
                <p className="tnr-story-label">{card.label}</p>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p className="tnr-story-body">{card.body}</p>
              </div>
            ))}
          </div>
          <div className="tnr-center-btn tnr-guides-btn">
            <Link href="/guides/" className="tnr-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §13 Final CTA */}
      <section className="section final-cta-blue tnr-page tnr-cta" id="tnr-cta">
        <div className="container">
          <div className="tnr-head">
            <h2>Want the same conversation about your numbers?</h2>
            <p className="tnr-lead">
              Start with the free audit. We will show you where revenue is leaking, what it is
              worth to fix, and whether we are the right team to do it &mdash; including if the
              answer is no.
            </p>
          </div>
          <div className="tnr-cta-btns">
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
