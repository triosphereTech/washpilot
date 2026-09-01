"use client";

import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import {
  FaCar,
  FaWandMagicSparkles,
  FaMotorcycle,
  FaShieldHalved,
  FaScrewdriverWrench,
  FaStore,
  FaTruck,
  FaLocationDot,
  FaCircleDot,
  FaBuilding,
  FaNetworkWired,
} from "react-icons/fa6";

import HeroBg from "@/public/images/HeroBg.png";

const groups = [
  [
    { label: "Car wash", icon: FaCar },
    { label: "Detailing studio", icon: FaWandMagicSparkles },
    { label: "Bike wash", icon: FaMotorcycle },
    { label: "Ceramic coating", icon: FaShieldHalved },
  ],
  [
    { label: "Service centre", icon: FaScrewdriverWrench },
    { label: "Dealership wash bay", icon: FaStore },
    { label: "Fleet cleaning", icon: FaTruck },
    { label: "Doorstep wash", icon: FaLocationDot },
  ],
  [
    { label: "Tyre & wheel care", icon: FaCircleDot },
    { label: "Multi-branch chain", icon: FaBuilding },
    { label: "Franchise network", icon: FaNetworkWired },
    { label: "Truck wash", icon: FaTruck },
  ],
];

/* --------------------------------
   CARD
--------------------------------- */

function Card({ item }) {
  const Icon = item.icon;

  return (
    <div
      className="
        flex
        h-28
        w-40
        shrink-0
        flex-col
        items-center
        justify-center
        gap-2
        rounded-2xl
        bg-white/[0.08]
        px-3
        text-center

        2xl:h-32
        2xl:w-48
      "
    >
      <Icon
        size={21}
        className="text-brand-soft 2xl:text-[24px]"
        aria-hidden="true"
      />

      <span
        className="
          text-sm
          font-semibold
          leading-snug
          text-white
          2xl:text-base
        "
      >
        {item.label}
      </span>
    </div>
  );
}

/* --------------------------------
   DESKTOP VERTICAL COLUMN
   TRUE SEAMLESS LOOP
--------------------------------- */

function Column({ items, reverse = false }) {
  /*
    IMPORTANT:

    We render exactly TWO copies.

    First:
    1 2 3 4

    Second:
    1 2 3 4

    When the animation reaches the second "1",
    it immediately jumps back to the first "1".

    Because both positions contain exactly the
    same visual content, the reset is invisible.
  */

  const duplicated = [...items, ...items];

  return (
    <div
      className="
        h-[420px]
        overflow-hidden

        2xl:h-[500px]
      "
    >
      <div
        className={`
          flex
          flex-col
          gap-4
          will-change-transform
          transform-gpu

          2xl:gap-5

          ${
            reverse
              ? "animate-column-down"
              : "animate-column-up"
          }
        `}
      >
        {duplicated.map((item, index) => (
          <Card
            key={`${item.label}-${index}`}
            item={item}
          />
        ))}
      </div>
    </div>
  );
}

/* --------------------------------
   MOBILE HORIZONTAL ROW
   TRUE SEAMLESS LOOP
--------------------------------- */

function MobileRow({ items, reverse = false }) {
  const duplicated = [...items, ...items];

  return (
    <div className="w-full overflow-hidden">
      <div
        className={`
          flex
          w-max
          gap-3
          will-change-transform
          transform-gpu

          ${
            reverse
              ? "animate-row-right"
              : "animate-row-left"
          }
        `}
      >
        {duplicated.map((item, index) => (
          <Card
            key={`${item.label}-${index}`}
            item={item}
          />
        ))}
      </div>
    </div>
  );
}

/* --------------------------------
   REVEAL ANIMATION
--------------------------------- */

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

const cardsReveal = {
  hidden: {
    opacity: 0,
    scale: 0.97,
    y: 30,
  },

  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.15,
    },
  },
};

/* --------------------------------
   INDUSTRIES
--------------------------------- */

export default function Industries() {
  return (
    <>
      {/* --------------------------------
          SEAMLESS INFINITE SCROLL CSS
      --------------------------------- */}

      <style jsx global>{`
        /*
        ========================================
        DESKTOP
        ========================================

        Card:
        height = 112px

        Gap:
        16px

        Distance between:
        first card of set 1
        and
        first card of set 2

        =
        112 × 4
        +
        16 × 4

        =
        512px
        */

        @keyframes columnUp {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(0, -512px, 0);
          }
        }

        @keyframes columnDown {
          from {
            transform: translate3d(0, -512px, 0);
          }

          to {
            transform: translate3d(0, 0, 0);
          }
        }

        /*
        ========================================
        2XL DESKTOP
        ========================================

        Card:
        height = 128px

        Gap:
        20px

        128 × 4 + 20 × 4 = 592px
        */

        @keyframes columnUp2xl {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(0, -592px, 0);
          }
        }

        @keyframes columnDown2xl {
          from {
            transform: translate3d(0, -592px, 0);
          }

          to {
            transform: translate3d(0, 0, 0);
          }
        }

        /*
        ========================================
        MOBILE
        ========================================

        Card:
        width = 160px

        Gap:
        12px

        160 × 4 + 12 × 4 = 688px
        */

        @keyframes rowLeft {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-688px, 0, 0);
          }
        }

        @keyframes rowRight {
          from {
            transform: translate3d(-688px, 0, 0);
          }

          to {
            transform: translate3d(0, 0, 0);
          }
        }

        /*
        ========================================
        ANIMATION SETTINGS
        ========================================
        */

        .animate-column-up {
          animation: columnUp 18s linear infinite;
          will-change: transform;
        }

        .animate-column-down {
          animation: columnDown 18s linear infinite;
          will-change: transform;
        }

        .animate-row-left {
          animation: rowLeft 20s linear infinite;
          will-change: transform;
        }

        .animate-row-right {
          animation: rowRight 20s linear infinite;
          will-change: transform;
        }

        /*
        ========================================
        2XL
        ========================================
        */

        @media (min-width: 1536px) {
          .animate-column-up {
            animation-name: columnUp2xl;
          }

          .animate-column-down {
            animation-name: columnDown2xl;
          }
        }

        /*
        ========================================
        REDUCED MOTION
        ========================================
        */

        @media (prefers-reduced-motion: reduce) {
          .animate-column-up,
          .animate-column-down,
          .animate-row-left,
          .animate-row-right {
            animation: none !important;
          }
        }
      `}</style>

      <section
        id="industries"
        className="
          flex
          min-h-[600px]
          items-center
          overflow-hidden
          bg-cover
          bg-center
          bg-no-repeat
          text-white

          lg:min-h-[430px]
        "
        style={{
          backgroundImage: `url(${HeroBg.src})`,
        }}
      >
        <div
          className="
            shell
            grid
            items-center
            gap-12

            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-16

            2xl:max-w-[1800px]
            2xl:gap-20
            2xl:px-12
          "
        >
          {/* --------------------------------
              CONTENT
          --------------------------------- */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.05,
            }}
            variants={reveal}
            className="
              flex
              flex-col
              items-center
              text-center
            "
          >
            <span
              className="
                inline-block
                rounded-full
                bg-white/10
                px-5
                py-2
                text-xs
                font-bold
                uppercase
                tracking-[0.18em]

                2xl:px-6
                2xl:py-2.5
                2xl:text-sm
              "
            >
              Who it&apos;s for
            </span>

            <motion.h2
              variants={reveal}
              className="
                mt-6
                max-w-2xl
                font-display
                text-3xl
                font-semibold

                sm:text-4xl
                lg:text-[2.9rem]

                2xl:max-w-4xl
                2xl:text-[4.25rem]
                2xl:leading-[1.08]
              "
            >
              <span className="block">
                Made for every
              </span>

              <span className="mt-3 block">
                kind of car wash
              </span>
            </motion.h2>

            <motion.a
              variants={reveal}
              href="#demo"
              className="
                btn-ghost
                mt-9
                flex
                w-fit
                items-center
                gap-2
                px-7
                py-3
                text-lg

                2xl:mt-10
                2xl:px-9
                2xl:py-4
                2xl:text-xl
              "
            >
              Book A Free Demo
              <FaArrowRight />
            </motion.a>
          </motion.div>

          {/* --------------------------------
              MOBILE
          --------------------------------- */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.05,
            }}
            variants={cardsReveal}
            className="
              block
              w-full
              overflow-hidden
              space-y-3

              lg:hidden
            "
            aria-hidden="true"
          >
            <MobileRow
              items={groups[0]}
            />

            <MobileRow
              items={groups[1]}
              reverse
            />
          </motion.div>

          {/* --------------------------------
              DESKTOP
          --------------------------------- */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.05,
            }}
            variants={cardsReveal}
            className="
              relative
              hidden
              grid-cols-2
              gap-4

              sm:grid-cols-3
              lg:grid

              2xl:gap-5
              2xl:rotate-6
            "
            aria-hidden="true"
          >
            <Column items={groups[0]} />

            <Column
              items={groups[1]}
              reverse
            />

            <div className="hidden sm:block">
              <Column items={groups[2]} />
            </div>
          </motion.div>

          {/* --------------------------------
              ACCESSIBLE CONTENT
          --------------------------------- */}

          <ul className="sr-only">
            {groups.flat().map((item) => (
              <li key={item.label}>
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}