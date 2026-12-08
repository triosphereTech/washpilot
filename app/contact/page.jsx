import ContactHero from "@/components/contact/ContactHero";
import ContactOffices from "@/components/contact/ContactOffices";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Zenoel | Automotive Business Management Software",
  description:
    "Get in touch with Zenoel. Ask about features, pricing or setup for your car wash, garage, service center or detailing studio.",
  openGraph: {
    title: "Contact Zenoel",
    description:
      "Talk to the Zenoel team about managing your automotive business from one platform.",
    type: "website",
  },
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactOffices />
      <ContactForm
        id="contact"
        showMessage
        title={
          <>
            Send us
            <br />
            a message
          </>
        }
        intro="Fill in your details and tell us what you need. We'll get back to you within one working day."
        submitLabel="Send message"
        subject="New contact enquiry — Zenoel website"
      />
    </main>
  );
}
