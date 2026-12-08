import "./globals.css";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});
export const metadata = {
  metadataBase: new URL("https://zenoel.com"),

  title: {
    default: "Zenoel - All-in-One Automotive Business Management Software",
    template: "%s | Zenoel",
  },

  description:
    "Zenoel is an all-in-one automotive business management platform for car washes, garages, auto service centers, repair shops, detailing studios, and car modification businesses. Manage customers, staff, billing, expenses, services, and daily operations in one place.",

  keywords: [
    "automotive business management software",
    "automotive management software",
    "automotive management system",
    "automotive business software",
    "vehicle service management software",
    "auto shop management software",
    "car wash management software",
    "car wash billing software",
    "car wash business management software",
    "car wash booking software",
    "car wash POS software",
    "car service management software",
    "car service center software",
    "auto service management software",
    "garage management software",
    "garage management system",
    "garage billing software",
    "auto repair shop management software",
    "auto repair software",
    "car detailing management software",
    "car detailing business software",
    "auto body shop management software",
    "car modification shop management software",
    "automotive workshop management software",
    "vehicle workshop management software",
    "customer management software",
    "staff management software",
    "expense management software",
    "billing and invoicing software",
    "service management software",
    "automotive business management India",
    "automotive business management USA",
    "automotive business management Canada",
    "automotive business management UK",
  ],

  authors: [{ name: "Zenoel" }],
  creator: "Zenoel",
  publisher: "Zenoel",

  applicationName: "Zenoel",
  category: "Business Software",

  /* =========================================
      FAVICON / SITE ICONS
  ========================================== */

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  manifest: "/site.webmanifest",

  /* =========================================
      OPEN GRAPH
  ========================================== */

  openGraph: {
    title: "Zenoel — All-in-One Automotive Business Management Software",

    description:
      "Manage your entire automotive business from one platform. Handle customers, staff, billing, expenses, services, payments, and daily operations with Zenoel.",

    type: "website",
    siteName: "Zenoel",
    locale: "en_US",

    url: "https://zenoel.com",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zenoel — Automotive Business Management Software",
      },
    ],
  },

  /* =========================================
      TWITTER / X
  ========================================== */

  twitter: {
    card: "summary_large_image",

    title:
      "Zenoel — All-in-One Automotive Business Management Software",

    description:
      "One platform for car washes, garages, auto service centers, repair shops, detailing studios, and automotive businesses.",

    images: ["/og-image.png"],
  },

  /* =========================================
      ROBOTS
  ========================================== */

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  /* =========================================
      CANONICAL
  ========================================== */

  alternates: {
    canonical: "/",
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
