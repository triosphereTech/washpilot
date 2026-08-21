"use client";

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

function Card({ item }) {
  const Icon = item.icon;

  return (
    <div
      className="
        flex h-28 w-40 shrink-0
        flex-col items-center justify-center
        gap-2 rounded-2xl
        bg-white/[0.07]
        px-3 text-center
        ring-1 ring-inset ring-white/10

        2xl:h-32
        2xl:w-48
      "
    >
      <Icon
        size={21}
        className="text-brand-soft 2xl:text-[24px]"
        aria-hidden="true"
      />

      <span className="text-sm font-semibold leading-snug text-white 2xl:text-base">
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
    <div className="h-[420px] overflow-hidden 2xl:h-[500px]">
      <div
        className="flex flex-col gap-4 animate-marquee 2xl:gap-5"
        style={{
          animationDelay: delay,
          animationDuration: "26s",
        }}
      >
        {doubled.map((item, i) => (
          <Card key={`${item.label}-${i}`} item={item} />
        ))}
      </div>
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
      <div
        className={`
          flex w-max gap-3
          ${reverse ? "animate-marquee-left" : "animate-marquee-right"}
        `}
      >
        {doubled.map((item, i) => (
          <Card key={`${item.label}-${i}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function Industries() {
  return (
    <section
      id="industries"
      className="
        overflow-hidden
        bg-gradient-to-tl
        from-brand
        via-[#292bbb]
        to-[#0e0c85]
        py-20
        text-white

        lg:py-24

        2xl:py-32
      "
    >
      <div
        className="
          shell grid items-center gap-12

          lg:grid-cols-[0.9fr_1.1fr]

          2xl:max-w-[1800px]
          2xl:gap-20
          2xl:px-12
        "
      >
        {/* --------------------------------
            CONTENT
        --------------------------------- */}

        <div>
          <span
            className="
              inline-block rounded-full
              bg-white/10
              px-5 py-2
              text-xs font-bold
              uppercase tracking-[0.18em]

              2xl:px-6
              2xl:py-2.5
              2xl:text-sm
            "
          >
            Who it&apos;s for
          </span>

          <h2
            className="
              mt-6
              font-display
              text-3xl font-semibold
              sm:text-4xl
              lg:text-[2.9rem]

              2xl:text-[4.25rem]
              2xl:leading-[1.08]
            "
          >
            <span className="block">Made for every</span>

            <span className="mt-3 block">
              kind of car wash
            </span>
          </h2>

          <p
            className="
              mt-5
              max-w-md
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
          </p>

          <a
            href="#demo"
            className="
              btn-ghost
              mt-9
              flex w-fit
              items-center gap-2
              px-7 py-3
              text-lg

              2xl:mt-10
              2xl:px-9
              2xl:py-4
              2xl:text-xl
            "
          >
            Book A Free Demo
            <FaArrowRight />
          </a>
        </div>

        {/* --------------------------------
            MOBILE MOVING CARDS
            BELOW LG ONLY
        --------------------------------- */}

        <div
          className="
            relative
            -mx-5
            block
            overflow-hidden
            space-y-3

            sm:-mx-6

            lg:hidden
          "
          aria-hidden="true"
        >
          {/* Row 1 → right */}
          <MobileRow items={groups[0]} />

          {/* Row 2 → left */}
          <MobileRow items={groups[1]} reverse />

          {/* LEFT FADE */}
          <div
            className="
              pointer-events-none
              absolute inset-y-0 left-0
              z-10 w-16

              bg-gradient-to-r
              from-[#2324af]
              via-[#17178f]/80
              to-transparent
            "
          />

          {/* RIGHT FADE */}
          <div
            className="
              pointer-events-none
              absolute inset-y-0 right-0
              z-10 w-16

              bg-gradient-to-l
              from-[#2b3aa4]
              via-[#2525b0]/80
              to-transparent
            "
          />
        </div>

        {/* --------------------------------
            DESKTOP MOVING CARDS
        --------------------------------- */}

        <div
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
            delay="0s"
          />

          <Column
            items={groups[1]}
            delay="-9s"
          />

          <div className="hidden sm:block">
            <Column
              items={groups[2]}
              delay="-18s"
            />
          </div>

          {/* TOP FADE */}
          <div
            className="
              pointer-events-none
              absolute inset-x-0 top-0
              h-24

              bg-gradient-to-b
              from-[#0e0c85]
              to-transparent

              2xl:h-32
            "
          />

          {/* BOTTOM FADE */}
          <div
            className="
              pointer-events-none
              absolute inset-x-0 bottom-0
              h-24

              bg-gradient-to-t
              from-brand
              to-transparent

              2xl:h-32
            "
          />
        </div>

        {/* --------------------------------
            ACCESSIBLE CONTENT
        --------------------------------- */}

        <ul className="sr-only">
          {groups.flat().map((item) => (
            <li key={item.label}>{item.label}</li>
          ))}
        </ul>
      </div>

      {/* --------------------------------
          MOBILE ANIMATION
      --------------------------------- */}

      <style jsx>{`
        @keyframes marqueeRight {
          from {
            transform: translateX(-50%);
          }

          to {
            transform: translateX(0);
          }
        }

        @keyframes marqueeLeft {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .animate-marquee-right {
          animation: marqueeRight 24s linear infinite;
        }

        .animate-marquee-left {
          animation: marqueeLeft 24s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-right,
          .animate-marquee-left {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}