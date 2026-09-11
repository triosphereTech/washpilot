import AboutHero from "@/components/about/abouthero";
import AboutUs from "@/components/about/aboutus";
import Keywords from "@/components/about/keywords";
import ContactForm from "@/components/ContactForm";
import React from "react";
export const metadata = {
  title: "About Zenoel | Automotive Business Management Software",
  description:
    "Learn about Zenoel, an all-in-one platform helping car washes, garages, auto service centers, repair shops, detailing studios, and automotive businesses manage their operations.",
  keywords: [
    "about Zenoel",
    "automotive business management software",
    "automotive management software",
    "automotive business management platform",
    "car wash management software",
    "car service management software",
    "garage management software",
    "auto repair shop management software",
    "car detailing management software",
    "automotive workshop management software",
    "car modification management software",
    "vehicle service management software",
    "automotive business software",
  ],
  openGraph: {
    title: "About Zenoel | Automotive Business Management Software",
    description:
      "Discover how Zenoel helps automotive businesses manage customers, staff, billing, expenses, services, and daily operations from one platform.",
    type: "website",
    images: [
      {
        url: "og-image.png",
        width: 1200,
        height: 630,
        alt: "About Zenoel — Automotive Business Management Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Zenoel | Automotive Business Management Software",
    description:
      "One platform helping automotive businesses simplify operations, manage their teams, and grow their business.",
    images: ["/og-image.png"],
  },
  alternates: { canonical: "/about" },
};
const Page = () => {
  return (
    <>
      {" "}
      <AboutHero /> <AboutUs /> <Keywords /> <ContactForm />{" "}
    </>
  );
};
export default Page;
