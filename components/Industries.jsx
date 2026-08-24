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
        flex h-28 w-40 shrink-0
        flex-col items-center justify-center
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
--------------------------------- */

function Column({ items, delay }) {
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div
      className="
        h-[420px]
        overflow-hidden

        2xl:h-[500px]
      "
    >
      <motion.div
        className="
          flex
          flex-col
          gap-4

          2xl:gap-5
        "
        animate={{
          y: ["0%", "-50%"],
        }}
        transition={{
          duration: 26,
          delay,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {doubled.map((item, i) => (
          <Card key={`${item.label}-${i}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

/* --------------------------------
   MOBILE HORIZONTAL ROW
--------------------------------- */

function MobileRow({ items, reverse = false }) {
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden">
      <motion.div
        className="
          flex
          w-max
          gap-3
        "
        animate={{
          x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {doubled.map((item, i) => (
          <Card key={`${item.label}-${i}`} item={item} />
        ))}
      </motion.div>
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
  <section
  id="industries"
  className="
    flex
    min-h-[600px]
    lg:min-h-[430px]
    items-center
    overflow-hidden
    bg-cover
    bg-center
    bg-no-repeat
    text-white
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
            <span className="block">Made for every</span>

            <span className="mt-3 block">
              kind of car wash
            </span>
          </motion.h2>

          {/* <motion.p
            variants={reveal}
            className="
              mt-5
              max-w-xl
              text-base
              leading-relaxed
              text-white/75

              2xl:mt-7
              2xl:max-w-2xl
              2xl:text-lg
            "
          >
            Whether you run one car wash or many, WashPilot helps you manage
            bookings, customers, services, and daily work in one simple place.
          </motion.p> */}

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
            MOBILE MOVING CARDS
            BELOW LG ONLY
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
          {/* Row 1 */}
          <MobileRow items={groups[0]} />

          {/* Row 2 */}
          <MobileRow items={groups[1]} reverse />
        </motion.div>

        {/* --------------------------------
            DESKTOP MOVING CARDS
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
          <Column
            items={groups[0]}
            delay={0}
          />

          <Column
            items={groups[1]}
            delay={-9}
          />

          <div className="hidden sm:block">
            <Column
              items={groups[2]}
              delay={-18}
            />
          </div>
        </motion.div>

        {/* --------------------------------
            ACCESSIBLE CONTENT
        --------------------------------- */}

        <ul className="sr-only">
          {groups.flat().map((item) => (
            <li key={item.label}>{item.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}