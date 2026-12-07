import { SERVICES } from "@/data/site-data";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_PROFILES, TAGLINE } from "@/lib/seo";

/** Structured data so Google can show the business, services and contact details. */
export function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        slogan: TAGLINE,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/images/veltrixs-icon.png`, width: 282, height: 212 },
        image: `${SITE_URL}/opengraph-image`,
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        sameAs: SOCIAL_PROFILES,
        areaServed: "Worldwide",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: CONTACT_EMAIL,
          telephone: CONTACT_PHONE,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital marketing & technology services",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.description, provider: { "@id": `${SITE_URL}/#organization` } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: SITE_NAME,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // "<" escaped so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
