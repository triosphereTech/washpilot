"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import ZenoelBlue from "../public/images/Brand/Zenoel_Blue.png";
import ZenoelWhite from "../public/images/Brand/Zenoel_White.png";
import {
  FaLayerGroup,
  FaCarSide,
  FaTags,
  FaCircleQuestion,
  FaArrowRight,
} from "react-icons/fa6";

const links = [
  {
    label: "Features",
    href: "#features",
    icon: FaLayerGroup,
  },
  {
    label: "Who it's for",
    href: "#industries",
    icon: FaCarSide,
  },
  {
    label: "Pricing",
    href: "#pricing",
    icon: FaTags,
  },
  {
    label: "FAQs",
    href: "#faqs",
    icon: FaCircleQuestion,
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* Lock page scrolling when menu is open */
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* Close with Escape */
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <>
      {/* =====================================================
          MAIN NAVBAR
      ====================================================== */}

      <header
        className={`
          fixed
          inset-x-0
          top-0
          z-[10000]
          transition-all
          duration-300

          ${
            scrolled
              ? "border-b border-brand-wash bg-white/95 backdrop-blur"
              : "border-b border-transparent bg-transparent"
          }
        `}
      >
        <nav
          className="
            mx-auto
            flex
            w-full
            items-center
            justify-between
            shell

            h-[72px]

            max-w-7xl
            2xl:h-[92px]
            2xl:px-5
          "
        >
          {/* LOGO */}

  {/* LOGO */}

<a
  href="#top"
  aria-label="WashPilot home"
  onClick={closeMenu}
  className="
    shrink-0
    2xl:scale-[1.15]
    2xl:origin-left
  "
>
  <img
    src={scrolled ? ZenoelBlue.src : ZenoelWhite.src}
    alt="WashPilot"
    className="
      h-auto
      w-[140px]
      transition-opacity
      duration-300

      2xl:w-[130px]
    "
  />
</a>


          {/* =================================================
              DESKTOP NAVIGATION
          ================================================== */}

          <div
            className="
              hidden
              items-center

              lg:flex

              gap-9

              2xl:gap-12
            "
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`
                  text-sm
                  font-medium
                  transition-colors

                  2xl:text-[17px]

                  ${
                    scrolled
                      ? "text-slate-body hover:text-brand"
                      : "text-white/85 hover:text-white"
                  }
                `}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#demo"
              className={`
                ${
                  scrolled
                    ? "btn-primary"
                    : "btn-ghost"
                }

                px-4
                py-2.5
                text-md
                font-semibold
              `}
            >
              Book a free demo
            </a>
          </div>

          {/* =================================================
              MOBILE MENU BUTTON
          ================================================== */}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`
              relative
              z-[10002]
              inline-flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              transition-all
              duration-300

              lg:hidden

              ${
                open
                  ? "bg-[#2C4A8A] text-white"
                  : scrolled
                    ? "text-brand"
                    : "text-white"
              }
            `}
          >
            <span className="sr-only">
              {open ? "Close menu" : "Open menu"}
            </span>

            <span className="relative flex h-5 w-5 items-center justify-center">
              {/* TOP */}

              <span
                className={`
                  absolute
                  h-[2px]
                  w-5
                  rounded-full
                  bg-current
                  transition-all
                  duration-300

                  ${
                    open
                      ? "rotate-45"
                      : "-translate-y-[6px]"
                  }
                `}
              />

              {/* CENTER */}

              <span
                className={`
                  absolute
                  h-[2px]
                  w-5
                  rounded-full
                  bg-current
                  transition-all
                  duration-300

                  ${
                    open
                      ? "scale-0 opacity-0"
                      : "scale-100 opacity-100"
                  }
                `}
              />

              {/* BOTTOM */}

              <span
                className={`
                  absolute
                  h-[2px]
                  w-5
                  rounded-full
                  bg-current
                  transition-all
                  duration-300

                  ${
                    open
                      ? "-rotate-45"
                      : "translate-y-[6px]"
                  }
                `}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* =====================================================
          MOBILE FULL SCREEN MENU
          IMPORTANT:
          This is OUTSIDE the header so it gets its own
          independent stacking layer.
      ====================================================== */}

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`
          fixed
          inset-0
          z-[9999]
          bg-white

          lg:hidden

          transition-opacity
          duration-300

          ${
            open
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }
        `}
        style={{
          backgroundColor: "#ffffff",
        }}
      >
        {/* =================================================
            MENU CONTENT
        ================================================== */}

        <div
          className={`
            flex
            h-full
            w-full
            flex-col
            overflow-y-auto

            bg-white

            px-5
            pb-6
            pt-[96px]

            sm:px-8
            sm:pb-8
            sm:pt-[108px]

            transition-transform
            duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]

            ${
              open
                ? "translate-y-0"
                : "translate-y-5"
            }
          `}
        >
          {/* =============================================
              HEADER
          ============================================== */}

          <div className="mb-6 sm:mb-8">
            <span
              className="
                text-xs
                font-bold
                uppercase
                tracking-[0.18em]
                text-[#2C4A8A]/60
              "
            >
              WashPilot
            </span>

            <h2
              className="
                mt-2
                font-display
                text-2xl
                font-semibold
                text-ink

                sm:text-3xl
              "
            >
              Explore WashPilot
            </h2>
          </div>

          {/* =============================================
              NAVIGATION LINKS
          ============================================== */}

          <div className="flex flex-col gap-2 sm:gap-3">
            {links.map((link, index) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`
                    group
                    flex
                    items-center
                    justify-between
                    rounded-2xl
                    border
                    border-brand-wash
                    bg-brand-tint/30
                    px-4
                    py-4

                    sm:px-5
                    sm:py-5

                    transition-all
                    duration-300

                    ${
                      open
                        ? "translate-x-0 opacity-100"
                        : "translate-x-5 opacity-0"
                    }
                  `}
                  style={{
                    transitionDelay: open
                      ? `${100 + index * 60}ms`
                      : "0ms",
                  }}
                >
                  <span className="flex items-center gap-4">
                    {/* ICON */}

                    <span
                      className="
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-[#2C4A8A]
                        text-white

                        sm:h-12
                        sm:w-12
                      "
                    >
                      <Icon size={18} />
                    </span>

                    {/* LABEL */}

                    <span
                      className="
                        text-base
                        font-semibold
                        text-ink

                        sm:text-lg
                      "
                    >
                      {link.label}
                    </span>
                  </span>

                  {/* ARROW */}

                  <FaArrowRight
                    size={14}
                    className="
                      text-[#2C4A8A]/50
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                      group-hover:text-[#2C4A8A]
                    "
                  />
                </a>
              );
            })}
          </div>

          {/* =============================================
              BOTTOM CTA
          ============================================== */}

          <div
            className={`
              mt-auto
              pt-8

              transition-all
              duration-500

              ${
                open
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }
            `}
            style={{
              transitionDelay: open
                ? "350ms"
                : "0ms",
            }}
          >
            <div className="mb-4 h-px w-full bg-brand-wash" />

            <p className="mb-4 text-sm text-slate-body">
              Ready to make your car wash easier to manage?
            </p>

            <a
              href="#demo"
              onClick={closeMenu}
              className="
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-[#2C4A8A]
                px-4
                py-2.5
                text-md
                font-semibold
                text-white
                transition
                hover:bg-[#233d73]

                sm:py-4
                sm:text-base
              "
            >
              Book a free demo

              <FaArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}