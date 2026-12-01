"use client";

import { useEffect, useRef, useState } from "react";

/* ─── dynamic bits kept in JS ─────────────────────────────── */

const HERO_BG = "/images/HeroBg.webp";

const sections = [
  { id: "s1", num: "1", title: "About Zenoel" },
  { id: "s2", num: "2", title: "Scope of This Policy" },
  { id: "s3", num: "3", title: "Information We Collect" },
  { id: "s4", num: "4", title: "How We Collect Information" },
  { id: "s5", num: "5", title: "How We Use Your Information" },
  { id: "s6", num: "6", title: "Sharing of Information" },
  { id: "s7", num: "7", title: "Data Security" },
  { id: "s8", num: "8", title: "Cookies & Tracking" },
  { id: "s9", num: "9", title: "Your Rights & Choices" },
  { id: "s10", num: "10", title: "Third-Party Links" },
  { id: "s11", num: "11", title: "Minors" },
  { id: "s12", num: "12", title: "Data Retention" },
  { id: "s13", num: "13", title: "Policy Updates" },
  { id: "s14", num: "14", title: "Grievance Redressal" },
  { id: "s15", num: "15", title: "Jurisdiction" },
];

const collectionRows = [
  {
    method: "Direct Submission",
    detail:
      "Registration forms, business profile setup, adding customers and team members, billing entries made by you on the Platform.",
  },
  {
    method: "App & Platform Usage",
    detail:
      "Actions you and your team take within the Zenoel mobile app — creating bookings, marking payments, redeeming packages, generating invoices.",
  },
  {
    method: "Automated Collection",
    detail:
      "Cookies, analytics tools, crash reporting libraries, and server logs that capture technical usage data.",
  },
  {
    method: "Payment Processor",
    detail:
      "Razorpay provides us with payment status, transaction ID, and payment method for your subscription — we do not store your full card or UPI credentials.",
  },
  {
    method: "Push Notifications",
    detail:
      "With your permission, device push tokens used to send booking reminders and subscription renewal alerts.",
  },
  {
    method: "Website Analytics",
    detail:
      "Google Analytics may be used on our marketing website using first-party and third-party cookies to understand visitor behaviour.",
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
    { label: "Designation", value: "Developer" },
    // { label: "Email", value: "info@zenoel.com" },
    // { label: "Phone", value: "[Contact Number]" },
    { label: "Address", value: "Ahmedabad, Gujrat, India" },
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
        className="relative pt-24 pb-14 max-[860px]:pt-24 max-[860px]:pb-9 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(6,14,32,0.72) 0%, rgba(6,14,32,0.30) 100%), url('${HERO_BG}')`,
        }}
      >
        <div className="mx-auto max-w-7xl px-8 max-[860px]:px-5">
          <p className="text-[13px] text-white/[0.78] mb-[18px]">
            Legal document
          </p>
          <h1 className="text-[clamp(34px,5vw,52px)] font-semibold tracking-[-0.5px] mb-[18px] leading-[1.1] max-w-[14ch] text-white">
            Privacy Policy
          </h1>
          <div className="text-white/[0.82] text-[14.5px] flex gap-2 flex-wrap">
            <span>Last Updated: September 14, 2026</span>
            <span>·</span>
            <span>Effective Date: September 14, 2026</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-7xl px-8 max-[860px]:px-5">
        <div className="grid grid-cols-[232px_1.5fr] gap-[72px] pt-14 pb-[100px] items-start max-[860px]:grid-cols-1 max-[860px]:gap-0 max-[860px]:pt-8">
          <TableOfContents active={active} onNavigate={handleNavigate} />

          <div className="min-w-0">
            <Callout>
              This document is an electronic record under the{" "}
              <strong className="text-[#1c2130]">
                Information Technology Act, 2000
              </strong>{" "}
              and the{" "}
              <strong className="text-[#1c2130]">
                IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021
              </strong>
              . It is system-generated and does not require a physical or digital
              signature.
            </Callout>

            {/* S1 */}
            <section id="s1" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="1">About Zenoel</SectionHeading>
              <P>
                <Strong>Zenoel</Strong> ("Company", "we", "us", or "our") is a
                SaaS-based vehicle service management platform designed for any
                car service related business — including car wash centres, car
                spas, car PPF studios, detailing services, car repair workshops,
                and other automotive service providers. Zenoel is accessible
                through our mobile application (available on Android and iOS)
                and our marketing website at{" "}
                <strong>https://zenoel.in</strong> (collectively, the
                "Platform").
              </P>
              <P>
                Zenoel enables vehicle service businesses to manage bookings,
                customer profiles, team members, service packages, invoicing,
                billing, expense tracking, and business analytics — all from a
                single platform.
              </P>
              <P>
                This Privacy Policy governs the use of Zenoel by{" "}
                <Strong>businesses and their authorized team members</Strong>{" "}
                who subscribe to and use our software. It explains how we
                collect, store, use, and protect your information in the course
                of providing our services to you.
              </P>
            </section>

            {/* S2 */}
            <section id="s2" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="2">Scope of This Policy</SectionHeading>
              <P>This Privacy Policy applies to the following users of the Zenoel Platform:</P>
              <Ul>
                <Li><Strong>Business Owners (Account Holders):</Strong> Owners or primary managers of a vehicle service business who purchase a Zenoel subscription and create an account.</Li>
                <Li><Strong>Team Members:</Strong> Staff and authorized employees added to a business account by the Account Holder, who access the Platform with defined roles and permissions.</Li>
                <Li><Strong>End Customers:</Strong> Vehicle owners whose information is entered into the Platform by the business for the purpose of managing bookings and service records.</Li>
                <Li><Strong>Website Visitors:</Strong> Individuals who visit our marketing website at zenoel.in without registering.</Li>
              </Ul>
              <P>This Policy does not apply to third-party websites, applications, or services that may be linked from our Platform. We encourage you to review the privacy policies of those services independently.</P>
              <P>By registering for, accessing, or using the Platform, you expressly consent to the collection, storage, use, and disclosure of your information as described in this Policy. If you do not agree, please discontinue use of the Platform immediately.</P>
              <P>Capitalized terms not defined here carry the same meaning as given in our Terms & Conditions. In the event of any conflict between the Terms & Conditions and this Policy, this Policy shall prevail to the extent of such inconsistency.</P>
            </section>

            {/* S3 */}
            <section id="s3" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="3">Information We Collect</SectionHeading>
              <P>We collect the following categories of information depending on how you use the Platform:</P>

              <SubHeading>A. Business Account Information</SubHeading>
              <P>When you register and set up your Zenoel account, we collect:</P>
              <Ul>
                <Li>Business name, tagline, and logo</Li>
                <Li>Owner name and contact details (email address, mobile number)</Li>
                <Li>Business address, city, state, and PIN code</Li>
                <Li>GSTIN, PAN, and Business Registration Number (where applicable)</Li>
                <Li>Bank account details added for internal payment reconciliation (account name, masked account number, UPI ID) — we do not store full bank credentials</Li>
                <Li>Subscription plan selected, payment method used, and renewal history</Li>
                <Li>Payment transaction IDs confirmed via our payment processor (Razorpay)</Li>
              </Ul>

              <SubHeading>B. Team Member Information</SubHeading>
              <P>When you add team members to your account, we collect:</P>
              <Ul>
                <Li>Name and mobile number</Li>
                <Li>Login email address and role assigned (e.g., staff or authorized team member)</Li>
                <Li>Module-level permissions granted by the Account Holder</Li>
                <Li>Login activity and session logs for security and audit purposes</Li>
              </Ul>

              <SubHeading>C. Customer (Vehicle Owner) Data</SubHeading>
              <P>As a business using Zenoel, you may enter information about your customers into the Platform. This includes:</P>
              <Ul>
                <Li>Customer name, phone number, and email address</Li>
                <Li>Vehicle details (make, model, colour, registration number)</Li>
                <Li>Booking and appointment history, service notes</Li>
                <Li>Service package purchases and redemption records</Li>
                <Li>Payment records (amount, method, date of payment)</Li>
                <Li>Invoice and billing history</Li>
              </Ul>
              <P>This data is entered by you (the business) and is used solely to power the features of the Platform on your behalf.</P>

              <SubHeading>D. Technical & Device Information</SubHeading>
              <Ul>
                <Li>IP address, browser type, operating system, and device model</Li>
                <Li>Mobile device unique identifiers</Li>
                <Li>Pages visited, features used, session duration, and clickstream data</Li>
                <Li>App crash reports and performance diagnostics</Li>
                <Li>Login timestamps and session activity</Li>
              </Ul>

              <SubHeading>E. Location Information</SubHeading>
              <P>When you access the Platform via a mobile device, we may collect your approximate or precise device location to improve personalization and associate your business profile with a geographic region. Location data may also be inferred from your IP address.</P>

              <SubHeading>F. Support Communications</SubHeading>
              <P>When you contact our support team via email, in-app chat, or any other channel, we retain those communications to respond to your query and to improve our service quality.</P>
            </section>

            {/* S4 */}
            <section id="s4" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="4">How We Collect Information</SectionHeading>
              <CollectionTable />
            </section>

            {/* S5 */}
            <section id="s5" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="5">How We Use Your Information</SectionHeading>
              <P>We use the information we collect solely to operate and improve the Zenoel Platform and to serve you as our customer. Specific purposes include:</P>
              <Ul>
                <Li>Creating and managing your Zenoel business account</Li>
                <Li>Enabling core platform features: appointment bookings, customer management, service and package tracking, billing, and invoicing</Li>
                <Li>Processing your subscription payment and generating subscription invoices</Li>
                <Li>Generating customer-facing service invoices with optional GST (CGST + SGST) breakdowns</Li>
                <Li>Sending booking confirmations, payment reminders, and subscription renewal alerts via push notification or email</Li>
                <Li>Providing business analytics and operational reports within your account dashboard</Li>
                <Li>Verifying your identity and securing your account through OTP-based authentication</Li>
                <Li>Preventing unauthorized access, fraud, and misuse of the Platform</Li>
                <Li>Resolving support tickets, investigating complaints, and improving product features</Li>
                <Li>Complying with applicable legal obligations, including those under Indian tax and GST laws</Li>
                <Li>Conducting internal research and analysis to improve the quality and performance of our services</Li>
              </Ul>
              <P>We will not use your information for any purpose beyond what is described in this Policy without first obtaining your explicit consent.</P>
            </section>

            {/* S6 */}
            <section id="s6" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="6">Sharing of Information</SectionHeading>
              <P>Zenoel does not rent, sell, or trade your personal information to any third party for marketing or commercial purposes. We share information only in the following limited and necessary circumstances:</P>
              <Ul>
                <Li><Strong>Technology & Service Providers:</Strong> Trusted vendors who help us operate and deliver the Platform — including cloud infrastructure providers, database hosts, payment processing (Razorpay), email delivery services, and push notification providers. All such vendors are bound by data processing agreements and may only use your data to perform services on our behalf.</Li>
                <Li><Strong>Legal Compliance:</Strong> When required by applicable law, regulation, court order, or governmental or regulatory authority, we may disclose information to the extent necessary to comply with such requirements.</Li>
                <Li><Strong>Business Transfers:</Strong> In the event of a merger, acquisition, asset sale, or corporate restructuring, your information may be transferred to the relevant succeeding entity, which shall be bound by this Privacy Policy.</Li>
                <Li><Strong>Aggregate & Anonymised Data:</Strong> We may share statistical data in aggregated and anonymised form (which cannot be used to identify any individual or business) with partners or for industry research purposes.</Li>
              </Ul>
              <Callout>
                <strong className="text-[#1c2130]">Note on Customer Data:</strong>{" "}
                When you enter your vehicle owners' or customers' data into
                Zenoel, you are the data controller for that information. You
                are responsible for ensuring you have obtained any consents
                required under applicable law to store and process that data
                within our Platform.
              </Callout>
            </section>

            {/* S7 */}
            <section id="s7" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="7">Data Security</SectionHeading>
              <P>Zenoel takes reasonable and appropriate technical and organizational measures to protect your information against unauthorized access, disclosure, alteration, or destruction. Our security practices include:</P>
              <Ul>
                <Li>Encrypted HTTPS connections across all Platform endpoints</Li>
                <Li>Passwords stored using industry-standard bcrypt hashing</Li>
                <Li>JWT-based session authentication with time-limited expiry tokens</Li>
                <Li>Role-based access control — each team member can only access the modules and data permitted by the Account Holder</Li>
                <Li>Account lockout after multiple failed login attempts to prevent unauthorized access</Li>
                <Li>OTP-based verification for password resets and sensitive account changes</Li>
                <Li>Rate limiting on login and API endpoints to mitigate abuse</Li>
                <Li>Complete data isolation between business accounts — no business can access another's data</Li>
                <Li>Access to production servers restricted to authorized personnel only</Li>
              </Ul>
              <P>Despite these measures, no method of electronic transmission or storage can be guaranteed to be 100% secure. By using the Platform, you acknowledge this inherent limitation. Zenoel shall not be liable for any disclosure of information resulting from transmission errors or unauthorized acts by third parties that are beyond our reasonable control.</P>
            </section>

            {/* S8 */}
            <section id="s8" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="8">Cookies & Tracking Technologies</SectionHeading>
              <P>Zenoel's marketing website (zenoel.in) uses cookies and similar tracking technologies for the following purposes:</P>
              <Ul>
                <Li>Maintaining your session and keeping you logged in</Li>
                <Li>Remembering your preferences and settings</Li>
                <Li>Analysing website traffic and usage patterns via Google Analytics</Li>
                <Li>Displaying relevant advertisements through the Google Display Network (you may manage your ad preferences via Google Ads Settings)</Li>
              </Ul>
              <P>You may disable or delete cookies at any time through your browser settings. Please note that doing so may affect certain features or functionality of the Platform.</P>
              <P>The Zenoel mobile application may use device identifiers and analytics tools to monitor app performance and aggregate user behaviour — this data is used solely for product improvement purposes.</P>
            </section>

            {/* S9 */}
            <section id="s9" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="9">Your Rights & Choices</SectionHeading>
              <P>As a Zenoel user, you have the following rights with respect to your information:</P>
              <Ul>
                <Li><Strong>Access:</Strong> Request a copy of the personal information we hold about you or your business account.</Li>
                <Li><Strong>Correction:</Strong> Update or correct inaccurate information at any time directly from the Profile / Settings section of the Platform, or by contacting our support team.</Li>
                <Li><Strong>Deletion:</Strong> Request deletion of your account and associated personal data. We will action this promptly, subject to our legal data retention obligations described in Section 12.</Li>
                <Li><Strong>Withdrawal of Consent:</Strong> Withdraw your consent to our data processing at any time. Please note this will not affect the lawfulness of processing done prior to your withdrawal, and may result in your inability to use certain features or the Platform entirely.</Li>
                <Li><Strong>Push Notifications:</Strong> Opt out of push notifications at any time through your device's notification settings.</Li>
                <Li><Strong>Marketing Communications:</Strong> Unsubscribe from promotional emails via the unsubscribe link included in each email we send.</Li>
              </Ul>
              <P>
                To exercise any of the above rights, please write to us at{" "}
                <strong>privacy@zenoel.in</strong>. We will acknowledge your
                request within <strong>72 hours</strong> and resolve it within{" "}
                <strong>15 business days</strong>.
              </P>
              <P>Residual copies of deleted information may remain in encrypted backup storage for a limited period before permanent removal.</P>
            </section>

            {/* S10 */}
            <section id="s10" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="10">Third-Party Links</SectionHeading>
              <P>The Zenoel Platform may contain links to third-party websites, payment gateways (such as Razorpay), or integrated external services. Once you leave our Platform, your use of any information you provide is governed solely by the privacy policy of the operator of that third-party service.</P>
              <P>Zenoel is not responsible for the privacy practices, content, or security of third-party sites. We recommend you review their respective privacy policies before providing any personal information.</P>
            </section>

            {/* S11 */}
            <section id="s11" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="11">Minors</SectionHeading>
              <P>Zenoel is a business management platform intended exclusively for use by individuals who are <Strong>18 years of age or older</Strong>. We do not knowingly collect personal information from minors.</P>
              <P>If you have reason to believe that a person under the age of 18 has provided personal information to us through the Platform, please contact us immediately at <strong>privacy@zenoel.in</strong>. Upon verification, we will delete that information and close the associated account promptly.</P>
            </section>

            {/* S12 */}
            <section id="s12" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="12">Data Retention</SectionHeading>
              <P>We retain your information for as long as your account is active or as necessary to provide you with the Platform's services. After that:</P>
              <Ul>
                <Li><Strong>Active accounts:</Strong> Data is retained for the full duration of your subscription and continued use of the Platform.</Li>
                <Li><Strong>After account cancellation or deletion:</Strong> We may retain certain records — such as invoices, payment history, and transaction logs — for up to <strong>5 years</strong> to comply with Indian financial, tax, and accounting laws (including the GST Act and the Companies Act).</Li>
                <Li><Strong>Support communications:</Strong> Retained for up to <strong>2 years</strong> for quality assurance and dispute resolution purposes.</Li>
                <Li><Strong>Anonymised analytics data:</Strong> May be retained indefinitely, as it cannot be used to identify any individual or business.</Li>
              </Ul>
              <P>Once the applicable retention period expires, your information is securely deleted or permanently anonymised.</P>
            </section>

            {/* S13 */}
            <section id="s13" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="13">Policy Updates</SectionHeading>
              <P>Zenoel reserves the right to update or modify this Privacy Policy at any time. In the event of a <Strong>material change</Strong> to how we process your personal data, we will notify you at least <strong>5 days in advance</strong> via email to your registered email address before the change takes effect.</P>
              <P>For minor or non-material changes, the updated Policy will be published on the Platform with a revised "Last Updated" date. Your continued use of the Platform following any update constitutes your acceptance of the revised Policy.</P>
              <P>We encourage you to review this Policy periodically to remain informed about how we handle and protect your information.</P>
            </section>

            {/* S14 */}
            <section id="s14" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="14">Grievance Redressal</SectionHeading>
              <P>If you have any questions, concerns, or complaints regarding this Privacy Policy or the manner in which your personal information has been handled, we encourage you to first write to us at <strong>privacy@zenoel.in</strong>.</P>
              <P>If you are not satisfied with our response, you may escalate your complaint to our designated Grievance Officer. The Grievance Officer will acknowledge your complaint within <strong>72 hours</strong> and endeavour to resolve it within <strong>15 days</strong> of receipt.</P>
              <ContactCard />
            </section>

            {/* S15 */}
            <section id="s15" className="pt-2 mb-14 scroll-mt-10">
              <SectionHeading num="15">Jurisdiction</SectionHeading>
              <P>This Privacy Policy shall be governed by and construed in accordance with the laws of the Republic of India, including the <Strong>Information Technology Act, 2000</Strong>, the <Strong>IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021</Strong>, and the <Strong>Digital Personal Data Protection Act, 2023</Strong> (to the extent applicable and notified).</P>
              <P>Any dispute arising out of or in connection with this Policy or the Platform shall be subject to the exclusive jurisdiction of the courts at <strong>[Your City], [Your State], India</strong>.</P>
              <P>If any provision of this Policy is held to be invalid or unenforceable by a court of competent jurisdiction, the remaining provisions shall continue in full force and effect.</P>
            </section>

            <p className="border-t border-[#e4e1d8] pt-8 mt-2 text-[14.5px] text-[#5b6474] italic">
              Thank you for choosing Zenoel. We are committed to keeping your
              business data safe, private, and used only in ways that help you
              serve your customers better.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}