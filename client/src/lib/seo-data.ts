import { COMPANY_INFO, SEO_TITLES, SEO_DESCRIPTIONS } from "./constants";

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
  const defaultImage =
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630";

  const pages: Record<string, SEOData> = {
    home: {
      title: "Aurora Digital - Driving Measurable Business Growth",
      description:
        "Aurora Digital helps businesses increase revenue and acquire new customers through proven digital marketing strategies.",
      canonical: baseUrl,
      openGraph: {
        title: "Aurora Digital - Driving Measurable Business Growth",
        description:
          "We deliver digital marketing solutions that drive revenue, leads, and measurable growth for businesses of all sizes.",
        image: defaultImage,
        url: baseUrl,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Aurora Digital - Driving Measurable Business Growth",
        description:
          "Proven strategies to grow your business, attract new customers, and boost revenue.",
        image: defaultImage,
      },
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: COMPANY_INFO.name,
        description: COMPANY_INFO.description,
        url: COMPANY_INFO.website,
        telephone: COMPANY_INFO.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY_INFO.address.street,
          addressLocality: COMPANY_INFO.address.city,
          addressRegion: COMPANY_INFO.address.state,
          postalCode: COMPANY_INFO.address.zip,
          addressCountry: COMPANY_INFO.address.country,
        },
        sameAs: [COMPANY_INFO.social.linkedin],
      },
    },
    about: {
      title: "About Aurora Digital | Results-Driven Marketing Experts",
      description:
        "Meet the team behind Aurora Digital. We help businesses achieve measurable revenue growth, acquire more customers, and optimize online performance.",
      canonical: `${baseUrl}/about`,
      openGraph: {
        title: "About Aurora Digital | Marketing Experts",
        description:
          "We specialize in turning websites and digital campaigns into measurable business growth.",
        image: defaultImage,
        url: `${baseUrl}/about`,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "About Aurora Digital | Marketing Experts",
        description:
          "Learn how Aurora Digital helps businesses grow revenue and attract new customers.",
        image: defaultImage,
      },
    },
    services: {
      title: "Digital Marketing Services | Aurora Digital",
      description:
        "Full-suite digital marketing services designed to increase revenue, generate leads, and optimize online performance for your business.",
      canonical: `${baseUrl}/services`,
      openGraph: {
        title: "Digital Marketing Services | Aurora Digital",
        description:
          "Website creation, optimization, SEO, and marketing strategies to drive measurable results for businesses.",
        image: defaultImage,
        url: `${baseUrl}/services`,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Digital Marketing Services | Aurora Digital",
        description:
          "Proven digital marketing services that generate leads, increase revenue, and deliver results.",
        image: defaultImage,
      },
    },
    portfolio: {
      title: "Portfolio & Case Studies | Aurora Digital",
      description:
        "See how we helped businesses increase revenue, gain customers, and improve online performance through our digital marketing projects.",
      canonical: `${baseUrl}/portfolio`,
      openGraph: {
        title: "Portfolio & Case Studies | Aurora Digital",
        description:
          "Real client results: increased sales, more leads, and measurable digital growth.",
        image: defaultImage,
        url: `${baseUrl}/portfolio`,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Portfolio & Case Studies | Aurora Digital",
        description:
          "Explore client success stories and measurable results achieved through our strategies.",
        image: defaultImage,
      },
    },
    process: {
      title: "Our Process | Aurora Digital",
      description:
        "Our proven approach: audit → optimize → convert. We deliver measurable growth and customer acquisition for your business.",
      canonical: `${baseUrl}/process`,
      openGraph: {
        title: "Our Proven Process | Aurora Digital",
        description:
          "Step-by-step process to optimize your digital presence and generate measurable results for your business.",
        image: defaultImage,
        url: `${baseUrl}/process`,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Our Proven Process | Aurora Digital",
        description:
          "Audit, optimize, convert — measurable growth and revenue for your business.",
        image: defaultImage,
      },
    },
    contact: {
      title: "Contact Aurora Digital | Free Strategy Session",
      description:
        "Book your free strategy session and discover how Aurora Digital can help your business increase revenue, leads, and customer acquisition.",
      canonical: `${baseUrl}/contact`,
      openGraph: {
        title: "Contact Aurora Digital | Free Strategy Session",
        description:
          "Get a custom digital marketing plan and start generating measurable results for your business.",
        image: defaultImage,
        url: `${baseUrl}/contact`,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Contact Aurora Digital | Free Strategy Session",
        description:
          "Book your consultation to discover strategies that grow revenue and attract new customers.",
        image: defaultImage,
      },
    },
  };

  return pages[page] || pages.home;
};
