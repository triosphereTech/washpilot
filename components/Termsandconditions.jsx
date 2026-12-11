 "use client";

import { useEffect, useRef, useState } from "react";

const HERO_BG = "/images/HeroBg.webp";

const sections = [
  { id: "s1", num: "1", title: "About Zenoel" },
  { id: "s2", num: "2", title: "Definitions" },
  { id: "s3", num: "3", title: "Eligibility" },
  { id: "s4", num: "4", title: "Accounts" },
  { id: "s5", num: "5", title: "Subscription and Free Trial" },
  { id: "s6", num: "6", title: "Payment and Fees" },
  { id: "s7", num: "7", title: "Mobile Apps" },
  { id: "s8", num: "8", title: "Your Data (User Content)" },
  { id: "s9", num: "9", title: "Messages and Notifications" },
  { id: "s10", num: "10", title: "Acceptable Use" },
  { id: "s11", num: "11", title: "Intellectual Property" },
  { id: "s12", num: "12", title: "Third-Party Services" },
  { id: "s13", num: "13", title: "Availability and Disclaimer" },
  { id: "s14", num: "14", title: "Limitation of Liability" },
  { id: "s15", num: "15", title: "Indemnity" },
  { id: "s16", num: "16", title: "Suspension, Termination and Account Deletion" },
  { id: "s17", num: "17", title: "Changes to These Terms" },
  { id: "s18", num: "18", title: "Governing Law and Jurisdiction" },
  { id: "s19", num: "19", title: "Grievance Officer and Contact" },
  { id: "s20", num: "20", title: "General" },
];

function SectionHeading({ num, children }) {
  return (
    <div className="flex items-baseline gap-[14px] mb-5">
      <span className="text-[24px] font-semibold text-black [font-variant-numeric:tabular-nums]">
        {num}
      </span>
      <h2 className="text-[23px] font-semibold m-0 tracking-[-0.2px]">
        {children}
      </h2>
    </div>
  );
}

function P({ children, style }) {
  return (
    <p
      className="text-[#384056] leading-[1.75] mb-[14px] max-w-[72ch] text-[15.5px]"
      style={style}
    >
      {children}
    </p>
  );
}

function Ul({ children }) {
  return (
    <ul className="pl-5 mt-2 mb-4 text-[#384056] leading-[1.8] max-w-[72ch] text-[15.5px]">
      {children}
    </ul>
  );
}

function Li({ children }) {
  return <li className="mb-1.5">{children}</li>;
}

function Strong({ children }) {
  return <strong className="text-[#1c2130] font-semibold">{children}</strong>;
}

function SubHeading({ children }) {
  return (
    <p className="text-[14.5px] font-semibold text-[#1c2130] mt-[22px] mb-2">
      {children}
    </p>
  );
}

function Callout({ children }) {
  return (
    <div className="border-t border-b border-[#e4e1d8] py-5 lg:py-[18px] lg:my-6 text-[14.5px] text-[#384056] leading-[1.7]">
      {children}
    </div>
  );
}

function InfoBox({ children }) {
  return <Callout>{children}</Callout>;
}

function WarningBox({ children }) {
  return <Callout>{children}</Callout>;
}

function DefItem({ term, children }) {
  return (
    <div className="border-b border-[#e4e1d8] py-4 flex gap-5 max-[600px]:flex-col max-[600px]:gap-1">
      <div className="font-semibold text-[14.5px] text-[#1c2130] min-w-[180px] flex-shrink-0">
        {term}
      </div>
      <div className="text-[14.5px] text-[#384056] leading-[1.7] max-w-[72ch]">
        {children}
      </div>
    </div>
  );
}

function TableOfContents({ active, onNavigate }) {
  return (
    <nav
      className="hidden lg:block sticky top-[100px] max-[860px]:static max-[860px]:mb-10 max-[860px]:pb-6 max-[860px]:border-b max-[860px]:border-[#e4e1d8]"
      aria-label="Table of contents"
    >
      <div className="flex flex-col max-[860px]:flex-row max-[860px]:flex-nowrap max-[860px]:overflow-x-auto max-[860px]:gap-[6px]">
        {sections.map((s) => {
          const isActive = active === s.id;

          return (
            <button
              key={s.id}
              onClick={() => onNavigate(s.id)}
              className={[
                "text-left text-sm leading-[1.4] transition-colors duration-150",
                "py-[7px] pl-4 border-l-2",
                "max-[860px]:whitespace-nowrap max-[860px]:border-l-0 max-[860px]:border-b-2",
                "max-[860px]:px-1 max-[860px]:py-1.5",
                isActive
                  ? "text-[#0249a2] border-[#0249a2] font-medium"
                  : "text-[#5b6474] border-[#e4e1d8] hover:text-[#1c2130]",
              ].join(" ")}
            >
              {s.title}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function ContactCard() {
  const rows = [
    { label: "Name", value: "Neel Patel" },
    { label: "Designation", value: "Grievance Officer, Zenoel" },
    { label: "Address", value: "Ahmedabad, Gujarat 380009, India" },
    { label: "Email", value: "info@zenoel.com" },
    { label: "Phone", value: "+91 79904 42127" },
  ];

  return (
    <div className="bg-[#eef2f8] rounded-[10px] py-[26px] px-7 mt-4 max-w-[480px]">
      <p className="font-semibold text-base text-[#1c2130] mb-4">
        Grievance Officer / Nodal Officer
      </p>

      {rows.map((r) => (
        <div
          className="flex gap-3 mb-[9px] text-sm text-[#384056]"
          key={r.label}
        >
          <span className="text-[#5b6474] min-w-[84px] flex-shrink-0">
            {r.label}
          </span>
          <span>{r.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function TermsAndConditions() {
  const [active, setActive] = useState("s1");
  const observerRef = useRef(null);

  useEffect(() => {
    if (typeof document === "undefined") return;

    if (!document.querySelector('meta[name="viewport"]')) {
      const meta = document.createElement("meta");
      meta.name = "viewport";
      meta.content = "width=device-width, initial-scale=1";
      document.head.appendChild(meta);
    }
  }, []);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    els.forEach((el) => observerRef.current.observe(el));

    return () =>
      observerRef.current && observerRef.current.disconnect();
  }, []);

  const handleNavigate = (id) => {
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="bg-white text-[#1c2130] min-h-screen">
      {/* Hero */}
      <div
        className="relative pt-24 pb-9 md:pt-28 md:pb-12 lg:pt-24 lg:pb-14 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(6,14,32,0.72) 0%, rgba(6,14,32,0.30) 100%), url('${HERO_BG}')`,
        }}
      >
        <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-8">
          <p className="text-[13px] text-white/[0.78] mb-[18px]">
            Legal document
          </p>

          <h1 className="text-[clamp(34px,5vw,52px)] font-semibold tracking-[-0.5px] mb-[18px] leading-[1.1] max-w-[14ch] text-white">
            Terms & Conditions
          </h1>

          <div className="text-white/[0.82] text-[14.5px] flex gap-2 flex-wrap">
            <span>Last Updated: December 11, 2026</span>
            <span>·</span>
            <span>Effective Date: December 11, 2026</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-8">
        <div className="grid grid-cols-1 gap-0 pt-8 pb-16 items-start md:pt-12 md:pb-20 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12 lg:pt-14 lg:pb-[100px] xl:grid-cols-[232px_minmax(0,1fr)] xl:gap-[72px]">
          <TableOfContents active={active} onNavigate={handleNavigate} />

          <div className="min-w-0">
            {/* S1 */}
            <section id="s1" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="1">{"About Zenoel"}</SectionHeading>
              <P>{"Zenoel (\"Zenoel\", \"we\", \"us\", \"our\") provides a software-as-a-service platform for car wash, car spa, detailing, PPF and vehicle service businesses, available as Android and iOS mobile apps, a web app and the website zenoel.com (together, the \"Platform\")."}</P>
              <P>{"These Terms & Conditions (\"Terms\") are a legal agreement between Zenoel and the business or person using the Platform (\"you\"). By creating an account or using the Platform, you agree to these Terms and to our Privacy Policy. If you do not agree, do not use the Platform."}</P>
            </section>

            {/* S2 */}
            <section id="s2" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="2">{"Definitions"}</SectionHeading>
              <DefItem term="Account Holder">{"The business that subscribes to Zenoel."}</DefItem>
              <DefItem term="Team Member">{"A staff member or sub-admin added by the Account Holder."}</DefItem>
              <DefItem term="End Customer">{"A customer of the Account Holder whose details are entered in the Platform."}</DefItem>
              <DefItem term="User Content">{"All data you enter in the Platform, such as customers, vehicles, bookings, invoices and expenses."}</DefItem>
              <DefItem term="Subscription">{"The paid Zenoel plan that gives access to the Platform."}</DefItem>
            </section>

            {/* S3 */}
            <section id="s3" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="3">{"Eligibility"}</SectionHeading>
              <P>{"You must be at least 18 years old and able to enter a binding contract. If you use the Platform for a business, you confirm that you are authorised to accept these Terms on its behalf. The Platform is intended for business use only."}</P>
            </section>

            {/* S4 */}
            <section id="s4" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="4">{"Accounts"}</SectionHeading>
              <Ul>
                <Li>{"Business accounts are created by Zenoel after a business signs up on zenoel.com, or by the Account Holder for its Team Members."}</Li>
                <Li>{"You must keep your account details accurate and up to date."}</Li>
                <Li>{"You are responsible for keeping your login details secure and for all activity under your account, including the actions of your Team Members."}</Li>
                <Li>{"Tell us immediately at info@zenoel.com if you suspect unauthorised access."}</Li>
              </Ul>
            </section>

            {/* S5 */}
            <section id="s5" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="5">{"Subscription and Free Trial"}</SectionHeading>
              <Ul>
                <Li>{"Access to the Platform requires an active Subscription. Plans may be monthly, quarterly, yearly or custom, and features depend on the plan."}</Li>
                <Li>{"We may offer a free trial of up to 30 days at our discretion. The trial is provided \"as is\" and may be changed or ended at any time."}</Li>
                <Li>{"If you do not subscribe when the trial ends, your account may be closed and its data deleted after reasonable notice, unless you export it first."}</Li>
                <Li>{"When a Subscription expires, access is paused. Your data is kept for a reasonable period so you can renew and continue."}</Li>
              </Ul>
            </section>

            {/* S6 */}
            <section id="s6" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="6">{"Payment and Fees"}</SectionHeading>
              <Ul>
                <Li>{"Subscriptions are sold directly to businesses by Zenoel. Payments are made outside the mobile apps through Razorpay (payment links, UPI, cards, net banking or AutoPay), under Razorpay’s own terms."}</Li>
                <Li>{"Fees are shown in your plan details or quotation and are exclusive of GST, which is charged as applicable. We issue GST-compliant invoices."}</Li>
                <Li>{"If AutoPay is turned on, the renewal fee is charged automatically on the renewal date. You can turn AutoPay off at any time before the renewal date."}</Li>
                <Li>{"Fees are non-refundable, including for partial periods or unused features, except where Indian law requires otherwise."}</Li>
                <Li>{"We may change fees with at least 15 days’ notice. New fees apply from your next renewal."}</Li>
                <Li>{"If a payment fails, access may be paused until payment is completed."}</Li>
              </Ul>
            </section>

            {/* S7 */}
            <section id="s7" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="7">{"Mobile Apps"}</SectionHeading>
              <P>{"The Zenoel mobile apps are available on the Apple App Store and Google Play. The apps are free to download and do not offer any in-app purchases. Zenoel Subscriptions are sold directly to businesses and paid outside the apps as described in Section 6."}</P>
              <P>{"Apple Inc. and Google LLC are not parties to these Terms and are not responsible for the Platform, its content, maintenance or support. Your use of the apps is also subject to the App Store and Google Play terms of service."}</P>
            </section>

            {/* S8 */}
            <section id="s8" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="8">{"Your Data (User Content)"}</SectionHeading>
              <Ul>
                <Li>{"You own your User Content. You give Zenoel a limited licence to store and process it only to provide the Platform to you."}</Li>
                <Li>{"You confirm that you have collected End Customer information lawfully and have any consent required to store it and to contact End Customers (for example, by sending bills on WhatsApp)."}</Li>
                <Li>{"You are the data controller for End Customer data and are responsible for responding to End Customer requests. We will help you do so."}</Li>
                <Li>{"How we handle personal information is described in our Privacy Policy."}</Li>
              </Ul>
            </section>

            {/* S9 */}
            <section id="s9" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="9">{"Messages and Notifications"}</SectionHeading>
              <Ul>
                <Li>{"By using the Platform, you agree to receive service messages about your account, bookings, payments and Subscription by email, SMS, WhatsApp and push notification."}</Li>
                <Li>{"Promotional messages are sent only if you have opted in, and you can opt out at any time."}</Li>
                <Li>{"When you turn on WhatsApp bill sending, the Platform sends bills and invoice PDFs to your End Customers on your behalf. Message limits may apply to your plan."}</Li>
              </Ul>
            </section>

            {/* S10 */}
            <section id="s10" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="10">{"Acceptable Use"}</SectionHeading>
              <P>{"You agree not to:"}</P>
              <Ul>
                <Li>{"use the Platform for any unlawful, fraudulent or harmful purpose;"}</Li>
                <Li>{"send spam or unwanted messages to End Customers;"}</Li>
                <Li>{"upload content that infringes the rights of others or contains malware;"}</Li>
                <Li>{"try to access other businesses’ data, or test, scan or break the Platform’s security;"}</Li>
                <Li>{"copy, resell, reverse-engineer or create competing products from the Platform;"}</Li>
                <Li>{"share your login with anyone other than your authorised Team Members."}</Li>
              </Ul>
            </section>

            {/* S11 */}
            <section id="s11" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="11">{"Intellectual Property"}</SectionHeading>
              <P>{"The Platform, including its software, design, logos and the Zenoel name, belongs to Zenoel and its licensors. These Terms give you a limited, non-exclusive, non-transferable right to use the Platform during your Subscription. No other rights are granted."}</P>
            </section>

            {/* S12 */}
            <section id="s12" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="12">{"Third-Party Services"}</SectionHeading>
              <P>{"The Platform uses third-party services such as cloud hosting, WhatsApp messaging providers, Razorpay, email delivery and push notification services. Their own terms apply, and we are not responsible for their outages or changes. We may add, change or remove integrations."}</P>
            </section>

            {/* S13 */}
            <section id="s13" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="13">{"Availability and Disclaimer"}</SectionHeading>
              <P>{"We work to keep the Platform available and reliable, but it is provided \"as is\" and \"as available\". We do not guarantee that it will be uninterrupted or error-free. You are responsible for checking invoices, tax amounts and reports before relying on them."}</P>
            </section>

            {/* S14 */}
            <section id="s14" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="14">{"Limitation of Liability"}</SectionHeading>
              <P>{"To the extent permitted by law, Zenoel is not liable for any indirect, incidental or consequential loss, including loss of profit, revenue or data. Our total liability for any claim is limited to the fees you paid to Zenoel in the 3 months before the event that gave rise to the claim."}</P>
            </section>

            {/* S15 */}
            <section id="s15" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="15">{"Indemnity"}</SectionHeading>
              <P>{"You agree to compensate Zenoel for any claims, losses or costs arising from your breach of these Terms, your User Content, or messages sent to your End Customers through the Platform."}</P>
            </section>

            {/* S16 */}
            <section id="s16" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="16">{"Suspension, Termination and Account Deletion"}</SectionHeading>
              <Ul>
                <Li>{"You can stop using the Platform at any time. You can permanently delete your account in the app from Profile → Delete account, at zenoel.com/delete-account, or by emailing info@zenoel.com."}</Li>
                <Li>{"We may suspend or close an account for breach of these Terms, non-payment, suspected fraud or misuse, or where required by law, with notice where reasonably possible."}</Li>
                <Li>{"After closure, your data is deleted as described in our Privacy Policy, except records we must keep by law. Where practicable, we will give you a chance to export your data first."}</Li>
                <Li>{"Fees already paid are not refunded, and any amounts due become payable immediately."}</Li>
              </Ul>
            </section>

            {/* S17 */}
            <section id="s17" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="17">{"Changes to These Terms"}</SectionHeading>
              <P>{"We may update these Terms from time to time. We will post the new version on this page with a new \"Last updated\" date and notify Account Holders of important changes. Continuing to use the Platform after the changes means you accept them."}</P>
            </section>

            {/* S18 */}
            <section id="s18" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="18">{"Governing Law and Jurisdiction"}</SectionHeading>
              <P>{"These Terms are governed by the laws of India. Courts in Ahmedabad, Gujarat, India have exclusive jurisdiction over any dispute arising from these Terms or the Platform."}</P>
            </section>

            {/* S19 */}
            <section id="s19" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="19">{"Grievance Officer and Contact"}</SectionHeading>
              <P>{"For complaints or questions about these Terms, contact our Grievance Officer. We acknowledge complaints within 72 hours and aim to resolve them within 15 days."}</P>
              <ContactCard />
            </section>

            {/* S20 */}
            <section id="s20" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="20">{"General"}</SectionHeading>
              <Ul>
                <Li>{"If any part of these Terms is found invalid, the rest remains in effect."}</Li>
                <Li>{"Our failure to enforce a right is not a waiver of that right."}</Li>
                <Li>{"You may not transfer your account or these Terms without our written consent."}</Li>
                <Li>{"These Terms and our Privacy Policy are the entire agreement between you and Zenoel about the Platform."}</Li>
              </Ul>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
