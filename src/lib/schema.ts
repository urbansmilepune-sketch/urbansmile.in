import { SITE, STATS } from '../data/site';
import { PRICES } from '../data/prices';

// schema.org markup for the clinic. Google uses this for the map pack and knowledge panel.
export function dentistSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${SITE.url}/#clinic`,
    name: SITE.name,
    alternateName: SITE.alternateNames,
    url: SITE.url,
    telephone: '+919272097210',
    email: SITE.email,
    image: [`${SITE.url}/og.png`, `${SITE.url}/images/dr-manish-dighade.webp`],
    logo: `${SITE.url}/images/logo-mark.png`,
    priceRange: '₹₹',
    description: `${SITE.tagline}. Full mouth dental implants in 3 days, basal implants, root canal, braces and smile makeovers in Wakad, Pune, by ${SITE.doctor.name}.`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.line1,
      addressLocality: 'Wakad, Pune',
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapsUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: SITE.hours.open,
        closes: SITE.hours.close,
      },
    ],
    areaServed: ['Wakad', 'Hinjewadi', 'Baner', 'Pimple Saudagar', 'Pimple Nilakh', 'Aundh', 'Balewadi', 'Kothrud', 'Pimpri-Chinchwad', 'Pune'].map(
      (name) => ({ '@type': 'Place', name }),
    ),
    sameAs: [SITE.social.youtube, SITE.social.instagram, SITE.mapsUrl],
    founder: { '@id': `${SITE.url}/about#doctor` },
    employee: { '@id': `${SITE.url}/about#doctor` },
    medicalSpecialty: 'Dentistry',
    isAcceptingNewPatients: true,
    currenciesAccepted: 'INR',
    knowsAbout: ['Dental implants', 'Full mouth dental implants', 'Basal implants', 'Immediate loading implants', 'Root canal treatment', 'Orthodontics'],
    makesOffer: [
      { name: 'Single dental implant (implant only)', price: PRICES.implantOnly },
      { name: 'Full mouth fixed teeth on implants (both jaws)', price: PRICES.fullMouth },
    ].map((o) => ({
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: o.price,
      itemOffered: { '@type': 'Service', name: o.name },
    })),
    availableService: [
      'Full mouth dental implants',
      'Basal implants',
      'Single tooth implants',
      'Root canal treatment',
      'Orthodontics',
      'Smile makeover',
    ].map((name) => ({ '@type': 'MedicalProcedure', name })),
    slogan: `${STATS.implants} implants placed`,
  };
}

export function doctorSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE.url}/about#doctor`,
    name: SITE.doctor.name,
    jobTitle: 'Dental Implant Specialist',
    honorificPrefix: 'Dr.',
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Maharashtra University of Health Sciences (MUHS)' },
    memberOf: { '@type': 'Organization', name: 'International Congress of Oral Implantologists (ICOI)' },
    worksFor: { '@id': `${SITE.url}/#clinic` },
    url: `${SITE.url}/about`,
    image: `${SITE.url}/images/dr-manish-dighade.webp`,
    description: `${SITE.doctor.name} (${SITE.doctor.qualifications}) is the founder of ${SITE.name} in Wakad, Pune, practising since ${SITE.doctor.since} and focused on dental implant surgery, including full mouth and basal implants.`,
    knowsAbout: ['Dental implants', 'Full mouth rehabilitation', 'Basal implants', 'Immediate loading', 'Oral surgery'],
    sameAs: [SITE.social.youtube, SITE.social.instagram],
  };
}

// The site itself. Tells search and AI engines that the clinic publishes this site.
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    alternateName: SITE.alternateNames,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE.url}/#clinic` },
  };
}

// For treatment pages: marks the page as medical information from the doctor and clinic.
// Search and AI engines use this to judge who stands behind the advice (E-E-A-T).
export function medicalPageSchema(p: { url: string; name: string; description: string; about: string; updated?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${SITE.url}${p.url}#webpage`,
    url: `${SITE.url}${p.url}`,
    name: p.name,
    description: p.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@type': 'MedicalProcedure', name: p.about },
    audience: { '@type': 'MedicalAudience', audienceType: 'Patient' },
    author: { '@id': `${SITE.url}/about#doctor` },
    dateModified: p.updated ?? PAGES_UPDATED,
    publisher: { '@id': `${SITE.url}/#clinic` },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.quick-answer'] },
  };
}

// Date the treatment pages were last updated. Change it when their content changes.
export const PAGES_UPDATED = '2026-12-08';

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: SITE.url + it.url,
    })),
  };
}

// VideoObject for a clinic YouTube video. Put it on the page where the video is the main content.
export function videoSchema(v: { id: string; name: string; description: string; uploaded: string; duration?: string; language?: string; pageUrl: string; transcript?: string; chapters?: { start: number; end: number; name: string }[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${SITE.url}${v.pageUrl}#video`,
    name: v.name,
    description: v.description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`],
    uploadDate: v.uploaded,
    ...(v.duration ? { duration: v.duration } : {}),
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    inLanguage: v.language ?? 'mr',
    ...(v.transcript ? { transcript: v.transcript } : {}),
    ...(v.chapters?.length
      ? {
          hasPart: v.chapters.map((c) => ({
            '@type': 'Clip',
            name: c.name,
            startOffset: c.start,
            endOffset: c.end,
            url: `https://www.youtube.com/watch?v=${v.id}&t=${c.start}`,
          })),
        }
      : {}),
    publisher: { '@id': `${SITE.url}/#clinic` },
    contentLocation: {
      '@type': 'Place',
      name: `${SITE.name}, Wakad, Pune`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.address.line1,
        addressLocality: SITE.address.locality,
        addressRegion: SITE.address.region,
        postalCode: SITE.address.postalCode,
        addressCountry: SITE.address.country,
      },
      geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    },
    mainEntityOfPage: `${SITE.url}${v.pageUrl}`,
  };
}
