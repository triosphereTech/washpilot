"use client";

import { useState } from "react";

const rows = [
  ["Offline billing mode", true, true],
  ["Multi-counter billing", true, true],
  ["Multi-user access", true, true],
  ["Booking & bay management", true, true],
  ["GST invoicing (CGST / SGST)", true, true],
  ["Customer & vehicle history", true, true],
  ["24/7 customer support", true, true],
  ["On-site training & installation", true, true],
  ["Wash packages & memberships", false, true],
  ["Multi-branch / franchise view", false, true],
  ["Staff roles & permissions", false, true],
  ["Expense & bank reconciliation", false, true],
  ["Profit & loss reporting", false, true],
  ["Doorstep / fleet job sheets", false, true],
];

const VISIBLE = 8;

function Tick() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      className="mx-auto text-brand 2xl:h-6 2xl:w-6"
      aria-hidden="true"
    >
      <path
        d="M5 12.5l4.5 4.5L19 7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Cross() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="mx-auto text-brand-wash 2xl:h-5 2xl:w-5"
      aria-hidden="true"
    >
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Pricing() {
  const [expanded, setExpanded] = useState(false);

  const shown = expanded
    ? rows
    : rows.slice(0, VISIBLE);

  return (
    <section
      id="pricing"
      className="
        py-20
        lg:py-24

        2xl:py-32
      "
    >
      <div
        className="
          shell

          2xl:max-w-[1800px]
          2xl:px-12
        "
      >
        {/* ==============================
            HEADING
        =============================== */}

        <div className="text-center">
          <span className="eyebrow 2xl:text-sm">
            Plans
          </span>

          <h2
            className="
              h-section
              mx-auto
              mt-6
              max-w-2xl
              font-semibold

              2xl:mt-8
              2xl:max-w-4xl
              2xl:text-[4.25rem]
              2xl:leading-[1.08]
            "
          >
            Two plans,
            <br />
            no surprise line items
          </h2>

          <p
            className="
              lede
              mx-auto
              mt-5
              max-w-2xl

              2xl:mt-7
              2xl:max-w-3xl
              2xl:text-lg
              2xl:leading-relaxed
            "
          >
            Start with Basic if you run one wash. Move to Advanced when you
            add packages, branches or a team you need to control.
          </p>
        </div>

        {/* ==============================
            PRICING TABLE
        =============================== */}

        <div
          className="
            mt-14
            overflow-hidden
            rounded-2xl
            border
            border-brand-wash

            2xl:mt-20
            2xl:rounded-[28px]
          "
        >
          <table
            className="
              w-full
              border-collapse
              text-left

              2xl:text-base
            "
          >
            <caption className="sr-only">
              Feature comparison between the Basic and Advanced plans
            </caption>

            <thead>
              <tr className="bg-white">
                {/* FEATURES */}

                <th
                  scope="col"
                  className="
                    w-1/2
                    border-b
                    border-brand-wash
                    p-5
                    align-top

                    sm:p-7

                    2xl:p-10
                  "
                >
                  <span
                    className="
                      font-display
                      text-lg
                      font-bold
                      text-ink

                      2xl:text-2xl
                    "
                  >
                    Key features
                  </span>

                  <span
                    className="
                      mt-2
                      block
                      text-xs
                      font-normal
                      leading-relaxed
                      text-slate-body

                      2xl:mt-3
                      2xl:text-sm
                    "
                  >
                    What you get on each plan.
                  </span>
                </th>

                {/* BASIC */}

                <th
                  scope="col"
                  className="
                    border-b
                    border-l
                    border-brand-wash
                    p-4
                    text-center
                    align-top

                    sm:p-6

                    2xl:p-10
                  "
                >
                  <span
                    className="
                      font-display
                      text-xl
                      font-extrabold
                      text-ink

                      sm:text-2xl

                      2xl:text-3xl
                    "
                  >
                    Basic
                  </span>

                  <a
                    href="#demo"
                    className="
                      btn-outline
                      mt-4
                      w-full
                      text-xs

                      sm:text-sm

                      2xl:mt-6
                      2xl:px-6
                      2xl:py-3
                      2xl:text-base
                    "
                  >
                    Book a demo
                  </a>
                </th>

                {/* ADVANCED */}

                <th
                  scope="col"
                  className="
                    border-b
                    border-l
                    border-brand-wash
                    bg-brand-tint
                    p-4
                    text-center
                    align-top

                    sm:p-6

                    2xl:p-10
                  "
                >
                  <span className="flex flex-wrap items-center justify-center gap-2">
                    <span
                      className="
                        font-display
                        text-xl
                        font-extrabold
                        text-ink

                        sm:text-2xl

                        2xl:text-3xl
                      "
                    >
                      Advanced
                    </span>

                    <span
                      className="
                        rounded-full
                        bg-brand
                        px-2.5
                        py-1
                        text-[10px]
                        font-bold
                        uppercase
                        tracking-wide
                        text-white

                        2xl:px-3
                        2xl:py-1.5
                        2xl:text-xs
                      "
                    >
                      Popular
                    </span>
                  </span>

                  <a
                    href="#demo"
                    className="
                      btn-primary
                      mt-4
                      w-full
                      text-xs

                      sm:text-sm

                      2xl:mt-6
                      2xl:px-6
                      2xl:py-3
                      2xl:text-base
                    "
                  >
                    Book a demo
                  </a>
                </th>
              </tr>
            </thead>

            <tbody>
              {shown.map(([label, basic, advanced]) => (
                <tr
                  key={label}
                  className="
                    border-b
                    border-brand-wash
                    last:border-0
                  "
                >
                  {/* FEATURE NAME */}

                  <th
                    scope="row"
                    className="
                      p-4
                      text-sm
                      font-medium
                      text-ink

                      sm:px-7

                      2xl:px-10
                      2xl:py-6
                      2xl:text-base
                    "
                  >
                    {label}
                  </th>

                  {/* BASIC */}

                  <td
                    className="
                      border-l
                      border-brand-wash
                      p-4
                      text-center

                      2xl:px-8
                      2xl:py-6
                    "
                  >
                    {basic ? <Tick /> : <Cross />}

                    <span className="sr-only">
                      {basic
                        ? "Included in Basic"
                        : "Not in Basic"}
                    </span>
                  </td>

                  {/* ADVANCED */}

                  <td
                    className="
                      border-l
                      border-brand-wash
                      bg-brand-tint/50
                      p-4
                      text-center

                      2xl:px-8
                      2xl:py-6
                    "
                  >
                    {advanced ? <Tick /> : <Cross />}

                    <span className="sr-only">
                      {advanced
                        ? "Included in Advanced"
                        : "Not in Advanced"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ==============================
            SHOW MORE
        =============================== */}

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="
            mt-4
            w-full
            rounded-xl
            border
            border-brand-wash
            py-4
            text-sm
            font-semibold
            text-brand
            transition-colors
            hover:bg-brand-tint

            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-brand

            2xl:mt-5
            2xl:rounded-2xl
            2xl:py-5
            2xl:text-base
          "
        >
          {expanded
            ? "Show less"
            : "Show all features"}
        </button>
      </div>
    </section>
  );
}