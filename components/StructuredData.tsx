import { site } from "../lib/site";

const businessId = `${site.url}#business`;
const websiteId = `${site.url}#website`;
const homeUrl = site.url;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GeneralContractor",
      "@id": businessId,
      name: site.name,
      url: site.url,
      logo: `${site.url}${site.logo}`,
      image: `${site.url}${site.image}`,
      description: site.description,
      email: site.email,
      telephone: site.phoneNumbers,
      address: {
        "@type": "PostalAddress",
        ...site.address,
      },
      areaServed: {
        "@type": "City",
        name: site.serviceArea,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Interior design, fit-out and contracting services",
        itemListElement: site.services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: site.url,
      name: site.name,
      publisher: { "@id": businessId },
      inLanguage: "en-AE",
    },
    {
      "@type": "WebPage",
      "@id": `${homeUrl}#webpage`,
      url: homeUrl,
      name: site.title,
      description: site.description,
      isPartOf: { "@id": websiteId },
      about: { "@id": businessId },
      primaryImageOfPage: `${site.url}${site.image}`,
      inLanguage: "en-AE",
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
