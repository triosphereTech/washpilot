"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaHeadset, FaPhone, FaEnvelope, FaGlobe } from "react-icons/fa6";

const empty = {
  name: "",
  email: "",
  code: "+91",
  phone: "",
  city: "",
  business: "",
  message: "",
};

const WEB3FORMS_KEY = "163b0748-fd1e-4365-a0a4-e1ea79d686d8";

const reveal = {
  hidden: {
    opacity: 0,
    y: 35,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ContactForm({
  id = "demo",
  showMessage = false,
  title = (
    <>
      See it running
      <br />
      on your own bay
    </>
  ),
  intro = "Book a walkthrough and we'll set up your services, prices and packages during the call — bring your current price list.",
  submitLabel = "Book my demo",
  subject = "New demo request — Zenoel website",
}) {
  const [values, setValues] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const update = (key) => (e) => {
    setValues((v) => ({
      ...v,
      [key]: e.target.value,
    }));

    setErrors((p) => ({
      ...p,
      [key]: "",
    }));
  };

  const validate = () => {
    const next = {};

    if (!values.name.trim()) {
      next.name = "Enter your name.";
    }

    if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      next.email = "Enter a valid email address.";
    }

    if (!/^\d{7,12}$/.test(values.phone.replace(/\s/g, ""))) {
      next.phone = "Enter a phone number we can reach you on.";
    }

    if (!values.city.trim()) {
      next.city = "Enter your city.";
    }

    if (!values.business.trim()) {
      next.business = "Enter your business name.";
    }

    if (!consent) {
      next.consent = "Please tick the box to continue.";
    }

    return next;
  };

  const handleSubmit = async () => {
    const found = validate();

    setErrors(found);

    if (Object.keys(found).length) return;

    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: "Zenoel Website",
          replyto: values.email,
          name: values.name,
          email: values.email,
          phone: `${values.code} ${values.phone}`,
          city: values.city,
          business: values.business,
          message: values.message || "-",
          consent: "Agreed to data processing for responding to enquiry",
          page: typeof window !== "undefined" ? window.location.pathname : "",
          botcheck: botcheck,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Request failed");
      }

      setStatus("sent");
      setValues(empty);
      setConsent(false);
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-lg border border-brand-wash bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-slate-body/60 focus:border-brand focus:ring-2 focus:ring-brand/20 2xl:rounded-xl 2xl:px-5 2xl:py-4 2xl:text-base";

  return (
    <section
      id={id}
      className="
        relative
        pt-8

        lg:pt-24

        2xl:pt-32
      "
    >
      {/* Navy background behind lower part */}
     {/* Hero background behind lower part */}
<div
  className="
    absolute
    inset-x-0
    bottom-0
    top-[500px]
    bg-cover
    bg-center
    bg-no-repeat
  "
  style={{
    backgroundImage: "url('/images/HeroBg.webp')",
  }}
  aria-hidden="true"
/>


      <div
        className="
          shell
          relative

  
        "
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.05,
          }}
          variants={reveal}
          className="
            grid
            gap-10
            rounded-3xl
            bg-brand-tint
            p-7

            sm:p-12

            lg:grid-cols-2
            lg:gap-16
            lg:p-16

            2xl:gap-24
            2xl:rounded-[36px]
            2xl:p-20
          "
        >
          {/* =========================================
              LEFT CONTENT
          ========================================== */}

          <div>
            <h2
              className="
                h-section
mx-auto text-center lg:text-center 2xl:mx-0 2xl:text-left
font-semibold
                leading-[1.16]
                2xl:max-w-2xl
                2xl:text-[4.25rem]
                2xl:leading-[1.14]
              "
            >
              {title}
            </h2>

            <p
              className="
                lede
                mt-5
                max-w-md
                mx-auto text-center lg:text-center 2xl:mx-0 2xl:text-left
                2xl:mt-7
                2xl:max-w-xl
                2xl:text-lg
                2xl:leading-relaxed
              "
            >
              {intro}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-10">
              {[
                { icon: FaHeadset, title: "24×7 support", detail: "Here whenever you need us" },
                { icon: FaPhone, title: "Call us directly", detail: "+91 7990-442127", href: "tel:+917990442127" },
                { icon: FaEnvelope, title: "Connect by mail", detail: "info@zenoel.com", href: "mailto:info@zenoel.com" },
                { icon: FaGlobe, title: "Global reach", detail: "Teams across four locations" },
              ].map(({ icon: Icon, title: cardTitle, detail, href }) => {
                const Card = href ? "a" : "div";
                return (
                  <Card
                    key={cardTitle}
                    href={href}
                    className="rounded-2xl border border-brand-wash bg-white p-4 text-center shadow-sm transition-shadow hover:shadow-md sm:p-5 lg:text-left"
                  >
                    <Icon className="mx-auto mb-3 h-5 w-5 text-brand lg:mx-0" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-ink sm:text-base">{cardTitle}</h3>
                    <p className="mt-1 break-words text-xs leading-relaxed text-slate-body sm:text-sm">{detail}</p>
                  </Card>
                );
              })}
            </div>

            {/* <ul
              className="
                mt-8
                space-y-3
                text-[15px]
                text-ink

                2xl:mt-10
                2xl:space-y-5
                2xl:text-base
              "
            >
              {[
                "30 minutes, online or at your outlet",
                "Free data import from your existing register",
                "No card, no commitment",
              ].map((t) => (
                <li
                  key={t}
                  className="
                    flex
                    gap-3

                    2xl:gap-4
                  "
                >
                  <span className="tick 2xl:mt-1" />
                  <span>{t}</span>
                </li>
              ))}
            </ul> */}
          </div>

          {/* =========================================
              FORM / SUCCESS MESSAGE
          ========================================== */}

          <div>
            {status === "sent" ? (
              <div
                className="
                  rounded-2xl
                  border
                  border-brand/20
                  bg-white
                  p-8
                  text-center

                  2xl:rounded-[24px]
                  2xl:p-12
                "
              >
                <span
                  className="
                    mx-auto
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-full
                    bg-brand
                    text-white

                    2xl:h-20
                    2xl:w-20
                  "
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="2xl:h-9 2xl:w-9"
                  >
                    <path
                      d="M5 12.5l4.5 4.5L19 7"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <h3
                  className="
                    mt-5
                    font-display
                    text-xl
                    font-bold
                    text-ink

                    2xl:mt-7
                    2xl:text-2xl
                  "
                >
                  Request received
                </h3>

                <p
                  className="
                    mt-2
                    text-sm
                    text-slate-body

                    2xl:text-base
                  "
                >
                  We&apos;ll call you within one working day to fix a time.
                </p>

                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="
                    btn-outline
                    mt-6

                    2xl:mt-8
                    2xl:px-7
                    2xl:py-3
                    2xl:text-base
                  "
                >
                  Send another request
                </button>
              </div>
            ) : (
              <div
                className="
                  space-y-5

                  2xl:space-y-7
                "
              >
                {/* NAME + EMAIL */}

                <div
                  className="
                    grid
                    gap-5

                    sm:grid-cols-2

                    2xl:gap-7
                  "
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="
                        block
                        text-sm
                        font-medium
                        text-ink

                        2xl:text-base
                      "
                    >
                      Name <span className="text-rose-600">*</span>
                    </label>

                    <input
                      id="name"
                      value={values.name}
                      onChange={update("name")}
                      className={`${field} mt-2`}
                      placeholder="Neel Patel"
                    />

                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-600 2xl:text-sm">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="
                        block
                        text-sm
                        font-medium
                        text-ink

                        2xl:text-base
                      "
                    >
                      Email <span className="text-rose-600">*</span>
                    </label>

                    <input
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={update("email")}
                      className={`${field} mt-2`}
                      placeholder="you@yourwash.com"
                    />

                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-600 2xl:text-sm">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* PHONE + CITY */}

          {/* PHONE + CITY */}

<div
  className="
    grid
    gap-5

    sm:grid-cols-[1.25fr_0.75fr]

    2xl:gap-7
  "
>
  <div className="min-w-0">
    <label
      htmlFor="phone"
      className="
        block
        text-sm
        font-medium
        text-ink

        2xl:text-base
      "
    >
      Phone number <span className="text-rose-600">*</span>
    </label>

    <div
      className="
        mt-2
        grid
        grid-cols-[minmax(0,8rem)_minmax(0,1fr)]
        gap-2

        2xl:grid-cols-[minmax(0,10.75rem)_minmax(0,1fr)]
      "
    >
      <select
        aria-label="Country code"
        value={values.code}
        onChange={update("code")}
        className={`
          ${field}
          min-w-0
          px-1  
          2xl:px-4
        `}
      >
        <option value="+91">India (+91)</option>
        <option value="+971">Canada (+1)</option>
        <option value="+44">UK (+44)</option>
        <option value="+1">US (+1)</option>
      </select>

      <input
        id="phone"
        type="tel"
        inputMode="tel"
        value={values.phone}
        onChange={update("phone")}
        className={`
          ${field}
          min-w-0
        `}
        placeholder="98765 43210"
      />
    </div>

    {errors.phone && (
      <p className="mt-1.5 text-xs text-rose-600 2xl:text-sm">
        {errors.phone}
      </p>
    )}
  </div>

  <div className="min-w-0">
    <label
      htmlFor="city"
      className="
        block
        text-sm
        font-medium
        text-ink

        2xl:text-base
      "
    >
      City <span className="text-rose-600">*</span>
    </label>

    <input
      id="city"
      value={values.city}
      onChange={update("city")}
      className={`${field} mt-2`}
      placeholder="Ahmedabad"
    />

    {errors.city && (
      <p className="mt-1.5 text-xs text-rose-600 2xl:text-sm">
        {errors.city}
      </p>
    )}
  </div>
</div>

                {/* BUSINESS */}

                <div>
                  <label
                    htmlFor="business"
                    className="
                      block
                      text-sm
                      font-medium
                      text-ink

                      2xl:text-base
                    "
                  >
                    Business name <span className="text-rose-600">*</span>
                  </label>

                  <input
                    id="business"
                    value={values.business}
                    onChange={update("business")}
                    className={`${field} mt-2`}
                    placeholder="Shine Car Care"
                  />

                  {errors.business && (
                    <p className="mt-1.5 text-xs text-rose-600 2xl:text-sm">
                      {errors.business}
                    </p>
                  )}
                </div>

                {/* MESSAGE (optional) */}

                {showMessage && (
                  <div>
                    <label
                      htmlFor="message"
                      className="
                        block
                        text-sm
                        font-medium
                        text-ink

                        2xl:text-base
                      "
                    >
                      Message
                    </label>

                    <textarea
                      id="message"
                      rows={4}
                      value={values.message}
                      onChange={update("message")}
                      className={`${field} mt-2 resize-y`}
                      placeholder="Tell us a little about your business or what you'd like to know."
                    />
                  </div>
                )}

                {/* HONEYPOT (spam protection, hidden from people) */}

                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  aria-hidden="true"
                />

                {/* CONSENT */}

                <div>
                  <label
                    htmlFor="consent"
                    className="
                      flex
                      cursor-pointer
                      items-start
                      gap-3
                      text-sm
                      leading-relaxed
                      text-ink

                      2xl:text-base
                    "
                  >
                    <input
                      id="consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        setErrors((p) => ({ ...p, consent: "" }));
                      }}
                      required
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={
                        errors.consent ? "consent-error" : undefined
                      }
                      className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-brand 2xl:h-5 2xl:w-5"
                    />
                    <span>
                      I agree to the processing of my personal data for the
                      purpose of responding to my enquiry.
                    </span>
                  </label>

                  {errors.consent && (
                    <p
                      id="consent-error"
                      className="mt-1.5 text-xs text-rose-600 2xl:text-sm"
                    >
                      {errors.consent}
                    </p>
                  )}
                </div>

                {/* SUBMIT */}

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={status === "sending"}
                  className="
                    btn-primary
                    w-full
                    disabled:opacity-60

                    2xl:py-4
                    2xl:text-base
                  "
                >
                  {status === "sending"
                    ? "Sending…"
                    : submitLabel}
                </button>

                {/* ERROR */}

                {status === "error" && (
                  <p className="text-xs text-rose-600 2xl:text-sm">
                    That didn&apos;t send. Check your connection and try again,
                    or call us on the number below.
                  </p>
                )}

                {/* PRIVACY */}

                <p
                  className="
                    text-xs
                    leading-relaxed
                    text-slate-body

                    2xl:text-sm
                    2xl:leading-6
                  "
                >
                  By sending this you agree to hear from Zenoel about your
                  demo. See our{" "}
                  <a
                    href="/privacy-policy"
                    className="font-medium text-brand underline"
                  >
                    privacy policy
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
