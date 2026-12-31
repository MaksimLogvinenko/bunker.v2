import { Great_Vibes, Inter } from "next/font/google";
import { siteDescription, siteUrl } from "@/helpers/seo";
import { contacts, hours, social } from "@/helpers/variebles";
import { Providers } from "./providers";
//components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
//styles
import "@/assets/css/fonts.css";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
  variable: "--font-inter",
});
const great = Great_Vibes({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  variable: "--font-great",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Кафе Bunker - Фастів",
    template: "Кафе Bunker - Фастів | %s",
  },
  description: siteDescription,
  openGraph: { type: "website", locale: "uk_UA", siteName: "Кафе Bunker" },
};

export const viewport = { themeColor: "#0D0D0D" };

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
      className={`${inter.variable} ${great.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="relative">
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
