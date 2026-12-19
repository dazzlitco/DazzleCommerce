"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { servicesLinks, industriesLinks } from "./nav";
import { Honeypot, submitForm, FORM_ERROR_MESSAGE } from "./submitForm";

const companyLinks = [
  { label: "About Us", href: "/about-us/" },
  { label: "How We Work", href: "/how-we-work/" },
  { label: "Technology Stack", href: "/our-technology-stack/" },
  { label: "Free eCommerce Audit", href: "/ecommerce-audit/" },
  { label: "Growth Assessment", href: "/ecommerce-growth-assessment/" },
  { label: "Book a Strategy Call", href: "/book-a-strategy-call/" },
  { label: "Request a Proposal", href: "/request-a-proposal/" },
  { label: "Resources", href: "/resources/" },
];

const resourcesLinks = [
  { label: "Insights", href: "/blog/" },
  { label: "Guides", href: "/guides/" },
  { label: "Comparisons", href: "/guides/comparisons/" },
  { label: "Checklists", href: "/resources/checklists/" },
  { label: "Templates", href: "/resources/templates/" },
  { label: "Glossary", href: "/resources/glossary/" },
  { label: "Statistics", href: "/resources/statistics/" },
  { label: "Tools & Calculators", href: "/tools/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Industries", href: "/industries/" },
  { label: "Locations We Serve", href: "/locations-we-serve/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Careers", href: "/careers/" },
  { label: "Testimonials", href: "/testimonials/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "Partners", href: "/partners/" },
  { label: "Contact", href: "/contact/" },
];

const footerLocationsLinks = [
  { label: "United States", href: "/ecommerce-agency-usa/" },
  { label: "United Kingdom", href: "/ecommerce-agency-uk/" },
  { label: "London", href: "/ecommerce-agency-london/" },
  { label: "Shopify Agency London", href: "/shopify-agency-london/" },
  { label: "Amazon Agency UK", href: "/amazon-agency-uk/" },
  { label: "Los Angeles", href: "/ecommerce-agency-los-angeles/" },
  { label: "New York", href: "/ecommerce-agency-new-york/" },
  { label: "Chicago", href: "/ecommerce-agency-chicago/" },
  { label: "Texas", href: "/ecommerce-agency-texas/" },
  { label: "Canada", href: "/ecommerce-agency-canada/" },
  { label: "Australia", href: "/ecommerce-agency-australia/" },
  { label: "India", href: "/ecommerce-agency-india/" },
  { label: "Europe", href: "/international-ecommerce-expansion/" },
  { label: "Dubai & UAE", href: "/ecommerce-agency-dubai/" },
  { label: "Shopify Agency Dubai", href: "/shopify-agency-dubai/" },
  { label: "Amazon Agency Dubai", href: "/amazon-agency-dubai/" },
  { label: "Middle East & North Africa", href: "/international-ecommerce-expansion/" },
  { label: "Asia Pacific", href: "/international-ecommerce-expansion/" },
  { label: "Southeast Asia", href: "/international-ecommerce-expansion/" },
  { label: "Latin America", href: "/international-ecommerce-expansion/" },
];

/* Specialist sub-service pages (SEMrush Phases 2 and 4). The 13 core services in
   servicesLinks drive the megamenu; these sit under them in the footer and
   on the /services/ hub rather than bloating the dropdown. */
const footerSpecialistLinks = [
  { label: "Shopify SEO Agency", href: "/shopify-seo-agency/" },
  { label: "Shopify Development Services", href: "/shopify-development-services/" },
  { label: "Shopify Plus Agency", href: "/shopify-plus-agency/" },
  { label: "Amazon SEO Services", href: "/amazon-seo-services/" },
  { label: "Amazon PPC Agency", href: "/amazon-ppc-agency/" },
  { label: "Amazon Listing Optimization", href: "/amazon-listing-optimization/" },
  { label: "Amazon Virtual Assistant", href: "/amazon-virtual-assistant/" },
  { label: "Google Shopping Agency", href: "/google-shopping-agency/" },
  { label: "Amazon Advertising Agency", href: "/amazon-advertising-agency/" },
  { label: "Amazon Account Management", href: "/amazon-account-management/" },
  { label: "Amazon Brand Registry", href: "/amazon-brand-registry/" },
  { label: "Amazon FBA Consulting", href: "/amazon-fba-consulting/" },
  { label: "Amazon DSP Agency", href: "/amazon-dsp-agency/" },
  { label: "Amazon Product Photography", href: "/amazon-product-photography/" },
  { label: "Shopify Web Design Agency", href: "/shopify-web-design-agency/" },
  { label: "Shopify Migration Services", href: "/shopify-migration-services/" },
  { label: "Magento to Shopify Migration", href: "/magento-to-shopify-migration/" },
  { label: "WooCommerce to Shopify Migration", href: "/woocommerce-to-shopify-migration/" },
  { label: "Shopify Marketing Agency", href: "/shopify-marketing-agency/" },
  { label: "Klaviyo Agency", href: "/klaviyo-agency/" },
  { label: "eCommerce Virtual Assistant", href: "/ecommerce-virtual-assistant/" },
  { label: "Marketplace SEO", href: "/marketplace-seo/" },
  { label: "Etsy SEO Services", href: "/etsy-seo-services/" },
  { label: "Walmart Marketplace SEO", href: "/walmart-marketplace-seo/" },
  { label: "eBay Listing Services", href: "/ebay-listing-services/" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Cookies Policy", href: "/cookies-policy/" },
  { label: "GDPR Compliance", href: "/gdpr-compliance/" },
  { label: "Affiliate Disclaimer", href: "/affiliate-disclaimer/" },
  { label: "Site Map", href: "/site-map/" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ ok: false, text: "Please enter a valid email address." });
      return;
    }
    setSubmitting(true);
    try {
      await submitForm("footer-newsletter", { email: email.trim() }, honeypot);
    } catch {
      setMessage({ ok: false, text: FORM_ERROR_MESSAGE });
      return;
    } finally {
      setSubmitting(false);
    }
    setMessage({ ok: true, text: `Thanks — ${email.trim()} is subscribed to The Margin Memo.` });
    setEmail("");
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link prefetch={false} href="/" aria-label="Dazzle Commerce — home">
              <Image src="/images/logo-footer.webp" alt="Dazzle Commerce" width={141} height={44} />
            </Link>
            <p className="footer-tagline">
              Scale. Optimize. Succeed.
            </p>
            <p>
              A full-service eCommerce management and marketing agency helping online brands
              and marketplace sellers grow revenue across Shopify, Amazon, WooCommerce, Walmart,
              TikTok Shop, eBay and Etsy.
            </p>
            <div className="social-row">
              <a href="https://www.linkedin.com/company/dazzlecommerce" target="_blank" rel="noreferrer">
                <span className="screen-reader-text">Linkedin-in</span>
                <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
              </a>
              <a href="https://www.facebook.com/dazzlecommerce" target="_blank" rel="noreferrer">
                <span className="screen-reader-text">Facebook</span>
                <i className="fa-brands fa-facebook-f" aria-hidden="true" />
              </a>
              <a href="https://x.com/dazzlecommerce" target="_blank" rel="noreferrer">
                <span className="screen-reader-text">X-twitter</span>
                <i className="fa-brands fa-x-twitter" aria-hidden="true" />
              </a>
              <a href="https://www.instagram.com/dazzlecommerce" target="_blank" rel="noreferrer">
                <span className="screen-reader-text">Instagram</span>
                <i className="fa-brands fa-instagram" aria-hidden="true" />
              </a>
              <a href="https://www.youtube.com/@dazzlecommerce" target="_blank" rel="noreferrer">
                <span className="screen-reader-text">Youtube</span>
                <i className="fa-brands fa-youtube" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="footer-company">
            <h2>Company</h2>
            <ul className="footer-company-list">
              {[...companyLinks, ...resourcesLinks].map((l) => (
                <li key={l.href + l.label}>
                  <Link prefetch={false} href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-cols">
          <div>
            <h2>Locations</h2>
            <ul>
              {footerLocationsLinks.map((l) => (
                <li key={l.href + l.label}>
                  <Link prefetch={false} href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link prefetch={false} href="/locations-we-serve/">All locations</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {servicesLinks.map((l) => (
                <li key={l.href}>
                  {/* Live footer shortens this one label to "Development & Tech";
                      the header mega-menu keeps the full "Development & Technology". */}
                  <Link prefetch={false} href={l.href}>
                    {l.label === "Development & Technology" ? "Development & Tech" : l.label}
                  </Link>
                </li>
              ))}
              {footerSpecialistLinks.map((l) => (
                <li key={l.href}>
                  <Link prefetch={false} href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link prefetch={false} href="/platforms/">Platforms We Support</Link>
              </li>
              <li>
                <Link prefetch={false} href="/services/">All Services</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Industries</h2>
            <ul>
              {industriesLinks.map((l) => (
                <li key={l.href}>
                  <Link prefetch={false} href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link prefetch={false} href="/industries/">All industries</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Platforms</h2>
            <ul className="footer-platforms-list">
              <li>
                <Link prefetch={false} href="/shopify-agency/">Shopify</Link>
              </li>
              <li>
                <Link prefetch={false} href="/woocommerce-agency/">WooCommerce</Link>
              </li>
              <li>
                <Link prefetch={false} href="/wix-agency/">Wix</Link>
              </li>
              <li>
                <Link prefetch={false} href="/squarespace-agency/">Squarespace</Link>
              </li>
              <li>
                <Link prefetch={false} href="/bigcommerce-agency/">BigCommerce</Link>
              </li>
              <li>
                <Link prefetch={false} href="/adobe-commerce-agency/">Adobe Commerce</Link>
              </li>
              <li>
                <Link prefetch={false} href="/prestashop-agency/">PrestaShop</Link>
              </li>
              <li>
                <Link prefetch={false} href="/opencart-agency/">OpenCart</Link>
              </li>
              <li>
                <Link prefetch={false} href="/ecwid-agency/">Ecwid</Link>
              </li>
              <li>
                <Link prefetch={false} href="/webflow-ecommerce-agency/">Webflow Ecommerce</Link>
              </li>
              <li>
                <Link prefetch={false} href="/salesforce-commerce-cloud-agency/">Salesforce Commerce Cloud</Link>
              </li>
              <li>
                <Link prefetch={false} href="/salla-agency/">Salla</Link>
              </li>
              <li>
                <Link prefetch={false} href="/zid-agency/">Zid</Link>
              </li>
              <li>
                <Link prefetch={false} href="/amazon-agency/">Amazon</Link>
              </li>
              <li>
                <Link prefetch={false} href="/walmart-marketplace-management/">Walmart</Link>
              </li>
              <li>
                <Link prefetch={false} href="/ebay-store-management/">eBay</Link>
              </li>
              <li>
                <Link prefetch={false} href="/etsy-shop-management/">Etsy</Link>
              </li>
              <li>
                <Link prefetch={false} href="/tiktok-shop-agency/">TikTok Shop</Link>
              </li>
              <li>
                <Link prefetch={false} href="/daraz-seller-management/">Daraz</Link>
              </li>
              <li>
                <Link prefetch={false} href="/shopee-seller-management/">Shopee</Link>
              </li>
              <li>
                <Link prefetch={false} href="/lazada-seller-management/">Lazada</Link>
              </li>
              <li>
                <Link prefetch={false} href="/noon-seller-management/">noon</Link>
              </li>
              <li>
                <Link prefetch={false} href="/jumia-seller-management/">Jumia</Link>
              </li>
              <li>
                <Link prefetch={false} href="/aliexpress-seller-management/">AliExpress</Link>
              </li>
              <li>
                <Link prefetch={false} href="/alibaba-b2b-agency/">Alibaba.com</Link>
              </li>
              <li>
                <Link prefetch={false} href="/1688-b2b-agency/">1688</Link>
              </li>
              <li>
                <Link prefetch={false} href="/made-in-china-b2b-agency/">Made-in-China</Link>
              </li>
              <li>
                <Link prefetch={false} href="/dhgate-b2b-agency/">DHgate</Link>
              </li>
              <li>
                <Link prefetch={false} href="/mercado-libre-seller-management/">Mercado Libre</Link>
              </li>
              <li>
                <Link prefetch={false} href="/temu-seller-management/">Temu</Link>
              </li>
              <li>
                <Link prefetch={false} href="/allegro-seller-management/">Allegro</Link>
              </li>
              <li>
                <Link prefetch={false} href="/bol-com-seller-management/">bol.com</Link>
              </li>
              <li>
                <Link prefetch={false} href="/zalando-seller-management/">Zalando</Link>
              </li>
              <li>
                <Link prefetch={false} href="/otto-seller-management/">OTTO</Link>
              </li>
              <li>
                <Link prefetch={false} href="/kaufland-seller-management/">Kaufland</Link>
              </li>
              <li>
                <Link prefetch={false} href="/trendyol-seller-management/">Trendyol</Link>
              </li>
              <li>
                <Link prefetch={false} href="/rakuten-seller-management/">Rakuten</Link>
              </li>
              <li>
                <Link prefetch={false} href="/coupang-seller-management/">Coupang</Link>
              </li>
              <li>
                <Link prefetch={false} href="/flipkart-seller-management/">Flipkart</Link>
              </li>
              <li>
                <Link prefetch={false} href="/tmall-global-seller-management/">Tmall Global</Link>
              </li>
              <li>
                <Link prefetch={false} href="/shein-seller-management/">Shein Marketplace</Link>
              </li>
              <li>
                <Link prefetch={false} href="/wayfair-seller-management/">Wayfair</Link>
              </li>
              <li>
                <Link prefetch={false} href="/cdiscount-seller-management/">Cdiscount</Link>
              </li>
              <li>
                <Link prefetch={false} href="/emag-seller-management/">eMAG</Link>
              </li>
              <li>
                <Link prefetch={false} href="/hepsiburada-seller-management/">Hepsiburada</Link>
              </li>
              <li>
                <Link prefetch={false} href="/vinted-seller-management/">Vinted</Link>
              </li>
              <li>
                <Link prefetch={false} href="/jd-worldwide-seller-management/">JD Worldwide</Link>
              </li>
              <li>
                <Link prefetch={false} href="/naver-shopping-seller-management/">Naver Shopping</Link>
              </li>
              <li>
                <Link prefetch={false} href="/meesho-seller-management/">Meesho</Link>
              </li>
              <li>
                <Link prefetch={false} href="/tokopedia-seller-management/">Tokopedia</Link>
              </li>
              <li>
                <Link prefetch={false} href="/takealot-seller-management/">Takealot</Link>
              </li>
              <li>
                <Link prefetch={false} href="/kaspi-seller-management/">Kaspi</Link>
              </li>
              <li>
                <Link prefetch={false} href="/magalu-seller-management/">Magalu</Link>
              </li>
              <li>
                <Link prefetch={false} href="/falabella-seller-management/">Falabella</Link>
              </li>
              <li>
                <Link prefetch={false} href="/myntra-seller-management/">Myntra</Link>
              </li>
              <li>
                <Link prefetch={false} href="/pinduoduo-seller-management/">Pinduoduo</Link>
              </li>
              <li>
                <Link prefetch={false} href="/douyin-seller-management/">Douyin</Link>
              </li>
              <li>
                <Link prefetch={false} href="/tiki-seller-management/">Tiki</Link>
              </li>
              <li>
                <Link prefetch={false} href="/kogan-seller-management/">Kogan</Link>
              </li>
              <li>
                <Link prefetch={false} href="/namshi-seller-management/">Namshi</Link>
              </li>
              <li>
                <Link prefetch={false} href="/alza-seller-management/">Alza</Link>
              </li>
              <li>
                <Link prefetch={false} href="/digitec-galaxus-seller-management/">Digitec Galaxus</Link>
              </li>
              <li>
                <Link prefetch={false} href="/asos-marketplace-seller-management/">ASOS Marketplace</Link>
              </li>
              <li>
                <Link prefetch={false} href="/about-you-seller-management/">About You</Link>
              </li>
              <li>
                <Link prefetch={false} href="/instagram-shopping-management/">Instagram Shopping</Link>
              </li>
              <li>
                <Link prefetch={false} href="/facebook-shops-management/">Facebook Shops</Link>
              </li>
              <li>
                <Link prefetch={false} href="/pinterest-shopping-management/">Pinterest Shopping</Link>
              </li>
              <li>
                <Link prefetch={false} href="/youtube-shopping-management/">YouTube Shopping</Link>
              </li>
              <li>
                <Link prefetch={false} href="/faire-wholesale-management/">Faire</Link>
              </li>
              <li>
                <Link prefetch={false} href="/ankorstore-wholesale-management/">Ankorstore</Link>
              </li>
              <li>
                <Link prefetch={false} href="/indiamart-b2b-agency/">IndiaMART</Link>
              </li>
              <li>
                <Link prefetch={false} href="/chewy-seller-management/">Chewy</Link>
              </li>
              <li>
                <Link prefetch={false} href="/mercari-seller-management/">Mercari</Link>
              </li>
              <li>
                <Link prefetch={false} href="/depop-seller-management/">Depop</Link>
              </li>
              <li>
                <Link prefetch={false} href="/gmarket-seller-management/">Gmarket</Link>
              </li>
              <li>
                <Link prefetch={false} href="/vtex-agency/">VTEX</Link>
              </li>
              <li>
                <Link prefetch={false} href="/poshmark-seller-management/">Poshmark</Link>
              </li>
              <li>
                <Link prefetch={false} href="/stockx-seller-management/">StockX</Link>
              </li>
              <li>
                <Link prefetch={false} href="/houzz-seller-management/">Houzz</Link>
              </li>
              <li>
                <Link prefetch={false} href="/instacart-seller-management/">Instacart</Link>
              </li>
              <li>
                <Link prefetch={false} href="/blinkit-seller-management/">Blinkit</Link>
              </li>
              <li>
                <Link prefetch={false} href="/global-sources-b2b-agency/">Global Sources</Link>
              </li>
              <li>
                <Link prefetch={false} href="/europages-b2b-agency/">Europages</Link>
              </li>
              <li>
                <Link prefetch={false} href="/shopware-agency/">Shopware</Link>
              </li>
              <li>
                <Link prefetch={false} href="/commercetools-agency/">commercetools</Link>
              </li>
              <li>
                <Link prefetch={false} href="/lightspeed-agency/">Lightspeed</Link>
              </li>
              <li>
                <Link prefetch={false} href="/carousell-seller-management/">Carousell</Link>
              </li>
              <li>
                <Link prefetch={false} href="/snapchat-shopping-management/">Snapchat Shopping</Link>
              </li>
              <li>
                <Link prefetch={false} href="/whatnot-seller-management/">Whatnot</Link>
              </li>
              <li>
                <Link prefetch={false} href="/goat-seller-management/">GOAT</Link>
              </li>
              <li>
                <Link prefetch={false} href="/zepto-seller-management/">Zepto</Link>
              </li>
              <li>
                <Link prefetch={false} href="/bigbasket-seller-management/">BigBasket</Link>
              </li>
              <li>
                <Link prefetch={false} href="/nykaa-seller-management/">Nykaa</Link>
              </li>
              <li>
                <Link prefetch={false} href="/ajio-seller-management/">Ajio</Link>
              </li>
              <li>
                <Link prefetch={false} href="/trade-me-seller-management/">Trade Me</Link>
              </li>
              <li>
                <Link prefetch={false} href="/manomano-seller-management/">ManoMano</Link>
              </li>
              <li>
                <Link prefetch={false} href="/mediamarkt-seller-management/">MediaMarkt</Link>
              </li>
              <li>
                <Link prefetch={false} href="/fnac-seller-management/">Fnac</Link>
              </li>
              <li>
                <Link prefetch={false} href="/talabat-seller-management/">Talabat</Link>
              </li>
              <li>
                <Link prefetch={false} href="/konga-seller-management/">Konga</Link>
              </li>
              <li>
                <Link prefetch={false} href="/doordash-seller-management/">DoorDash</Link>
              </li>
              <li>
                <Link prefetch={false} href="/grailed-seller-management/">Grailed</Link>
              </li>
              <li>
                <Link prefetch={false} href="/iherb-seller-management/">iHerb</Link>
              </li>
              <li>
                <Link prefetch={false} href="/blibli-seller-management/">Blibli</Link>
              </li>
              <li>
                <Link prefetch={false} href="/11street-seller-management/">11Street</Link>
              </li>
              <li>
                <Link prefetch={false} href="/yahoo-shopping-japan-management/">Yahoo Shopping Japan</Link>
              </li>
              <li>
                <Link prefetch={false} href="/tradeindia-b2b-agency/">TradeIndia</Link>
              </li>
              <li>
                <Link prefetch={false} href="/coolblue-seller-management/">Coolblue</Link>
              </li>
              <li>
                <Link prefetch={false} href="/la-redoute-seller-management/">La Redoute</Link>
              </li>
              <li>
                <Link prefetch={false} href="/leroy-merlin-seller-management/">Leroy Merlin</Link>
              </li>
              <li>
                <Link prefetch={false} href="/decathlon-marketplace-management/">Decathlon Marketplace</Link>
              </li>
              <li>
                <Link prefetch={false} href="/argos-seller-management/">Argos</Link>
              </li>
              <li>
                <Link prefetch={false} href="/target-plus-seller-management/">Target Plus</Link>
              </li>
              <li>
                <Link prefetch={false} href="/taobao-seller-management/">Taobao</Link>
              </li>
              <li>
                <Link prefetch={false} href="/americanas-seller-management/">Americanas</Link>
              </li>
              <li>
                <Link prefetch={false} href="/linio-seller-management/">Linio</Link>
              </li>
              <li>
                <Link prefetch={false} href="/dafiti-seller-management/">Dafiti</Link>
              </li>
              <li>
                <Link prefetch={false} href="/n11-seller-management/">n11</Link>
              </li>
              <li>
                <Link prefetch={false} href="/el-corte-ingles-seller-management/">El Corte Inglés</Link>
              </li>
              <li>
                <Link prefetch={false} href="/worten-seller-management/">Worten</Link>
              </li>
              <li>
                <Link prefetch={false} href="/swiggy-instamart-seller-management/">Swiggy Instamart</Link>
              </li>
              <li>
                <Link prefetch={false} href="/mudah-seller-management/">Mudah</Link>
              </li>
              <li>
                <Link prefetch={false} href="/sharaf-dg-seller-management/">Sharaf DG</Link>
              </li>
              <li>
                <Link prefetch={false} href="/ounass-seller-management/">Ounass</Link>
              </li>
              <li>
                <Link prefetch={false} href="/carrefour-marketplace-management/">Carrefour Marketplace</Link>
              </li>
              <li>
                <Link prefetch={false} href="/xiaohongshu-seller-management/">Xiaohongshu (RED)</Link>
              </li>
              <li>
                <Link prefetch={false} href="/kuaishou-seller-management/">Kuaishou</Link>
              </li>
              <li>
                <Link prefetch={false} href="/wechat-mini-programs-management/">WeChat Mini Programs</Link>
              </li>
              <li>
                <Link prefetch={false} href="/ec21-b2b-agency/">EC21</Link>
              </li>
              <li>
                <Link prefetch={false} href="/wehkamp-seller-management/">Wehkamp</Link>
              </li>
              <li>
                <Link prefetch={false} href="/kilimall-seller-management/">Kilimall</Link>
              </li>
              <li>
                <Link prefetch={false} href="/zando-seller-management/">Zando</Link>
              </li>
              <li>
                <Link prefetch={false} href="/currys-seller-management/">Currys</Link>
              </li>
              <li>
                <Link prefetch={false} href="/john-lewis-seller-management/">John Lewis</Link>
              </li>
              <li>
                <Link prefetch={false} href="/next-seller-management/">Next</Link>
              </li>
              <li>
                <Link prefetch={false} href="/boots-seller-management/">Boots</Link>
              </li>
              <li>
                <Link prefetch={false} href="/hornbach-seller-management/">Hornbach</Link>
              </li>
              <li>
                <Link prefetch={false} href="/castorama-seller-management/">Castorama</Link>
              </li>
              <li>
                <Link prefetch={false} href="/medusa-agency/">Medusa</Link>
              </li>
              <li>
                <Link prefetch={false} href="/saleor-agency/">Saleor</Link>
              </li>
              <li>
                <Link prefetch={false} href="/vendure-agency/">Vendure</Link>
              </li>
              <li>
                <Link prefetch={false} href="/swell-agency/">Swell</Link>
              </li>
              <li>
                <Link prefetch={false} href="/elastic-path-agency/">Elastic Path</Link>
              </li>
              <li>
                <Link prefetch={false} href="/spryker-agency/">Spryker</Link>
              </li>
              <li>
                <Link prefetch={false} href="/sap-commerce-agency/">SAP Commerce</Link>
              </li>
              <li>
                <Link prefetch={false} href="/orocommerce-agency/">OroCommerce</Link>
              </li>
              <li>
                <Link prefetch={false} href="/duda-agency/">Duda</Link>
              </li>
              <li>
                <Link prefetch={false} href="/shift4shop-agency/">Shift4Shop</Link>
              </li>
              <li>
                <Link prefetch={false} href="/volusion-agency/">Volusion</Link>
              </li>
              <li>
                <Link prefetch={false} href="/big-cartel-agency/">Big Cartel</Link>
              </li>
              <li>
                <Link prefetch={false} href="/gumroad-agency/">Gumroad</Link>
              </li>
              <li>
                <Link prefetch={false} href="/square-online-agency/">Square Online</Link>
              </li>
              <li>
                <Link prefetch={false} href="/kajabi-agency/">Kajabi</Link>
              </li>
              <li>
                <Link prefetch={false} href="/teachable-agency/">Teachable</Link>
              </li>
              <li>
                <Link prefetch={false} href="/podia-agency/">Podia</Link>
              </li>
              <li>
                <Link prefetch={false} href="/samcart-agency/">SamCart</Link>
              </li>
              <li>
                <Link prefetch={false} href="/thrivecart-agency/">ThriveCart</Link>
              </li>
              <li>
                <Link prefetch={false} href="/clickfunnels-agency/">ClickFunnels</Link>
              </li>
              <li>
                <Link prefetch={false} href="/gohighlevel-agency/">GoHighLevel</Link>
              </li>
              <li>
                <Link prefetch={false} href="/weebly-agency/">Weebly</Link>
              </li>
              <li>
                <Link prefetch={false} href="/jimdo-agency/">Jimdo</Link>
              </li>
              <li>
                <Link prefetch={false} href="/framer-agency/">Framer</Link>
              </li>
              <li>
                <Link prefetch={false} href="/commerce-layer-agency/">Commerce Layer</Link>
              </li>
              <li>
                <Link prefetch={false} href="/fabric-agency/">Fabric</Link>
              </li>
              <li>
                <Link prefetch={false} href="/kibo-agency/">Kibo</Link>
              </li>
              <li>
                <Link prefetch={false} href="/bloomreach-agency/">Bloomreach</Link>
              </li>
              <li>
                <Link prefetch={false} href="/sylius-agency/">Sylius</Link>
              </li>
              <li>
                <Link prefetch={false} href="/spree-agency/">Spree</Link>
              </li>
              <li>
                <Link prefetch={false} href="/bagisto-agency/">Bagisto</Link>
              </li>
              <li>
                <Link prefetch={false} href="/cs-cart-agency/">CS-Cart</Link>
              </li>
              <li>
                <Link prefetch={false} href="/x-cart-agency/">X-Cart</Link>
              </li>
              <li>
                <Link prefetch={false} href="/drupal-commerce-agency/">Drupal Commerce</Link>
              </li>
              <li>
                <Link prefetch={false} href="/microsoft-dynamics-commerce-agency/">Microsoft Dynamics Commerce</Link>
              </li>
              <li>
                <Link prefetch={false} href="/oracle-commerce-agency/">Oracle Commerce</Link>
              </li>
              <li>
                <Link prefetch={false} href="/hcl-commerce-agency/">HCL Commerce</Link>
              </li>
              <li>
                <Link prefetch={false} href="/wildberries-seller-management/">Wildberries</Link>
              </li>
              <li>
                <Link prefetch={false} href="/ozon-seller-management/">Ozon</Link>
              </li>
              <li>
                <Link prefetch={false} href="/yandex-market-seller-management/">Yandex Market</Link>
              </li>
              <li>
                <Link prefetch={false} href="/megamarket-seller-management/">MegaMarket</Link>
              </li>
              <li>
                <Link prefetch={false} href="/lamoda-seller-management/">Lamoda</Link>
              </li>
              <li>
                <Link prefetch={false} href="/avito-seller-management/">Avito</Link>
              </li>
              <li>
                <Link prefetch={false} href="/vk-market-seller-management/">VK Market</Link>
              </li>
              <li>
                <Link prefetch={false} href="/mvideo-seller-management/">M.Video</Link>
              </li>
              <li>
                <Link prefetch={false} href="/citilink-seller-management/">Citilink</Link>
              </li>
              <li>
                <Link prefetch={false} href="/dns-shop-seller-management/">DNS Shop</Link>
              </li>
              <li>
                <Link prefetch={false} href="/rozetka-seller-management/">Rozetka</Link>
              </li>
              <li>
                <Link prefetch={false} href="/prom-ua-seller-management/">Prom.ua</Link>
              </li>
              <li>
                <Link prefetch={false} href="/uzum-market-seller-management/">Uzum Market</Link>
              </li>
              <li>
                <Link prefetch={false} href="/satu-kz-seller-management/">Satu.kz</Link>
              </li>
              <li>
                <Link prefetch={false} href="/facebook-marketplace-seller-management/">Facebook Marketplace</Link>
              </li>
              <li>
                <Link prefetch={false} href="/craigslist-seller-management/">Craigslist</Link>
              </li>
              <li>
                <Link prefetch={false} href="/kijiji-seller-management/">Kijiji</Link>
              </li>
              <li>
                <Link prefetch={false} href="/leboncoin-seller-management/">Leboncoin</Link>
              </li>
              <li>
                <Link prefetch={false} href="/olx-seller-management/">OLX</Link>
              </li>
              <li>
                <Link prefetch={false} href="/gumtree-seller-management/">Gumtree</Link>
              </li>
              <li>
                <Link prefetch={false} href="/jiji-seller-management/">Jiji</Link>
              </li>
              <li>
                <Link prefetch={false} href="/sahibinden-seller-management/">Sahibinden</Link>
              </li>
              <li>
                <Link prefetch={false} href="/wallapop-seller-management/">Wallapop</Link>
              </li>
              <li>
                <Link prefetch={false} href="/xianyu-seller-management/">Xianyu</Link>
              </li>
              <li>
                <Link prefetch={false} href="/karrot-seller-management/">Karrot</Link>
              </li>
              <li>
                <Link prefetch={false} href="/dubizzle-seller-management/">Dubizzle</Link>
              </li>
              <li>
                <Link prefetch={false} href="/bikroy-seller-management/">Bikroy</Link>
              </li>
              <li>
                <Link prefetch={false} href="/haraj-seller-management/">Haraj</Link>
              </li>
              <li>
                <Link prefetch={false} href="/bob-shop-seller-management/">Bob Shop</Link>
              </li>
              <li>
                <Link prefetch={false} href="/catawiki-seller-management/">Catawiki</Link>
              </li>
              <li>
                <Link prefetch={false} href="/offerup-seller-management/">OfferUp</Link>
              </li>
              <li>
                <Link prefetch={false} href="/farfetch-seller-management/">Farfetch</Link>
              </li>
              <li>
                <Link prefetch={false} href="/mytheresa-seller-management/">Mytheresa</Link>
              </li>
              <li>
                <Link prefetch={false} href="/ssense-seller-management/">SSENSE</Link>
              </li>
              <li>
                <Link prefetch={false} href="/vestiaire-collective-seller-management/">Vestiaire Collective</Link>
              </li>
              <li>
                <Link prefetch={false} href="/the-realreal-seller-management/">The RealReal</Link>
              </li>
              <li>
                <Link prefetch={false} href="/thredup-seller-management/">ThredUp</Link>
              </li>
              <li>
                <Link prefetch={false} href="/reverb-seller-management/">Reverb</Link>
              </li>
              <li>
                <Link prefetch={false} href="/discogs-seller-management/">Discogs</Link>
              </li>
              <li>
                <Link prefetch={false} href="/abebooks-seller-management/">AbeBooks</Link>
              </li>
              <li>
                <Link prefetch={false} href="/1stdibs-seller-management/">1stDibs</Link>
              </li>
              <li>
                <Link prefetch={false} href="/chairish-seller-management/">Chairish</Link>
              </li>
              <li>
                <Link prefetch={false} href="/artsy-seller-management/">Artsy</Link>
              </li>
              <li>
                <Link prefetch={false} href="/redbubble-seller-management/">Redbubble</Link>
              </li>
              <li>
                <Link prefetch={false} href="/society6-seller-management/">Society6</Link>
              </li>
              <li>
                <Link prefetch={false} href="/zazzle-seller-management/">Zazzle</Link>
              </li>
              <li>
                <Link prefetch={false} href="/creative-market-seller-management/">Creative Market</Link>
              </li>
              <li>
                <Link prefetch={false} href="/envato-market-seller-management/">Envato Market</Link>
              </li>
              <li>
                <Link prefetch={false} href="/thomasnet-b2b-agency/">Thomasnet</Link>
              </li>
              <li>
                <Link prefetch={false} href="/tradewheel-b2b-agency/">TradeWheel</Link>
              </li>
              <li>
                <Link prefetch={false} href="/exporthub-b2b-agency/">ExportHub</Link>
              </li>
              <li>
                <Link prefetch={false} href="/go4worldbusiness-b2b-agency/">Go4WorldBusiness</Link>
              </li>
              <li>
                <Link prefetch={false} href="/wlw-b2b-agency/">wlw</Link>
              </li>
              <li>
                <Link prefetch={false} href="/kompass-b2b-agency/">Kompass</Link>
              </li>
              <li>
                <Link prefetch={false} href="/xometry-b2b-agency/">Xometry</Link>
              </li>
              <li>
                <Link prefetch={false} href="/qogita-b2b-agency/">Qogita</Link>
              </li>
              <li>
                <Link prefetch={false} href="/rangeme-b2b-agency/">RangeMe</Link>
              </li>
              <li>
                <Link prefetch={false} href="/digikala-seller-management/">Digikala</Link>
              </li>
              <li>
                <Link prefetch={false} href="/hktvmall-seller-management/">HKTVmall</Link>
              </li>
              <li>
                <Link prefetch={false} href="/pchome-seller-management/">PChome</Link>
              </li>
              <li>
                <Link prefetch={false} href="/momo-seller-management/">Momo</Link>
              </li>
              <li>
                <Link prefetch={false} href="/zozotown-seller-management/">ZOZOTOWN</Link>
              </li>
              <li>
                <Link prefetch={false} href="/musinsa-seller-management/">Musinsa</Link>
              </li>
              <li>
                <Link prefetch={false} href="/ssg-seller-management/">SSG.com</Link>
              </li>
              <li>
                <Link prefetch={false} href="/lotteon-seller-management/">LotteON</Link>
              </li>
              <li>
                <Link prefetch={false} href="/snapdeal-seller-management/">Snapdeal</Link>
              </li>
              <li>
                <Link prefetch={false} href="/tata-cliq-seller-management/">Tata CLiQ</Link>
              </li>
              <li>
                <Link prefetch={false} href="/firstcry-seller-management/">FirstCry</Link>
              </li>
              <li>
                <Link prefetch={false} href="/pepperfry-seller-management/">Pepperfry</Link>
              </li>
              <li>
                <Link prefetch={false} href="/vipshop-seller-management/">Vipshop</Link>
              </li>
              <li>
                <Link prefetch={false} href="/suning-seller-management/">Suning</Link>
              </li>
              <li>
                <Link prefetch={false} href="/fruugo-seller-management/">Fruugo</Link>
              </li>
              <li>
                <Link prefetch={false} href="/onbuy-seller-management/">OnBuy</Link>
              </li>
              <li>
                <Link prefetch={false} href="/debenhams-seller-management/">Debenhams</Link>
              </li>
              <li>
                <Link prefetch={false} href="/bandq-seller-management/">B&amp;Q</Link>
              </li>
              <li>
                <Link prefetch={false} href="/superdrug-seller-management/">Superdrug</Link>
              </li>
              <li>
                <Link prefetch={false} href="/check24-seller-management/">Check24</Link>
              </li>
              <li>
                <Link prefetch={false} href="/conrad-seller-management/">Conrad</Link>
              </li>
              <li>
                <Link prefetch={false} href="/breuninger-seller-management/">Breuninger</Link>
              </li>
              <li>
                <Link prefetch={false} href="/auchan-seller-management/">Auchan</Link>
              </li>
              <li>
                <Link prefetch={false} href="/boulanger-seller-management/">Boulanger</Link>
              </li>
              <li>
                <Link prefetch={false} href="/darty-seller-management/">Darty</Link>
                <Link prefetch={false} href="/spartoo-seller-management/">Spartoo</Link>
                <Link prefetch={false} href="/pccomponentes-seller-management/">PcComponentes</Link>
                <Link prefetch={false} href="/cdon-seller-management/">CDON</Link>
                <Link prefetch={false} href="/boozt-seller-management/">Boozt</Link>
                <Link prefetch={false} href="/empik-seller-management/">Empik</Link>
                <Link prefetch={false} href="/x-kom-seller-management/">x-kom</Link>
                <Link prefetch={false} href="/skroutz-seller-management/">Skroutz</Link>
                <Link prefetch={false} href="/kroger-seller-management/">Kroger Marketplace</Link>
                <Link prefetch={false} href="/best-buy-seller-management/">Best Buy Marketplace</Link>
                <Link prefetch={false} href="/lowes-seller-management/">Lowe's Marketplace</Link>
                <Link prefetch={false} href="/macys-seller-management/">Macy's Marketplace</Link>
                <Link prefetch={false} href="/newegg-seller-management/">Newegg</Link>
                <Link prefetch={false} href="/casas-bahia-seller-management/">Casas Bahia</Link>
                <Link prefetch={false} href="/submarino-seller-management/">Submarino</Link>
                <Link prefetch={false} href="/ripley-seller-management/">Ripley</Link>
                <Link prefetch={false} href="/sodimac-seller-management/">Sodimac</Link>
                <Link prefetch={false} href="/liverpool-seller-management/">Liverpool</Link>
                <Link prefetch={false} href="/coppel-seller-management/">Coppel</Link>
                <Link prefetch={false} href="/elektra-seller-management/">Elektra</Link>
                <Link prefetch={false} href="/superbalist-seller-management/">Superbalist</Link>
                <Link prefetch={false} href="/makro-seller-management/">Makro</Link>
                <Link prefetch={false} href="/mumzworld-seller-management/">Mumzworld</Link>
                <Link prefetch={false} href="/6thstreet-seller-management/">AIVI (6thStreet)</Link>
                <Link prefetch={false} href="/tradeling-seller-management/">Tradeling</Link>
                <Link prefetch={false} href="/google-merchant-center-management/">Google Merchant Center</Link>
                <Link prefetch={false} href="/tiendanube-agency/">Tiendanube / Nuvemshop</Link>
                <Link prefetch={false} href="/tesco-seller-management/">Tesco Marketplace</Link>
                <Link prefetch={false} href="/nordstrom-seller-management/">Nordstrom</Link>
                <Link prefetch={false} href="/ulta-seller-management/">Ulta</Link>
                <Link prefetch={false} href="/kohls-seller-management/">Kohl's</Link>
                <Link prefetch={false} href="/michaels-seller-management/">Michaels</Link>
                <Link prefetch={false} href="/groupon-seller-management/">Groupon</Link>
                <Link prefetch={false} href="/wish-seller-management/">Wish</Link>
                <Link prefetch={false} href="/back-market-seller-management/">Back Market</Link>
                <Link prefetch={false} href="/heureka-seller-management/">Heureka</Link>
                <Link prefetch={false} href="/kleinanzeigen-seller-management/">Kleinanzeigen</Link>
                <Link prefetch={false} href="/marktplaats-seller-management/">Marktplaats</Link>
                <Link prefetch={false} href="/chrono24-seller-management/">Chrono24</Link>
                <Link prefetch={false} href="/douglas-seller-management/">Douglas</Link>
                <Link prefetch={false} href="/qoo10-seller-management/">Qoo10 Japan</Link>
                <Link prefetch={false} href="/dewu-poizon-seller-management/">Dewu / POIZON</Link>
                <Link prefetch={false} href="/auction-korea-seller-management/">Auction.co.kr</Link>
                <Link prefetch={false} href="/ably-seller-management/">Ably</Link>
                <Link prefetch={false} href="/cafe24-agency/">Cafe24</Link>
                <Link prefetch={false} href="/shopline-agency/">SHOPLINE</Link>
                <Link prefetch={false} href="/ondc-seller-management/">ONDC</Link>
                <Link prefetch={false} href="/jiomart-seller-management/">JioMart</Link>
                <Link prefetch={false} href="/woolworths-marketplus-seller-management/">Woolworths MarketPlus</Link>
                <Link prefetch={false} href="/bunnings-seller-management/">Bunnings</Link>
                <Link prefetch={false} href="/netshoes-seller-management/">Netshoes</Link>
                <Link prefetch={false} href="/madeiramadeira-seller-management/">MadeiraMadeira</Link>
                <Link prefetch={false} href="/ciceksepeti-seller-management/">ÇiçekSepeti</Link>
                <Link prefetch={false} href="/pazarama-seller-management/">Pazarama</Link>
                <Link prefetch={false} href="/opensooq-seller-management/">OpenSooq</Link>
                <Link prefetch={false} href="/dangdang-seller-management/">Dangdang</Link>
                <Link prefetch={false} href="/zhuanzhuan-seller-management/">Zhuanzhuan</Link>
                <Link prefetch={false} href="/rakuma-seller-management/">Rakuten Rakuma</Link>
                <Link prefetch={false} href="/yahoo-fleamarket-japan-seller-management/">Yahoo! Fleamarket Japan</Link>
                <Link prefetch={false} href="/yahoo-auctions-japan-seller-management/">Yahoo! Auctions Japan</Link>
                <Link prefetch={false} href="/minne-seller-management/">minne</Link>
                <Link prefetch={false} href="/creema-seller-management/">Creema</Link>
                <Link prefetch={false} href="/buyma-seller-management/">BUYMA</Link>
                <Link prefetch={false} href="/snkrdunk-seller-management/">SNKRDUNK</Link>
                <Link prefetch={false} href="/youzan-agency/">Youzan</Link>
                <Link prefetch={false} href="/weimob-agency/">Weimob</Link>
                <Link prefetch={false} href="/shoplazza-agency/">SHOPLAZZA</Link>
                <Link prefetch={false} href="/base-japan-agency/">BASE Japan</Link>
                <Link prefetch={false} href="/zigzag-seller-management/">Zigzag</Link>
                <Link prefetch={false} href="/ohouse-seller-management/">Ohouse</Link>
                <Link prefetch={false} href="/bunjang-seller-management/">Bunjang</Link>
                <Link prefetch={false} href="/kream-seller-management/">KREAM</Link>
                <Link prefetch={false} href="/idus-seller-management/">idus</Link>
                <Link prefetch={false} href="/kurly-seller-management/">Kurly</Link>
                <Link prefetch={false} href="/pinkoi-seller-management/">Pinkoi</Link>
                <Link prefetch={false} href="/ruten-seller-management/">Ruten</Link>
                <Link prefetch={false} href="/zalora-seller-management/">Zalora</Link>
                <Link prefetch={false} href="/cho-tot-seller-management/">Cho Tot</Link>
                <Link prefetch={false} href="/kaidee-seller-management/">Kaidee</Link>
                <Link prefetch={false} href="/ikman-seller-management/">ikman</Link>
                <Link prefetch={false} href="/hamrobazar-seller-management/">Hamrobazar</Link>
                <Link prefetch={false} href="/pickaboo-seller-management/">Pickaboo</Link>
                <Link prefetch={false} href="/udaan-b2b-agency/">Udaan</Link>
                <Link prefetch={false} href="/moglix-b2b-agency/">Moglix</Link>
                <Link prefetch={false} href="/gem-india-b2b-agency/">GeM India</Link>
                <Link prefetch={false} href="/stores-japan-agency/">STORES.jp</Link>
                <Link prefetch={false} href="/makeshop-agency/">MakeShop</Link>
                <Link prefetch={false} href="/dukaan-agency/">Dukaan</Link>
                <Link prefetch={false} href="/kmart-australia-seller-management/">Kmart Australia</Link>
                <Link prefetch={false} href="/myer-seller-management/">Myer</Link>
                <Link prefetch={false} href="/the-iconic-seller-management/">THE ICONIC</Link>
                <Link prefetch={false} href="/mighty-ape-seller-management/">Mighty Ape</Link>
                <Link prefetch={false} href="/the-warehouse-nz-seller-management/">The Warehouse NZ</Link>
                <Link prefetch={false} href="/the-range-seller-management/">The Range</Link>
                <Link prefetch={false} href="/mountain-warehouse-seller-management/">Mountain Warehouse</Link>
                <Link prefetch={false} href="/halfords-seller-management/">Halfords</Link>
                <Link prefetch={false} href="/not-on-the-high-street-seller-management/">Not On The High Street</Link>
                <Link prefetch={false} href="/wolf-and-badger-seller-management/">Wolf &amp; Badger</Link>
                <Link prefetch={false} href="/secret-sales-seller-management/">Secret Sales</Link>
                <Link prefetch={false} href="/brandalley-seller-management/">BrandAlley</Link>
                <Link prefetch={false} href="/folksy-seller-management/">Folksy</Link>
                <Link prefetch={false} href="/harvey-nichols-seller-management/">Harvey Nichols</Link>
                <Link prefetch={false} href="/galeria-seller-management/">GALERIA</Link>
                <Link prefetch={false} href="/obi-seller-management/">OBI</Link>
                <Link prefetch={false} href="/bauhaus-seller-management/">BAUHAUS</Link>
                <Link prefetch={false} href="/home24-seller-management/">home24</Link>
                <Link prefetch={false} href="/xxxlutz-seller-management/">XXXLutz</Link>
                <Link prefetch={false} href="/limango-seller-management/">limango</Link>
                <Link prefetch={false} href="/bestsecret-seller-management/">BestSecret</Link>
                <Link prefetch={false} href="/redcare-seller-management/">Redcare Pharmacy</Link>
                <Link prefetch={false} href="/fressnapf-seller-management/">Fressnapf</Link>
                <Link prefetch={false} href="/zooplus-seller-management/">zooplus</Link>
                <Link prefetch={false} href="/autodoc-seller-management/">AUTODOC</Link>
                <Link prefetch={false} href="/refurbed-seller-management/">refurbed</Link>
                <Link prefetch={false} href="/manor-seller-management/">Manor</Link>
                <Link prefetch={false} href="/ricardo-ch-seller-management/">ricardo.ch</Link>
                <Link prefetch={false} href="/willhaben-seller-management/">willhaben</Link>
                <Link prefetch={false} href="/shpock-seller-management/">Shpock</Link>
                <Link prefetch={false} href="/veepee-seller-management/">Veepee</Link>
                <Link prefetch={false} href="/showroomprive-seller-management/">Showroomprivé</Link>
                <Link prefetch={false} href="/galeries-lafayette-seller-management/">Galeries Lafayette</Link>
                <Link prefetch={false} href="/printemps-seller-management/">Printemps</Link>
                <Link prefetch={false} href="/maisons-du-monde-seller-management/">Maisons du Monde</Link>
                <Link prefetch={false} href="/cultura-seller-management/">Cultura</Link>
                <Link prefetch={false} href="/alltricks-seller-management/">Alltricks</Link>
                <Link prefetch={false} href="/conforama-seller-management/">Conforama</Link>
                <Link prefetch={false} href="/e-leclerc-seller-management/">E.Leclerc</Link>
                <Link prefetch={false} href="/bricomarche-seller-management/">Bricomarché</Link>
                <Link prefetch={false} href="/tradera-seller-management/">Tradera</Link>
                <Link prefetch={false} href="/blocket-seller-management/">Blocket</Link>
                <Link prefetch={false} href="/finn-no-seller-management/">FINN.no</Link>
                <Link prefetch={false} href="/dba-dk-seller-management/">DBA</Link>
                <Link prefetch={false} href="/tori-seller-management/">Tori</Link>
                <Link prefetch={false} href="/fyndiq-seller-management/">Fyndiq</Link>
                <Link prefetch={false} href="/modivo-seller-management/">MODIVO</Link>
                <Link prefetch={false} href="/erli-seller-management/">Erli</Link>
                <Link prefetch={false} href="/cel-ro-seller-management/">CEL.ro</Link>
                <Link prefetch={false} href="/altex-seller-management/">Altex</Link>
                <Link prefetch={false} href="/subito-seller-management/">Subito</Link>
                <Link prefetch={false} href="/eprice-seller-management/">ePRICE</Link>
                <Link prefetch={false} href="/privalia-seller-management/">Privalia</Link>
                <Link prefetch={false} href="/bloomingdales-seller-management/">Bloomingdale's</Link>
                <Link prefetch={false} href="/jcpenney-seller-management/">JCPenney</Link>
                <Link prefetch={false} href="/uo-mrkt-seller-management/">UO MRKT</Link>
                <Link prefetch={false} href="/belk-seller-management/">Belk</Link>
                <Link prefetch={false} href="/bed-bath-and-beyond-seller-management/">Bed Bath &amp; Beyond</Link>
                <Link prefetch={false} href="/joom-seller-management/">Joom</Link>
                <Link prefetch={false} href="/microsoft-merchant-center-management/">Microsoft Merchant Center</Link>
                <Link prefetch={false} href="/aptdeco-seller-management/">AptDeco</Link>
                <Link prefetch={false} href="/varagesale-seller-management/">VarageSale</Link>
                <Link prefetch={false} href="/swappa-seller-management/">Swappa</Link>
                <Link prefetch={false} href="/tcgplayer-seller-management/">TCGplayer</Link>
                <Link prefetch={false} href="/fanatics-live-seller-management/">Fanatics Live</Link>
                <Link prefetch={false} href="/palmstreet-seller-management/">Palmstreet</Link>
                <Link prefetch={false} href="/commentsold-seller-management/">CommentSold</Link>
                <Link prefetch={false} href="/enjoei-seller-management/">Enjoei</Link>
                <Link prefetch={false} href="/kabum-seller-management/">KaBuM!</Link>
                <Link prefetch={false} href="/claroshop-seller-management/">Claroshop</Link>
                <Link prefetch={false} href="/paris-cl-seller-management/">Paris.cl</Link>
                <Link prefetch={false} href="/exito-seller-management/">Éxito</Link>
                <Link prefetch={false} href="/ifood-seller-management/">iFood</Link>
                <Link prefetch={false} href="/rappi-seller-management/">Rappi</Link>
                <Link prefetch={false} href="/best-buy-canada-seller-management/">Best Buy Canada</Link>
                <Link prefetch={false} href="/fashiongo-b2b-agency/">FashionGo</Link>
                <Link prefetch={false} href="/joor-b2b-agency/">JOOR</Link>
                <Link prefetch={false} href="/nuorder-b2b-agency/">NuORDER</Link>
                <Link prefetch={false} href="/mable-b2b-agency/">Mable</Link>
                <Link prefetch={false} href="/airgoods-b2b-agency/">Airgoods</Link>
                <Link prefetch={false} href="/complex-shop-seller-management/">Complex Shop</Link>
                <Link prefetch={false} href="/spreadshop-seller-management/">Spreadshop</Link>
                <Link prefetch={false} href="/teepublic-seller-management/">TeePublic</Link>
                <Link prefetch={false} href="/steam-seller-management/">Steam</Link>
                <Link prefetch={false} href="/epic-games-store-seller-management/">Epic Games Store</Link>
                <Link prefetch={false} href="/itch-io-seller-management/">itch.io</Link>
                <Link prefetch={false} href="/roblox-seller-management/">Roblox</Link>
                <Link prefetch={false} href="/minecraft-marketplace-seller-management/">Minecraft Marketplace</Link>
                <Link prefetch={false} href="/fab-seller-management/">Fab</Link>
                <Link prefetch={false} href="/unity-asset-store-seller-management/">Unity Asset Store</Link>
                <Link prefetch={false} href="/cgtrader-seller-management/">CGTrader</Link>
                <Link prefetch={false} href="/turbosquid-seller-management/">TurboSquid</Link>
                <Link prefetch={false} href="/superhive-seller-management/">Superhive</Link>
                <Link prefetch={false} href="/pttavm-seller-management/">PttAVM</Link>
                <Link prefetch={false} href="/dolap-seller-management/">Dolap</Link>
                <Link prefetch={false} href="/payhip-agency/">Payhip</Link>
                <Link prefetch={false} href="/sellfy-agency/">Sellfy</Link>
                <Link prefetch={false} href="/fourthwall-agency/">Fourthwall</Link>
                <Link prefetch={false} href="/ko-fi-agency/">Ko-fi</Link>
                <Link prefetch={false} href="/patreon-agency/">Patreon</Link>
                <Link prefetch={false} href="/letgo-turkey-seller-management/">Letgo Turkey</Link>
                <Link prefetch={false} href="/divar-seller-management/">Divar</Link>
                <Link prefetch={false} href="/sheypoor-seller-management/">Sheypoor</Link>
                <Link prefetch={false} href="/basalam-seller-management/">Basalam</Link>
                <Link prefetch={false} href="/yad2-seller-management/">Yad2</Link>
                <Link prefetch={false} href="/btech-seller-management/">B.TECH</Link>
                <Link prefetch={false} href="/cartlow-seller-management/">Cartlow</Link>
                <Link prefetch={false} href="/extra-saudi-seller-management/">eXtra</Link>
                <Link prefetch={false} href="/avito-ma-seller-management/">Avito.ma</Link>
                <Link prefetch={false} href="/tayara-seller-management/">Tayara</Link>
                <Link prefetch={false} href="/ouedkniss-seller-management/">Ouedkniss</Link>
                <Link prefetch={false} href="/pigiame-seller-management/">PigiaMe</Link>
                <Link prefetch={false} href="/afrikrea-seller-management/">Afrikrea</Link>
                <Link prefetch={false} href="/livemaster-seller-management/">Livemaster</Link>
                <Link prefetch={false} href="/flowwow-seller-management/">Flowwow</Link>
                <Link prefetch={false} href="/kufar-seller-management/">Kufar</Link>
                <Link prefetch={false} href="/999-md-seller-management/">999.md</Link>
                <Link prefetch={false} href="/list-am-seller-management/">List.am</Link>
                <Link prefetch={false} href="/tap-az-seller-management/">Tap.az</Link>
                <Link prefetch={false} href="/extra-ge-seller-management/">Extra.ge</Link>
                <Link prefetch={false} href="/lalafo-seller-management/">Lalafo</Link>
                <Link prefetch={false} href="/epicentr-seller-management/">Epicentr</Link>
                <Link prefetch={false} href="/shafa-ua-seller-management/">Shafa.ua</Link>
                <Link prefetch={false} href="/kasta-seller-management/">Kasta</Link>
                <Link prefetch={false} href="/exportersindia-b2b-agency/">ExportersIndia</Link>
                <Link prefetch={false} href="/fibre2fashion-b2b-agency/">Fibre2Fashion</Link>
                <Link prefetch={false} href="/hktdc-b2b-agency/">HKTDC Sourcing</Link>
                <Link prefetch={false} href="/taiwantrade-b2b-agency/">Taiwantrade</Link>
                <Link prefetch={false} href="/directindustry-b2b-agency/">DirectIndustry</Link>
                <Link prefetch={false} href="/sary-b2b-agency/">Sary</Link>
                <Link prefetch={false} href="/fictiv-b2b-agency/">Fictiv</Link>
                <Link prefetch={false} href="/hubs-b2b-agency/">Hubs</Link>
                <Link prefetch={false} href="/orangeshine-b2b-agency/">OrangeShine</Link>
                <Link prefetch={false} href="/jumpseller-agency/">Jumpseller</Link>
                <Link prefetch={false} href="/expandcart-agency/">ExpandCart</Link>
                <Link prefetch={false} href="/wuilt-agency/">Wuilt</Link>
                <Link prefetch={false} href="/youcan-agency/">YouCan</Link>
                <Link prefetch={false} href="/tray-agency/">Tray</Link>
                <Link prefetch={false} href="/loja-integrada-agency/">Loja Integrada</Link>
                <Link prefetch={false} href="/shopier-agency/">Shopier</Link>
              </li>
              <li>
                <Link prefetch={false} href="/platforms/">All Platforms</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-mid">
        <div className="footer-contact">
          <h2>Get in Touch</h2>
          <p><span className="footer-contact-icon"><i className="fa-solid fa-location-dot" aria-hidden="true" /></span><span>1201 Commerce Street, Suite 480 Austin, TX 78701, United States</span></p>
          <p><span className="footer-contact-icon"><i className="fa-solid fa-phone" aria-hidden="true" /></span><a href="tel:+15550102400">+1 (555) 010-2400</a></p>
          <p><span className="footer-contact-icon"><i className="fa-solid fa-envelope" aria-hidden="true" /></span><a href="mailto:hello@dazzlecommerce.com">hello@dazzlecommerce.com</a></p>
          <p><span className="footer-contact-icon"><i className="fa-solid fa-clock" aria-hidden="true" /></span><span>Mon–Fri, 9:00–18:00 CT</span></p>
        </div>

        <div className="newsletter">
          <h4>The Margin Memo</h4>
          <p>
            One email a fortnight: a benchmark, a teardown, one thing to change this week.
          </p>
          <form className="newsletter-form" onSubmit={subscribe} noValidate aria-label="Newsletter">
            <label htmlFor="newsletter-email" style={{ position: "absolute", left: "-9999px" }}>
              Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="you@yourbrand.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Honeypot value={honeypot} onChange={setHoneypot} />
            <button className="btn" type="submit" disabled={submitting}>
              Subscribe
            </button>
          </form>
          {message && (
            <p className={`form-msg ${message.ok ? "ok" : "err"}`} role="status">
              {message.text}
            </p>
          )}
          <button
            className="benchmark-link"
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-register"))}
          >
            Get the eCommerce benchmarks other agencies charge for
          </button>
        </div>
        </div>

        <div className="footer-legal">
          <p style={{ margin: 0 }}>© 2022-2026 Dazzle Commerce. All rights reserved.</p>
          <ul>
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link prefetch={false} href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <button
            className="footer-to-top"
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <i className="fa-solid fa-arrow-up" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
