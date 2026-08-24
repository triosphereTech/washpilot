"use client";

import { motion } from "framer-motion";
import HeroBg from "@/public/images/HeroBg.png";

const reasons = [
  {
    title: "Support when you need it",
    body: "Call or WhatsApp us seven days a week.",
    icon: (
      <path
        d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "New updates every month",
    body: "Get new features automatically without doing anything.",
    icon: (
      <>
        <rect
          x="3.5"
          y="5"
          width="17"
          height="15"
          rx="2.5"
          strokeWidth="1.6"
        />
        <path
          d="M3.5 10h17M8 3v4M16 3v4M9.5 15l2 2 3.5-4"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    title: "Everything stays in sync",
    body: "The counter, manager and owner always see the same data.",
    icon: (
      <>
        <path
          d="M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M17 3v4h-4M7 21v-4h4"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    title: "Use it anywhere",
    body: "Use your phone at the bay or laptop in the office.",
    icon: (
      <>
        <rect
          x="2.5"
          y="4.5"
          width="13"
          height="10"
          rx="1.8"
          strokeWidth="1.6"
        />
        <rect
          x="16.5"
          y="9"
          width="5"
          height="10.5"
          rx="1.5"
          strokeWidth="1.6"
        />
        <path
          d="M6 18.5h6"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    ),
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

const itemReveal = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WhyChooseUs() {
  return (
    <section
      className="
        bg-cover
        bg-center
        bg-no-repeat
        py-20
        text-white

        lg:py-24
        2xl:py-32
      "
      style={{
        backgroundImage: `url(${HeroBg.src})`,
      }}
    >
      <div
        className="
          shell
          2xl:max-w-[1800px]
          2xl:px-12
        "
      >
        {/* HEADING */}

        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.05,
          }}
          variants={headingReveal}
          className="
            text-center
            font-semibold
            text-3xl
            font-extrabold
            tracking-tight
            sm:text-4xl
            2xl:text-[4rem]
            2xl:leading-[1.08]
          "
        >
          Why choose us
        </motion.h2>

        {/* REASONS */}

        <div
          className="
            mt-10
            grid
            grid-cols-2
            gap-x-5
            gap-y-10

            sm:mt-14
            sm:gap-10

            lg:mt-14
            lg:grid-cols-4
            lg:gap-10

            2xl:mt-20
            2xl:gap-16
          "
        >
          {reasons.map((r, index) => (
            <motion.div
              key={r.title}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.05,
              }}
              variants={itemReveal}
              transition={{
                delay: index * 0.12,
              }}
              className="
                text-center

                2xl:flex
                2xl:flex-col
                2xl:items-center
              "
            >
              <span
                className="
                  mx-auto
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-brand

                  sm:h-20
                  sm:w-20

                  2xl:h-28
                  2xl:w-28
                "
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  aria-hidden="true"
                  className="
                    sm:h-[34px]
                    sm:w-[34px]

                    2xl:h-12
                    2xl:w-12
                  "
                >
                  {r.icon}
                </svg>
              </span>

              <h3
                className="
                  mt-4
                  font-display
                  text-base
                  font-bold

                  sm:mt-6
                  sm:text-lg

                  2xl:mt-8
                  2xl:text-2xl
                "
              >
                {r.title}
              </h3>

              {/* <p
                className="
                  mx-auto
                  mt-2
                  max-w-[10rem]
                  text-xs
                  leading-relaxed
                  text-white/70

                  sm:max-w-[15rem]
                  sm:text-sm

                  2xl:mt-3
                  2xl:max-w-[19rem]
                  2xl:text-base
                  2xl:leading-7
                "
              >
                {r.body}
              </p> */}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}