import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Amazon Product Photography Services | Dazzle Commerce",
  description: "Amazon product photography services built for the detail page: compliant main images, infographics, lifestyle and scale shots that answer buyer doubts.",
  alternates: { canonical: "https://dazzlecommerce.com/amazon-product-photography/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/amazon-product-photography/",
    siteName: "Dazzle Commerce",
    title: "Amazon Product Photography Services | Dazzle Commerce",
    description: "Amazon product photography services built for the detail page: compliant main images, infographics, lifestyle and scale shots that answer buyer doubts.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon Product Photography Services | Dazzle Commerce",
    description: "Amazon product photography services built for the detail page: compliant main images, infographics, lifestyle and scale shots that answer buyer doubts.",
  },
};

const heroChecks = [
  "Main images planned around Amazon rules, not rescued after suppression",
  "Every supporting image assigned a buyer question to answer",
  "Photography, infographics and A+ assets from one shoot"
];

const problems = [
  {
    "title": "A main image begging for suppression",
    "body": "Text, badges, props, coloured backgrounds or the product lost in white space. Clever until Amazon removes it, usually during your best week.",
    "icon": "fa-solid fa-ban"
  },
  {
    "title": "No sense of scale",
    "body": "A product floating on white with nothing to judge size against. Shoppers guess, guess wrong, and returns explain the mistake at your expense.",
    "icon": "fa-solid fa-ruler"
  },
  {
    "title": "Infographics nobody can read",
    "body": "Six claims, three fonts and text sized for a desktop monitor, viewed on a phone in a queue. Information that cannot be read is decoration.",
    "icon": "fa-solid fa-mobile-screen"
  },
  {
    "title": "Lifestyle that shows nothing",
    "body": "Smiling people near a product, demonstrating neither use, fit nor result. Stock-feeling imagery that could belong to any competitor in the category.",
    "icon": "fa-solid fa-image"
  },
  {
    "title": "Contents left to imagination",
    "body": "Cables, attachments, quantities and variants unclear, so questions, disappointed reviews and returns do the explaining your images should have.",
    "icon": "fa-solid fa-box-open"
  },
  {
    "title": "Inconsistent catalog, drifting brand",
    "body": "Every ASIN shot in a different year, light and style. The Store looks like a marketplace stall rather than a brand worth trusting.",
    "icon": "fa-solid fa-swatchbook"
  }
];

const services = [
  {
    "title": "Compliant Main Images",
    "body": "Product alone, pure white, frame filled, angle and lighting chosen for the thumbnail battle in your category. Checked against current category rules before delivery, because suppression is not a creative risk worth taking.",
    "icon": "fa-solid fa-camera",
    "img": "/images/ecommerce-creative-content-kitchenary-product.webp",
    "alt": "Clean white-background Amazon main image of a kitchen product",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Infographics & Benefit Images",
    "body": "One claim per image, type sized for phones, dimensions and comparisons drawn accurately. Claims are checked against what the product can honestly support, because images make promises too.",
    "icon": "fa-solid fa-chart-simple",
    "img": "/images/ecommerce-creative-content-infographics.webp",
    "alt": "Amazon listing infographic being designed on a screen",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Lifestyle & In-Use Photography",
    "body": "The product doing its job in believable hands and rooms, cast and styled for your buyer rather than for a stock library. Use, fit and result shown, not implied.",
    "icon": "fa-solid fa-person",
    "img": "/images/ecommerce-creative-content-harvest-table.webp",
    "alt": "Lifestyle product photography at a styled table",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Scale, Contents & Detail Shots",
    "body": "In-hand and in-room scale, everything in the box laid out and labelled, materials and mechanisms at honest magnification. The images that prevent returns rarely win awards and often win margin.",
    "icon": "fa-solid fa-magnifying-glass",
    "img": "/images/ecommerce-creative-content-cadence-audio-product.webp",
    "alt": "Close detail photograph of an audio product for Amazon",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "A+ Content & Store Imagery",
    "body": "Wider, editorial assets for A+ modules, brand story and Store pages, shot in the same session so the detail page and Store look like one brand rather than cousins.",
    "icon": "fa-solid fa-store",
    "img": "/images/ecommerce-creative-content-aurelia-studio-product.webp",
    "alt": "Editorial product image for Amazon A+ Content",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Video-Ready & Ad Assets",
    "body": "Short demonstrations and cutdowns planned alongside stills where the product needs motion, plus Sponsored Brands imagery that survives real placements.",
    "icon": "fa-solid fa-clapperboard",
    "img": "/images/ecommerce-creative-content-short-form-videos.webp",
    "alt": "Short product video filmed alongside Amazon photography",
    "imgW": 1920,
    "imgH": 1280
  }
];

const processSteps = [
  {
    "num": "01",
    "title": "Audit the Listing",
    "body": "Current images read against competitors, reviews, questions and return reasons. The shot list comes from buyer doubts, not from habit."
  },
  {
    "num": "02",
    "title": "Check the Rules",
    "body": "Category image requirements, main-image constraints and claim sensitivities confirmed before products are shipped anywhere."
  },
  {
    "num": "03",
    "title": "Plan the Set",
    "body": "Each image assigned its question: click, scale, contents, use, proof, comparison. Props, hands, rooms and graphics agreed with you."
  },
  {
    "num": "04",
    "title": "Shoot",
    "body": "Studio and lifestyle photography with consistent light and styling across the catalog, plus video where motion earns its keep."
  },
  {
    "num": "05",
    "title": "Retouch & Design",
    "body": "Clean whites, accurate colour, readable infographics. Retouching removes dust, not honesty — size and finish stay true."
  },
  {
    "num": "06",
    "title": "Deliver & Test",
    "body": "Amazon-ready files with naming your team can reuse, and a plan to test main images where traffic makes testing meaningful."
  }
];

const scopeGroups = [
  {
    "title": "Detail Page",
    "icon": "fa-solid fa-camera",
    "items": [
      "Main image",
      "Scale and contents",
      "Infographics",
      "Lifestyle and detail"
    ]
  },
  {
    "title": "Brand Assets",
    "icon": "fa-solid fa-store",
    "items": [
      "A+ Content modules",
      "Store banners",
      "Brand story",
      "Comparison charts"
    ]
  },
  {
    "title": "Advertising",
    "icon": "fa-solid fa-bullhorn",
    "items": [
      "Sponsored Brands images",
      "Video cutdowns",
      "Deal and promotion assets",
      "Seasonal refreshes"
    ]
  },
  {
    "title": "Catalog",
    "icon": "fa-solid fa-swatchbook",
    "items": [
      "Style guide for shoots",
      "Variant consistency",
      "New ASIN template",
      "File naming and archive"
    ]
  }
];

const whyUs = [
  {
    "title": "Rules checked before the shoot",
    "body": "Category requirements and main-image constraints shape the shot list, so compliance is built in rather than photoshopped in afterwards.",
    "icon": "fa-solid fa-list-check"
  },
  {
    "title": "Thumbnails judged at thumbnail size",
    "body": "Main images are reviewed small, beside competitors, on a phone — the conditions under which shoppers actually choose.",
    "icon": "fa-solid fa-mobile-screen"
  },
  {
    "title": "Returns read as a brief",
    "body": "Return reasons and reviews tell us which doubt each image must remove. Fewer surprises, fewer parcels coming back.",
    "icon": "fa-solid fa-rotate-left"
  },
  {
    "title": "One shoot, many assets",
    "body": "Detail page, A+ Content, Store, ads and your own site planned together, because reshooting for each channel is how budgets die.",
    "icon": "fa-solid fa-layer-group"
  },
  {
    "title": "Honest retouching",
    "body": "Colour, size and finish stay true to the product. Images that oversell create returns and reviews that cost more than the click was worth.",
    "icon": "fa-solid fa-handshake"
  },
  {
    "title": "Listing team in the room",
    "body": "Photographers briefed by the people who write listings and run ads, so images and copy make one argument instead of two.",
    "icon": "fa-solid fa-people-group"
  }
];

const scenarios = [
  {
    "label": "KITCHEN · RETURNS",
    "title": "Smaller than the photo promised",
    "situation": "A kitchen product with dramatic close-ups, no scale reference and returns that keep using the word small.",
    "approach": "Reshoot with in-hand and in-room scale, a dimensions infographic readable on a phone, and a main image that wins the click without exaggerating the product.",
    "img": "/images/ecommerce-creative-content-kitchenary.webp",
    "alt": "Kitchen product photography illustrating scale and returns",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "AUDIO · CROWDED CATEGORY",
    "title": "Identical thumbnails, invisible brand",
    "situation": "An audio product whose white-background main image could be any of twenty competitors, with supporting images borrowed from the supplier.",
    "approach": "Find the honest angle and lighting that distinguish it within the rules, then build detail, contents and in-use images around the features reviews actually praise.",
    "img": "/images/ecommerce-creative-content-cadence-audio-marketplace.webp",
    "alt": "Audio product listing images in a crowded Amazon category",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "BEAUTY · NEW RANGE",
    "title": "A launch with supplier photos",
    "situation": "A beauty range launching with factory images, inconsistent colour and no lifestyle, A+ or Store assets behind the advertising plan.",
    "approach": "One planned shoot for the whole range: compliant mains, texture and routine lifestyle, A+ modules and ad assets, styled consistently so the Store looks like a brand.",
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "Beauty studio shoot for an Amazon range launch",
    "imgW": 1920,
    "imgH": 1280
  }
];

const engagements = [
  {
    "title": "Hero ASIN Reshoot",
    "body": "Your most important listings rebuilt first: main image, supporting set and infographics, judged before rolling anything across the catalog.",
    "icon": "fa-solid fa-camera",
    "items": [
      "Listing and competitor audit",
      "Full image set per ASIN",
      "Amazon-ready delivery"
    ]
  },
  {
    "title": "Catalog Programme",
    "body": "A consistent style and rolling shoots across the range, with new ASINs photographed to template as they launch.",
    "icon": "fa-solid fa-swatchbook",
    "items": [
      "Shoot style guide",
      "Variant consistency",
      "Launch-ready rhythm"
    ]
  },
  {
    "title": "Inside Listing Optimisation",
    "body": "Photography, copy, A+ Content and testing in one engagement, so the detail page is rebuilt as a single argument.",
    "icon": "fa-solid fa-layer-group",
    "items": [
      "Images and copy together",
      "A+ and Store assets",
      "Testing plan included"
    ]
  }
];

const faqs = [
  {
    "q": "What are Amazon main image rules?",
    "a": "Generally the product alone on a pure white background, filling most of the frame, in focus, without text, logos, badges, props or watermarks — but details vary by category and Amazon updates them. We check current requirements for your products before shooting, every time."
  },
  {
    "q": "How many images does an Amazon listing need?",
    "a": "Enough to answer the real questions: usually a strong main image plus scale, contents, key benefits, lifestyle and detail. Filling every slot with near-duplicates helps nobody; a smaller set where each image has a job usually works harder."
  },
  {
    "q": "Do we ship products to you?",
    "a": "Typically yes, to the studio, with a clear list of units, variants and packaging needed — including retail packaging where contents shots require it. For large, fragile or installed products we plan location shoots instead."
  },
  {
    "q": "Can you work from our existing photography?",
    "a": "Often. We audit what you have, keep the strong frames, design infographics from them and shoot only the gaps. If supplier images are the problem, we will show you why beside competitors rather than simply asserting it."
  },
  {
    "q": "Do you design infographics and A+ Content too?",
    "a": "Yes. Infographics, comparison charts, A+ modules and Store assets are designed from the shoot, with claims checked against the product and type sized for phones. Enrolled brands get the most from this; we will flag eligibility honestly."
  },
  {
    "q": "Will new images increase conversion?",
    "a": "Better images remove known reasons shoppers do not buy or do return, which is the honest mechanism. We will not promise a percentage. Where traffic allows, we test main images properly so you learn from your shoppers, not our portfolio."
  },
  {
    "q": "Can you shoot video at the same time?",
    "a": "Yes, and it is usually the economical moment: demonstrations, unboxing and short ad cutdowns planned into the same session, styled consistently with the stills rather than bolted on months later."
  },
  {
    "q": "Who owns the images?",
    "a": "You do, for your commercial use, delivered as Amazon-ready files with masters archived and named sensibly. Model and location releases are handled as part of the shoot and explained before we start."
  }
];

/** Service + breadcrumb + FAQ structured data. No prices, ratings, partner status or review counts are claimed. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/amazon-product-photography/#service",
      name: "Amazon Product Photography Services",
      serviceType: "Amazon product photography and listing imagery",
      url: "https://dazzlecommerce.com/amazon-product-photography/",
      description: "Amazon product photography services built for the detail page: compliant main images, infographics, lifestyle and scale shots that answer buyer doubts.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Amazon Product Photography Services", item: "https://dazzlecommerce.com/amazon-product-photography/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function AmazonProductPhotographyPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero amphp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-camera">Amazon Product Photography</Pill>
              <h1>Amazon Product Photography Services That Sell the Detail Page</h1>
              <p className="lead">Main images that win the click within Amazon rules, and supporting images that answer size, use, contents and quality before a shopper has to ask — or return it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row amphp-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Plan a shoot</Link>
                <Link className="btn btn-outline" href="/amazon-listing-optimization/">Listing optimisation <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-creative-content-marketplace-listing-images.webp" alt="Amazon product photography set with listing images on a screen" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section amphp-page">
        <div className="container">
          <div className="amphp-intro-grid">
            <div>
              <Pill icon="fa-solid fa-camera-retro">Built For Amazon</Pill>
              <h2 className="amphp-intro-h2">A listing image set is an argument, not a gallery</h2>
              <p className="amphp-intro-p">On Amazon your images do the work a shop assistant would: stop the scroll, prove the size, show what is in the box, demonstrate the material and remove the doubt that becomes a return. Our Amazon product photography services start from that argument, not from a shot list copied from your website.</p>
              <p className="amphp-intro-p">The main image lives under Amazon rules — generally the product alone on a pure white background, filling the frame, without text, badges, props or creative interpretations that invite suppression. Categories and requirements vary, so we check the current rules for your products before the shoot, then make the compliant image as clickable as lighting, angle and styling honestly allow.</p>
              <p className="amphp-intro-p">Supporting images are where persuasion happens: scale in a real hand or room, infographics with readable claims, lifestyle in use, contents laid out, details at true magnification. Planned with <Link href="/amazon-listing-optimization/">listing optimisation</Link> and our wider <Link href="/ecommerce-product-photography/">eCommerce product photography</Link> team, one shoot can feed the detail page, A+ Content, Store and ads.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-creative-content-product-images.webp" alt="Product photographer styling an Amazon listing image in studio" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft amphp-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Amazon images lose sales quietly</h2>
          <p className="lead">Shoppers rarely complain about images. They click the competitor, or return the product the photo misdescribed.</p>
          <div className="amphp-grid">
            {problems.map((it) => (
              <article className="amphp-card amphp-iconbox-card" key={it.title}>
                <span className="amphp-icon-tile amphp-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section amphp-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Amazon product photography services</h2>
          <p className="lead">Six kinds of image, each with a job in the buying decision.</p>
          <div className="amphp-serv-grid">
            {services.map((it) => (
              <article className="amphp-card amphp-serv-card" key={it.title}>
                <Image className="amphp-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="amphp-serv-head">
                  <span className="amphp-icon-tile amphp-tile-blue amphp-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="amphp-serv-close">Images work hardest inside a rebuilt listing, so shoots are usually planned with <Link href="/amazon-listing-optimization/">Amazon listing optimisation</Link> and, for enrolled brands, <Link href="/amazon-brand-registry/">Brand Registry</Link> A+ Content.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft amphp-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a shoot runs</h2>
          <p className="lead">Questions first, camera second, compliance check before delivery.</p>
          <div className="amphp-process-grid">
            {processSteps.map((it) => (
              <article className="amphp-card amphp-step-card" key={it.num}>
                <span className="amphp-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section amphp-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What a complete image set includes</h2>
          <p className="lead">The assets a detail page, Store and ad account actually need.</p>
          <div className="amphp-scope-grid">
            {scopeGroups.map((g) => (
              <article className="amphp-card amphp-scope-card" key={g.title}>
                <div className="amphp-scope-head">
                  <span className="amphp-icon-tile amphp-tile-blue amphp-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft amphp-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why Amazon-specific photography matters</h2>
          <p className="lead">Beautiful is not enough when rules, thumbnails and returns decide the outcome.</p>
          <div className="amphp-why-grid">
            {whyUs.map((it) => (
              <article className="amphp-card amphp-iconbox-card" key={it.title}>
                <span className="amphp-icon-tile amphp-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section amphp-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>Image problems we are asked to solve</h2>
          <p className="lead">Three familiar listings and how we would reshoot them, without invented conversion claims.</p>
          <div className="amphp-proof-grid">
            {scenarios.map((c) => (
              <article className="amphp-card amphp-case-card" key={c.title}>
                <Image className="amphp-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="amphp-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="amphp-case-label">THE SITUATION</h6>
                <p className="amphp-case-problem">{c.situation}</p>
                <h6 className="amphp-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="amphp-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="amphp-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. Amazon image rules vary by category and change over time; current requirements are checked for your products before every shoot.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft amphp-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">A hero-ASIN reshoot, a catalog programme, or imagery inside listing work.</p>
          <div className="amphp-grid">
            {engagements.map((e) => (
              <article className="amphp-card amphp-iconbox-card" key={e.title}>
                <span className="amphp-icon-tile amphp-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="amphp-serv-close">Fees depend on ASINs, styling, models and locations, so we quote from a shot list rather than a per-image headline. <Link href="/contact/">Tell us about the products</Link> and we will scope the shoot.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section amphp-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Amazon product photography FAQs</h2>
          <p className="lead">Eight questions sellers ask about rules, shoots and what to send us.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="amphp-faq-guide">Rebuilding the whole detail page? See <Link href="/amazon-listing-optimization/">listing optimisation</Link>, <Link href="/ecommerce-product-photography/">eCommerce photography</Link> and <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue amphp-page amphp-cta">
        <div className="container">
          <h2>See your listing the way shoppers do</h2>
          <p className="lead">Book a strategy call and we will review your images beside competitors, reviews and return reasons — then propose a shot list where every frame has a job.</p>
          <div className="btn-row amphp-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
