 "use client";

import { useEffect, useRef, useState } from "react";

const HERO_BG = "/images/HeroBg.webp";

const sections = [
  { id: "s1", num: "1", title: "About Zenoel" },
  { id: "s2", num: "2", title: "Definitions" },
  { id: "s3", num: "3", title: "Subscription & Account" },
  { id: "s4", num: "4", title: "Eligibility" },
  { id: "s5", num: "5", title: "Account Registration" },
  { id: "s6", num: "6", title: "User Information" },
  { id: "s7", num: "7", title: "User Obligations" },
  { id: "s8", num: "8", title: "Restrictions on Use" },
  { id: "s9", num: "9", title: "Free Trial" },
  { id: "s10", num: "10", title: "Payment & Fees" },
  { id: "s11", num: "11", title: "Intellectual Property" },
  { id: "s12", num: "12", title: "Third-Party Services" },
  { id: "s13", num: "13", title: "Warranties & Disclaimers" },
  { id: "s14", num: "14", title: "Limitation of Liability" },
  { id: "s15", num: "15", title: "Indemnification" },
  { id: "s16", num: "16", title: "Suspension & Termination" },
  { id: "s17", num: "17", title: "Governing Law & Jurisdiction" },
  { id: "s18", num: "18", title: "Grievance Redressal" },
  { id: "s19", num: "19", title: "General" },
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
            Terms & Conditions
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
                IT (Intermediary Guidelines and Digital Media Ethics Code)
                Rules, 2021
              </strong>
              . It is system-generated and does not require a physical or
              digital signature.
            </Callout>

            <Callout>
              PLEASE READ THESE TERMS & CONDITIONS CAREFULLY BEFORE ACCESSING
              OR USING THE ZENOEL PLATFORM. BY REGISTERING, ACCESSING, OR USING
              THE PLATFORM, YOU AGREE TO BE BOUND BY THESE TERMS. IF YOU DO NOT
              AGREE, DO NOT USE THE PLATFORM.
            </Callout>

            <P>
              <Strong>Zenoel</Strong> ("Company", "we", "us", or "our") operates
              the Zenoel vehicle service management platform, accessible via
              our mobile application (Android and iOS) and marketing website
              at <strong>https://zenoel.in</strong> (collectively, the
              "Platform" or "Software"). These Terms & Conditions ("Terms")
              govern your access to and use of the Platform and all services
              offered through it ("Services").
            </P>

            <P>
              We reserve the right to modify these Terms at any time at our
              sole discretion. Changes will be effective upon posting to the
              Platform. It is your responsibility to review these Terms
              periodically. Your continued use of the Platform after any
              update constitutes your acceptance of the revised Terms.
            </P>

        {/* S1 */}
        <section id="s1" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={1}>About Zenoel</SectionHeading>
          <P>
            Zenoel is a SaaS-based business management platform designed for any car service related
            business — including car wash centres, car spas, car PPF studios, detailing workshops,
            car repair centres, and other automotive service providers. The Platform enables
            businesses to manage appointments, customers, team members, service packages, invoicing,
            billing, expense tracking, and business analytics from a single application.
          </P>
          <P>
            These Terms, together with our Privacy Policy and any additional terms applicable to
            specific features or services, constitute the entire agreement between you and Zenoel
            with respect to your use of the Platform. In the event of any conflict between these
            Terms and any feature-specific terms, the feature-specific terms shall prevail for that
            feature alone.
          </P>
        </section>

        {/* S2 */}
        <section id="s2" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={2}>Definitions</SectionHeading>
          <P>The following definitions apply throughout these Terms:</P>
          <DefItem term="Account Holder">
            The business owner or authorized representative of a vehicle service business who
            registers a Zenoel account and holds primary responsibility for the account.
          </DefItem>
          <DefItem term="Team Member">
            An employee, contractor, or staff member added to an Account Holder's Zenoel account
            and granted access with defined roles and permissions.
          </DefItem>
          <DefItem term="Authorised User">
            Any individual — including the Account Holder and Team Members — permitted to access
            and use the Platform under a single business account.
          </DefItem>
          <DefItem term="Platform / Software">
            The Zenoel mobile application, web interfaces, APIs, and all related services operated
            by the Company.
          </DefItem>
          <DefItem term="Services">
            All features, tools, and functionality provided by Zenoel through the Platform,
            including booking management, invoicing, customer management, package tracking, expense
            management, and analytics.
          </DefItem>
          <DefItem term="Subscription Fee">
            The fee payable by the Account Holder to Zenoel for access to the Platform under a
            chosen subscription plan.
          </DefItem>
          <DefItem term="Subscription Period">
            The duration of access purchased under a subscription plan (e.g., monthly, quarterly,
            or annual).
          </DefItem>
          <DefItem term="Effective Date">
            The date on which you complete registration and create an account on the Platform.
          </DefItem>
          <DefItem term="User Content">
            Any data, information, text, or files submitted to or stored on the Platform by you or
            your Authorised Users, including customer records, booking data, invoices, and business
            information.
          </DefItem>
        </section>

        {/* S3 */}
        <section id="s3" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={3}>Subscription & Account</SectionHeading>
          <P>
            Access to the Zenoel Platform requires a valid subscription. By subscribing, you agree
            to provide accurate registration details and to keep them up to date at all times.
          </P>
          <SubHeading>Subscription Plans</SubHeading>
          <P>
            Zenoel offers subscription plans of varying durations (e.g., monthly, quarterly,
            annual). The features available to you depend on the plan you select. Details of
            current plans are available on our website at zenoel.in.
          </P>
          <SubHeading>Auto-Renewal</SubHeading>
          <P>
            Unless you notify us otherwise, your subscription will automatically renew at the end
            of each Subscription Period. The applicable Subscription Fee will be charged to your
            registered payment method. If you wish to cancel auto-renewal, you must inform us at
            least <strong>30 days before</strong> your renewal date. Failure to do so will be
            treated as authorization to charge the renewal fee.
          </P>
          <SubHeading>Account Security</SubHeading>
          <P>You are responsible for:</P>
          <Ul>
            <Li>Maintaining the confidentiality of your login credentials</Li>
            <Li>All activity that takes place under your account</Li>
            <Li>Notifying us immediately at <strong>support@zenoel.in</strong> of any unauthorized access or security breach</Li>
            <Li>Ensuring your Team Members use the Platform in compliance with these Terms</Li>
          </Ul>
          <SubHeading>Account Suspension or Termination by Us</SubHeading>
          <P>
            We reserve the right to suspend, downgrade, or terminate your account — with or
            without notice — if we reasonably believe your account is being used in violation of
            these Terms, in breach of applicable law, or in a manner that may harm the Platform,
            other users, or third parties. We may, at our discretion, restore access following any
            suspension.
          </P>
          <InfoBox>
            Accounts that remain inactive for a continuous period of <strong>90 days</strong> and
            have an outstanding unpaid balance may be suspended or terminated.
          </InfoBox>
        </section>

        {/* S4 */}
        <section id="s4" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={4}>Eligibility</SectionHeading>
          <P>
            To access and use the Platform, you must:
          </P>
          <Ul>
            <Li>Be at least <strong>18 years of age</strong></Li>
            <Li>Be legally capable of entering into binding contracts under the Indian Contract Act, 1872</Li>
            <Li>Be a business entity or an authorized representative of a business entity registered or operating in India</Li>
            <Li>Use the Platform exclusively for <strong>commercial or business purposes</strong> — personal use is not permitted</Li>
          </Ul>
          <P>
            "Business entity" includes any sole proprietorship, partnership firm, limited liability
            partnership, private or public limited company, trust, or any other legal entity
            recognized under Indian law.
          </P>
          <P>
            We reserve the right to reject any registration or deny access to the Platform without
            providing reasons.
          </P>
        </section>

        {/* S5 */}
        <section id="s5" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={5}>Account Registration</SectionHeading>
          <P>
            To use the Services, you must register and create an account on the Platform. During
            registration you will be required to provide, among other things:
          </P>
          <Ul>
            <Li>Business name, address, city, state, and PIN code</Li>
            <Li>Owner / representative name, mobile number, and email address</Li>
            <Li>GSTIN, PAN, and Business Registration Number (where applicable)</Li>
            <Li>Bank account details for payment reconciliation (if provided)</Li>
          </Ul>
          <P>
            You represent and warrant that all information provided during registration is
            <strong> true, accurate, current, and complete</strong>. You agree to promptly update
            your account information if any details change. If you provide information that is
            false, misleading, or incomplete, we reserve the right to suspend or terminate your
            account immediately.
          </P>
          <P>
            We may, directly or through a third-party provider, verify the information you provide
            and may request additional documents or proof for this purpose. By registering, you
            consent to such verification.
          </P>
          <P>
            When you access the Platform, you consent to receiving communications from us via
            email, SMS, WhatsApp, push notifications, or any other mode of communication, for
            transactional, service-related, and promotional purposes.
          </P>
        </section>

        {/* S6 */}
        <section id="s6" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={6}>User Information & Content</SectionHeading>
          <P>
            In the course of using the Platform, you will submit business and customer data,
            including booking records, customer profiles, vehicle details, invoice data, expense
            records, and other information (collectively, "User Content").
          </P>
          <P>You represent, warrant, and agree that:</P>
          <Ul>
            <Li>All User Content you submit is true, accurate, current, and complete</Li>
            <Li>You will promptly update any User Content that becomes inaccurate or incomplete</Li>
            <Li>You have obtained all necessary consents, permissions, and authorizations to submit any third-party data (including your customers' personal information) to the Platform</Li>
            <Li>Your User Content does not violate any intellectual property rights, privacy rights, or applicable laws of any third party</Li>
            <Li>You will provide additional information or documentation as we may reasonably request to continue operating your account</Li>
          </Ul>
          <P>
            You retain ownership of your User Content. By submitting User Content to the Platform,
            you grant Zenoel a limited, non-exclusive licence to host, store, process, and use
            your User Content solely for the purpose of providing the Services to you. We will not
            use your User Content for any other purpose.
          </P>
          <InfoBox>
            You are the data controller for all customer data you enter into Zenoel. You are solely
            responsible for ensuring your use of customer data complies with applicable Indian data
            protection and privacy laws.
          </InfoBox>
        </section>

        {/* S7 */}
        <section id="s7" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={7}>User Obligations</SectionHeading>
          <P>By using the Platform, you agree to:</P>
          <Ul>
            <Li>Use the Platform solely for lawful business purposes and in compliance with all applicable laws and regulations</Li>
            <Li>Ensure your Authorised Users are made aware of and comply with these Terms</Li>
            <Li>Maintain the minimum device, operating system, and network requirements necessary to use the Platform</Li>
            <Li>Not attempt to resell, sublicense, or otherwise make the Platform available to third parties without our prior written consent</Li>
            <Li>Not use the Platform to compete with Zenoel or to develop a competing product</Li>
            <Li>Not engage in any activity that could harm, overburden, or impair the Platform or its infrastructure</Li>
            <Li>Keep your login credentials confidential and not share them with unauthorized individuals</Li>
            <Li>Immediately report any suspected security incidents or unauthorized use to support@zenoel.in</Li>
            <Li>Not undertake any action that undermines the integrity of Zenoel's ratings, reviews, or feedback systems</Li>
          </Ul>
          <SubHeading>Feedback & Reviews</SubHeading>
          <P>
            If you leave feedback, reviews, or ratings on or about the Platform, you agree to do so
            in good faith and with careful, honest judgment. We reserve the right to remove any
            feedback that is abusive, defamatory, misleading, or in violation of these Terms, and
            to limit or suspend the account of any user who misuses the feedback system. To report
            inappropriate use of feedback, write to us at <strong>support@zenoel.in</strong>.
          </P>
          <SubHeading>Cloud Infrastructure & Account Migration</SubHeading>
          <P>
            Zenoel may, from time to time, migrate your account and data to a different or updated
            cloud hosting facility (including a change in server location) to improve performance,
            security, or reliability. You agree not to mask or obscure your IP address at the time
            of registration, as this may interfere with our verification and hosting processes. We
            will make reasonable efforts to notify you of any material migration that may affect
            your access to the Platform.
          </P>
        </section>

        {/* S8 */}
        <section id="s8" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={8}>Restrictions on Use</SectionHeading>
          <P>You must not, and must ensure your Authorised Users do not:</P>
          <Ul>
            <Li>Copy, reproduce, download, distribute, or resell the Platform, Services, or any content within the Platform</Li>
            <Li>Attempt to reverse engineer, decompile, disassemble, or derive the source code of the Platform</Li>
            <Li>Use the Platform to upload, transmit, or store malicious code, viruses, worms, or any harmful software</Li>
            <Li>Attempt to gain unauthorized access to any part of the Platform or its underlying systems or networks</Li>
            <Li>Use automated tools (bots, spiders, scrapers) to extract data from the Platform</Li>
            <Li>Host, transmit, or share content that is unlawful, defamatory, obscene, fraudulent, or infringes on any third party's rights</Li>
            <Li>Create false identities or impersonate any person or entity on the Platform</Li>
            <Li>Use the Platform for any purpose other than your own commercial business operations</Li>
            <Li>Remove, alter, or obscure any proprietary notices, watermarks, or branding within the Platform</Li>
            <Li>Use the Services in a manner that violates any local, state, national, or international law or regulation</Li>
          </Ul>
          <P>
            Any violation of the above restrictions may result in immediate suspension or
            termination of your account and may expose you to civil or criminal liability.
          </P>
        </section>

        {/* S9 */}
        <section id="s9" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={9}>Free Trial</SectionHeading>
          <P>
            Zenoel may, at its discretion, offer a free trial period of up to{" "}
            <strong>30 days</strong> for new Account Holders. The free trial gives you access to
            the Platform's core features for evaluation purposes.
          </P>
          <P>Please note the following conditions of the free trial:</P>
          <Ul>
            <Li>The free trial ends on the earlier of: (a) 30 days from activation, (b) the start of a paid subscription, or (c) earlier termination by Zenoel at its discretion</Li>
            <Li>Any data you enter into the Platform during the free trial will be <strong>permanently deleted</strong> if you do not purchase a subscription before the trial ends, unless you export your data beforehand</Li>
            <Li>The Platform is provided during the free trial on an "as-is" basis, without any warranty, support commitment, or service level guarantee</Li>
            <Li>Zenoel reserves the right to modify or discontinue the free trial offering at any time without notice</Li>
          </Ul>
          <InfoBox>
            To retain your data after the free trial, purchase a subscription plan before your
            trial period expires or export your data via the Platform.
          </InfoBox>
        </section>

        {/* S10 */}
        <section id="s10" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={10}>Payment & Fees</SectionHeading>
          <SubHeading>Subscription Fees</SubHeading>
          <P>
            Access to the paid features of the Platform requires payment of a Subscription Fee.
            Fees are set in accordance with the subscription plan you select and are displayed on
            our pricing page at zenoel.in. We reserve the right to revise Subscription Fees at any
            time, subject to providing reasonable notice to existing subscribers.
          </P>
          <SubHeading>Payment Processing</SubHeading>
          <P>
            Payments are processed through <strong>Razorpay</strong>, our third-party payment
            gateway. By making a payment, you agree to Razorpay's terms of service. Zenoel does
            not store your full card or UPI credentials. All payment data is handled securely by
            Razorpay in accordance with applicable PCI-DSS standards.
          </P>
          <SubHeading>Non-Refundable</SubHeading>
          <P>
            All Subscription Fees paid are <strong>non-refundable</strong>, except where
            explicitly required by applicable Indian law. No refunds will be issued for partial
            subscription periods, unused features, or early termination of your account.
          </P>
          <SubHeading>Failed Payments</SubHeading>
          <P>
            If a payment fails, your access to the Platform may be restricted or suspended until
            the outstanding amount is cleared. We are not liable for any loss or disruption arising
            from a failed or delayed payment on your part.
          </P>
          <SubHeading>Taxes</SubHeading>
          <P>
            All Subscription Fees are exclusive of applicable taxes (including GST). You are
            responsible for paying all taxes applicable to your subscription in your jurisdiction.
            Zenoel will issue GST-compliant subscription invoices for all paid subscriptions.
          </P>
        </section>

        {/* S11 */}
        <section id="s11" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={11}>Intellectual Property</SectionHeading>
          <P>
            Zenoel and its licensors retain all right, title, and interest in and to the Platform,
            including all software, designs, trademarks, logos, content, documentation, and
            underlying technology (collectively, "Zenoel IP"). Nothing in these Terms transfers
            any ownership of Zenoel IP to you.
          </P>
          <P>
            The "Zenoel" name, logo, and all associated branding are the exclusive property of the
            Company. Unauthorized copying, modification, reproduction, or use of our brand assets
            is strictly prohibited without our prior written consent.
          </P>
          <P>
            Subject to these Terms, we grant you a limited, non-exclusive, non-transferable,
            revocable licence to access and use the Platform solely for your internal business
            operations during your active Subscription Period.
          </P>
          <P>
            You are solely responsible for any User Content you submit to the Platform and shall
            indemnify Zenoel against any claim arising from such content.
          </P>
        </section>

        {/* S12 */}
        <section id="s12" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={12}>Third-Party Services</SectionHeading>
          <P>
            The Platform integrates with third-party services and tools, including payment
            processing (Razorpay), cloud hosting providers, email and SMS delivery services, and
            push notification platforms ("Third-Party Services").
          </P>
          <P>
            Your use of any Third-Party Services integrated with the Platform is governed by that
            third party's own terms of service and privacy policy. You are responsible for reading
            and accepting those terms before using such integrations.
          </P>
          <P>
            Zenoel is not liable for any loss, damage, or disruption arising from your use of
            Third-Party Services, including failures, outages, or changes in their service
            offerings. We reserve the right to add, modify, or remove Third-Party integrations at
            any time without notice.
          </P>
          <P>
            The Platform may also contain links to external websites. Zenoel is not responsible for
            the content, privacy practices, or availability of those external sites.
          </P>
        </section>

        {/* S13 */}
        <section id="s13" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={13}>Warranties & Disclaimers</SectionHeading>
          <WarningBox>
            THE PLATFORM AND SERVICES ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT
            ANY EXPRESS, IMPLIED, OR STATUTORY WARRANTIES OF ANY KIND, INCLUDING WARRANTIES OF
            MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, OR NON-INFRINGEMENT.
          </WarningBox>
          <P>Without limiting the above, Zenoel does not warrant that:</P>
          <Ul>
            <Li>The Platform will operate uninterrupted, error-free, or without defects at all times</Li>
            <Li>The Platform will be compatible with all devices, operating systems, or third-party software used by you</Li>
            <Li>All errors or bugs will be corrected within any specific timeframe</Li>
            <Li>The Platform will meet your specific business requirements or expectations</Li>
            <Li>Data stored on the Platform will be free from loss, corruption, or unauthorized access in all circumstances</Li>
          </Ul>
          <P>
            You acknowledge that the Services are provided on a best-efforts basis and that
            temporary interruptions may occur due to maintenance, updates, or circumstances beyond
            our control.
          </P>
        </section>

        {/* S14 */}
        <section id="s14" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={14}>Limitation of Liability</SectionHeading>
          <P>
            To the maximum extent permitted by applicable law, Zenoel, its directors, employees,
            agents, and affiliates shall not be liable for any:
          </P>
          <Ul>
            <Li>Indirect, incidental, consequential, special, exemplary, or punitive damages</Li>
            <Li>Loss of profits, revenue, business, data, goodwill, or anticipated savings</Li>
            <Li>Damages arising from unauthorized access to or alteration of your data</Li>
            <Li>Damages resulting from acts or omissions of third-party service providers</Li>
            <Li>Losses arising from force majeure events including internet outages, power failures, natural disasters, pandemics, government actions, or any other events beyond our reasonable control</Li>
          </Ul>
          <P>
            In any case, Zenoel's total aggregate liability to you for any claim arising out of or
            related to these Terms or the Platform shall not exceed the total Subscription Fees
            paid by you in the <strong>3 months immediately preceding</strong> the event giving
            rise to the claim.
          </P>
        </section>

        {/* S15 */}
        <section id="s15" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={15}>Indemnification</SectionHeading>
          <P>
            You agree to defend, indemnify, and hold harmless Zenoel and its directors, officers,
            employees, agents, and affiliates from and against any and all claims, losses, damages,
            liabilities, costs, and expenses (including reasonable legal fees) arising out of or
            in connection with:
          </P>
          <Ul>
            <Li>Your access to or use of the Platform in breach of these Terms</Li>
            <Li>Any User Content submitted by you or your Authorised Users</Li>
            <Li>Your violation of any applicable law or regulation</Li>
            <Li>Your violation of any rights of a third party, including intellectual property rights or privacy rights</Li>
            <Li>Any dispute between you and your customers, employees, or team members arising from your use of the Platform</Li>
          </Ul>
          <P>
            Zenoel reserves the right to assume exclusive control of the defence of any matter
            otherwise subject to your indemnification, in which case you agree to cooperate with
            us in asserting any available defences.
          </P>
        </section>

        {/* S16 */}
        <section id="s16" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={16}>Suspension & Termination</SectionHeading>
          <SubHeading>Termination by You</SubHeading>
          <P>
            You may terminate your relationship with Zenoel at any time by discontinuing use of
            the Platform and closing your account. Please note that any Subscription Fees already
            paid will <strong>not be refunded</strong> upon termination.
          </P>
          <SubHeading>Termination by Us</SubHeading>
          <P>We may suspend or terminate your account, with or without notice, if:</P>
          <Ul>
            <Li>You breach any provision of these Terms, our Privacy Policy, or any other applicable Zenoel policy</Li>
            <Li>We are legally required to do so under applicable law</Li>
            <Li>We elect to discontinue the Platform or any specific Service, in whole or in part</Li>
            <Li>Your account remains inactive and unpaid for a continuous period of 90 days</Li>
            <Li>We have reasonable grounds to believe your account is being used fraudulently or for unlawful purposes</Li>
          </Ul>
          <SubHeading>Investigation & Cooperation with Authorities</SubHeading>
          <P>
            Zenoel does not pre-screen User Content submitted to the Platform and is under no
            obligation to monitor it. However, we may, at our discretion or as required by
            applicable law, review and remove any content found to be in violation of these Terms,
            without prior notice.
          </P>
          <P>
            We reserve the right to cooperate with governmental authorities, law enforcement, or
            any third party alleging a claim against you, in connection with any investigation of
            suspected unlawful activity. We may disclose your identity and account information
            where required by a valid legal process such as a subpoena, court order, or government
            request.
          </P>
          <SubHeading>Consequences of Termination</SubHeading>
          <P>Upon termination of your account:</P>
          <Ul>
            <Li>Your access to the Platform will cease immediately</Li>
            <Li>All User Content associated with your account will be scheduled for deletion, subject to our legal data retention obligations (see our Privacy Policy, Section 12)</Li>
            <Li>We will provide you reasonable opportunity to export your data prior to deletion, where practicable</Li>
            <Li>Any outstanding amounts payable by you will become immediately due and payable</Li>
            <Li>Termination does not affect any rights or liabilities that accrued prior to the termination date</Li>
          </Ul>
        </section>

        {/* S17 */}
        <section id="s17" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={17}>Governing Law & Jurisdiction</SectionHeading>
          <P>
            These Terms shall be governed by and construed in accordance with the laws of the
            Republic of India, including the Information Technology Act, 2000, the Indian Contract
            Act, 1872, and the Digital Personal Data Protection Act, 2023 (to the extent
            applicable and in force).
          </P>
          <P>
            Any dispute, claim, or controversy arising out of or in connection with these Terms or
            your use of the Platform shall be subject to the exclusive jurisdiction of the courts
            at <strong>[Your City], [Your State], India</strong>.
          </P>
          <P>
            If any provision of these Terms is found to be invalid or unenforceable by a court of
            competent jurisdiction, that provision shall be modified to the minimum extent
            necessary to make it enforceable, and the remaining provisions shall continue in full
            force and effect.
          </P>
        </section>

        {/* S18 */}
        <section id="s18" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={18}>Grievance Redressal</SectionHeading>
          <P>
            If you have any questions, concerns, or complaints regarding these Terms or the
            Platform, please write to us first at <strong>info@zenoel.com</strong>. We will
            endeavour to respond promptly.
          </P>
          <P>
            For unresolved complaints, you may escalate to our designated Grievance Officer. The
            Grievance Officer will acknowledge your complaint within <strong>72 hours</strong> and
            resolve it within <strong>15 days</strong> of receipt.
          </P>
          <ContactCard />
        </section>

        {/* S19 */}
        <section id="s19" className="pt-2 mb-14 scroll-mt-10">
          <SectionHeading num={19}>General</SectionHeading>
          <Ul>
            <Li>
              <Strong>Entire Agreement:</Strong> These Terms, together with our Privacy Policy,
              constitute the entire agreement between you and Zenoel with respect to the Platform
              and supersede all prior agreements and understandings.
            </Li>
            <Li>
              <Strong>No Waiver:</Strong> Our failure to enforce any provision of these Terms at
              any time shall not be construed as a waiver of that provision or our right to enforce
              it in the future.
            </Li>
            <Li>
              <Strong>Severability:</Strong> If any provision of these Terms is held invalid or
              unenforceable, the remaining provisions shall remain in full force and effect.
            </Li>
            <Li>
              <Strong>Assignment:</Strong> You may not assign or transfer your rights or
              obligations under these Terms to any third party without our prior written consent.
              Zenoel may freely assign its rights and obligations.
            </Li>
            <Li>
              <Strong>Force Majeure:</Strong> Zenoel shall not be liable for any failure or delay
              in performance resulting from causes beyond its reasonable control, including internet
              outages, power failures, natural disasters, epidemics, pandemics, government orders,
              or acts of God.
            </Li>
            <Li>
              <Strong>Notices:</Strong> All legal notices to Zenoel must be sent in writing to{" "}
              <strong>info@zenoel.com</strong>. Notices from Zenoel to you will be sent to the
              email address registered to your account.
            </Li>
            <Li>
              <Strong>Relationship:</Strong> Nothing in these Terms creates a partnership, joint
              venture, agency, or employment relationship between you and Zenoel.
            </Li>
          </Ul>
        </section>

        <InfoBox>
          Thank you for choosing Zenoel. By using our Platform, you confirm that you have read,
          understood, and agreed to these Terms & Conditions. If you have any questions, reach us
          at <strong>info@zenoel.com</strong>.
        </InfoBox>

          </div>
        </div>
      </div>
    </div>
  );
}
