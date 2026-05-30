import React from "react";
import { Helmet } from "react-helmet-async";

const SITE = "https://shaners.com";
const BIZ_NAME = "Shaner's Pizza";
const PHONE = "+19419272708";
const PHONE_DISPLAY = "(941) 927-2708";
const ADDR = {
  street: "6500 Superior Ave",
  city: "Sarasota",
  region: "FL",
  zip: "34231",
  country: "US",
  neighborhood: "Gulf Gate Village",
};
const GEO = { lat: 27.2731, lng: -82.5079 };

export const BIZ = { SITE, BIZ_NAME, PHONE, PHONE_DISPLAY, ADDR, GEO };

export default function Seo({
  title,
  description,
  path = "/",
  image = "/img/pizza-hero.jpg",
  type = "website",
  schema,
}) {
  const fullTitle = title.includes(BIZ_NAME) ? title : `${title} | ${BIZ_NAME}`;
  const url = `${SITE}${path}`;
  const imageUrl = image.startsWith("http") ? image : `${SITE}${image}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={BIZ_NAME} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
}

export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE}/#restaurant`,
    name: BIZ_NAME,
    alternateName: "Shaner's Pizzeria",
    description:
      "Thin crust pizza, wings, hoagies, and a full sports bar in Gulf Gate Sarasota. Founded by former MLB pitcher Shane Rawley in 1991.",
    url: SITE,
    telephone: PHONE,
    image: `${SITE}/img/pizza-hero.jpg`,
    priceRange: "$$",
    servesCuisine: ["Pizza", "Italian", "American", "Bar Food"],
    paymentAccepted: "Cash, Credit Card",
    currenciesAccepted: "USD",
    foundingDate: "1991",
    founder: {
      "@type": "Person",
      name: "Shane Rawley",
      jobTitle: "Owner",
      description: "Former MLB pitcher, 1986 All-Star, 12 major league seasons.",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDR.street,
      addressLocality: ADDR.city,
      addressRegion: ADDR.region,
      postalCode: ADDR.zip,
      addressCountry: ADDR.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: GEO.lat,
      longitude: GEO.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "11:30",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "15:30",
        closes: "21:00",
      },
    ],
    acceptsReservations: false,
    hasMenu: `${SITE}/menu`,
    menu: `${SITE}/menu`,
    sameAs: [
      "https://www.facebook.com/ShanersPizza/",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "208",
    },
  };
}

export function citySchema(city) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Pizza Delivery and Takeout",
    provider: {
      "@type": "Restaurant",
      "@id": `${SITE}/#restaurant`,
      name: BIZ_NAME,
      telephone: PHONE,
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDR.street,
        addressLocality: ADDR.city,
        addressRegion: ADDR.region,
        postalCode: ADDR.zip,
      },
    },
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Sarasota County, Florida",
      },
    },
    description: city.blurb,
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function menuSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Shaner's Pizza Menu",
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Specialty Pizzas",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Margarita", offers: { "@type": "Offer", priceCurrency: "USD", price: "18" } },
          { "@type": "MenuItem", name: "Shane's Favorite", offers: { "@type": "Offer", priceCurrency: "USD", price: "18" } },
          { "@type": "MenuItem", name: "Veggie Lovers", offers: { "@type": "Offer", priceCurrency: "USD", price: "18" } },
          { "@type": "MenuItem", name: "Meat Lovers", offers: { "@type": "Offer", priceCurrency: "USD", price: "20" } },
          { "@type": "MenuItem", name: "Supreme", offers: { "@type": "Offer", priceCurrency: "USD", price: "21" } },
        ],
      },
      {
        "@type": "MenuSection",
        name: "Wings",
        hasMenuItem: [
          { "@type": "MenuItem", name: "6 Wings", offers: { "@type": "Offer", priceCurrency: "USD", price: "12" } },
          { "@type": "MenuItem", name: "12 Wings", offers: { "@type": "Offer", priceCurrency: "USD", price: "20" } },
          { "@type": "MenuItem", name: "18 Wings", offers: { "@type": "Offer", priceCurrency: "USD", price: "28" } },
        ],
      },
    ],
  };
}
