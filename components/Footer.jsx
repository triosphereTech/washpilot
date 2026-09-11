
"use client";

import ZenoelWhite from "../public/images/Brand/Zenoel_White.webp";
import Image from "next/image";
import HeroBg from "@/public/images/HeroBg.webp";

import {
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaChevronUp,
} from "react-icons/fa6";

const socials = [
  {
    label: "LinkedIn",
    href: "#",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "#",
    icon: FaInstagram,
  },
  {
    label: "YouTube",
    href: "#",
    icon: FaYoutube,
  },
  {
    label: "Facebook",
    href: "#",
    icon: FaFacebookF,
  },
];

const offices = [
  {
    country: "India",
    address: "Ahmedabad, Gujarat - 380009",
    phone: "+91 63514-96499",
    email: "info@zenoel.com",
  },
  {
    country: "United States",
    address: "New York, NY",
    phone: "+1 (705) 288-7208",
    email: "info@zenoel.com",
  },
  {
    country: "Canada",
    address: "Toronto, Ontario",
    phone: "+1 (705) 288-7208",
    email: "info@zenoel.com",
  },
  {
    country: "United Kingdom",
    address: "London, United Kingdom",
    phone: "+44 96248-72630",
    email: "info@zenoel.com",
  },
];

const legal = [
  "Privacy",
  "Compliance",
  "Terms",
  "Cancellation & Refund",
  "Escalation Matrix",
  "Security",
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="
        relative
        overflow-hidden
        bg-cover
        bg-center
        bg-no-repeat
        py-6
        text-white
        sm:py-7
        2xl:py-8
      "
      style={{
        backgroundImage: `url(${HeroBg.src})`,
      }}
    >
      <div className="shell">

        {/* =========================================
            LOGO + SOCIAL ICONS
        ========================================== */}

        <div
          className="
            flex
            items-center
            justify-between
          "
        >
          {/* LOGO */}

          <div>
            <Image
              src={ZenoelWhite}
              alt="Zenoel Logo"
              className="
                h-12
                w-auto

                2xl:h-10
              "
            />
          </div>

          {/* SOCIAL ICONS */}

          <div
            className="
            hidden
              lg:flex
              items-center
              gap-3

              sm:gap-4
            "
          >
            {socials.map((s) => {
              const Icon = s.icon;

              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white
                    text-white
                    transition-all
                    duration-200
                    hover:bg-white
                    hover:text-[#172586]

                    sm:h-11
                    sm:w-11

                    2xl:h-12
                    2xl:w-12
                  "
                >
                  <Icon
                    className="
                      h-4
                      w-4
                    "
                  />
                </a>
              );
            })}
          </div>
        </div>

        {/* =========================================
            DIVIDER
        ========================================== */}

        <div
          className="
            mt-5
            border-t
            border-white/15
          "
        />

        {/* =========================================
            OFFICES / CONTACT INFORMATION
        ========================================== */}

        <div
          className="
            grid
            grid-cols-2
            gap-8
            py-6

            md:grid-cols-4
            md:gap-6
            lg:py-7

            2xl:py-8
          "
        >
          {offices.map((office) => (
            <div
              key={office.country}
              className="
                flex
                flex-col
                gap-2
              "
            >
              {/* COUNTRY */}

              <p
                className="
                text-md
                  md:text-lg
                  font-semibold
                  2xl:text-base
                "
              >
                {office.country}
              </p>

              {/* ADDRESS */}

              <div
                className="
                  flex
                  items-start
                  gap-2
                  text-xs
                  md:text-sm
                  leading-5
                  text-white/80

                  2xl:text-sm
                  2xl:leading-6
                "
              >
                <FaLocationDot
                  className="
                    mt-1
                    h-3.5
                    w-3.5
                    shrink-0
                  "
                />

                <span>
                  {office.address}
                </span>
              </div>

              {/* PHONE */}

              <a
                href={`tel:${office.phone}`}
                className="
                  inline-flex
                  items-center
                  gap-2
                  text-xs
                  md:text-sm
                  text-white/80
                  transition-opacity
                  hover:opacity-70

                  2xl:text-sm
                "
              >
                <FaPhone className="h-.53 w-3.5 shrink-0" />

                <span>
                  {office.phone}
                </span>
              </a>

              {/* EMAIL */}

              <a
                href={`mailto:${office.email}`}
                className="
                  inline-flex
                  items-center
                  gap-2
                  text-xs
                  md:text-sm
                  text-white/80
                  transition-opacity
                  hover:opacity-70

                  2xl:text-sm
                "
              >
                <FaEnvelope className="h-3.5 w-3.5 shrink-0" />

                <span>
                  {office.email}
                </span>
              </a>
            </div>
          ))}
        </div>

          <div
            className="
            flex
              lg:hidden
              items-center
              justify-center
              gap-12
              pb-4
              sm:gap-4
            "
          >
            {socials.map((s) => {
              const Icon = s.icon;

              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white
                    text-white
                    transition-all
                    duration-200
                    hover:bg-white
                    hover:text-[#172586]

                    sm:h-11
                    sm:w-11

                    2xl:h-12
                    2xl:w-12
                  "
                >
                  <Icon
                    className="
                      h-4
                      w-4
                    "
                  />
                </a>
              );
            })}
          </div>

        {/* =========================================
            DIVIDER
        ========================================== */}

        <div className="border-t border-white/15" />

        {/* =========================================
            COPYRIGHT + LEGAL
        ========================================== */}

        <div
          className="
            px-8
            pt-4
            text-center
            text-[11px]
            leading-5
            text-white

            sm:px-4
            sm:leading-6

            lg:flex
            lg:flex-wrap
            lg:items-center
            lg:justify-center
            lg:gap-2

            2xl:px-0
            2xl:pt-3
            2xl:text-xs
          "
        >
          <p className="inline">
            COPYRIGHT © {new Date().getFullYear()} - Zenoel
          </p>

          <span className="hidden lg:inline">
            •
          </span>

          <span className="inline">
            {legal.map((item, index) => (
              <span key={item}>
                {index > 0 && (
                  <span className="mx-1.5 text-white/60">
                    •
                  </span>
                )}

                <a href="#" className="transition-opacity hover:opacity-70">
                  {item}
                </a>
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* =========================================
          BACK TO TOP
      ========================================== */}

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="
          absolute
          bottom-5
          right-5
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-lg
          bg-white
          text-slate-600
          shadow-sm
          transition-all
          duration-200
          hover:-translate-y-1
          hover:bg-slate-100

          sm:bottom-6
          sm:right-6

          2xl:bottom-6
          2xl:right-6
          2xl:h-12
          2xl:w-12
        "
      >
        <FaChevronUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
