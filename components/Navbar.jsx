"use client";

import { useEffect, useState } from "react";
<<<<<<< Updated upstream
import { usePathname } from "next/navigation";
=======
import Link from "next/link";
>>>>>>> Stashed changes
import Logo from "./Logo";
import ZenoelBlue from "../public/images/Brand/Zenoel_Blue.webp";
import ZenoelWhite from "../public/images/Brand/Zenoel_White.webp";
import {
  FaLayerGroup,
  FaCarSide,
  FaTags,
  FaCircleQuestion,
  FaArrowRight,
  FaEnvelope,
} from "react-icons/fa6";

const links = [
   {
    label: "About",
    href: "/about",
    icon: FaLayerGroup,
  },
  {
    label: "Features",
    href: "/#features",
    icon: FaLayerGroup,
  },
  {
    label: "Who it's for",
    href: "/#industries",
    icon: FaCarSide,
  },
  {
    label: "Pricing",
    href: "/#pricing",
    icon: FaTags,
  },
  {
    label: "FAQs",
    href: "/#faqs",
    icon: FaCircleQuestion,
  },  {
    label: "Contact",
    href: "/contact",
    icon: FaEnvelope,
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const useLightHeader =
    scrolled || pathname === "/delete-account" || pathname === "/delete-account/";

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
            useLightHeader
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

<Link
  href="/"
  aria-label="Zenoel home"
  onClick={closeMenu}
  className="
    shrink-0
    2xl:scale-[1.15]
    2xl:origin-left
  "
>
  <img
    src={useLightHeader ? ZenoelBlue.src : ZenoelWhite.src}
    alt="Zenoel"
    className="
      h-auto
      w-[140px]
      transition-opacity
      duration-300

      2xl:w-[130px]
    "
  />
</Link>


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
              <Link
                key={link.href}
                href={link.href}
                className={`
                  text-sm
                  font-medium
                  transition-colors

                  2xl:text-[17px]

                  ${
                    useLightHeader
                      ? "text-slate-body hover:text-brand"
                      : "text-white/85 hover:text-white"
                  }
                `}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/#demo"
              className={`
                ${
                  useLightHeader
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
            </Link>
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
                  : useLightHeader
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
    z-[10001]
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
>
  <div
    className={`
      flex
      h-full
      w-full
      flex-col
      overflow-y-auto
      bg-white

      transition-transform
      duration-300
      ease-out

      ${
        open
          ? "translate-y-0"
          : "translate-y-2"
      }
    `}
  >
    {/* =================================================
        MOBILE MENU HEADER
    ================================================== */}

    <div
      className="
        flex
        h-[92px]
        shrink-0
        items-center
        justify-between
        border-b
        border-[#ECEEF1]
        px-6

        sm:px-8
      "
    >
      {/* LOGO */}

      <a
        href="#top"
        aria-label="Zenoel home"
        onClick={closeMenu}
        className="shrink-0"
      >
        <img
          src={ZenoelBlue.src}
          alt="Zenoel"
          className="
            h-auto
            w-[136px]

            sm:w-[145px]
          "
        />
      </a>

      {/* CLOSE BUTTON */}

      <button
        type="button"
        onClick={closeMenu}
        aria-label="Close menu"
        className="
          flex
          h-14
          w-14
          shrink-0
          items-center
          justify-center
          rounded-md
          border
          border-[#E5E7EB]
          bg-white
          text-[#1F2937]
          transition-colors
          duration-200
          hover:bg-[#F8F9FA]
        "
      >
        <span className="sr-only">Close menu</span>

        <span className="relative block h-7 w-7">
          {/* X — diagonal 1 */}

          <span
            className="
              absolute
              left-1/2
              top-1/2
              h-[2px]
              w-7
              -translate-x-1/2
              -translate-y-1/2
              rotate-45
              rounded-full
              bg-[#1F2937]
            "
          />

          {/* X — diagonal 2 */}

          <span
            className="
              absolute
              left-1/2
              top-1/2
              h-[2px]
              w-7
              -translate-x-1/2
              -translate-y-1/2
              -rotate-45
              rounded-full
              bg-[#1F2937]
            "
          />
        </span>
      </button>
    </div>

    {/* =================================================
        MOBILE NAVIGATION
    ================================================== */}

    <nav className="flex flex-col">
      {links.map((link, index) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={closeMenu}
          className={`
            group
            flex
            min-h-[74px]
            items-center
            justify-between
            border-b
            border-[#ECEEF1]
            px-6

            text-[19px]
            font-medium
            text-[#202A3A]

            transition-all
            duration-300

            sm:min-h-[82px]
            sm:px-8
            sm:text-[21px]

            ${
              open
                ? "translate-x-0 opacity-100"
                : "translate-x-3 opacity-0"
            }
          `}
          style={{
            transitionDelay: open
              ? `${80 + index * 45}ms`
              : "0ms",
          }}
        >
          {/* LABEL */}

          <span>
            {link.label}
          </span>

          {/* CHEVRON */}

          <span
            className="
              text-[26px]
              font-light
              leading-none
              text-[#98A2B3]
              transition-transform
              duration-200
              group-hover:translate-x-1
            "
          >
            ›
          </span>
        </Link>
      ))}
    </nav>

    {/* =================================================
        BOTTOM CTA
    ================================================== */}

    <div
      className={`
        mt-auto
        border-t
        border-[#ECEEF1]
        px-6
        pb-5
        pt-6

        sm:px-8
        sm:pb-8
        sm:pt-7

        transition-all
        duration-500

        ${
          open
            ? "translate-y-0 opacity-100"
            : "translate-y-3 opacity-0"
        }
      `}
      style={{
        transitionDelay: open
          ? "250ms"
          : "0ms",
      }}
    >
      <p
        className="
          mb-6
          max-w-[430px]
          text-[19px]
          leading-[1.45]
          text-[#6B7280]

          sm:text-[21px]
        "
      >
        Get in touch with our team to clarify your queries
      </p>

      <Link
        href="/#demo"
        onClick={closeMenu}
        className="
          inline-flex
          min-h-[60px]
          items-center
          justify-center
          rounded-md
          bg-[#004aa2]
          px-8
          text-[18px]
          font-semibold
          text-white
          transition-colors
          duration-200
          hover:bg-[#17202E]

          sm:min-h-[64px]
          sm:px-9
          sm:text-[19px]
        "
      >
        Book a free demo
      </Link>
    </div>
  </div>
</div>
    </>
  );
}
