"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  FaCashRegister,
  FaChartLine,
  FaCreditCard,
  FaUserShield,
} from "react-icons/fa";

const features = [
  {
    title: "Multi-counter billing",
    body: "Run more than one billing counter at the same time.",
    image: "/images/features/InvoiceT.webp",
    points: [
      "Each counter runs independently, no waiting",
      "Bills sync instantly across all counters",
      "Separate cash drawers per counter supported",
    ],
    icon: <FaCashRegister className="h-5 w-5" />,
  },
  {
    title: "Simple reports",
    body: "See sales, services, and GST in a few taps.",
    image: "/images/features/FinancialT.webp",
    points: [
      "Daily, weekly and monthly revenue at a glance",
      "Service-wise and staff-wise breakdowns",
      "Export or share reports as PDF instantly",
    ],
    icon: <FaChartLine className="h-5 w-5" />,
  },
  {
    title: "Staff access",
    body: "Give each staff member only the tools they need.",
    image: "/images/features/BookingT.webp",
    points: [
      "Role-based login for owner, manager and staff",
      "Staff can't see billing or reports unless allowed",
      "Track attendance and jobs completed per person",
    ],
    icon: <FaUserShield className="h-5 w-5" />,
  },
  {
    title: "Easy payments",
    body: "Take cash, UPI, or card and track pending payments.",
    image: "/images/features/PackagesT.webp",
    points: [
      "Payment method recorded on every invoice",
      "Pending dues flagged and followed up easily",
      "End-of-day cash and UPI totals auto-calculated",
    ],
    icon: <FaCreditCard className="h-5 w-5" />,
  },
];

const headingReveal = {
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

const cardReveal = {
  hidden: {
    opacity: 0,
    y: 45,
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

export default function FeaturesGrid() {
  return (
    <section
      className="
        py-20
        lg:py-24

        2xl:py-32
      "
    >
      <div
        className="
          shell

       
        "
      >
        {/* ==============================
            SECTION HEADING
        =============================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.05,
          }}
          variants={headingReveal}
          className="text-center"
        >
          <span className="eyebrow 2xl:text-sm">Features</span>

          <motion.h2
            variants={headingReveal}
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
            The small things
            <br />
            that save the day
          </motion.h2>

          <motion.p
            variants={headingReveal}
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
            Details that only matter once you&apos;ve run a busy automotive
            operation on a public holiday with half the staff calling in.
          </motion.p>
        </motion.div>

        {/* ==============================
            FEATURE CARDS
        =============================== */}

        <div
          className="
            mt-14
            grid
            gap-5
            sm:grid-cols-2

            2xl:mt-20
            2xl:gap-7
          "
        >
          {features.map((f, index) => (
            <motion.article
              key={f.title}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.05,
              }}
              variants={cardReveal}
              transition={{
                delay: index * 0.12,
              }}
              className="
                group
                overflow-hidden
                rounded-[28px]
                border
                border-brand-wash
                bg-brand-tint/40
                p-6
                transition
                hover:bg-brand-tint
                md:px-8
                2xl:rounded-[32px]
                2xl:p-8
              "
            >
              <div
                className="
                  grid
                  gap-6
                  lg:grid-cols-[1fr_220px]
                  lg:items-start
                  2xl:gap-4
                "
              >
                {/* TEXT */}

                <div className="text-center lg:text-left">
                  {/* <span
                    className="
                    hidden lg:inline-flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-xl
                      bg-white
                      text-brand
                      shadow-sm

                      2xl:h-14
                      2xl:w-14
                      2xl:rounded-2xl
                    "
                  >
                    <span className="2xl:scale-125">
                      {f.icon}
                    </span>
                  </span> */}

                  <h3
                    className="
                     
                      text-xl
                      font-bold
                      text-ink
                      text-left

                      2xl:text-[1.65rem]
                      2xl:leading-tight
                    "
                  >
                    {f.title}
                  </h3>

                  {/* <p
                    className="
                      mt-3
                      text-sm
                      leading-6
                      text-slate-body

                      2xl:mt-4
                      2xl:max-w-md
                      2xl:text-base
                      2xl:leading-7
                    "
                  >
                    {f.body}
                  </p> */}
                  <ul
                    className="
                      mt-4
                      space-y-2
                      text-sm
                      text-slate-body

                      2xl:mt-5
                      2xl:text-base
                    "
                  >
                    {f.points.map((point, index) => (
                      <li
                        key={index}
                        className="
                          flex
                          items-start
                          justify-start
                          text-left
                          gap-2
                        "
                      >
                        <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-brand/20" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* IMAGE */}

                  <div
                    className="
      relative
      mx-auto
      aspect-[4/3]
      w-full
      max-w-[320px]
      2xl:flex
      2xl:self-center
      2xl:justify-center
      2xl:max-w-[380px]
    "
                  >
                    <Image
                      src={f.image}
                      alt={f.title}
                      fill
                      sizes="
        (min-width: 1536px) 380px,
        (min-width: 1024px) 320px,
        50vw
      "
                      className="
        
        object-contain
        object-bottom
        transition-transform
        duration-300
        group-hover:scale-[1.02]
      "
                    />
                  </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
