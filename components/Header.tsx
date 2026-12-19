"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  servicesLinks,
  platformsMegaColumns,
  PLATFORM_COUNT,
  platformsFoot,
  industriesLinks,
  industriesFoot,
  locationsLinks,
  locationsFoot,
  resourcesGroups,
  resourcesFoot,
  type MegaFoot,
} from "./nav";
import {
  ServicesMotion,
  PlatformsMotion,
  IndustriesMotion,
  LocationsMotion,
  ResourcesMotion,
} from "./MegaMotion";
import PlatformLogo, { type PlatformLogoKey } from "./PlatformLogo";

/* Related dynamic icon per megamenu link (Alif 2026-12-15): FA chip, or
   the real platform logo where one exists. Keyed by label. */
const LINK_ICONS: Record<string, [string, string]> = {
  // Services
  "eCommerce Management": ["fa-diagram-project", "#0b5bf4"],
  "eCommerce Marketing": ["fa-bullhorn", "#e11d78"],
  "eCommerce SEO": ["fa-magnifying-glass", "#2563eb"],
  "PPC & Paid Advertising": ["fa-bullseye", "#f97316"],
  "Conversion Optimization": ["fa-arrow-trend-up", "#0d9668"],
  "Email & Retention": ["fa-envelope-open-text", "#d97706"],
  "Development & Technology": ["fa-code", "#7c3aed"],
  "Apps & Mobile": ["fa-mobile-screen", "#0891b2"],
  "Web Design & UX": ["fa-pen-ruler", "#db2777"],
  "Creative & Content": ["fa-wand-magic-sparkles", "#9333ea"],
  "Product Photography": ["fa-camera", "#475569"],
  "Marketplace Management": ["fa-store", "#ea580c"],
  "International Expansion": ["fa-globe", "#0284c7"],
  // Platforms without a supplied logo
  // Industries
  "Fashion & Apparel": ["fa-person-dress", "#db2777"],
  "Beauty & Cosmetics": ["fa-spa", "#ec4899"],
  "Health & Wellness": ["fa-heart-pulse", "#16a34a"],
  "Home & Furniture": ["fa-couch", "#b45309"],
  "Electronics & Tech": ["fa-microchip", "#7c3aed"],
  "Food & Beverages": ["fa-utensils", "#dc2626"],
  "Sports & Fitness": ["fa-dumbbell", "#0891b2"],
  "Jewelry & Accessories": ["fa-gem", "#ca8a04"],
  "Automotive & Parts": ["fa-car", "#334155"],
  "B2B & Wholesale": ["fa-boxes-stacked", "#0f766e"],
  // Locations
  // Resources
  "Insights": ["fa-newspaper", "#d97706"],
  "Guides": ["fa-book-open", "#2563eb"],
  "Comparisons": ["fa-scale-balanced", "#7c3aed"],
  "Statistics": ["fa-chart-column", "#0891b2"],
  "Glossary": ["fa-language", "#0f766e"],
  "Checklists": ["fa-list-check", "#16a34a"],
  "Templates": ["fa-clone", "#9333ea"],
  "Tools & Calculators": ["fa-calculator", "#ea580c"],
  "Case Studies": ["fa-folder-open", "#0b5bf4"],
  "Portfolio": ["fa-images", "#db2777"],
  "Testimonials": ["fa-comments", "#ca8a04"],
  "Growth Assessment": ["fa-chart-line", "#0d9668"],
  "Book a Strategy Call": ["fa-calendar-days", "#2563eb"],
  "Request a Proposal": ["fa-file-signature", "#7c3aed"],
  "Pricing": ["fa-tags", "#16a34a"],
  "About": ["fa-users", "#0284c7"],
  "How We Work": ["fa-gears", "#475569"],
  "Technology Stack": ["fa-layer-group", "#0891b2"],
  "Partners": ["fa-handshake", "#0f766e"],
  "Careers": ["fa-user-tie", "#db2777"],
  "FAQs": ["fa-circle-question", "#d97706"],
  "Site Map": ["fa-sitemap", "#334155"],
};

const LINK_LOGOS: Record<string, PlatformLogoKey> = {
  "Shopify & Plus": "shopify",
  "WooCommerce": "woocommerce",
  "Amazon": "amazon",
  "Walmart": "walmart",
  "eBay": "ebay",
  "Etsy": "etsy",
  "TikTok Shop": "tiktok",
};

/* Real official logos obtained 2026-12-15 (Alif request): 1688 + DHgate
   genuine logo artwork via Seeklogo, Made-in-China official header logo
   (micstatic.com logo_pc.png), Daraz official brand-site icon
   (discover.daraz.com), noon inline SVG below (Wikimedia Commons).
   Raster logos trimmed + converted to WebP in public/images. */
const LINK_LOGO_IMAGES: Record<string, string> = {
  "1688.com": "/images/platform-1688.webp",
  "Made-in-China": "/images/platform-made-in-china.webp",
  "DHgate": "/images/platform-dhgate.webp",
  "Daraz": "/images/platform-daraz.webp",
  "Mercado Libre": "/images/platform-mercadolibre.webp",
  "Temu": "/images/platform-temu.webp",
  "Allegro": "/images/platform-allegro.webp",
  "bol.com": "/images/platform-bol.webp",
  "Zalando": "/images/platform-zalando.webp",
  "OTTO": "/images/platform-otto.webp",
  "Kaufland": "/images/platform-kaufland.webp",
  "Trendyol": "/images/platform-trendyol.webp",
  "Rakuten": "/images/platform-rakuten.webp",
  "Coupang": "/images/platform-coupang.webp",
  "Flipkart": "/images/platform-flipkart.webp",
  "Tmall Global": "/images/platform-tmall-global.webp",
  "Shein Marketplace": "/images/platform-shein.webp",
  "Wayfair": "/images/platform-wayfair.webp",
  "Cdiscount": "/images/platform-cdiscount.webp",
  "eMAG": "/images/platform-emag.webp",
  "Hepsiburada": "/images/platform-hepsiburada.webp",
  "Vinted": "/images/platform-vinted.webp",
  "JD Worldwide": "/images/platform-jd-worldwide.webp",
  "Naver Shopping": "/images/platform-naver-shopping.webp",
  "Meesho": "/images/platform-meesho.webp",
  "Tokopedia": "/images/platform-tokopedia.webp",
  "Takealot": "/images/platform-takealot.webp",
  "Kaspi": "/images/platform-kaspi.webp",
  "Magalu": "/images/platform-magalu.webp",
  "Falabella": "/images/platform-falabella.webp",
  "Myntra": "/images/platform-myntra.webp",
  "Pinduoduo": "/images/platform-pinduoduo.webp",
  "Douyin": "/images/platform-douyin.webp",
  "Tiki": "/images/platform-tiki.webp",
  "Kogan": "/images/platform-kogan.webp",
  "Namshi": "/images/platform-namshi.webp",
  "Alza": "/images/platform-alza.webp",
  "Digitec Galaxus": "/images/platform-digitec-galaxus.webp",
  "ASOS Marketplace": "/images/platform-asos-marketplace.webp",
  "About You": "/images/platform-about-you.webp",
  "PrestaShop": "/images/platform-prestashop.webp",
  "OpenCart": "/images/platform-opencart.webp",
  "Ecwid": "/images/platform-ecwid.webp",
  "Webflow Ecommerce": "/images/platform-webflow.webp",
  "Salesforce Commerce Cloud": "/images/platform-salesforce.webp",
  "Salla": "/images/platform-salla.webp",
  "Zid": "/images/platform-zid.webp",
  "Instagram Shopping": "/images/platform-instagram.webp",
  "Facebook Shops": "/images/platform-facebook.webp",
  "Pinterest Shopping": "/images/platform-pinterest.webp",
  "YouTube Shopping": "/images/platform-youtube.webp",
  "Faire": "/images/platform-faire.webp",
  "Ankorstore": "/images/platform-ankorstore.webp",
  "IndiaMART": "/images/platform-indiamart.webp",
  "Chewy": "/images/platform-chewy.webp",
  "Mercari": "/images/platform-mercari.webp",
  "Depop": "/images/platform-depop.webp",
  "Gmarket": "/images/platform-gmarket.webp",
  "VTEX": "/images/platform-vtex.webp",
  "Poshmark": "/images/platform-poshmark.webp",
  "StockX": "/images/platform-stockx.webp",
  "Houzz": "/images/platform-houzz.webp",
  "Instacart": "/images/platform-instacart.webp",
  "Blinkit": "/images/platform-blinkit.webp",
  "Global Sources": "/images/platform-global-sources.webp",
  "Europages": "/images/platform-europages.webp",
  "Shopware": "/images/platform-shopware.webp",
  "commercetools": "/images/platform-commercetools.webp",
  "Lightspeed": "/images/platform-lightspeed.webp",
  "Carousell": "/images/platform-carousell.webp",
  "Snapchat Shopping": "/images/platform-snapchat.webp",
  "Whatnot": "/images/platform-whatnot.webp",
  "GOAT": "/images/platform-goat.webp",
  "Zepto": "/images/platform-zepto.webp",
  "BigBasket": "/images/platform-bigbasket.webp",
  "Nykaa": "/images/platform-nykaa.webp",
  "Ajio": "/images/platform-ajio.webp",
  "Trade Me": "/images/platform-trade-me.webp",
  "ManoMano": "/images/platform-manomano.webp",
  "MediaMarkt": "/images/platform-mediamarkt.webp",
  "Fnac": "/images/platform-fnac.webp",
  "Talabat": "/images/platform-talabat.webp",
  "Konga": "/images/platform-konga.webp",
  "DoorDash": "/images/platform-doordash.webp",
  "Grailed": "/images/platform-grailed.webp",
  "iHerb": "/images/platform-iherb.webp",
  "Blibli": "/images/platform-blibli.webp",
  "11Street": "/images/platform-11street.webp",
  "Yahoo Shopping Japan": "/images/platform-yahoo-shopping-japan.webp",
  "TradeIndia": "/images/platform-tradeindia.webp",
  "Coolblue": "/images/platform-coolblue.webp",
  "La Redoute": "/images/platform-la-redoute.webp",
  "Leroy Merlin": "/images/platform-leroy-merlin.webp",
  "Decathlon Marketplace": "/images/platform-decathlon.webp",
  "Argos": "/images/platform-argos.webp",
  "Target Plus": "/images/platform-target-plus.webp",
  "Taobao": "/images/platform-taobao.webp",
  "Americanas": "/images/platform-americanas.webp",
  "Linio": "/images/platform-linio.webp",
  "Dafiti": "/images/platform-dafiti.webp",
  "n11": "/images/platform-n11.webp",
  "El Corte Inglés": "/images/platform-el-corte-ingles.webp",
  "Worten": "/images/platform-worten.webp",
  "Swiggy Instamart": "/images/platform-swiggy-instamart.webp",
  "Mudah": "/images/platform-mudah.webp",
  "Sharaf DG": "/images/platform-sharaf-dg.webp",
  "Ounass": "/images/platform-ounass.webp",
  "Carrefour Marketplace": "/images/platform-carrefour.webp",
  "Xiaohongshu (RED)": "/images/platform-xiaohongshu.webp",
  "Kuaishou": "/images/platform-kuaishou.webp",
  "WeChat Mini Programs": "/images/platform-wechat.webp",
  "EC21": "/images/platform-ec21.webp",
  "Wehkamp": "/images/platform-wehkamp.webp",
  "Kilimall": "/images/platform-kilimall.webp",
  "Zando": "/images/platform-zando.webp",
  "Currys": "/images/platform-currys.webp",
  "John Lewis": "/images/platform-john-lewis.webp",
  "Next": "/images/platform-next.webp",
  "Boots": "/images/platform-boots.webp",
  "Hornbach": "/images/platform-hornbach.webp",
  "Castorama": "/images/platform-castorama.webp",
  "Medusa": "/images/platform-medusa.webp",
  "Saleor": "/images/platform-saleor.webp",
  "Vendure": "/images/platform-vendure.webp",
  "Swell": "/images/platform-swell.webp",
  "Elastic Path": "/images/platform-elastic-path.webp",
  "Spryker": "/images/platform-spryker.webp",
  "SAP Commerce": "/images/platform-sap-commerce.webp",
  "OroCommerce": "/images/platform-orocommerce.webp",
  "Duda": "/images/platform-duda.webp",
  "Shift4Shop": "/images/platform-shift4shop.webp",
  "Volusion": "/images/platform-volusion.webp",
  "Big Cartel": "/images/platform-big-cartel.webp",
  "Gumroad": "/images/platform-gumroad.webp",
  "Wildberries": "/images/platform-wildberries.webp",
  "Ozon": "/images/platform-ozon.webp",
  "Yandex Market": "/images/platform-yandex-market.webp",
  "MegaMarket": "/images/platform-megamarket.webp",
  "Lamoda": "/images/platform-lamoda.webp",
  "Avito": "/images/platform-avito.webp",
  "VK Market": "/images/platform-vk-market.webp",
  "M.Video": "/images/platform-mvideo.webp",
  "Citilink": "/images/platform-citilink.webp",
  "DNS Shop": "/images/platform-dns-shop.webp",
  "Rozetka": "/images/platform-rozetka.webp",
  "Prom.ua": "/images/platform-prom-ua.webp",
  "Uzum Market": "/images/platform-uzum-market.webp",
  "Satu.kz": "/images/platform-satu-kz.webp",
  "Facebook Marketplace": "/images/platform-facebook-marketplace.webp",
  "Craigslist": "/images/platform-craigslist.webp",
  "Kijiji": "/images/platform-kijiji.webp",
  "Leboncoin": "/images/platform-leboncoin.webp",
  "OLX": "/images/platform-olx.webp",
  "Gumtree": "/images/platform-gumtree.webp",
  "Jiji": "/images/platform-jiji.webp",
  "Sahibinden": "/images/platform-sahibinden.webp",
  "Wallapop": "/images/platform-wallapop.webp",
  "Xianyu": "/images/platform-xianyu.webp",
  "Karrot": "/images/platform-karrot.webp",
  "Dubizzle": "/images/platform-dubizzle.webp",
  "Bikroy": "/images/platform-bikroy.webp",
  "Haraj": "/images/platform-haraj.webp",
  "Bob Shop": "/images/platform-bob-shop.webp",
  "Catawiki": "/images/platform-catawiki.webp",
  "OfferUp": "/images/platform-offerup.webp",
  "Farfetch": "/images/platform-farfetch.webp",
  "Mytheresa": "/images/platform-mytheresa.webp",
  "SSENSE": "/images/platform-ssense.webp",
  "Vestiaire Collective": "/images/platform-vestiaire-collective.webp",
  "The RealReal": "/images/platform-the-realreal.webp",
  "ThredUp": "/images/platform-thredup.webp",
  "Reverb": "/images/platform-reverb.webp",
  "Discogs": "/images/platform-discogs.webp",
  "AbeBooks": "/images/platform-abebooks.webp",
  "1stDibs": "/images/platform-1stdibs.webp",
  "Chairish": "/images/platform-chairish.webp",
  "Artsy": "/images/platform-artsy.webp",
  "Redbubble": "/images/platform-redbubble.webp",
  "Society6": "/images/platform-society6.webp",
  "Zazzle": "/images/platform-zazzle.webp",
  "Creative Market": "/images/platform-creative-market.webp",
  "Envato Market": "/images/platform-envato-market.webp",
  "Thomasnet": "/images/platform-thomasnet.webp",
  "TradeWheel": "/images/platform-tradewheel.webp",
  "ExportHub": "/images/platform-exporthub.webp",
  "Go4WorldBusiness": "/images/platform-go4worldbusiness.webp",
  "wlw": "/images/platform-wlw.webp",
  "Kompass": "/images/platform-kompass.webp",
  "Xometry": "/images/platform-xometry.webp",
  "Qogita": "/images/platform-qogita.webp",
  "RangeMe": "/images/platform-rangeme.webp",
  "Square Online": "/images/platform-square-online.webp",
  "Kajabi": "/images/platform-kajabi.webp",
  "Teachable": "/images/platform-teachable.webp",
  "Podia": "/images/platform-podia.webp",
  "SamCart": "/images/platform-samcart.webp",
  "ThriveCart": "/images/platform-thrivecart.webp",
  "ClickFunnels": "/images/platform-clickfunnels.webp",
  "GoHighLevel": "/images/platform-gohighlevel.webp",
  "Weebly": "/images/platform-weebly.webp",
  "Jimdo": "/images/platform-jimdo.webp",
  "Framer": "/images/platform-framer.webp",
  "Commerce Layer": "/images/platform-commerce-layer.webp",
  "Fabric": "/images/platform-fabric.webp",
  "Kibo": "/images/platform-kibo.webp",
  "Bloomreach": "/images/platform-bloomreach.webp",
  "Sylius": "/images/platform-sylius.webp",
  "Spree": "/images/platform-spree.webp",
  "Bagisto": "/images/platform-bagisto.webp",
  "CS-Cart": "/images/platform-cs-cart.webp",
  "X-Cart": "/images/platform-x-cart.webp",
  "Drupal Commerce": "/images/platform-drupal-commerce.webp",
  "Microsoft Dynamics Commerce": "/images/platform-microsoft-dynamics-commerce.webp",
  "Oracle Commerce": "/images/platform-oracle-commerce.webp",
  "HCL Commerce": "/images/platform-hcl-commerce.webp",
  "Digikala": "/images/platform-digikala.webp",
  "HKTVmall": "/images/platform-hktvmall.webp",
  "PChome": "/images/platform-pchome.webp",
  "Momo": "/images/platform-momo.webp",
  "ZOZOTOWN": "/images/platform-zozotown.webp",
  "Musinsa": "/images/platform-musinsa.webp",
  "SSG.com": "/images/platform-ssg.webp",
  "LotteON": "/images/platform-lotteon.webp",
  "Snapdeal": "/images/platform-snapdeal.webp",
  "Tata CLiQ": "/images/platform-tata-cliq.webp",
  "FirstCry": "/images/platform-firstcry.webp",
  "Pepperfry": "/images/platform-pepperfry.webp",
  "Vipshop": "/images/platform-vipshop.webp",
  "Suning": "/images/platform-suning.webp",
  "Fruugo": "/images/platform-fruugo.webp",
  "OnBuy": "/images/platform-onbuy.webp",
  "Debenhams": "/images/platform-debenhams.webp",
  "B&Q": "/images/platform-bandq.webp",
  "Superdrug": "/images/platform-superdrug.webp",
  "Check24": "/images/platform-check24.webp",
  "Conrad": "/images/platform-conrad.webp",
  "Breuninger": "/images/platform-breuninger.webp",
  "Auchan": "/images/platform-auchan.webp",
  "Boulanger": "/images/platform-boulanger.webp",
  "Darty": "/images/platform-darty.webp",
  "Spartoo": "/images/platform-spartoo.webp",
  "PcComponentes": "/images/platform-pccomponentes.webp",
  "CDON": "/images/platform-cdon.webp",
  "Boozt": "/images/platform-boozt.webp",
  "Empik": "/images/platform-empik.webp",
  "x-kom": "/images/platform-x-kom.webp",
  "Skroutz": "/images/platform-skroutz.webp",
  "Kroger Marketplace": "/images/platform-kroger.webp",
  "Best Buy Marketplace": "/images/platform-best-buy.webp",
  "Lowe's Marketplace": "/images/platform-lowes.webp",
  "Macy's Marketplace": "/images/platform-macys.webp",
  "Newegg": "/images/platform-newegg.webp",
  "Casas Bahia": "/images/platform-casas-bahia.webp",
  "Submarino": "/images/platform-submarino.webp",
  "Ripley": "/images/platform-ripley.webp",
  "Sodimac": "/images/platform-sodimac.webp",
  "Liverpool": "/images/platform-liverpool.webp",
  "Coppel": "/images/platform-coppel.webp",
  "Elektra": "/images/platform-elektra.webp",
  "Superbalist": "/images/platform-superbalist.webp",
  "Makro": "/images/platform-makro.webp",
  "Mumzworld": "/images/platform-mumzworld.webp",
  "AIVI (6thStreet)": "/images/platform-6thstreet.webp",
  "Tradeling": "/images/platform-tradeling.webp",
  "Google Merchant Center": "/images/platform-google-merchant-center.webp",
  "Tiendanube / Nuvemshop": "/images/platform-tiendanube.webp",
  "Tesco Marketplace": "/images/platform-tesco.webp",
  "Nordstrom": "/images/platform-nordstrom.webp",
  "Ulta": "/images/platform-ulta.webp",
  "Kohl's": "/images/platform-kohls.webp",
  "Michaels": "/images/platform-michaels.webp",
  "Groupon": "/images/platform-groupon.webp",
  "Wish": "/images/platform-wish.webp",
  "Back Market": "/images/platform-back-market.webp",
  "Heureka": "/images/platform-heureka.webp",
  "Kleinanzeigen": "/images/platform-kleinanzeigen.webp",
  "Marktplaats": "/images/platform-marktplaats.webp",
  "Chrono24": "/images/platform-chrono24.webp",
  "Douglas": "/images/platform-douglas.webp",
  "Qoo10 Japan": "/images/platform-qoo10.webp",
  "Dewu / POIZON": "/images/platform-dewu-poizon.webp",
  "Auction.co.kr": "/images/platform-auction-korea.webp",
  "Ably": "/images/platform-ably.webp",
  "Cafe24": "/images/platform-cafe24.webp",
  "SHOPLINE": "/images/platform-shopline.webp",
  "ONDC": "/images/platform-ondc.webp",
  "JioMart": "/images/platform-jiomart.webp",
  "Woolworths MarketPlus": "/images/platform-woolworths-marketplus.webp",
  "Bunnings": "/images/platform-bunnings.webp",
  "Netshoes": "/images/platform-netshoes.webp",
  "MadeiraMadeira": "/images/platform-madeiramadeira.webp",
  "ÇiçekSepeti": "/images/platform-ciceksepeti.webp",
  "Pazarama": "/images/platform-pazarama.webp",
  "OpenSooq": "/images/platform-opensooq.webp",
  "Dangdang": "/images/platform-dangdang.webp",
  "Zhuanzhuan": "/images/platform-zhuanzhuan.webp",
  "Rakuten Rakuma": "/images/platform-rakuma.webp",
  "Yahoo! Fleamarket Japan": "/images/platform-yahoo-fleamarket-japan.webp",
  "Yahoo! Auctions Japan": "/images/platform-yahoo-auctions-japan.webp",
  "minne": "/images/platform-minne.webp",
  "Creema": "/images/platform-creema.webp",
  "BUYMA": "/images/platform-buyma.webp",
  "SNKRDUNK": "/images/platform-snkrdunk.webp",
  "Youzan": "/images/platform-youzan.webp",
  "Weimob": "/images/platform-weimob.webp",
  "SHOPLAZZA": "/images/platform-shoplazza.webp",
  "BASE Japan": "/images/platform-base-japan.webp",
  "Zigzag": "/images/platform-zigzag.webp",
  "Ohouse": "/images/platform-ohouse.webp",
  "Bunjang": "/images/platform-bunjang.webp",
  "KREAM": "/images/platform-kream.webp",
  "idus": "/images/platform-idus.webp",
  "Kurly": "/images/platform-kurly.webp",
  "Pinkoi": "/images/platform-pinkoi.webp",
  "Ruten": "/images/platform-ruten.webp",
  "Zalora": "/images/platform-zalora.webp",
  "Cho Tot": "/images/platform-cho-tot.webp",
  "Kaidee": "/images/platform-kaidee.webp",
  "ikman": "/images/platform-ikman.webp",
  "Hamrobazar": "/images/platform-hamrobazar.webp",
  "Pickaboo": "/images/platform-pickaboo.webp",
  "Udaan": "/images/platform-udaan.webp",
  "Moglix": "/images/platform-moglix.webp",
  "GeM India": "/images/platform-gem-india.webp",
  "STORES.jp": "/images/platform-stores-japan.webp",
  "MakeShop": "/images/platform-makeshop.webp",
  "Dukaan": "/images/platform-dukaan.webp",
  "Kmart Australia": "/images/platform-kmart-australia.webp",
  "Myer": "/images/platform-myer.webp",
  "THE ICONIC": "/images/platform-the-iconic.webp",
  "Mighty Ape": "/images/platform-mighty-ape.webp",
  "The Warehouse NZ": "/images/platform-the-warehouse-nz.webp",
  "The Range": "/images/platform-the-range.webp",
  "Mountain Warehouse": "/images/platform-mountain-warehouse.webp",
  "Halfords": "/images/platform-halfords.webp",
  "Not On The High Street": "/images/platform-not-on-the-high-street.webp",
  "Wolf & Badger": "/images/platform-wolf-and-badger.webp",
  "Secret Sales": "/images/platform-secret-sales.webp",
  "BrandAlley": "/images/platform-brandalley.webp",
  "Folksy": "/images/platform-folksy.webp",
  "Harvey Nichols": "/images/platform-harvey-nichols.webp",
  "GALERIA": "/images/platform-galeria.webp",
  "OBI": "/images/platform-obi.webp",
  "BAUHAUS": "/images/platform-bauhaus.webp",
  "home24": "/images/platform-home24.webp",
  "XXXLutz": "/images/platform-xxxlutz.webp",
  "limango": "/images/platform-limango.webp",
  "BestSecret": "/images/platform-bestsecret.webp",
  "Redcare Pharmacy": "/images/platform-redcare.webp",
  "Fressnapf": "/images/platform-fressnapf.webp",
  "zooplus": "/images/platform-zooplus.webp",
  "AUTODOC": "/images/platform-autodoc.webp",
  "refurbed": "/images/platform-refurbed.webp",
  "Manor": "/images/platform-manor.webp",
  "ricardo.ch": "/images/platform-ricardo-ch.webp",
  "willhaben": "/images/platform-willhaben.webp",
  "Shpock": "/images/platform-shpock.webp",
  "Veepee": "/images/platform-veepee.webp",
  "Showroomprivé": "/images/platform-showroomprive.webp",
  "Galeries Lafayette": "/images/platform-galeries-lafayette.webp",
  "Printemps": "/images/platform-printemps.webp",
  "Maisons du Monde": "/images/platform-maisons-du-monde.webp",
  "Cultura": "/images/platform-cultura.webp",
  "Alltricks": "/images/platform-alltricks.webp",
  "Conforama": "/images/platform-conforama.webp",
  "E.Leclerc": "/images/platform-e-leclerc.webp",
  "Bricomarché": "/images/platform-bricomarche.webp",
  "Tradera": "/images/platform-tradera.webp",
  "Blocket": "/images/platform-blocket.webp",
  "FINN.no": "/images/platform-finn-no.webp",
  "DBA": "/images/platform-dba-dk.webp",
  "Tori": "/images/platform-tori.webp",
  "Fyndiq": "/images/platform-fyndiq.webp",
  "MODIVO": "/images/platform-modivo.webp",
  "Erli": "/images/platform-erli.webp",
  "CEL.ro": "/images/platform-cel-ro.webp",
  "Altex": "/images/platform-altex.webp",
  "Subito": "/images/platform-subito.webp",
  "ePRICE": "/images/platform-eprice.webp",
  "Privalia": "/images/platform-privalia.webp",
  "Bloomingdale's": "/images/platform-bloomingdales.webp",
  "JCPenney": "/images/platform-jcpenney.webp",
  "UO MRKT": "/images/platform-uo-mrkt.webp",
  "Belk": "/images/platform-belk.webp",
  "Bed Bath & Beyond": "/images/platform-bed-bath-and-beyond.webp",
  "Joom": "/images/platform-joom.webp",
  "Microsoft Merchant Center": "/images/platform-microsoft-merchant-center.webp",
  "AptDeco": "/images/platform-aptdeco.webp",
  "VarageSale": "/images/platform-varagesale.webp",
  "Swappa": "/images/platform-swappa.webp",
  "TCGplayer": "/images/platform-tcgplayer.webp",
  "Fanatics Live": "/images/platform-fanatics-live.webp",
  "Palmstreet": "/images/platform-palmstreet.webp",
  "CommentSold": "/images/platform-commentsold.webp",
  "Enjoei": "/images/platform-enjoei.webp",
  "KaBuM!": "/images/platform-kabum.webp",
  "Claroshop": "/images/platform-claroshop.webp",
  "Paris.cl": "/images/platform-paris-cl.webp",
  "Éxito": "/images/platform-exito.webp",
  "iFood": "/images/platform-ifood.webp",
  "Rappi": "/images/platform-rappi.webp",
  "Best Buy Canada": "/images/platform-best-buy-canada.webp",
  "FashionGo": "/images/platform-fashiongo.webp",
  "JOOR": "/images/platform-joor.webp",
  "NuORDER": "/images/platform-nuorder.webp",
  "Mable": "/images/platform-mable.webp",
  "Airgoods": "/images/platform-airgoods.webp",
  "Complex Shop": "/images/platform-complex-shop.webp",
  "Spreadshop": "/images/platform-spreadshop.webp",
  "TeePublic": "/images/platform-teepublic.webp",
  "Steam": "/images/platform-steam.webp",
  "Epic Games Store": "/images/platform-epic-games-store.webp",
  "itch.io": "/images/platform-itch-io.webp",
  "Roblox": "/images/platform-roblox.webp",
  "Minecraft Marketplace": "/images/platform-minecraft-marketplace.webp",
  "Fab": "/images/platform-fab.webp",
  "Unity Asset Store": "/images/platform-unity-asset-store.webp",
  "CGTrader": "/images/platform-cgtrader.webp",
  "TurboSquid": "/images/platform-turbosquid.webp",
  "Superhive": "/images/platform-superhive.webp",
  "PttAVM": "/images/platform-pttavm.webp",
  "Dolap": "/images/platform-dolap.webp",
  "Payhip": "/images/platform-payhip.webp",
  "Sellfy": "/images/platform-sellfy.webp",
  "Fourthwall": "/images/platform-fourthwall.webp",
  "Ko-fi": "/images/platform-ko-fi.webp",
  "Patreon": "/images/platform-patreon.webp",
  "Letgo Turkey": "/images/platform-letgo-turkey.webp",
  "Divar": "/images/platform-divar.webp",
  "Sheypoor": "/images/platform-sheypoor.webp",
  "Basalam": "/images/platform-basalam.webp",
  "Yad2": "/images/platform-yad2.webp",
  "B.TECH": "/images/platform-btech.webp",
  "Cartlow": "/images/platform-cartlow.webp",
  "eXtra": "/images/platform-extra-saudi.webp",
  "Avito.ma": "/images/platform-avito-ma.webp",
  "Tayara": "/images/platform-tayara.webp",
  "Ouedkniss": "/images/platform-ouedkniss.webp",
  "PigiaMe": "/images/platform-pigiame.webp",
  "Afrikrea": "/images/platform-afrikrea.webp",
  "Livemaster": "/images/platform-livemaster.webp",
  "Flowwow": "/images/platform-flowwow.webp",
  "Kufar": "/images/platform-kufar.webp",
  "999.md": "/images/platform-999-md.webp",
  "List.am": "/images/platform-list-am.webp",
  "Tap.az": "/images/platform-tap-az.webp",
  "Extra.ge": "/images/platform-extra-ge.webp",
  "Lalafo": "/images/platform-lalafo.webp",
  "Epicentr": "/images/platform-epicentr.webp",
  "Shafa.ua": "/images/platform-shafa-ua.webp",
  "Kasta": "/images/platform-kasta.webp",
  "ExportersIndia": "/images/platform-exportersindia.webp",
  "Fibre2Fashion": "/images/platform-fibre2fashion.webp",
  "HKTDC Sourcing": "/images/platform-hktdc.webp",
  "Taiwantrade": "/images/platform-taiwantrade.webp",
  "DirectIndustry": "/images/platform-directindustry.webp",
  "Sary": "/images/platform-sary.webp",
  "Fictiv": "/images/platform-fictiv.webp",
  "Hubs": "/images/platform-hubs.webp",
  "OrangeShine": "/images/platform-orangeshine.webp",
  "Jumpseller": "/images/platform-jumpseller.webp",
  "ExpandCart": "/images/platform-expandcart.webp",
  "Wuilt": "/images/platform-wuilt.webp",
  "YouCan": "/images/platform-youcan.webp",
  "Tray": "/images/platform-tray.webp",
  "Loja Integrada": "/images/platform-loja-integrada.webp",
  "Shopier": "/images/platform-shopier.webp",
};

/* Wide wordmark logos that render illegibly small in the standard 44px
   tile: these get a 64px tile with the logo filling its width. */
const WIDE_LOGO_LABELS = new Set(["1688.com", "Made-in-China", "DHgate", "AliExpress", "Alibaba.com", "Mercado Libre", "Temu", "Allegro", "Trendyol", "Coupang", "Flipkart", "Tmall Global", "Shein Marketplace", "Wayfair", "Cdiscount", "eMAG", "Hepsiburada", "Vinted", "JD Worldwide", "Naver Shopping", "Tokopedia", "Takealot", "Kaspi", "Magalu", "Falabella", "Myntra", "Pinduoduo", "Douyin", "Tiki", "Kogan", "Alza", "Digitec Galaxus", "ASOS Marketplace", "About You", "PrestaShop", "OpenCart", "Ecwid", "Salla", "Zid", "YouTube Shopping", "Faire", "Ankorstore", "IndiaMART", "Chewy", "Mercari", "Depop", "Gmarket", "VTEX", "Poshmark", "StockX", "Houzz", "Instacart", "Blinkit", "Global Sources", "Europages", "Shopware", "commercetools", "Lightspeed", "Carousell", "Whatnot", "GOAT", "Zepto", "BigBasket", "Nykaa", "Ajio", "Trade Me", "ManoMano", "MediaMarkt", "Fnac", "Talabat", "Konga", "DoorDash", "Grailed", "iHerb", "Blibli", "11Street", "Yahoo Shopping Japan", "TradeIndia", "Leroy Merlin", "Decathlon Marketplace", "Taobao", "Americanas", "Linio", "Dafiti", "n11", "El Corte Inglés", "Worten", "Swiggy Instamart", "Mudah", "Sharaf DG", "Ounass", "Xiaohongshu (RED)", "Kuaishou", "EC21", "Kilimall", "Zando", "Next", "Hornbach", "Castorama", "Medusa", "Saleor", "Vendure", "SAP Commerce", "Duda", "Shift4Shop", "Volusion", "Big Cartel", "Wildberries", "Ozon", "Yandex Market", "MegaMarket", "Lamoda", "Avito", "M.Video", "Citilink", "Rozetka", "Prom.ua", "Uzum Market", "Satu.kz", "Craigslist", "Kijiji", "Leboncoin", "OLX", "Gumtree", "Wallapop", "Karrot", "Dubizzle", "Bikroy", "Catawiki", "OfferUp", "Bob Shop", "Farfetch", "Mytheresa", "SSENSE", "Vestiaire Collective", "The RealReal", "ThredUp", "Reverb", "Discogs", "AbeBooks", "1stDibs", "Chairish", "Artsy", "Redbubble", "Society6", "Zazzle", "Creative Market", "Envato Market", "Thomasnet", "ExportHub", "wlw", "Kompass", "Xometry", "RangeMe", "Square Online", "Kajabi", "Teachable", "Podia", "SamCart", "ThriveCart", "ClickFunnels", "GoHighLevel", "Weebly", "Jimdo", "Framer", "Commerce Layer", "Fabric", "Bloomreach", "Sylius", "Spree", "Bagisto", "CS-Cart", "X-Cart", "Drupal Commerce", "Microsoft Dynamics Commerce", "Oracle Commerce", "HCL Commerce", "Digikala", "HKTVmall", "PChome", "ZOZOTOWN", "Musinsa", "SSG.com", "LotteON", "Tata CLiQ", "FirstCry", "Pepperfry", "Vipshop", "Suning", "Fruugo", "OnBuy", "Debenhams", "Superdrug", "Check24", "Conrad", "Breuninger", "Auchan", "Boulanger", "Spartoo", "PcComponentes", "Boozt", "Empik", "x-kom", "Skroutz", "Best Buy Marketplace", "Lowe's Marketplace", "Macy's Marketplace", "Newegg", "Casas Bahia", "Submarino", "Ripley", "Sodimac", "Liverpool", "Coppel", "Elektra", "Superbalist", "Makro", "Mumzworld", "AIVI (6thStreet)", "Tradeling", "Google Merchant Center", "Tiendanube / Nuvemshop", "Tesco Marketplace", "Nordstrom", "Ulta", "Kohl's", "Michaels", "Groupon", "Wish", "Back Market", "Heureka", "Kleinanzeigen", "Marktplaats", "Chrono24", "Douglas", "Qoo10 Japan", "Ably", "Cafe24", "SHOPLINE", "ONDC", "Bunnings", "Netshoes", "MadeiraMadeira", "ÇiçekSepeti", "Pazarama", "OpenSooq", "Dangdang", "Zhuanzhuan", "Rakuten Rakuma", "Yahoo! Fleamarket Japan", "Yahoo! Auctions Japan", "minne", "Creema", "BUYMA", "SNKRDUNK", "Youzan", "Weimob", "SHOPLAZZA", "BASE Japan", "idus", "Kurly", "Pinkoi", "Zalora", "Cho Tot", "Kaidee", "ikman", "Hamrobazar", "Pickaboo", "Moglix", "GeM India", "STORES.jp", "MakeShop", "Dukaan", "Kmart Australia", "Myer", "THE ICONIC", "Mighty Ape", "The Warehouse NZ", "The Range", "Mountain Warehouse", "Halfords", "Not On The High Street", "Wolf & Badger", "Secret Sales", "Folksy", "Harvey Nichols", "GALERIA", "OBI", "BAUHAUS", "home24", "XXXLutz", "limango", "BestSecret", "Redcare Pharmacy", "Fressnapf", "zooplus", "AUTODOC", "refurbed", "Manor", "ricardo.ch", "willhaben", "Shpock", "Veepee", "Showroomprivé", "Galeries Lafayette", "Printemps", "Maisons du Monde", "Cultura", "Alltricks", "Conforama", "E.Leclerc", "Bricomarché", "Tradera", "Blocket", "FINN.no", "DBA", "Tori", "Fyndiq", "MODIVO", "Erli", "CEL.ro", "Altex", "Subito", "Privalia", "Bloomingdale's", "JCPenney", "Belk", "Bed Bath & Beyond", "Joom", "Microsoft Merchant Center", "AptDeco", "VarageSale", "TCGplayer", "CommentSold", "KaBuM!", "Claroshop", "Best Buy Canada", "FashionGo", "JOOR", "NuORDER", "Airgoods", "Complex Shop", "Spreadshop", "TeePublic", "Steam", "Epic Games Store", "itch.io", "Roblox", "Minecraft Marketplace", "Fab", "Unity Asset Store", "CGTrader", "TurboSquid", "Superhive", "Dolap", "Payhip", "Sellfy", "Fourthwall", "Ko-fi", "Patreon", "Sheypoor", "Basalam", "Yad2", "B.TECH", "eXtra", "Tayara", "PigiaMe", "Afrikrea", "Livemaster", "Flowwow", "Kufar", "999.md", "Tap.az", "Extra.ge", "Lalafo", "Shafa.ua", "Kasta", "ExportersIndia", "Fibre2Fashion", "HKTDC Sourcing", "Taiwantrade", "DirectIndustry", "Sary", "Fictiv", "Hubs", "OrangeShine", "Jumpseller", "ExpandCart", "Wuilt", "YouCan", "Tray", "Loja Integrada", "Shopier"]);

/* Real brand logos for platforms without a supplied asset: SVG path data
   from the open-source simple-icons package (https://simpleicons.org,
   CC0), embedded inline — no runtime dependency, no hotlinking. */
const LINK_BRAND_SVG: Record<string, { hex: string; path: string; wide?: boolean }> = {
  "BigCommerce": { hex: "#121118", path: "M12.645 13.663h3.027c.861 0 1.406-.474 1.406-1.235 0-.717-.545-1.234-1.406-1.234h-3.027c-.1 0-.187.086-.187.172v2.125c.015.1.086.172.187.172zm0 4.896h3.128c.961 0 1.535-.488 1.535-1.35 0-.746-.545-1.35-1.535-1.35h-3.128c-.1 0-.187.087-.187.173v2.34c.015.115.086.187.187.187zM23.72.053l-8.953 8.93h1.464c2.281 0 3.63 1.435 3.63 3 0 1.235-.832 2.14-1.722 2.541-.143.058-.143.259.014.316 1.033.402 1.765 1.48 1.765 2.742 0 1.78-1.19 3.202-3.5 3.202h-6.342c-.1 0-.187-.086-.187-.172V13.85L.062 23.64c-.13.13-.043.359.143.359h23.631a.16.16 0 0 0 .158-.158V.182c.043-.158-.158-.244-.273-.13z" },
  "Wix": { wide: true, hex: "#0c6efc", path: "m0 7.354 2.113 9.292h.801a1.54 1.54 0 0 0 1.506-1.218l1.351-6.34a.171.171 0 0 1 .167-.137c.08 0 .15.058.167.137l1.352 6.34a1.54 1.54 0 0 0 1.506 1.218h.805l2.113-9.292h-.565c-.62 0-1.159.43-1.296 1.035l-1.26 5.545-1.106-5.176a1.76 1.76 0 0 0-2.19-1.324c-.639.176-1.113.716-1.251 1.365l-1.094 5.127-1.26-5.537A1.33 1.33 0 0 0 .563 7.354H0zm13.992 0a.951.951 0 0 0-.951.95v8.342h.635a.952.952 0 0 0 .951-.95V7.353h-.635zm1.778 0 3.158 4.66-3.14 4.632h1.325c.368 0 .712-.181.918-.486l1.756-2.59a.12.12 0 0 1 .197 0l1.754 2.59c.206.305.55.486.918.486h1.326l-3.14-4.632L24 7.354h-1.326c-.368 0-.712.181-.918.486l-1.772 2.617a.12.12 0 0 1-.197 0L18.014 7.84a1.108 1.108 0 0 0-.918-.486H15.77z" },
  "Squarespace": { hex: "#000000", path: "M22.655 8.719c-1.802-1.801-4.726-1.801-6.564 0l-7.351 7.35c-.45.45-.45 1.2 0 1.65.45.449 1.2.449 1.65 0l7.351-7.351c.899-.899 2.362-.899 3.264 0 .9.9.9 2.364 0 3.264l-7.239 7.239c.9.899 2.362.899 3.263 0l5.589-5.589c1.836-1.838 1.836-4.763.037-6.563zm-2.475 2.437c-.451-.45-1.201-.45-1.65 0l-7.354 7.389c-.9.899-2.361.899-3.262 0-.45-.45-1.2-.45-1.65 0s-.45 1.2 0 1.649c1.801 1.801 4.726 1.801 6.564 0l7.351-7.35c.449-.487.449-1.239.001-1.688zm-2.439-7.35c-1.801-1.801-4.726-1.801-6.564 0l-7.351 7.351c-.45.449-.45 1.199 0 1.649s1.2.45 1.65 0l7.395-7.351c.9-.899 2.371-.899 3.27 0 .451.45 1.201.45 1.65 0 .421-.487.421-1.199-.029-1.649h-.021zm-2.475 2.437c-.45-.45-1.2-.45-1.65 0l-7.351 7.389c-.899.9-2.363.9-3.265 0-.9-.899-.9-2.363 0-3.264l7.239-7.239c-.9-.9-2.362-.9-3.263 0L1.35 8.719c-1.8 1.8-1.8 4.725 0 6.563 1.801 1.801 4.725 1.801 6.564 0l7.35-7.351c.451-.488.451-1.238 0-1.688h.002z" },
  "AliExpress": { wide: true, hex: "#ff4747", path: "M5.166 9.096a.022.022 0 0 0-.022.021c0 .396-.32.717-.713.717a.021.021 0 0 0-.021.022c0 .012.01.021.021.021.394 0 .713.322.713.718 0 .012.01.021.022.021.011 0 .021-.01.021-.021A.717.717 0 0 1 5.9 9.88a.021.021 0 0 0 0-.043.716.716 0 0 1-.713-.718v-.002a.021.021 0 0 0-.006-.015.022.022 0 0 0-.015-.006zm-3.693.526L0 13.462h.48l.355-.922h1.782l.354.922h.481L1.98 9.622zm2.264.002v3.838h.491V9.624zm2.375 0v3.838h2.413v-.502H6.613v-1.19H8.19v-.477H6.613v-1.166h1.773v-.502zm-4.386.592l.698 1.82H1.028zm14.689.402a1.466 1.466 0 0 0-.966.366V10.7h-.491v2.763h.49c.002-.477 0-.955.002-1.433a.969.969 0 0 1 .965-.918zm4.18.007c-.053 0-.105.003-.158.01-.315.031-.606.175-.753.377a.689.689 0 0 0-.14.465c.007.2.066.357.233.496.184.147.42.2.657.259.311.067.426.095.546.186.08.07.133.127.136.27 0 .25-.221.372-.42.41a.89.89 0 0 1-.894-.344l-.371.288c.33.382.777.505 1.09.5.54-.01.891-.217 1.029-.534.066-.153.063-.309.063-.38a.677.677 0 0 0-.267-.545c-.228-.177-.583-.228-.636-.242-.437-.078-.658-.196-.697-.341-.043-.192.102-.35.297-.411a.76.76 0 0 1 .857.277l.367-.247a1.166 1.166 0 0 0-.939-.494zm2.387 0c-.052 0-.105.003-.157.01-.316.031-.607.175-.753.377a.689.689 0 0 0-.14.465c.006.2.065.357.233.496.183.147.42.2.657.259.31.067.426.095.545.186.081.07.134.127.136.27.001.25-.221.372-.42.41a.89.89 0 0 1-.894-.344l-.371.288c.33.382.777.505 1.09.5.541-.01.891-.217 1.03-.534.065-.153.062-.309.062-.38a.677.677 0 0 0-.267-.545c-.227-.177-.583-.228-.636-.242-.437-.078-.658-.196-.696-.341-.043-.192.101-.35.297-.411a.76.76 0 0 1 .857.277l.367-.247a1.167 1.167 0 0 0-.94-.494zm-9.84.002a1.461 1.461 0 0 0-1.42 1.117 1.305 1.305 0 0 0-.041.327v2.833h.491v-1.813c.17.18.487.42.96.454a1.447 1.447 0 0 0 1.208-.627 1.457 1.457 0 0 0-1.199-2.292zm4.804 0a1.448 1.448 0 0 0-1.288 2.08c.255.53.811.87 1.412.833a1.452 1.452 0 0 0 1.012-.51l-.363-.291a.968.968 0 0 1-1.106.273 1.01 1.01 0 0 1-.602-.69h2.239l.002-.427a1.295 1.295 0 0 0-1.306-1.268zm-9.2.08l1.062 1.377-1.062 1.378h.581l.779-1.01.778 1.01h.581l-1.062-1.378 1.062-1.378h-.581l-.778 1.01-.779-1.01zm-3.825.015v2.74h.49v-2.74zm8.233.37a.96.96 0 0 1 .95.993.963.963 0 0 1-.863.998.962.962 0 0 1-1.034-.739c-.074-.382 0-.746.307-1.019a.959.959 0 0 1 .64-.233zm4.79.015a.823.823 0 0 1 .819.755h-1.76a.964.964 0 0 1 .94-.755z" },
  "Alibaba.com": { wide: true, hex: "#ff6a00", path: "M14.391 16.22c-.963.044-.865-.459-.302-1.234 1.32-1.768 3.82-4.236 3.906-5.982.151-2.283-2.143-3.026-4.501-3.004-1.645.022-3.344.492-4.501.906C5 8.315 2.489 10.576.909 13.076-.768 15.554-.216 17.923 3.322 18c2.716-.109 4.48-.862 6.32-1.802.01 0-5.086 1.453-6.958.383l-.008-.002c-.193-.11-.404-.264-.457-.683-.012-.885 1.46-1.802 2.283-2.097v-1.533a5.374 5.374 0 0 0 1.955.366 5.378 5.378 0 0 0 3.472-1.265c.037.13.056.278.044.447h.371c.048-.394-.172-.706-.172-.706-.333-.529-.915-.52-.915-.52s.315.137.529.466a4.953 4.953 0 0 1-4.665.932l1.21-1.2-.336-.874c2.435-.852 4.48-1.507 7.812-2.085l-.746-.624.389-.24c2.01.568 3.325.985 3.253 2.051a2.672 2.672 0 0 1-.202.611c-.584 1.158-2.326 3.09-3.029 3.898-.465.535-.92 1.06-1.245 1.562-.335.503-.54.971-.551 1.42.043 3.504 10.334-1.64 12.324-3.003-2.943 1.266-6.113 2.489-9.609 2.718Z" },
  "Shopee": { hex: "#ee4d2d", path: "M15.9414 17.9633c.229-1.879-.981-3.077-4.1758-4.0969-1.548-.528-2.277-1.22-2.26-2.1719.065-1.056 1.048-1.825 2.352-1.85a5.2898 5.2898 0 0 1 2.8838.89c.116.072.197.06.263-.039.09-.145.315-.494.39-.62.051-.081.061-.187-.068-.281-.185-.1369-.704-.4149-.983-.5319a6.4697 6.4697 0 0 0-2.5118-.514c-1.909.008-3.4129 1.215-3.5389 2.826-.082 1.1629.494 2.1078 1.73 2.8278.262.152 1.6799.716 2.2438.892 1.774.552 2.695 1.5419 2.478 2.6969-.197 1.047-1.299 1.7239-2.818 1.7439-1.2039-.046-2.2878-.537-3.1278-1.19l-.141-.11c-.104-.08-.218-.075-.287.03-.05.077-.376.547-.458.67-.077.108-.035.168.045.234.35.293.817.613 1.134.775a6.7097 6.7097 0 0 0 2.8289.727 4.9048 4.9048 0 0 0 2.0759-.354c1.095-.465 1.8029-1.394 1.9449-2.554zM11.9986 1.4009c-2.068 0-3.7539 1.95-3.8329 4.3899h7.6657c-.08-2.44-1.765-4.3899-3.8328-4.3899zm7.8516 22.5981-.08.001-15.7843-.002c-1.074-.04-1.863-.91-1.971-1.991l-.01-.195L1.298 6.2858a.459.459 0 0 1 .45-.494h4.9748C6.8448 2.568 9.1607 0 11.9996 0c2.8388 0 5.1537 2.5689 5.2757 5.7898h4.9678a.459.459 0 0 1 .458.483l-.773 15.5883-.007.131c-.094 1.094-.979 1.9769-2.0709 2.0059z" },
};

/* Brands not in simple-icons: brand-styled wordmark chip (brand colours +
   actual wordmark casing) instead of a single-letter monogram. */
const LINK_WORDMARKS: Record<
  string,
  { text: string; bg: string; fg: string; size: string; ls?: string; italic?: boolean }
> = {
  "Adobe Commerce": { text: "Adobe", bg: "#fdeceb", fg: "#eb1000", size: "0.58rem" },
  "Lazada": { text: "lazada", bg: "linear-gradient(120deg,#0f146d,#7b2ff7 60%,#f9376e)", fg: "#fff", size: "0.55rem", ls: "-0.02em" },
  "Jumia": { text: "JUMIA", bg: "#f68b1e", fg: "#fff", size: "0.55rem", ls: "0.04em" },
};

/* Locations: countries get flag icons (below); regions keep recognisable
   simplified map outlines (viewBox 0 0 48 36) with an orange pin. */
const LOCATION_MAPS: Record<string, { d: string[]; pin: [number, number]; color: string }> = {
  "MENA": { d: ["M3 14 L8 11 L16 10 L23 11 L27.5 9.5 L31 12.5 L36 14 L42 18.5 L43.5 23.5 L38 27.5 L31.5 25 L27 20.5 L21 22.5 L14 25.5 L6 25 L3.5 19.5 Z"], pin: [36, 19], color: "#b45309" },
  "Asia Pacific": { d: ["M12 5 L21 3.5 L28 6.5 L30.5 11.5 L26.5 15.5 L24.5 21.5 L21 16.5 L15 17.5 L11 12 Z", "M35 6.5 L38.5 10 L37 14.5 L34.5 11 Z", "M30 26.5 L36 24.5 L41 26 L42.5 30.5 L37 33 L31.5 31 Z"], pin: [24, 13], color: "#0891b2" },
  "Southeast Asia": { d: ["M12 5 L20 3.5 L26 6.5 L27 11.5 L23 15.5 L20 27 L17 17 L12 13.5 L9.5 8.5 Z", "M35.5 12 L38.5 16.5 L36.5 21.5 L34 16 Z", "M6 29.5 L13 28.5 L14 31.5 L7 32 Z", "M17 30.5 L25 29.5 L26 32.5 L18 33 Z", "M29 29.5 L38 28 L39.5 31 L30.5 32 Z"], pin: [19.5, 12.5], color: "#0d9668" },
  "Latin America": { d: ["M5 7 L13.5 5.5 L17.5 9.5 L16.5 13 L20 15 L27.5 13.5 L35.5 16.5 L37.5 21.5 L32 25.5 L27 29.5 L23.5 35 L20.5 28 L17.5 21 L13.5 15.5 L8.5 12 Z"], pin: [25, 20], color: "#16a34a" },
};

/* Country flags: hand-coded simplified inline SVGs (viewBox 0 0 44 32),
   correct colours/layout, recognisable at chip size. */
function starPath(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
}

function UnionJack({ x = 0, y = 0, w = 44, h = 32 }: { x?: number; y?: number; w?: number; h?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 44} ${h / 32})`}>
      <rect width="44" height="32" fill="#012169" />
      <path d="M0 0 L44 32 M44 0 L0 32" stroke="#fff" strokeWidth="6.4" />
      <path d="M0 0 L44 32 M44 0 L0 32" stroke="#C8102E" strokeWidth="2.1" />
      <path d="M22 0 V32 M0 16 H44" stroke="#fff" strokeWidth="10.6" />
      <path d="M22 0 V32 M0 16 H44" stroke="#C8102E" strokeWidth="6.4" />
    </g>
  );
}

const FLAG_ICONS: Record<string, React.ReactNode> = {
  "United States": (
    <>
      <rect width="44" height="32" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 32) / 13} width="44" height={32 / 13} fill="#B22234" />
      ))}
      <rect width="19" height={32 * 7 / 13} fill="#3C3B6E" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <path key={`${r}-${c}`} d={starPath(2.4 + c * 3.6, 2.6 + r * 4.1, 1.25)} fill="#fff" />
        )),
      )}
    </>
  ),
  "United Kingdom": <UnionJack />,
  "Canada": (
    <>
      <rect width="44" height="32" fill="#fff" />
      <rect width="11" height="32" fill="#FF0000" />
      <rect x="33" width="11" height="32" fill="#FF0000" />
      <path
        d="M22 4 L24 9 L27.5 6.5 L26.8 11 L30.5 10.5 L27.8 14.5 L30 17 L25.5 16.8 L26 21 L23.2 18.8 L23.2 26 L20.8 26 L20.8 18.8 L18 21 L18.5 16.8 L14 17 L16.2 14.5 L13.5 10.5 L17.2 11 L16.5 6.5 L20 9 Z"
        fill="#FF0000"
      />
    </>
  ),
  "Australia": (
    <>
      <rect width="44" height="32" fill="#00247D" />
      <UnionJack w={22} h={16} />
      <path d={starPath(11, 24.5, 3.4)} fill="#fff" />
      <path d={starPath(33, 6, 1.9)} fill="#fff" />
      <path d={starPath(38.5, 11, 1.9)} fill="#fff" />
      <path d={starPath(33, 17, 1.9)} fill="#fff" />
      <path d={starPath(28, 12, 1.6)} fill="#fff" />
      <path d={starPath(35.5, 23.5, 1.9)} fill="#fff" />
    </>
  ),
  "India": (
    <>
      <rect width="44" height="10.67" fill="#FF9932" />
      <rect y="10.67" width="44" height="10.66" fill="#fff" />
      <rect y="21.33" width="44" height="10.67" fill="#138808" />
      <circle cx="22" cy="16" r="4.4" fill="none" stroke="#000080" strokeWidth="1.1" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (Math.PI / 6) * i;
        return (
          <line key={i} x1="22" y1="16" x2={22 + 4.2 * Math.cos(a)} y2={16 + 4.2 * Math.sin(a)} stroke="#000080" strokeWidth="0.7" />
        );
      })}
      <circle cx="22" cy="16" r="1" fill="#000080" />
    </>
  ),
  "Dubai & UAE": (
    <>
      <rect width="44" height="10.67" fill="#00732F" />
      <rect y="10.67" width="44" height="10.66" fill="#fff" />
      <rect y="21.33" width="44" height="10.67" fill="#000" />
      <path d="M0 0 H13 L9 16 L13 32 H0 Z" fill="#FF0000" />
    </>
  ),
  "London & UK": (
    <>
      <rect width="44" height="32" fill="#fff" />
      <path d="M22 0 V32 M0 16 H44" stroke="#CE1124" strokeWidth="6.4" />
      <circle cx="37" cy="25" r="6" fill="#f97316" stroke="#fff" strokeWidth="1.6" />
      <path d="M37 28.6 C34.9 26.4 34.9 23.4 37 23.4 C39.1 23.4 39.1 26.4 37 28.6 Z" fill="#fff" />
      <circle cx="37" cy="25.6" r="1.1" fill="#f97316" />
    </>
  ),
  "Europe": (
    <>
      <rect width="44" height="32" fill="#039" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (Math.PI / 6) * i - Math.PI / 2;
        return (
          <path key={i} d={starPath(22 + 9.5 * Math.cos(a), 16 + 9.5 * Math.sin(a), 1.8)} fill="#FC0" />
        );
      })}
    </>
  ),
};

/* Los Angeles: US flag icon entry, newly added for the locations megamenu (it had no LA icon before). */
FLAG_ICONS["Los Angeles"] = FLAG_ICONS["United States"];

function FlagIcon({ label }: { label: string }) {
  return (
    <svg className="mega-flag-icon" viewBox="0 0 44 32" aria-hidden="true" preserveAspectRatio="none">
      {FLAG_ICONS[label]}
    </svg>
  );
}

function LocationMapIcon({ label }: { label: string }) {
  const m = LOCATION_MAPS[label];
  return (
    <svg className="mega-map-icon" viewBox="0 0 48 36" aria-hidden="true">
      {m.d.map((d, i) => (
        <path key={i} d={d} fill={m.color} fillOpacity="0.3" stroke={m.color} strokeWidth="1.7" strokeLinejoin="round" />
      ))}
      <g className="mega-map-pin">
        <path
          d={`M${m.pin[0]} ${m.pin[1] + 6} C${m.pin[0] - 4} ${m.pin[1] + 1.7} ${m.pin[0] - 4} ${m.pin[1] - 4.3} ${m.pin[0]} ${m.pin[1] - 4.3} C${m.pin[0] + 4} ${m.pin[1] - 4.3} ${m.pin[0] + 4} ${m.pin[1] + 1.7} ${m.pin[0]} ${m.pin[1] + 6} Z`}
          fill="#f97316"
          stroke="#fff"
          strokeWidth="1"
        />
        <circle cx={m.pin[0]} cy={m.pin[1] - 0.6} r="1.8" fill="#fff" />
      </g>
    </svg>
  );
}

/* noon official logo (Wikimedia Commons "Noon Website Logo.svg"),
   embedded inline; yellow field + grey crescent/wordmark. */
function NoonLogo() {
  return (
    <svg className="mega-noon-logo" viewBox="0 0 800.4 371.5" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <rect width="800.4" height="371.5" fill="#FCE819" />
      <g transform="translate(-99.8 -314.2)" fill="#4A4A4A">
        <path d="m 842.3,399.3 v 22.5 c 0,11.9 -9.7,21.7 -21.6,21.7 H 710.4 l -0.8,-22.6 c -0.7,-20.3 -17.1,-36.1 -37.4,-36.1 -20.6,0 -37.4,16.8 -37.4,37.4 v 0.5 c 0,20.6 16.8,37.4 37.4,37.4 h 18.1 3.6 c -1.7,16.5 -15.6,29.4 -32.6,29.4 v 16.6 c 26.1,0 47.5,-20.3 49.2,-46 h 0.4 109.7 c 21.1,0 38.2,-17.1 38.2,-38.2 v -22.5 h -16.5 z m -151.9,44.1 h -18.1 c -11.5,0 -20.8,-9.3 -20.8,-20.8 v -0.5 c 0,-11.5 9.3,-20.8 20.8,-20.8 11.3,0 20.4,8.8 20.8,20.1 l 0.8,22 z" />
        <path d="m 603.3,399.3 h -16.6 v 35.6 c 0,17.4 -14.1,31.5 -31.5,31.5 -17.4,0 -31.5,-14.1 -31.5,-31.5 v -35.6 h -16.6 v 35.6 c 0,26.5 21.6,48.1 48.1,48.1 26.5,0 48.1,-21.6 48.1,-48.1 z" />
        <path d="M 377.6,385.2 353,427.4 c 20.8,18.3 34.5,43.3 34.5,73.2 0,55.3 -44.8,100.1 -100.1,100.1 -55.3,0 -101.8,-44.8 -101.8,-100.1 0,-7.5 0.6,-13.9 2.2,-20.9 L 141.1,507 c 0,74.5 62.3,140.1 146.3,140.1 80.9,0 146.5,-65.6 146.5,-146.5 0,-46.9 -22,-88.6 -56.3,-115.4 z" />
        <path d="m 306.6,402.9 24.8,-42.6 c 0,0 -21.4,-12.3 -62.3,-5.3 l -31.2,54.5 c -0.1,0.1 26.1,-17.2 68.7,-6.6 z" />
        <path d="m 634.5,534.4 c -18.1,0 -32.8,15.3 -32.8,34.2 0,18.9 14.7,34.2 32.8,34.2 18.1,0 32.8,-15.3 32.8,-34.2 0,-18.9 -14.7,-34.2 -32.8,-34.2 z m 0,52 c -9,0 -16.3,-8 -16.3,-17.9 0,-9.9 7.3,-17.9 16.3,-17.9 9,0 16.3,8 16.3,17.9 0,9.9 -7.3,17.9 -16.3,17.9 z" />
        <path d="m 731.9,534.4 c -18.1,0 -32.8,15.3 -32.8,34.2 0,18.9 14.7,34.2 32.8,34.2 18.1,0 32.8,-15.3 32.8,-34.2 0,-18.9 -14.7,-34.2 -32.8,-34.2 z m 0,52 c -9,0 -16.3,-8 -16.3,-17.9 0,-9.9 7.3,-17.9 16.3,-17.9 9,0 16.3,8 16.3,17.9 0,9.9 -7.3,17.9 -16.3,17.9 z" />
        <path d="m 833.1,534.4 c -12.4,0 -19.4,6.7 -19.4,6.7 l -1.6,-5.1 h -12.8 v 65.3 h 16.4 c 0,0 0,-22.7 0,-36.6 0,-13.9 14.9,-14 14.9,-14 11.3,0 11.8,12.1 11.8,12.1 v 38.6 h 16.1 v -41.8 c -1.9,-26.3 -25.4,-25.2 -25.4,-25.2 z" />
        <path d="m 540.9,534.4 c -12.4,0 -19.4,6.7 -19.4,6.7 l -1.6,-5.1 h -12.8 v 65.3 h 16.4 c 0,0 0,-22.7 0,-36.6 0,-13.9 14.9,-14 14.9,-14 11.3,0 11.8,12.1 11.8,12.1 v 38.6 h 16.1 v -41.8 c -2,-26.3 -25.4,-25.2 -25.4,-25.2 z" />
        <circle cx="555.2" cy="372.2" r="8.9" transform="matrix(0.9732 -0.2298 0.2298 0.9732 -70.6633 137.5185)" />
        <circle cx="821.6" cy="372.2" r="8.9" />
      </g>
    </svg>
  );
}

function MegaLinkIcon({ label }: { label: string }) {
  const logo = LINK_LOGOS[label];
  if (logo) {
    return (
      <span className="mega-link-icon is-logo" aria-hidden="true">
        <PlatformLogo brand={logo} size={18} />
      </span>
    );
  }
  if (label === "noon") {
    return (
      <span className="mega-link-icon is-logo is-noon" aria-hidden="true">
        <NoonLogo />
      </span>
    );
  }
  const logoImg = LINK_LOGO_IMAGES[label];
  if (logoImg) {
    return (
      <span
        className={`mega-link-icon is-logo${WIDE_LOGO_LABELS.has(label) ? " is-wide-logo" : ""}`}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoImg} alt="" className="mega-logo-img" />
      </span>
    );
  }
  const brand = LINK_BRAND_SVG[label];
  if (brand) {
    const wideLogo = WIDE_LOGO_LABELS.has(label);
    const cropped = label === "AliExpress";
    return (
      <span
        className={`mega-link-icon is-logo${wideLogo ? " is-wide-logo" : ""}`}
        aria-hidden="true"
      >
        <svg
          className={`mega-brand-svg${brand.wide ? " is-wide" : ""}${cropped ? " is-cropped" : ""}`}
          viewBox={cropped ? "0 8.9 24 5.4" : "0 0 24 24"}
          aria-hidden="true"
        >
          <path d={brand.path} fill={brand.hex} />
        </svg>
      </span>
    );
  }
  const word = LINK_WORDMARKS[label];
  if (word) {
    return (
      <span
        className="mega-link-icon is-wordmark"
        aria-hidden="true"
        style={{ background: word.bg, color: word.fg } as React.CSSProperties}
      >
        <span
          className="mega-wordmark"
          style={{
            fontSize: word.size,
            letterSpacing: word.ls,
            fontStyle: word.italic ? "italic" : undefined,
          }}
        >
          {word.text}
        </span>
      </span>
    );
  }
  if (FLAG_ICONS[label]) {
    return (
      <span className="mega-link-icon is-flag" aria-hidden="true">
        <FlagIcon label={label} />
      </span>
    );
  }
  if (LOCATION_MAPS[label]) {
    return (
      <span
        className="mega-link-icon is-map"
        aria-hidden="true"
        style={{ "--ic": LOCATION_MAPS[label].color } as React.CSSProperties}
      >
        <LocationMapIcon label={label} />
      </span>
    );
  }
  const [icon, color] = LINK_ICONS[label] ?? ["fa-arrow-right", "#0b5bf4"];
  return (
    <span
      className="mega-link-icon"
      aria-hidden="true"
      style={{ "--ic": color } as React.CSSProperties}
    >
      <i className={`fa-solid ${icon}`} />
    </span>
  );
}

type LinkItem = { label: string; href: string; desc?: string };

function MegaLinkList({ links }: { links: LinkItem[] }) {
  return (
    <div className="mega-list">
      {links.map((l) => (
        <Link prefetch={false} key={l.href + l.label} href={l.href} title={l.label}>
          <MegaLinkIcon label={l.label} />
          <span className="mega-link-text">
            <span className="mega-link-label">{l.label}</span>
            {l.desc ? <span className="mega-link-desc">{l.desc}</span> : null}
          </span>
        </Link>
      ))}
    </div>
  );
}

/* One of the 3 link columns; may hold several titled groups.
   Columns are filled sequentially so DOM/href order is unchanged. */
function MegaCol({ groups }: { groups: { title?: string; links: LinkItem[] }[] }) {
  return (
    <div className="mega-col">
      {groups.map((g, i) => (
        <div key={(g.title ?? "") + i} className="mega-group">
          {g.title ? <p className="mega-col-title">{g.title}</p> : null}
          <MegaLinkList links={g.links} />
        </div>
      ))}
    </div>
  );
}

function chunk<T>(arr: T[], sizes: number[]): T[][] {
  const out: T[][] = [];
  let at = 0;
  for (const n of sizes) {
    out.push(arr.slice(at, at + n));
    at += n;
  }
  return out;
}

function MegaFooter({ foot }: { foot: MegaFoot }) {
  return (
    <>
      <p className="mega-foot-title">{foot.title}</p>
      {foot.text ? <p className="mega-foot-text">{foot.text}</p> : null}
      <ul>
        {foot.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <Link prefetch={false} href={foot.cta.href} className="mega-cta">
        {foot.cta.label}
      </Link>
    </>
  );
}

// Survives Header remount on route change: menu stays collapsed after a
// click until the pointer leaves the nav.
let megaSuppressedPersist = false;
let megaSuppressedAt = 0;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Suppress the CSS-hover megamenu after a click / route change / Escape
  // until the pointer leaves the nav, so it collapses immediately.
  const [megaSuppressed, setMegaSuppressedState] = useState(megaSuppressedPersist);
  const setMegaSuppressed = (v: boolean) => { megaSuppressedPersist = v; if (v) megaSuppressedAt = Date.now(); setMegaSuppressedState(v); };
  const pathname = usePathname();

  const firstPath = useRef(true);
  useEffect(() => {
    if (firstPath.current) { firstPath.current = false; return; }
    setMobileOpen(false);
    setMegaSuppressed(true);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setMegaSuppressed(true);
        (document.activeElement as HTMLElement | null)?.blur?.();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${megaSuppressed ? " mega-suppressed" : ""}`}>
      <div className="container header-bar">
        <div className="header-brand">
          <Link prefetch={false} href="/" className="header-logo" aria-label="Dazzle Commerce — home">
            <Image src="/images/logo.webp" alt="Dazzle Commerce" width={141} height={44} priority />
          </Link>
          <p className="header-tagline">
            <strong>Scale. Optimize. Succeed.</strong>
          </p>
        </div>

        <nav
          className="main-nav"
          aria-label="Main navigation"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setMegaSuppressed(true);
          }}
          onMouseLeave={() => { if (Date.now() - megaSuppressedAt > 700) setMegaSuppressed(false); }}
          onMouseOver={(e) => {
            // Fresh hover intent after the collapse grace period re-arms menus.
            if (megaSuppressedPersist && Date.now() - megaSuppressedAt > 700 &&
                (e.target as HTMLElement).closest(".nav-link")) setMegaSuppressed(false);
          }}
        >
          <div className="nav-item">
            <Link prefetch={false} className="nav-link" href="/services/">
              Services <span className="caret">▾</span>
            </Link>
            <div className="mega mega-services">
              <div className="mega-shell">
                <div className="mega-cols">
                  <p className="mega-head">What we do</p>
                  {chunk(servicesLinks, [5, 4, 4]).map((links, i) => (
                    <MegaCol key={i} groups={[{ links }]} />
                  ))}
                </div>
                <ServicesMotion
                  foot={
                    <>
                      <p className="mega-col-title mm-foot-eyebrow">See how we work</p>
                      <p className="mega-foot-title">Free growth audit</p>
                      <p className="mega-foot-text">
                        We audit your store, ad accounts and marketplace health, then rank every
                        opportunity by revenue impact. Yours to keep.
                      </p>
                      <Link prefetch={false} href="/contact/" className="mega-cta">
                        Book a free call
                      </Link>
                    </>
                  }
                />
              </div>
            </div>
          </div>

          <div className="nav-item">
            <Link prefetch={false} className="nav-link" href="/platforms/">
              Platforms <span className="caret">▾</span>
            </Link>
            <div className="mega mega-platforms">
              {/* Alif 2026-12-16: same 4 columns as every other dropdown —
                  3 category columns with the top links only, the animated
                  motion panel 4th, and one View All button. All platform
                  cards live on the /platforms/ hub. */}
              <div className="mega-shell">
                <div className="mega-cols">
                  <p className="mega-head">Where we work</p>
                  {platformsMegaColumns.map((groups, i) => (
                    <MegaCol key={i} groups={groups} />
                  ))}
                  <Link prefetch={false} href="/platforms/" className="mega-view-all">
                    View All {PLATFORM_COUNT} Platforms
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
                <PlatformsMotion
                  foot={
                    <>
                      <p className="mega-foot-title">{platformsFoot.title}</p>
                      <ul>
                        {platformsFoot.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </>
                  }
                />
              </div>
            </div>
          </div>

          <div className="nav-item">
            <Link prefetch={false} className="nav-link" href="/industries/">
              Industries <span className="caret">▾</span>
            </Link>
            <div className="mega mega-industries">
              <div className="mega-shell">
                <div className="mega-cols">
                  <p className="mega-head">Categories we know properly</p>
                  {chunk(industriesLinks, [4, 3, 3]).map((links, i) => (
                    <MegaCol key={i} groups={[{ links }]} />
                  ))}
                </div>
                <IndustriesMotion foot={<MegaFooter foot={industriesFoot} />} />
              </div>
            </div>
          </div>

          <div className="nav-item">
            <Link prefetch={false} className="nav-link" href="/locations-we-serve/">
              Locations <span className="caret">▾</span>
            </Link>
            <div className="mega mega-locations">
              <div className="mega-shell">
                <div className="mega-cols">
                  <p className="mega-head">Markets we serve</p>
                  {chunk(locationsLinks, [5, 4, 4]).map((links, i) => (
                    <MegaCol key={i} groups={[{ links }]} />
                  ))}
                </div>
                <LocationsMotion foot={<MegaFooter foot={locationsFoot} />} />
              </div>
            </div>
          </div>

          <div className="nav-item">
            <Link prefetch={false} className="nav-link" href="/resources/">
              Resources <span className="caret">▾</span>
            </Link>
            <div className="mega mega-resources">
              <div className="mega-shell">
                <div className="mega-cols">
                  <p className="mega-head">The library</p>
                  <MegaCol groups={[resourcesGroups[0], resourcesGroups[1]]} />
                  <MegaCol groups={[resourcesGroups[2], resourcesGroups[3]]} />
                  <MegaCol groups={[resourcesGroups[4]]} />
                </div>
                <ResourcesMotion foot={<MegaFooter foot={resourcesFoot} />} />
              </div>
            </div>
          </div>

          <div className="nav-item">
            <Link prefetch={false} className="nav-link" href="/contact/">
              Contact
            </Link>
          </div>
        </nav>

        <div className="header-actions">
          <a className="header-phone" href="tel:+15550102400">
            <i className="fa-solid fa-phone" aria-hidden="true" /> +1 (555) 010-2400
          </a>
          <a className="btn" href="https://calendly.com/dazzlecommerce/30min">
            Get Free Strategy Call
          </a>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? "Close ✕" : "Menu ☰"}
        </button>
      </div>

      <nav id="mobile-nav" className={`mobile-nav${mobileOpen ? " open" : ""}`} aria-label="Mobile navigation">
        <p className="mobile-group">Services</p>
        {servicesLinks.map((l) => (
          <Link prefetch={false} key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
            {l.label}
          </Link>
        ))}
        <p className="mobile-group">Platforms</p>
        {platformsMegaColumns.flat().map((g) => (
          <div key={g.title}>
            <p className="mobile-subgroup">{g.title}</p>
            {g.links.map((l) => (
              <Link prefetch={false} key={l.href + l.label} href={l.href} onClick={() => setMobileOpen(false)}>
                {l.label}
              </Link>
            ))}
          </div>
        ))}
        <Link prefetch={false} href="/platforms/" className="mobile-view-all" onClick={() => setMobileOpen(false)}>
          View All {PLATFORM_COUNT} Platforms
          <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        </Link>
        <p className="mobile-group">Industries</p>
        {industriesLinks.map((l) => (
          <Link prefetch={false} key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
            {l.label}
          </Link>
        ))}
        <p className="mobile-group">Locations</p>
        {locationsLinks.map((l) => (
          <Link prefetch={false} key={l.href + l.label} href={l.href} onClick={() => setMobileOpen(false)}>
            {l.label}
          </Link>
        ))}
        <p className="mobile-group">Resources</p>
        {resourcesGroups.flatMap((g) => g.links).map((l) => (
          <Link prefetch={false} key={l.href + l.label} href={l.href} onClick={() => setMobileOpen(false)}>
            {l.label}
          </Link>
        ))}
        <p className="mobile-group">Company</p>
        <Link prefetch={false} href="/contact/" onClick={() => setMobileOpen(false)}>
          Contact
        </Link>
        <Link prefetch={false} href="/book-a-strategy-call/" onClick={() => setMobileOpen(false)}>
          Book a Strategy Call
        </Link>
        <Link prefetch={false} href="/pricing/" onClick={() => setMobileOpen(false)}>
          Pricing
        </Link>
        <a href="tel:+15550102400">+1 (555) 010-2400</a>
        <a href="https://calendly.com/dazzlecommerce/30min">Get Free Strategy Call</a>
      </nav>
    </header>
  );
}
