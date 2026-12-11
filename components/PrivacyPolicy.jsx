"use client";

import { useEffect, useRef, useState } from "react";

/* ─── dynamic bits kept in JS ─────────────────────────────── */

const HERO_BG = "/images/HeroBg.webp";

const sections = [
  { id: "s1", num: "1", title: "About Zenoel" },
  { id: "s2", num: "2", title: "Who This Policy Covers" },
  { id: "s3", num: "3", title: "Information We Collect" },
  { id: "s4", num: "4", title: "How We Collect Information" },
  { id: "s5", num: "5", title: "How We Use Information" },
  { id: "s6", num: "6", title: "Sharing of Information" },
  { id: "s7", num: "7", title: "Data Security" },
  { id: "s8", num: "8", title: "Data Storage" },
  { id: "s9", num: "9", title: "Cookies and Website Analytics" },
  { id: "s10", num: "10", title: "Your Rights and Choices" },
  { id: "s11", num: "11", title: "Deleting Your Account" },
  { id: "s12", num: "12", title: "Data Retention" },
  { id: "s13", num: "13", title: "Children" },
  { id: "s14", num: "14", title: "Third-Party Links and Services" },
  { id: "s15", num: "15", title: "Changes to This Policy" },
  { id: "s16", num: "16", title: "Grievance Officer" },
  { id: "s17", num: "17", title: "Governing Law" },
];

const collectionRows = [
  {
    method: "Directly from you",
    detail: "When you or your team create an account, set up your business or enter records.",
  },
  {
    method: "From your use of the Platform",
    detail: "For example, when a booking or invoice is created.",
  },
  {
    method: "From Razorpay",
    detail: "Payment status for Zenoel subscription payments made on the web.",
  },
  {
    method: "From your device",
    detail: "A push notification token, only after you allow notifications.",
  },
  {
    method: "From our website",
    detail: "Through cookies and Google Analytics on zenoel.com only.",
  },
];

/* ─── small building blocks (all Tailwind now, no custom CSS) ───────────── */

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

function P({ children }) {
  return (
    <p className="text-[#384056] leading-[1.75] mb-[14px] max-w-[72ch] text-[15.5px]">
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

function CollectionTable() {
  return (
    <div className="overflow-x-auto my-[18px] border-t border-[#e4e1d8]">
      <table className="w-full border-collapse text-[14.5px]">
        <thead>
          <tr>
            <th className="text-left pt-[10px] pr-5 pb-[10px] pl-0 font-semibold text-[12.5px] text-[#5b6474] border-b border-[#e4e1d8] whitespace-nowrap">
              Collection Method
            </th>
            <th className="text-left pt-[10px] pr-5 pb-[10px] pl-0 font-semibold text-[12.5px] text-[#5b6474] border-b border-[#e4e1d8] whitespace-nowrap">
              Details
            </th>
          </tr>
        </thead>
        <tbody>
          {collectionRows.map((row, i) => (
            <tr key={i}>
              <td className="pt-[14px] pr-5 pb-[14px] pl-0 border-b border-[#e4e1d8] align-top font-semibold text-[#1c2130] whitespace-nowrap">
                {row.method}
              </td>
              <td className="pt-[14px] pr-5 pb-[14px] pl-0 border-b border-[#e4e1d8] align-top text-[#384056] leading-[1.7]">
                {row.detail}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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
        <div className="flex gap-3 mb-[9px] text-sm text-[#384056]" key={r.label}>
          <span className="text-[#5b6474] min-w-[84px] flex-shrink-0">
            {r.label}
          </span>
          <span>{r.value}</span>
        </div>
      ))}
    </div>
  );
}

/* ─── sticky TOC with scroll-spy ─────────────────────────── */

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

/* ─── main page ───────────────────────────────────────────── */

export default function PrivacyPolicy() {
  const [active, setActive] = useState("s1");
  const observerRef = useRef(null);

  // Safety net: some app shells / layouts don't ship a viewport meta tag,
  // which makes mobile browsers render at a fixed desktop width and just
  // zoom out — so real @media / Tailwind breakpoints never fire. This makes
  // sure it's present regardless of what the root layout does.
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
    return () => observerRef.current && observerRef.current.disconnect();
  }, []);

  const handleNavigate = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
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
            Privacy Policy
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
            <Callout>
              <strong className="text-[#1c2130]">In short:</strong>{" "}
              {"we collect only what is needed to run Zenoel for your business. The mobile app has no ads, no tracking and no location access. We never sell your data, and you can delete your account instantly at any time from Profile → Delete account."}
            </Callout>

            {/* S1 */}
            <section id="s1" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="1">{"About Zenoel"}</SectionHeading>
              <P>{"Zenoel (\"Zenoel\", \"we\", \"us\", \"our\") is a software-as-a-service platform for car wash, car spa, detailing, PPF and vehicle service businesses. It is available as a mobile app for Android and iOS, as a web app, and through our website at zenoel.com (together, the \"Platform\")."}</P>
              <P>{"The Platform helps businesses manage bookings, customers and vehicles, services and packages, invoices and billing, payments, expenses, staff and reports."}</P>
              <P>{"This Privacy Policy explains what information we collect, how we use it, who we share it with, and the choices you have."}</P>
            </section>

            {/* S2 */}
            <section id="s2" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="2">{"Who This Policy Covers"}</SectionHeading>
              <Ul>
                <Li><Strong>{"Business Owners"}</Strong>{" — businesses that hold a Zenoel account (\"Account Holders\")."}</Li>
                <Li><Strong>{"Team Members"}</Strong>{" — staff and sub-admins added by an Account Holder."}</Li>
                <Li><Strong>{"End Customers"}</Strong>{" — a business's customers (vehicle owners) whose details the business enters into the Platform."}</Li>
                <Li><Strong>{"Website Visitors"}</Strong>{" — people who visit zenoel.com."}</Li>
              </Ul>
              <P>{"For End Customer data, the business is the data controller (it decides what is collected and why). Zenoel processes that data only on the business’s behalf to provide the Platform."}</P>
            </section>

            {/* S3 */}
            <section id="s3" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="3">{"Information We Collect"}</SectionHeading>
              <SubHeading>{"Business account"}</SubHeading>
              <Ul>
                <Li>{"Business name, logo, address, phone number, email, GSTIN and registration details."}</Li>
                <Li>{"Owner name, mobile number and login email."}</Li>
                <Li>{"Bank account details (stored masked) and UPI IDs added for receiving payments, and UPI QR images."}</Li>
                <Li>{"Zenoel subscription plan, invoices and payment history (including Razorpay transaction references)."}</Li>
              </Ul>
              <SubHeading>{"Team members"}</SubHeading>
              <Ul>
                <Li>{"Name, mobile number, login email, role and permissions, and login/session records."}</Li>
              </Ul>
              <SubHeading>{"Business records entered in the Platform"}</SubHeading>
              <Ul>
                <Li>{"End Customer name, mobile number and email, and vehicle details (registration number, make, model, colour)."}</Li>
                <Li>{"Bookings, services, packages, invoices, payments, discounts, expenses, staff assignments and notes."}</Li>
              </Ul>
              <SubHeading>{"Support"}</SubHeading>
              <Ul>
                <Li>{"Messages and attachments you send to us through support tickets, email or phone."}</Li>
              </Ul>
              <SubHeading>{"Technical information"}</SubHeading>
              <Ul>
                <Li>{"Mobile app: basic technical details needed to run and secure your account — login time, device type and operating system, and a push notification token (only if you allow notifications)."}</Li>
                <Li>{"Website: IP address, browser type, pages visited and similar information collected through cookies (see Section 9)."}</Li>
              </Ul>
              <P>{"The Zenoel mobile app does NOT collect your location, does NOT use advertising identifiers, and does NOT use third-party analytics or advertising tools."}</P>
            </section>

            {/* S4 */}
            <section id="s4" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="4">{"How We Collect Information"}</SectionHeading>
              <CollectionTable />
            </section>

            {/* S5 */}
            <section id="s5" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="5">{"How We Use Information"}</SectionHeading>
              <Ul>
                <Li>{"To create and manage accounts and provide all Platform features."}</Li>
                <Li>{"To create bookings, invoices (including GST invoices with CGST/SGST) and reports."}</Li>
                <Li>{"To send bills and invoice PDFs to End Customers on WhatsApp when the business turns this on."}</Li>
                <Li>{"To send booking, payment and plan notifications by push notification, email or WhatsApp."}</Li>
                <Li>{"To verify logins, including one-time passwords (OTP) and password resets."}</Li>
                <Li>{"To keep the Platform secure, prevent fraud and misuse, and fix problems."}</Li>
                <Li>{"To provide customer support."}</Li>
                <Li>{"To bill Zenoel subscriptions and meet legal, tax and accounting obligations."}</Li>
              </Ul>
              <P>{"We do not sell your information, and we do not use the data inside your business account for advertising."}</P>
            </section>

            {/* S6 */}
            <section id="s6" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="6">{"Sharing of Information"}</SectionHeading>
              <P>{"We share information only with service providers that help us run the Platform, and only as needed for that purpose:"}</P>
              <Ul>
                <Li><Strong>{"Cloud hosting and database providers"}</Strong>{" — to store and process Platform data."}</Li>
                <Li>{"WhatsApp messaging provider (a Meta Business Solution Provider) and Meta (WhatsApp) — to deliver bills, invoice PDFs and optional login codes to the recipient’s WhatsApp number."}</Li>
                <Li><Strong>{"Push notification services"}</Strong>{" — Expo Push Notification Service, Apple Push Notification service and Firebase Cloud Messaging."}</Li>
                <Li><Strong>{"Email delivery providers"}</Strong>{" — for account, password and billing emails."}</Li>
                <Li><Strong>{"Razorpay"}</Strong>{" — to process Zenoel subscription payments made on the web. No payment is taken inside the mobile app."}</Li>
              </Ul>
              <P>{"We may also disclose information if required by law or a valid legal request, to protect the rights and safety of Zenoel, our users or others, or as part of a merger or sale of our business (in which case this Policy continues to apply)."}</P>
              <P>{"We never sell, rent or trade personal information."}</P>
            </section>

            {/* S7 */}
            <section id="s7" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="7">{"Data Security"}</SectionHeading>
              <Ul>
                <Li>{"All data is sent over encrypted HTTPS connections."}</Li>
                <Li>{"Passwords are stored as one-way hashes, never in plain text."}</Li>
                <Li>{"Login sessions expire and can be ended from your account."}</Li>
                <Li>{"Role-based permissions control what each team member can see and do."}</Li>
                <Li>{"Each business’s data is kept separate from other businesses."}</Li>
                <Li>{"Access to production systems is limited to authorised Zenoel staff."}</Li>
              </Ul>
              <P>{"No method of storage or transmission is 100% secure, but we work to protect your information using industry-standard measures."}</P>
            </section>

            {/* S8 */}
            <section id="s8" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="8">{"Data Storage"}</SectionHeading>
              <P>{"Your data is stored on secure cloud servers operated by our hosting providers. Each business’s data is accessible only to that business’s authorised users, and to Zenoel staff when needed to provide support or meet legal obligations."}</P>
            </section>

            {/* S9 */}
            <section id="s9" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="9">{"Cookies and Website Analytics"}</SectionHeading>
              <P>{"Our marketing website (zenoel.com) uses cookies to remember preferences and to measure visits with Google Analytics. It may also use Google advertising cookies. You can control cookies in your browser settings and manage Google ad preferences at adssettings.google.com."}</P>
              <P>{"These cookies apply only to the website. The Zenoel mobile app does not use cookies, advertising identifiers, third-party analytics or ad networks, and does not track you across other apps or websites."}</P>
            </section>

            {/* S10 */}
            <section id="s10" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="10">{"Your Rights and Choices"}</SectionHeading>
              <Ul>
                <Li><Strong>{"Access and correct your information"}</Strong>{" — most details can be edited in the app under Profile."}</Li>
                <Li><Strong>{"Delete your account"}</Strong>{" — see Section 11."}</Li>
                <Li><Strong>{"Turn off push notifications"}</Strong>{" — in your phone settings or in the app under Profile → Notifications."}</Li>
                <Li><Strong>{"Withdraw consent or ask a question"}</Strong>{" — email info@zenoel.com."}</Li>
              </Ul>
              <P>{"Deletion is immediate. As soon as you confirm (with a one-time code sent to your email), you and your team are signed out and all your business data — customers, vehicles, bookings, invoices, payments, packages, services, expenses, bank details and staff accounts — is permanently deleted."}</P>
              <P>{"We keep only a record of the deletion (your name, contact details, business details, plan, and the time of your consent) and our own Zenoel subscription invoices, as required by Indian tax law and to show that the deletion took place. Copies in our backups are removed as the backups expire, within 90 days."}</P>
            </section>

            {/* S11 */}
            <section id="s11" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="11">{"Deleting Your Account"}</SectionHeading>
              <P>{"You can permanently delete your Zenoel account at any time:"}</P>
              <Ul>
                <Li><Strong>{"In the app"}</Strong>{" — Profile → Delete account."}</Li>
                <Li><Strong>{"On the web"}</Strong>{" — zenoel.com/delete-account."}</Li>
                <Li><Strong>{"By email"}</Strong>{" — write to info@zenoel.com from your registered email address."}</Li>
              </Ul>
              <P>{"Your account and personal data are deleted within 30 days. Invoices and transaction records that we must keep under Indian tax and company law are retained as described in Section 12 and then deleted. Backup copies are removed within 90 days."}</P>
            </section>

            {/* S12 */}
            <section id="s12" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="12">{"Data Retention"}</SectionHeading>
              <Ul>
                <Li><Strong>{"Active accounts"}</Strong>{" — kept while your account is active."}</Li>
                <Li><Strong>{"After account deletion"}</Strong>{" — business data is deleted immediately; a deletion record is kept as described in Section 11."}</Li>
                <Li><Strong>{"Zenoel subscription invoices and payment records"}</Strong>{" — kept for up to 8 years where required by Indian tax and company law, including after account deletion."}</Li>
                <Li><Strong>{"Support conversations"}</Strong>{" — kept for up to 2 years."}</Li>
                <Li>{"Anonymised statistics that cannot identify anyone may be kept longer."}</Li>
              </Ul>
            </section>

            {/* S13 */}
            <section id="s13" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="13">{"Children"}</SectionHeading>
              <P>{"The Platform is a business tool and is intended for people aged 18 and over. We do not knowingly collect personal information from children. If you believe a child has given us information, contact info@zenoel.com and we will delete it."}</P>
            </section>

            {/* S14 */}
            <section id="s14" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="14">{"Third-Party Links and Services"}</SectionHeading>
              <P>{"The Platform may link to or use third-party services such as WhatsApp and Razorpay. Their own privacy policies apply to the information they process."}</P>
            </section>

            {/* S15 */}
            <section id="s15" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="15">{"Changes to This Policy"}</SectionHeading>
              <P>{"We may update this Policy from time to time. We will post the new version on this page with a new \"Last updated\" date, and notify Account Holders by email or in the app of any important changes."}</P>
            </section>

            {/* S16 */}
            <section id="s16" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="16">{"Grievance Officer"}</SectionHeading>
              <P>{"If you have a concern about your personal information, contact our Grievance Officer. We acknowledge complaints within 72 hours and aim to resolve them within 15 days."}</P>
              <ContactCard />
            </section>

            {/* S17 */}
            <section id="s17" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="17">{"Governing Law"}</SectionHeading>
              <P>{"This Policy is governed by the laws of India, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023 to the extent applicable. Courts in Ahmedabad, Gujarat, India have exclusive jurisdiction."}</P>
            </section>

            <p className="border-t border-[#e4e1d8] pt-8 mt-2 text-[14.5px] text-[#5b6474] italic">
              Questions about this Policy? Email <strong>info@zenoel.com</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}