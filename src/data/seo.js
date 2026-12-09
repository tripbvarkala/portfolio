import { site, services, places } from './site';
import { homePageData, aboutPageData, contactPageData, servicePagesData, whyPhotos } from './pages';

export const SITE_URL = site.domain;
export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

const ROUTE_CONFIGS = {
  '/': {
    path: '/',
    title: homePageData.title,
    desc: homePageData.desc,
    pageType: 'WebPage',
    ogImage: '/assets/images/hero/home-hero-desktop.webp',
    ogImageWidth: 1913,
    ogImageHeight: 822,
    ogImageAlt: homePageData.heroFull.imageAlt,
    priority: '1.0',
    changefreq: 'weekly',
    indexable: true,
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/about/': {
    path: '/about/',
    title: aboutPageData.title,
    desc: 'Who we are, what we offer and our connection with Varkala: budget stays near North Cliff, surf lessons, Hatha yoga, mangrove kayaking, and scooter rentals.',
    pageType: 'AboutPage',
    ogImage: '/assets/images/hero/about.webp',
    ogImageWidth: 1448,
    ogImageHeight: 1086,
    ogImageAlt: aboutPageData.hero.alt,
    priority: '0.8',
    changefreq: 'monthly',
    indexable: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about/' },
    ],
  },
  '/contact/': {
    path: '/contact/',
    title: contactPageData.title,
    desc: `Chat with Trip B Varkala on WhatsApp (${site.phone}), find us at Thiruvambadi Rd, Kurakkanni, Varkala on the map, and send a quick trip enquiry.`,
    pageType: 'ContactPage',
    ogImage: '/assets/images/experiences/kayaking-mangrove-group.webp',
    ogImageWidth: 1448,
    ogImageHeight: 1086,
    ogImageAlt: contactPageData.hero.alt,
    priority: '0.8',
    changefreq: 'monthly',
    indexable: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact/' },
    ],
  },
  '/stays/': {
    path: '/stays/',
    serviceId: 'stays',
    title: servicePagesData.stays.seo,
    desc: servicePagesData.stays.desc,
    pageType: 'WebPage',
    ogImage: '/assets/images/stays/standard-double-room.webp',
    ogImageWidth: 1448,
    ogImageHeight: 1086,
    ogImageAlt: servicePagesData.stays.heroAlt,
    priority: '0.9',
    changefreq: 'weekly',
    indexable: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Rooms & Stays', path: '/stays/' },
    ],
  },
  '/surfing/': {
    path: '/surfing/',
    serviceId: 'surfing',
    title: servicePagesData.surfing.seo,
    desc: servicePagesData.surfing.desc,
    pageType: 'WebPage',
    ogImage: '/assets/images/gallery/surf-popups.webp',
    ogImageWidth: 1448,
    ogImageHeight: 1086,
    ogImageAlt: servicePagesData.surfing.heroAlt,
    priority: '0.9',
    changefreq: 'weekly',
    indexable: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Surfing', path: '/surfing/' },
    ],
  },
  '/kayaking/': {
    path: '/kayaking/',
    serviceId: 'kayaking',
    title: servicePagesData.kayaking.seo,
    desc: servicePagesData.kayaking.desc,
    pageType: 'WebPage',
    ogImage: '/assets/images/about/mangrove-kayaks.webp',
    ogImageWidth: 1448,
    ogImageHeight: 1086,
    ogImageAlt: servicePagesData.kayaking.heroAlt,
    priority: '0.9',
    changefreq: 'weekly',
    indexable: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Kayaking', path: '/kayaking/' },
    ],
  },
  '/yoga/': {
    path: '/yoga/',
    serviceId: 'yoga',
    title: servicePagesData.yoga.seo,
    desc: servicePagesData.yoga.desc,
    pageType: 'WebPage',
    ogImage: '/assets/images/experiences/yoga-shala-session.webp',
    ogImageWidth: 1448,
    ogImageHeight: 1086,
    ogImageAlt: servicePagesData.yoga.heroAlt,
    priority: '0.9',
    changefreq: 'weekly',
    indexable: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Yoga & Wellness', path: '/yoga/' },
    ],
  },
  '/rentals/': {
    path: '/rentals/',
    serviceId: 'rentals',
    title: servicePagesData.rentals.seo,
    desc: servicePagesData.rentals.desc,
    pageType: 'WebPage',
    ogImage: '/assets/images/experiences/rentals-coastal-motorcycle.webp',
    ogImageWidth: 1024,
    ogImageHeight: 1536,
    ogImageAlt: servicePagesData.rentals.heroAlt,
    priority: '0.9',
    changefreq: 'weekly',
    indexable: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Scooter & Bike Rentals', path: '/rentals/' },
    ],
  },
  '/credits/': {
    path: '/credits/',
    title: 'Photo credits | Trip B Varkala',
    desc: 'Sources and licences for temporary photos and video.',
    pageType: 'WebPage',
    ogImage: '/assets/images/hero/home-hero-desktop.webp',
    ogImageWidth: 1913,
    ogImageHeight: 822,
    ogImageAlt: homePageData.heroFull.imageAlt,
    robots: 'noindex, follow',
    indexable: false,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Photo credits', path: '/credits/' },
    ],
  },
};

export function normalizePath(path = '/') {
  if (!path || path === '/') return '/';
  return `/${path.replace(/^\/+|\/+$/g, '')}/`;
}

export function getRouteMeta(path = '/', overrides = {}) {
  const norm = normalizePath(path);
  const base = ROUTE_CONFIGS[norm] || {
    path: norm,
    title: overrides.title || site.name,
    desc: overrides.desc || homePageData.desc,
    pageType: 'WebPage',
    ogImage: '/assets/images/hero/home-hero-desktop.webp',
    ogImageWidth: 1913,
    ogImageHeight: 822,
    ogImageAlt: homePageData.heroFull.imageAlt,
    robots: overrides.robots || DEFAULT_ROBOTS,
    breadcrumbs: [{ name: 'Home', path: '/' }],
  };

  return {
    ...base,
    ...overrides,
    path: norm,
    url: `${SITE_URL}${norm}`,
    ogImageUrl: `${SITE_URL}${overrides.ogImage || base.ogImage}`,
    ogImageType: (overrides.ogImage || base.ogImage).endsWith('.jpg') ? 'image/jpeg' : 'image/webp',
    robots: overrides.robots || base.robots || DEFAULT_ROBOTS,
  };
}

export const PRERENDER_ROUTES = Object.keys(ROUTE_CONFIGS);
export const INDEXABLE_ROUTES = PRERENDER_ROUTES.filter((r) => ROUTE_CONFIGS[r].indexable);

const ORGANIZATION_NODE = {
  '@type': 'TravelAgency',
  '@id': `${SITE_URL}/#organization`,
  name: site.name,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/assets/images/brand/logo-full.webp`,
    width: 480,
    height: 493,
  },
  image: `${SITE_URL}/assets/images/hero/home-hero-desktop.webp`,
  telephone: site.phone,
  hasMap: site.mapsUrl,
  description: homePageData.desc,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Thiruvambadi Rd, Kurakkanni',
    addressLocality: 'Varkala',
    addressRegion: 'Kerala',
    postalCode: '695141',
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'City',
    name: 'Varkala',
    containedInPlace: {
      '@type': 'State',
      name: 'Kerala',
      containedInPlace: {
        '@type': 'Country',
        name: 'India',
      },
    },
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: site.phone,
    contactType: 'customer service',
    availableLanguage: ['English', 'Malayalam', 'Hindi'],
    url: `https://wa.me/${site.whatsapp}`,
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Varkala Experiences & Services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.name,
        description: s.line,
        url: `${SITE_URL}${s.url}`,
      },
    })),
  },
};

const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: site.name,
  description: homePageData.desc,
  inLanguage: 'en',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

function buildServiceNode(serviceId, url) {
  const provider = { '@id': `${SITE_URL}/#organization` };
  const areaServed = 'Varkala, Kerala, India';

  if (serviceId === 'stays') {
    return {
      '@type': 'LodgingBusiness',
      '@id': `${url}#service`,
      name: 'Trip B Varkala — Rooms & Stays',
      description: servicePagesData.stays.desc,
      url,
      image: `${SITE_URL}/assets/images/stays/standard-double-room.webp`,
      telephone: site.phone,
      address: ORGANIZATION_NODE.address,
      hasMap: site.mapsUrl,
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Air Conditioning (A/C)', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Hot Water', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Complimentary Wi-Fi', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Dedicated Parking', value: true },
      ],
      parentOrganization: provider,
    };
  }

  if (serviceId === 'surfing') {
    return {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: 'Surfing Lessons & Surfboard Rentals in Varkala',
      serviceType: 'Surfing Lessons & Board Rentals',
      description: servicePagesData.surfing.desc,
      url,
      image: `${SITE_URL}/assets/images/gallery/surf-popups.webp`,
      provider,
      areaServed,
    };
  }

  if (serviceId === 'kayaking') {
    return {
      '@type': 'TouristTrip',
      '@id': `${url}#service`,
      name: 'Paravoor Backwater & Mangrove Kayaking Tours',
      touristType: 'Beginners, Non-Swimmers, Families & Nature Travellers',
      description: servicePagesData.kayaking.desc,
      url,
      image: `${SITE_URL}/assets/images/about/mangrove-kayaks.webp`,
      provider,
      itinerary: [
        { '@type': 'Place', name: 'Sheltered Mangrove Tunnels, Paravoor' },
        { '@type': 'Place', name: 'Palm-Lined Backwater Canals, Paravoor & Kappil' },
        { '@type': 'Place', name: 'Open Baywaters & Paravoor Lake' },
      ],
    };
  }

  if (serviceId === 'yoga') {
    return {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: 'Traditional Hatha Yoga at North Cliff, Varkala',
      serviceType: 'Yoga & Wellness Classes',
      description: servicePagesData.yoga.desc,
      url,
      image: `${SITE_URL}/assets/images/experiences/yoga-shala-session.webp`,
      provider,
      areaServed,
      instructor: {
        '@type': 'Person',
        name: 'Master Sunil Kumar',
        description: 'Traditional Hatha Yoga Instructor with 32 years of experience.',
      },
    };
  }

  if (serviceId === 'rentals') {
    return {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: 'Scooter & Bike Rentals in Varkala',
      serviceType: 'Scooter & Motorcycle Rental',
      description: servicePagesData.rentals.desc,
      url,
      image: `${SITE_URL}/assets/images/experiences/rentals-coastal-motorcycle.webp`,
      provider,
      areaServed,
    };
  }

  return null;
}

export function buildJsonLd(meta) {
  const graph = [
    ORGANIZATION_NODE,
    WEBSITE_NODE,
    {
      '@type': meta.pageType || 'WebPage',
      '@id': `${meta.url}#webpage`,
      url: meta.url,
      name: meta.title,
      description: meta.desc,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: meta.ogImageUrl,
        width: meta.ogImageWidth,
        height: meta.ogImageHeight,
      },
      breadcrumb: { '@id': `${meta.url}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${meta.url}#breadcrumb`,
      itemListElement: (meta.breadcrumbs || []).map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.path}`,
      })),
    },
  ];

  if (meta.serviceId) {
    const serviceNode = buildServiceNode(meta.serviceId, meta.url);
    if (serviceNode) graph.push(serviceNode);

    const faqItems = servicePagesData[meta.serviceId]?.faq;
    if (faqItems?.length) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${meta.url}#faq`,
        mainEntity: faqItems.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: answer,
          },
        })),
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderHeadTags(meta) {
  const jsonLd = JSON.stringify(buildJsonLd(meta));
  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.desc)}" />`,
    `<meta name="robots" content="${escapeAttr(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeAttr(meta.url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeAttr(site.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.desc)}" />`,
    `<meta property="og:url" content="${escapeAttr(meta.url)}" />`,
    `<meta property="og:image" content="${escapeAttr(meta.ogImageUrl)}" />`,
    `<meta property="og:image:width" content="${meta.ogImageWidth}" />`,
    `<meta property="og:image:height" content="${meta.ogImageHeight}" />`,
    `<meta property="og:image:type" content="${escapeAttr(meta.ogImageType)}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(meta.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.desc)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(meta.ogImageAlt)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}

function collectLocalImages(obj, set = new Set()) {
  if (!obj) return set;
  if (typeof obj === 'string') {
    if (obj.startsWith('/assets/images/')) set.add(obj);
    return set;
  }
  if (Array.isArray(obj)) {
    for (const item of obj) collectLocalImages(item, set);
    return set;
  }
  if (typeof obj === 'object') {
    for (const val of Object.values(obj)) collectLocalImages(val, set);
  }
  return set;
}

export function getPageImages(path) {
  const images = new Set();
  if (path === '/') {
    collectLocalImages(homePageData, images);
  } else if (path === '/about/') {
    collectLocalImages(aboutPageData, images);
  } else if (path === '/contact/') {
    collectLocalImages(contactPageData, images);
  } else {
    const id = path.replace(/^\/|\/$/g, '');
    if (servicePagesData[id]) {
      collectLocalImages(servicePagesData[id], images);
      if (id === 'rentals') {
        places.forEach((p) => {
          if (p.photo?.startsWith('/assets/images/')) images.add(p.photo);
        });
      }
      if (id === 'surfing') {
        whyPhotos.forEach((p) => {
          if (p.src?.startsWith('/assets/images/')) images.add(p.src);
        });
      }
    }
  }
  return [...images].map((imgPath) => `${SITE_URL}${imgPath}`);
}

export function buildSitemapXml(lastmod = new Date().toISOString().slice(0, 10)) {
  const escapeXml = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const urls = INDEXABLE_ROUTES.map((routePath) => {
    const meta = getRouteMeta(routePath);
    const images = getPageImages(routePath);
    const imageNodes = images
      .map((imgUrl) => `    <image:image>\n      <image:loc>${escapeXml(imgUrl)}</image:loc>\n    </image:image>`)
      .join('\n');

    return [
      '  <url>',
      `    <loc>${escapeXml(meta.url)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${meta.changefreq}</changefreq>`,
      `    <priority>${meta.priority}</priority>`,
      imageNodes,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
}
