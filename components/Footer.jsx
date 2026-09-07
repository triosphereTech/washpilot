"use client";

import Logo from "./Logo";
import ZenoelWhite from "../public/images/Brand/Zenoel_White.png";
import Image from "next/image"
import HeroBg from "@/public/images/HeroBg.png";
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
      <div
        className="
          shell

        "
      >
        {/* =========================================
            MAIN FOOTER CONTENT
        ========================================== */}

        <div
          className="
            flex
            flex-col
            items-center

            lg:grid
            lg:grid-cols-[1fr_1.2fr_1fr]
            lg:items-center
            lg:gap-8

            2xl:gap-12
          "
        >
          {/* =========================================
              LOGO
          ========================================== */}

          <div
            className="
              flex
              justify-center

              lg:justify-start
            "
          >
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

          {/* =========================================
              CONTACT
          ========================================== */}

          <div
            className="
              mt-5
              text-center

              lg:mt-0
            "
          >
            <p
              className="
                text-sm
                font-semibold

                2xl:text-base
              "
            >
              Connect with us:
            </p>

            <div
              className="
                mt-3
                flex
                items-center
                justify-center
                gap-4
                whitespace-nowrap
                text-xs

                sm:gap-5

                2xl:mt-2
                2xl:gap-5
                2xl:text-sm
              "
            >
              {/* PHONE */}

              <a
                href="tel:+919227980766"
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  underline
                  underline-offset-2
                  transition-opacity
                  hover:opacity-70
                "
              >
                <FaPhone className="h-3 w-3 shrink-0" />

                <span>
                  +91 83203 - 33166
                </span>
              </a>

              {/* EMAIL */}

              <a
                href="mailto:getinvoice@techtriosphere.com"
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  underline
                  underline-offset-2
                  transition-opacity
                  hover:opacity-70
                "
              >
                <FaEnvelope className="h-3 w-3 shrink-0" />

                <span>
                  info@triospheretech.com
                </span>
              </a>
            </div>
          </div>

          {/* =========================================
              ADDRESS
          ========================================== */}

          <address
            className="
              mt-5
              flex
              items-start
              justify-center
              gap-1.5
              text-center
              text-xs
              not-italic
              leading-5

              lg:mt-0
              lg:justify-end
              lg:text-left

              2xl:text-sm
              2xl:leading-6
            "
          >
            <FaLocationDot
              className="
                mt-0.5
                h-3.5
                w-3.5
                shrink-0
              "
            />

            <span>
              Ahmedabad, Gujarat - 380009
            </span>
          </address>
        </div>

        {/* =========================================
            DIVIDER
        ========================================== */}

        <div
          className="
            mt-5
            border-t
            border-white/15

            2xl:mt-5
          "
        />

        {/* =========================================
            SOCIAL ICONS
        ========================================== */}

        <div
          className="
            flex
            justify-center
            gap-7
            py-5

            sm:gap-8

            2xl:gap-4
            2xl:py-4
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
                  h-12
                  w-12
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

                  2xl:h-12
                  2xl:w-12
                "
              >
                <Icon
                  className="
                    h-4
                    w-4

                    2xl:h-4
                    2xl:w-4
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
            COPYRIGHT © {new Date().getFullYear()} — WashPilot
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

                <a
                  href="#"
                  className="
                    transition-opacity
                    hover:opacity-70
                  "
                >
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