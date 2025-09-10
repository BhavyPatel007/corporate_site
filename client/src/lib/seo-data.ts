import { COMPANY_INFO, SEO_TITLES, SEO_DESCRIPTIONS } from './constants';

export interface SEOData {
  title: string;
  description: string;
  canonical?: string;
  openGraph?: {
    title: string;
    description: string;
    image: string;
    url: string;
    type: string;
  };
  twitter?: {
    card: string;
    title: string;
    description: string;
    image: string;
  };
  jsonLd?: object;
}

export const getPageSEO = (page: string): SEOData => {
  const baseUrl = COMPANY_INFO.website;
  const defaultImage = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630";

  const pages: Record<string, SEOData> = {
    home: {
      title: SEO_TITLES[0],
      description: SEO_DESCRIPTIONS[0],
      canonical: baseUrl,
      openGraph: {
        title: "Aurora Digital - Local Revenue Acceleration",
        description: "San Diego's premier digital marketing agency helping local businesses grow measurable revenue through proven optimization strategies.",
        image: defaultImage,
        url: baseUrl,
        type: "website"
      },
      twitter: {
        card: "summary_large_image",
        title: "Aurora Digital - Local Revenue Acceleration",
        description: "San Diego's premier digital marketing agency helping local businesses grow measurable revenue.",
        image: defaultImage
      },
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": COMPANY_INFO.name,
        "description": COMPANY_INFO.description,
        "url": COMPANY_INFO.website,
        "telephone": COMPANY_INFO.phone,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": COMPANY_INFO.address.street,
          "addressLocality": COMPANY_INFO.address.city,
          "addressRegion": COMPANY_INFO.address.state,
          "postalCode": COMPANY_INFO.address.zip,
          "addressCountry": COMPANY_INFO.address.country
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": COMPANY_INFO.geo.latitude,
          "longitude": COMPANY_INFO.geo.longitude
        },
        "sameAs": [
          COMPANY_INFO.social.linkedin,
          COMPANY_INFO.social.twitter,
          COMPANY_INFO.social.facebook
        ],
        "serviceArea": {
          "@type": "GeoCircle",
          "geoMidpoint": {
            "@type": "GeoCoordinates",
            "latitude": COMPANY_INFO.geo.latitude,
            "longitude": COMPANY_INFO.geo.longitude
          },
          "geoRadius": "50"
        }
      }
    },
    about: {
      title: "About Aurora Digital | San Diego Digital Marketing Experts",
      description: "Learn about Aurora Digital's team of digital marketing experts helping San Diego businesses achieve measurable revenue growth through strategic optimization.",
      canonical: `${baseUrl}/about`,
      openGraph: {
        title: "About Aurora Digital | Digital Marketing Experts",
        description: "Meet the team behind San Diego's premier digital marketing agency. 15+ years experience, 200+ clients served, 98% retention rate.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630",
        url: `${baseUrl}/about`,
        type: "website"
      },
      twitter: {
        card: "summary_large_image",
        title: "About Aurora Digital | Digital Marketing Experts",
        description: "Meet the team behind San Diego's premier digital marketing agency.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630"
      }
    },
    services: {
      title: "Digital Marketing Services San Diego | Aurora Digital",
      description: "Complete digital marketing services for San Diego businesses. Website creation, optimization, local SEO, and conversion rate optimization with proven results.",
      canonical: `${baseUrl}/services`,
      openGraph: {
        title: "Digital Marketing Services | Aurora Digital San Diego",
        description: "Website creation, optimization, local SEO, and digital marketing services that drive measurable revenue growth for San Diego businesses.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630",
        url: `${baseUrl}/services`,
        type: "website"
      },
      twitter: {
        card: "summary_large_image",
        title: "Digital Marketing Services | Aurora Digital",
        description: "Complete digital marketing services for San Diego businesses with proven ROI.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630"
      }
    },
    portfolio: {
      title: "Portfolio & Case Studies | Aurora Digital San Diego",
      description: "See real results from our San Diego clients. Case studies showing 234% revenue increases, 445% more online orders, and proven digital marketing success.",
      canonical: `${baseUrl}/portfolio`,
      openGraph: {
        title: "Portfolio & Case Studies | Aurora Digital",
        description: "Real results from San Diego businesses: 234% revenue increases, 445% more online orders, and measurable digital marketing success.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630",
        url: `${baseUrl}/portfolio`,
        type: "website"
      },
      twitter: {
        card: "summary_large_image",
        title: "Portfolio & Case Studies | Aurora Digital",
        description: "Real results from San Diego businesses with proven digital marketing success.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630"
      }
    },
    process: {
      title: "Our Process | Audit → Optimize → Convert | Aurora Digital",
      description: "Learn about Aurora Digital's proven 3-step process: comprehensive audit, strategic optimization, and conversion-focused implementation for guaranteed results.",
      canonical: `${baseUrl}/process`,
      openGraph: {
        title: "Our Proven Process | Aurora Digital San Diego",
        description: "3-step process: audit → optimize → convert. Systematic approach ensuring measurable results for every San Diego business.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630",
        url: `${baseUrl}/process`,
        type: "website"
      },
      twitter: {
        card: "summary_large_image",
        title: "Our Proven Process | Aurora Digital",
        description: "Systematic approach ensuring measurable results for every business.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630"
      }
    },
    contact: {
      title: "Contact Aurora Digital | Free Strategy Session | San Diego",
      description: "Get your free 30-minute strategy session with Aurora Digital. Discuss your goals and get a custom digital marketing plan for your San Diego business.",
      canonical: `${baseUrl}/contact`,
      openGraph: {
        title: "Contact Aurora Digital | Free Strategy Session",
        description: "Book your free 30-minute strategy session. Custom digital marketing plans for San Diego businesses with proven results.",
        image: defaultImage,
        url: `${baseUrl}/contact`,
        type: "website"
      },
      twitter: {
        card: "summary_large_image",
        title: "Contact Aurora Digital | Free Strategy Session",
        description: "Book your free consultation with San Diego's premier digital marketing agency.",
        image: defaultImage
      }
    }
  };

  return pages[page] || pages.home;
};
