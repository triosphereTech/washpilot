"use client";

import { useState } from "react";

const empty = {
  name: "",
  email: "",
  code: "+91",
  phone: "",
  city: "",
  business: "",
};

export default function ContactForm() {
  const [values, setValues] = useState(empty);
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

    return next;
  };

  const handleSubmit = async () => {
    const found = validate();

    setErrors(found);

    if (Object.keys(found).length) return;

    setStatus("sending");

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("sent");
      setValues(empty);
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-lg border border-brand-wash bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-slate-body/60 focus:border-brand focus:ring-2 focus:ring-brand/20 2xl:rounded-xl 2xl:px-5 2xl:py-4 2xl:text-base";

  return (
    <section
      id="demo"
      className="
        relative
        pt-20

        lg:pt-24

        2xl:pt-32
      "
    >
      {/* Navy background behind lower part */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          top-1/2
          bg-gradient-to-r from-[#172586] to-[#111b5f]
        "
        aria-hidden="true"
      />

      <div
        className="
          shell
          relative

          2xl:max-w-[1800px]
          2xl:px-12
        "
      >
        <div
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

                2xl:max-w-2xl
                2xl:text-[4.25rem]
                2xl:leading-[1.08]
              "
            >
              See it running
              <br />
              on your own bay
            </h2>

            <p
              className="
                lede
                mt-5
                max-w-md

                2xl:mt-7
                2xl:max-w-xl
                2xl:text-lg
                2xl:leading-relaxed
              "
            >
              Book a walkthrough and we&apos;ll set up your services, prices
              and packages during the call — bring your current price list.
            </p>

            <ul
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
            </ul>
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

                    <div className="mt-2 flex gap-2">
                      <select
                        aria-label="Country code"
                        value={values.code}
                        onChange={update("code")}
                        className={`${field} w-28 shrink-0 2xl:w-36`}
                      >
                        <option value="+91">India (+91)</option>
                        <option value="+971">UAE (+971)</option>
                        <option value="+44">UK (+44)</option>
                        <option value="+1">US (+1)</option>
                      </select>

                      <input
                        id="phone"
                        inputMode="tel"
                        value={values.phone}
                        onChange={update("phone")}
                        className={field}
                        placeholder="98765 43210"
                      />
                    </div>

                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-rose-600 2xl:text-sm">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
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
                    : "Book my demo"}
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
                  By sending this you agree to hear from WashPilot about your
                  demo. See our{" "}
                  <a
                    href="#privacy"
                    className="font-medium text-brand underline"
                  >
                    privacy policy
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}