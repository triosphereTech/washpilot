"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  GstMock,
  BookingMock,
  PackageMock,
  FinanceMock,
} from "./MockPanel";

const spotlights = [
  {
    title: "Bookings, bays and staff",
    body: "Take a booking at the counter or over the phone, drop it onto a free bay and assign the crew. Everyone sees the same queue, so nobody double-books the pressure washer.",
    points: [
      "Live bay and queue status through the day",
      "Assign staff per job and track who did what",
      "Walk-ins added in seconds, no slot juggling",
    ],
    Mock: BookingMock,
    flip: false,
  },
  {
    title: "GST invoicing that just adds up",
    body: "Tax is worked out on every bill and split into CGST and SGST for you. Turn GST off entirely if your business doesn't charge it — the invoice adjusts itself.",
    points: [
      "CGST / SGST split at your own rate",
      "Share or print the invoice as a PDF",
      "GSTR-ready summaries for your accountant",
    ],
    Mock: GstMock,
    flip: true,
  },
  {
    title: "Packages that keep cars coming back",
    body: "Sell monthly wash plans and detailing bundles, then let the app count down the visits. Redeeming a package at the counter takes one tap and leaves a clean record.",
    points: [
      "Wash credits deducted automatically on redemption",
      "Expiry dates and balances visible to the counter",
      "Customer history with vehicles and lifetime spend",
    ],
    Mock: PackageMock,
    flip: false,
  },
  {
    title: "Money in, money out, in one place",
    body: "Collect by cash, UPI or card against the right bank account, log the day's expenses, and read the profit without exporting anything to a spreadsheet.",
    points: [
      "Payment split by method and bank account",
      "Expenses, salaries and supplies tracked daily",
      "Profit and loss ready whenever you open the app",
    ],
    Mock: FinanceMock,
    flip: true,
  },
];

/* =========================================
   TEXT REVEAL
========================================= */

const textReveal = {
  hidden: {
    opacity: 0,
    y: 35,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =========================================
   POINT REVEAL
========================================= */

const pointReveal = {
  hidden: {
    opacity: 0,
    x: -15,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =========================================
   MOCKUP REVEAL
========================================= */

const mockReveal = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.97,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =========================================
   POINT LIST REVEAL
========================================= */

const pointsContainer = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

export default function FeatureSpotlights() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleReadMore = (index) => {
    setOpenIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <div className="pb-8 2xl:pb-16">
      {spotlights.map(
        ({ title, body, points, Mock, flip }, index) => {
          const isOpen = openIndex === index;

          return (
            <section
              key={title}
              className="
                pt-8
                lg:py-12
                2xl:py-20
              "
            >
              <div
                className="
                  shell
                  grid
                  items-center
                  gap-10

                  lg:grid-cols-2
                  lg:gap-16

                  2xl:max-w-[1800px]
                  2xl:grid-cols-[0.9fr_1.1fr]
                  2xl:gap-24
                  2xl:px-12
                "
              >
                {/* =========================================
                    MOCKUP
                    MOBILE: FIRST
                    DESKTOP: ORIGINAL POSITION
                ========================================== */}

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                    amount: 0.05,
                  }}
                  variants={mockReveal}
                  className={`
                    order-1

                    ${flip ? "lg:order-1" : "lg:order-2"}

                    2xl:flex
                    2xl:justify-center
                  `}
                >
                  <div className="w-full 2xl:max-w-[760px]">
                    <Mock />
                  </div>
                </motion.div>

                {/* =========================================
                    TEXT
                    MOBILE: SECOND
                ========================================== */}

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                    amount: 0.05,
                  }}
                  variants={textReveal}
                  className={`
                    order-2
                    text-left

                    ${flip ? "lg:order-2" : "lg:order-1"}
                  `}
                >
                  {/* =========================================
                      HEADING
                  ========================================== */}

                  <motion.h3
                    variants={textReveal}
                    className="
                      h-block
                      max-w-3xl
                      text-left
                      font-normal

                      lg:font-semibold

                      2xl:text-[3.25rem]
                      2xl:leading-[1.1]
                    "
                  >
                    {title}
                  </motion.h3>

                  {/* =========================================
                      DESCRIPTION
                  ========================================== */}

                  <motion.p
                    variants={textReveal}
                    className="
                      lede
                      mt-4
                      max-w-xl
                      text-left
                      text-sm
                      leading-6

                      lg:mt-5
                      lg:text-base

                      2xl:mt-7
                      2xl:max-w-2xl
                      2xl:text-lg
                      2xl:leading-relaxed
                    "
                  >
                    {body}
                  </motion.p>

                  {/* =========================================
                      MOBILE READ MORE
                  ========================================== */}

                  <button
                    type="button"
                    onClick={() => toggleReadMore(index)}
                    className="
                      mt-5
                      inline-flex
                      items-center
                      text-sm
                      font-semibold
                      text-brand

                      lg:hidden
                    "
                    aria-expanded={isOpen}
                  >
                    {isOpen ? "Read less" : "Read more"}

                    <span
                      className={`
                        ml-1.5
                        transition-transform
                        duration-200

                        ${isOpen ? "rotate-180" : ""}
                      `}
                    >
                      ↓
                    </span>
                  </button>

                  {/* =========================================
                      MOBILE POINTS
                      ONLY AFTER READ MORE
                  ========================================== */}

                  <motion.ul
                    initial={false}
                    animate={
                      isOpen
                        ? {
                            opacity: 1,
                            height: "auto",
                          }
                        : {
                            opacity: 0,
                            height: 0,
                          }
                    }
                    transition={{
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                      mt-6
                      space-y-3.5
                      overflow-hidden
                      text-left

                      lg:hidden
                    "
                  >
                    {points.map((point) => (
                      <motion.li
                        key={point}
                        initial={{
                          opacity: 0,
                          x: -15,
                        }}
                        animate={
                          isOpen
                            ? {
                                opacity: 1,
                                x: 0,
                              }
                            : {
                                opacity: 0,
                                x: -15,
                              }
                        }
                        transition={{
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                          flex
                          gap-3
                          text-left
                          text-[15px]
                          text-ink
                        "
                      >
                        <span className="tick shrink-0" />

                        <span>
                          {point}
                        </span>
                      </motion.li>
                    ))}
                  </motion.ul>

                  {/* =========================================
                      DESKTOP / LARGE SCREEN POINTS
                      ALWAYS VISIBLE
                      REVEAL WHEN COMPONENT ARRIVES
                  ========================================== */}

                  <motion.ul
                    initial="hidden"
                    whileInView="visible"
                    viewport={{
                      once: true,
                      amount: 0.15,
                    }}
                    variants={pointsContainer}
                    className="
                      mt-7
                      hidden
                      space-y-3.5
                      text-left

                      lg:block

                      2xl:mt-9
                      2xl:space-y-5
                    "
                  >
                    {points.map((point) => (
                      <motion.li
                        key={point}
                        variants={pointReveal}
                        className="
                          flex
                          gap-3
                          text-left
                          text-[15px]
                          text-ink

                          2xl:gap-4
                          2xl:text-lg
                        "
                      >
                        <span
                          className="
                            tick
                            shrink-0

                            2xl:mt-1
                          "
                        />

                        <span>
                          {point}
                        </span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              </div>
            </section>
          );
        }
      )}
    </div>
  );
}