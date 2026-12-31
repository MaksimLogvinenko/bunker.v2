import { Golos_Text, Great_Vibes, Unbounded } from "next/font/google";
import { contacts, hours, social } from "@/helpers/variebles";
import { siteDescription, siteUrl } from "@/helpers/seo";
import { Providers } from "./providers";
//components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
//styles
import "@/styles/globals.css";

const display = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
});
const body = Golos_Text({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
});
const script = Great_Vibes({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  variable: "--font-script",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Кафе Bunker - Фастів",
    template: "Кафе Bunker - Фастів | %s",
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "uk_UA",
    siteName: "Кафе Bunker",
  },
};

export const viewport = { themeColor: "#130a1a" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Bunker Cafe",
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.jpg`,
  telephone: "+380933817902",
  email: contacts[1].title,
  address: {
    "@type": "PostalAddress",
    streetAddress: "вул. Івана Ступака, 23",
    addressLocality: "Фастів",
    addressCountry: "UA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 50.0821347,
    longitude: 29.9233664,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: `${hours.open}:00`,
    closes: `${hours.close}:00`,
  },
  hasMenu: `${siteUrl}/menu`,
  sameAs: [social.instagram, social.facebook],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="uk"
      className={`${display.variable} ${body.variable} ${script.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
