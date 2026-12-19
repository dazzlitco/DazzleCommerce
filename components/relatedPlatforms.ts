import { platformsGroups, servicesLinks, type NavLink } from "./nav";

/**
 * Contextual internal linking for the 484 platform pages.
 *
 * Related platforms are derived, not hand-listed per page, from three
 * layers in priority order:
 *   1. CURATED — hand-picked competitors / next channels for the majors.
 *   2. CLUSTERS — same-region, same-category or same-model sets (UK retail,
 *      India marketplaces, open-source storefronts, live commerce …),
 *      interleaved round-robin and rotated to start after the current
 *      platform so links spread across a cluster instead of all pointing
 *      at its first members.
 *   3. The platform's nav group (components/nav.ts platformsGroups), whose
 *      order is already thematic, walked outwards from the current page.
 *
 * Inbound guarantee: every page always links to the next two platforms in
 * its nav group (cyclically), so every one of the 484 pages receives at
 * least two inbound links from this system alone, however curated or
 * cluster picks fall. Verified against the built HTML when this shipped.
 *
 * Cluster / curated entries are slug prefixes ("shopee", "base-japan"),
 * resolved against the real nav slugs — an entry that matches nothing is
 * simply skipped, so a renamed platform degrades gracefully instead of
 * producing a dead link. Every emitted link comes from nav.ts itself.
 */

export type RelatedPlatform = {
  label: string;
  href: string;
  /** Descriptive anchor text, e.g. "Shopee seller management". */
  anchor: string;
  group: string;
};

type Entry = NavLink & { slug: string; group: string; index: number };

const ALL: Entry[] = platformsGroups.flatMap((g) =>
  g.links.map((l, index) => ({
    ...l,
    slug: l.href.replace(/^\/+|\/+$/g, ""),
    group: g.title ?? "Platforms",
    index,
  })),
);
const BY_SLUG = new Map(ALL.map((e) => [e.slug, e]));

/** Resolve a slug prefix to a platform; shortest matching slug wins. */
function resolve(prefix: string): Entry | undefined {
  if (BY_SLUG.has(prefix)) return BY_SLUG.get(prefix);
  let best: Entry | undefined;
  for (const e of ALL) {
    if (e.slug.startsWith(prefix + "-") && (!best || e.slug.length < best.slug.length)) best = e;
  }
  return best;
}

const CURATED: Record<string, string[]> = {
  "amazon-agency": ["walmart", "ebay", "tiktok-shop", "google-merchant", "shopify", "target-plus"],
  "shopify-agency": ["woocommerce", "bigcommerce", "amazon", "tiktok-shop", "google-merchant", "wix"],
  "woocommerce-agency": ["shopify", "prestashop", "bigcommerce", "adobe-commerce", "opencart", "shopware"],
  "bigcommerce-agency": ["shopify", "adobe-commerce", "woocommerce", "salesforce", "vtex", "commercetools"],
  "adobe-commerce-agency": ["shopify", "bigcommerce", "salesforce", "shopware", "spryker", "sap-commerce"],
  "walmart-marketplace-management": ["amazon", "target-plus", "ebay", "best-buy", "lowes", "google-merchant"],
  "ebay-store-management": ["amazon", "etsy", "walmart", "aliexpress", "onbuy", "back-market"],
  "etsy-shop-management": ["amazon", "ebay", "shopify", "not-on-the-high-street", "folksy", "pinterest"],
  "tiktok-shop-agency": ["instagram", "amazon", "shopee", "youtube", "whatnot", "shopify"],
  "google-merchant-center-management": ["amazon", "shopify", "microsoft-merchant", "walmart", "ebay", "youtube"],
  "aliexpress-seller-management": ["temu", "alibaba", "dhgate", "shein", "ebay", "joom"],
  "temu-seller-management": ["aliexpress", "shein", "amazon", "wish", "tiktok-shop", "joom"],
  "alibaba-b2b-agency": ["1688", "made-in-china", "dhgate", "global-sources", "indiamart", "aliexpress"],
  "shopee-seller-management": ["lazada", "tiktok-shop", "tokopedia", "zalora", "tiki", "daraz"],
  "lazada-seller-management": ["shopee", "tiktok-shop", "daraz", "tokopedia", "zalora", "blibli"],
  "daraz-seller-management": ["shopee", "lazada", "flipkart", "pickaboo", "bikroy", "ikman"],
  "flipkart-seller-management": ["amazon", "meesho", "myntra", "jiomart", "nykaa", "ondc"],
  "rakuten-seller-management": ["amazon", "yahoo-shopping", "mercari", "zozotown", "qoo10", "coupang"],
  "coupang-seller-management": ["naver", "gmarket", "11street", "auction-korea", "amazon", "rakuten"],
  "allegro-seller-management": ["amazon", "emag", "kaufland", "erli", "heureka", "ebay"],
  "zalando-seller-management": ["about-you", "asos", "boozt", "modivo", "otto", "farfetch"],
  "bol-com-seller-management": ["amazon", "coolblue", "wehkamp", "kaufland", "marktplaats", "cdiscount"],
  "trendyol-seller-management": ["hepsiburada", "n11", "amazon", "ciceksepeti", "pazarama", "zalando"],
  "mercado-libre-seller-management": ["amazon", "magalu", "americanas", "falabella", "shopee", "tiendanube"],
  "noon-seller-management": ["amazon", "namshi", "sharaf-dg", "mumzworld", "tradeling", "salla"],
  "jumia-seller-management": ["konga", "kilimall", "takealot", "jiji", "zando", "afrikrea"],
  "vinted-seller-management": ["depop", "vestiaire", "wallapop", "ebay", "poshmark", "kleinanzeigen"],
  "instagram-shopping-management": ["tiktok-shop", "facebook-shops", "pinterest", "youtube", "shopify", "snapchat"],
  "faire-wholesale-management": ["ankorstore", "qogita", "rangeme", "mable", "fashiongo", "shopify"],
  "wildberries-seller-management": ["ozon", "yandex", "megamarket", "lamoda", "kaspi", "avito"],
  "ozon-seller-management": ["wildberries", "yandex", "megamarket", "lamoda", "aliexpress", "avito"],
  "tmall-global-seller-management": ["jd-worldwide", "taobao", "pinduoduo", "douyin", "xiaohongshu", "vipshop"],
  "tesco-seller-management": ["amazon", "argos", "currys", "onbuy", "the-range", "ebay"],
  "back-market-seller-management": ["refurbed", "ebay", "swappa", "amazon", "cdiscount", "fnac"],
};

const CLUSTERS: string[][] = [
  // Storefronts
  ["shopify", "woocommerce", "bigcommerce", "adobe-commerce", "wix", "squarespace", "ecwid", "lightspeed", "shift4shop", "volusion"],
  ["woocommerce", "prestashop", "opencart", "medusa", "saleor", "vendure", "sylius", "spree", "bagisto", "cs-cart", "x-cart", "drupal-commerce", "shopware"],
  ["salesforce", "sap-commerce", "oracle", "hcl", "microsoft-dynamics", "commercetools", "elastic-path", "spryker", "vtex", "fabric", "kibo", "bloomreach", "commerce-layer", "orocommerce", "adobe-commerce"],
  ["wix", "squarespace", "duda", "weebly", "jimdo", "framer", "webflow", "square-online", "ecwid"],
  ["gumroad", "payhip", "sellfy", "fourthwall", "ko-fi", "patreon", "big-cartel", "kajabi", "teachable", "podia"],
  ["samcart", "thrivecart", "clickfunnels", "gohighlevel", "kajabi", "podia", "teachable"],
  ["salla", "zid", "expandcart", "wuilt", "youcan", "dukaan", "shopier"],
  ["tiendanube", "jumpseller", "tray", "loja-integrada", "vtex", "mercado-libre"],
  ["cafe24", "shopline", "youzan", "weimob", "shoplazza", "base-japan", "stores-japan", "makeshop", "dukaan"],
  ["medusa", "saleor", "vendure", "swell", "commercetools", "commerce-layer", "fabric", "elastic-path"],
  // Global / US
  ["amazon", "walmart", "ebay", "etsy", "target-plus", "best-buy", "tiktok-shop", "google-merchant"],
  ["target-plus", "kroger", "best-buy", "lowes", "macys", "nordstrom", "ulta", "kohls", "michaels", "bloomingdales", "jcpenney", "belk", "bed-bath", "uo-mrkt", "best-buy-canada", "newegg", "wayfair", "chewy", "houzz", "iherb"],
  ["aliexpress", "temu", "shein", "wish", "joom", "dhgate", "groupon", "tiktok-shop"],
  ["poshmark", "stockx", "goat", "grailed", "depop", "vinted", "mercari", "swappa", "back-market", "varagesale", "aptdeco", "complex-shop", "snkrdunk", "kream", "dewu"],
  ["whatnot", "fanatics-live", "palmstreet", "commentsold", "tcgplayer", "tiktok-shop", "complex-shop"],
  ["steam", "epic-games", "itch-io", "roblox", "minecraft", "fab", "unity", "cgtrader", "turbosquid", "superhive", "creative-market", "envato"],
  ["spreadshop", "teepublic", "redbubble", "society6", "zazzle", "etsy", "fourthwall"],
  ["instacart", "doordash", "blinkit", "zepto", "bigbasket", "talabat", "ifood", "rappi", "swiggy", "kurly", "jiomart"],
  ["google-merchant", "microsoft-merchant", "amazon", "walmart", "ebay", "shopify"],
  // Social
  ["instagram", "facebook-shops", "pinterest", "youtube", "snapchat", "tiktok-shop", "facebook-marketplace"],
  ["xiaohongshu", "kuaishou", "wechat", "douyin", "youzan", "weimob"],
  // Europe
  ["otto", "kaufland", "zalando", "mediamarkt", "hornbach", "check24", "conrad", "breuninger", "galeria", "obi", "bauhaus", "home24", "xxxlutz", "limango", "bestsecret", "douglas", "redcare", "fressnapf", "zooplus", "autodoc", "kleinanzeigen", "shopware"],
  ["argos", "currys", "john-lewis", "next", "boots", "onbuy", "debenhams", "bandq", "superdrug", "tesco", "the-range", "mountain-warehouse", "halfords", "not-on-the-high-street", "wolf-and-badger", "secret-sales", "brandalley", "folksy", "harvey-nichols", "asos"],
  ["cdiscount", "fnac", "la-redoute", "leroy-merlin", "decathlon", "carrefour", "auchan", "boulanger", "darty", "spartoo", "veepee", "showroomprive", "galeries-lafayette", "printemps", "maisons-du-monde", "cultura", "alltricks", "conforama", "e-leclerc", "bricomarche", "leboncoin", "back-market", "manomano"],
  ["zalando", "asos", "about-you", "boozt", "modivo", "breuninger", "douglas", "farfetch", "limango", "bestsecret", "veepee", "privalia", "showroomprive", "spartoo", "la-redoute", "next"],
  ["allegro", "emag", "alza", "heureka", "empik", "x-kom", "erli", "cel-ro", "altex", "modivo", "skroutz", "kaufland"],
  ["bol-com", "coolblue", "wehkamp", "cdon", "boozt", "tradera", "blocket", "finn-no", "dba-dk", "tori", "fyndiq", "marktplaats"],
  ["manomano", "leroy-merlin", "hornbach", "castorama", "bandq", "obi", "bauhaus", "home24", "xxxlutz", "maisons-du-monde", "conforama", "bricomarche", "wayfair", "houzz", "madeiramadeira", "pepperfry", "ohouse", "bunnings", "lowes"],
  ["mediamarkt", "fnac", "coolblue", "currys", "alza", "digitec-galaxus", "pccomponentes", "x-kom", "conrad", "autodoc", "refurbed", "back-market", "newegg", "kabum", "sharaf-dg"],
  ["trendyol", "hepsiburada", "n11", "ciceksepeti", "pazarama", "pttavm", "dolap", "letgo-turkey", "sahibinden", "shopier"],
  ["el-corte-ingles", "worten", "pccomponentes", "spartoo", "privalia", "subito", "eprice", "wallapop", "skroutz", "cdiscount"],
  ["digitec-galaxus", "manor", "ricardo-ch", "willhaben", "shpock", "otto", "zalando"],
  ["vinted", "depop", "vestiaire", "wallapop", "kleinanzeigen", "willhaben", "shpock", "subito", "tradera", "refurbed", "thredup", "the-realreal"],
  ["secret-sales", "brandalley", "veepee", "showroomprive", "privalia", "limango", "bestsecret", "groupon", "vipshop", "dafiti"],
  // Asia-Pacific
  ["shopee", "lazada", "tokopedia", "tiki", "blibli", "zalora", "carousell", "mudah", "tiktok-shop", "cho-tot", "kaidee"],
  ["flipkart", "meesho", "myntra", "blinkit", "zepto", "bigbasket", "nykaa", "ajio", "snapdeal", "tata-cliq", "firstcry", "pepperfry", "ondc", "jiomart", "swiggy", "dukaan"],
  ["tmall-global", "jd-worldwide", "pinduoduo", "douyin", "taobao", "vipshop", "suning", "dangdang", "zhuanzhuan", "dewu", "xiaohongshu", "kuaishou", "wechat", "xianyu", "aliexpress", "youzan"],
  ["rakuten", "mercari", "yahoo-shopping", "zozotown", "qoo10", "rakuma", "yahoo-fleamarket", "yahoo-auctions", "minne", "creema", "buyma", "snkrdunk", "base-japan", "stores-japan", "makeshop"],
  ["coupang", "naver", "gmarket", "11street", "musinsa", "ssg", "lotteon", "auction-korea", "ably", "zigzag", "ohouse", "bunjang", "kream", "idus", "kurly", "cafe24", "karrot"],
  ["kogan", "trade-me", "woolworths", "bunnings", "kmart-australia", "myer", "the-iconic", "mighty-ape", "the-warehouse-nz", "ebay"],
  ["hktvmall", "pchome", "momo", "pinkoi", "ruten", "shopee", "shopline"],
  ["daraz", "pickaboo", "bikroy", "ikman", "hamrobazar", "flipkart", "lazada"],
  // B2B
  ["alibaba", "1688", "made-in-china", "dhgate", "global-sources", "ec21", "hktdc", "taiwantrade", "tradewheel"],
  ["indiamart", "tradeindia", "exportersindia", "udaan", "moglix", "gem-india", "fibre2fashion", "exporthub"],
  ["europages", "thomasnet", "wlw", "kompass", "directindustry", "tradewheel", "exporthub", "go4worldbusiness", "ec21"],
  ["faire", "ankorstore", "qogita", "rangeme", "mable", "airgoods", "sary", "fashiongo", "orangeshine", "tradeling"],
  ["fashiongo", "joor", "nuorder", "orangeshine", "faire", "fibre2fashion", "ankorstore"],
  ["xometry", "fictiv", "hubs", "thomasnet", "directindustry", "moglix", "kompass"],
  // Russia & CIS
  ["wildberries", "ozon", "yandex", "megamarket", "lamoda", "avito", "vk-market", "mvideo", "citilink", "dns-shop", "livemaster", "flowwow", "kufar"],
  ["rozetka", "prom-ua", "epicentr", "shafa-ua", "kasta", "lalafo", "allegro"],
  ["kaspi", "uzum", "satu-kz", "999-md", "list-am", "tap-az", "extra-ge", "lalafo", "kufar"],
  // LatAm / MENA / Africa
  ["mercado-libre", "magalu", "americanas", "casas-bahia", "submarino", "netshoes", "madeiramadeira", "enjoei", "kabum", "ifood", "dafiti", "tiendanube", "tray", "loja-integrada"],
  ["mercado-libre", "falabella", "linio", "ripley", "sodimac", "liverpool", "coppel", "elektra", "claroshop", "paris-cl", "exito", "rappi", "jumpseller"],
  ["noon", "namshi", "talabat", "sharaf-dg", "ounass", "mumzworld", "6thstreet", "tradeling", "cartlow", "extra-saudi", "dubizzle", "haraj", "opensooq", "salla", "zid", "expandcart"],
  ["jumia", "takealot", "konga", "kilimall", "zando", "superbalist", "makro", "btech", "avito-ma", "tayara", "ouedkniss", "pigiame", "afrikrea", "jiji", "bob-shop"],
  ["digikala", "divar", "sheypoor", "basalam", "yad2", "opensooq"],
  // Classifieds
  ["facebook-marketplace", "craigslist", "kijiji", "leboncoin", "gumtree", "wallapop", "kleinanzeigen", "marktplaats", "offerup", "catawiki", "blocket", "finn-no"],
  ["olx", "dubizzle", "bikroy", "haraj", "opensooq", "cho-tot", "kaidee", "ikman", "hamrobazar", "xianyu", "karrot", "jiji", "sahibinden", "mudah"],
  // Niche
  ["farfetch", "mytheresa", "ssense", "vestiaire", "the-realreal", "chrono24", "1stdibs", "harvey-nichols", "printemps", "galeries-lafayette", "breuninger", "ounass"],
  ["reverb", "discogs", "abebooks", "1stdibs", "chairish", "artsy", "catawiki", "tcgplayer", "chrono24", "aptdeco", "dangdang"],
  ["redbubble", "society6", "zazzle", "creative-market", "envato", "spreadshop", "teepublic", "etsy", "gumroad"],
];

/** Descriptive anchor: label + the service the slug already promises. */
function anchorFor(e: Entry): string {
  const phrases: [RegExp, string][] = [
    [/-b2b-agency$/, "B2B agency"],
    [/-seller-management$/, "seller management"],
    [/-store-management$/, "store management"],
    [/-shop-management$/, "shop management"],
    [/-marketplace-management$/, "marketplace management"],
    [/-wholesale-management$/, "wholesale management"],
    [/-agency$/, "agency"],
    [/-management$/, "management"],
  ];
  let phrase = "eCommerce services";
  for (const [re, p] of phrases) if (re.test(e.slug)) { phrase = p; break; }
  // "Decathlon Marketplace" + "marketplace management" -> drop the echo.
  const first = phrase.split(" ")[0].toLowerCase();
  if (e.label.toLowerCase().endsWith(first)) phrase = phrase.split(" ").slice(1).join(" ") || phrase;
  return `${e.label} ${phrase}`;
}

export function platformBySlug(slug: string): Entry | undefined {
  return BY_SLUG.get(slug);
}

export function relatedPlatforms(slug: string, count = 8): RelatedPlatform[] {
  const self = BY_SLUG.get(slug);
  if (!self) return [];
  const group = ALL.filter((e) => e.group === self.group);
  const at = (offset: number) => group[(self.index + offset + group.length * 4) % group.length];
  // Reserved: next two in the nav group — the inbound-link guarantee.
  const reserved = [at(1), at(2)].filter((e) => e.slug !== slug);

  const candidates: Entry[] = [];
  const push = (e?: Entry) => {
    if (e && e.slug !== slug && !candidates.some((c) => c.slug === e.slug)) candidates.push(e);
  };
  (CURATED[slug] ?? []).forEach((p) => push(resolve(p)));

  // Cluster mates, each cluster rotated to start after self, interleaved.
  const mateLists = CLUSTERS.map((c) => c.map(resolve).filter((e): e is Entry => !!e))
    .filter((c) => c.some((e) => e.slug === slug))
    .map((c) => {
      const i = c.findIndex((e) => e.slug === slug);
      return [...c.slice(i + 1), ...c.slice(0, i)];
    });
  for (let i = 0; mateLists.some((l) => i < l.length); i++)
    mateLists.forEach((l) => push(l[i]));

  for (let d = 1; d < group.length; d++) { push(at(d)); push(at(-d)); }
  ALL.forEach(push); // last-resort fill, never reached in practice

  const picked: Entry[] = [];
  const take = (e: Entry) => {
    if (picked.length < count && !picked.some((p) => p.slug === e.slug)) picked.push(e);
  };
  candidates.slice(0, count - reserved.length).forEach(take);
  reserved.forEach(take);
  candidates.forEach(take);

  return picked.map((e) => ({ label: e.label, href: e.href, anchor: anchorFor(e), group: e.group }));
}

/** 2 fixed services per group + 1 rotated by slug, so pages don't all
 *  carry an identical service block. International Expansion is fixed for
 *  every non-storefront regional group. */
const SERVICE_PLAN: Record<string, { fixed: string[]; pool: string[] }> = {
  Storefronts: {
    fixed: ["/ecommerce-development/", "/ecommerce-web-design/"],
    pool: ["/ecommerce-seo/", "/conversion-rate-optimization/", "/email-retention-marketing/", "/ecommerce-marketing/"],
  },
  "B2B & Wholesale": {
    fixed: ["/marketplace-management-marketing/", "/international-ecommerce-expansion/"],
    pool: ["/ecommerce-seo/", "/ecommerce-management/", "/ecommerce-creative-content/"],
  },
  "Social Commerce": {
    fixed: ["/ecommerce-marketing/", "/ecommerce-creative-content/"],
    pool: ["/ecommerce-ppc/", "/marketplace-management-marketing/", "/email-retention-marketing/"],
  },
  "Niche & Vertical": {
    fixed: ["/marketplace-management-marketing/", "/ecommerce-product-photography/"],
    pool: ["/ecommerce-creative-content/", "/international-ecommerce-expansion/", "/ecommerce-seo/"],
  },
  "Global Marketplaces": {
    fixed: ["/marketplace-management-marketing/", "/ecommerce-ppc/"],
    pool: ["/ecommerce-creative-content/", "/international-ecommerce-expansion/", "/ecommerce-seo/", "/ecommerce-product-photography/"],
  },
};
const REGIONAL_PLAN = {
  fixed: ["/marketplace-management-marketing/", "/international-ecommerce-expansion/"],
  pool: ["/ecommerce-creative-content/", "/ecommerce-ppc/", "/ecommerce-seo/", "/ecommerce-management/"],
};

export function relatedServices(slug: string): NavLink[] {
  const self = BY_SLUG.get(slug);
  if (!self) return [];
  const plan = SERVICE_PLAN[self.group] ?? REGIONAL_PLAN;
  let hash = 0;
  for (const ch of slug) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const hrefs = [...plan.fixed, plan.pool[hash % plan.pool.length]];
  return hrefs
    .map((h) => servicesLinks.find((s) => s.href === h))
    .filter((s): s is NavLink => !!s);
}
