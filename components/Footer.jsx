import Logo from "./Logo";
import {
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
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
  "Terms",
  "Compliance",
  "Cancellation & refund",
  "Security",
];

export default function Footer() {
  return (
    <footer
      className="
        bg-gradient-to-r from-[#172586] to-[#111b5f]
        pb-8
        pt-16
        text-white

        2xl:pb-12
        2xl:pt-24
      "
    >
      <div
        className="
          shell

          2xl:max-w-[1800px]
          2xl:px-12
        "
      >
        {/* =========================================
            TOP FOOTER
        ========================================== */}

        <div
          className="
            grid
            gap-10
            border-b
            border-white/15
            pb-10

            lg:grid-cols-3
            lg:items-start

            2xl:gap-20
            2xl:pb-16
          "
        >
          {/* BRAND */}

          <div>
            <div className="2xl:scale-[1.15] 2xl:origin-left">
              <Logo tone="light" size="lg" />
            </div>

            <p
              className="
                mt-5
                max-w-xs
                text-sm
                leading-relaxed
                text-white/65

                2xl:mt-7
                2xl:max-w-md
                2xl:text-base
                2xl:leading-7
              "
            >
              Booking, billing and accounts for car wash and detailing
              businesses.
            </p>
          </div>

          {/* CONTACT */}

          <div
            className="
              lg:text-center
            "
          >
            <p
              className="
                text-sm
                font-semibold

                2xl:text-lg
              "
            >
              Talk to us
            </p>

            <div
              className="
                mt-3
                space-y-2
                text-sm
                text-white/75

                2xl:mt-5
                2xl:space-y-3
                2xl:text-base
              "
            >
              <p>
                <a
                  href="tel:+919227980766"
                  className="transition-colors hover:text-white"
                >
                  +91 92279 80766
                </a>
              </p>

              <p>
                <a
                  href="mailto:hello@washpilot.com"
                  className="transition-colors hover:text-white"
                >
                  hello@washpilot.com
                </a>
              </p>
            </div>
          </div>

          {/* ADDRESS */}

          <address
            className="
              text-sm
              not-italic
              leading-relaxed
              text-white/75

              lg:text-right

              2xl:text-base
              2xl:leading-7
            "
          >
            3rd Floor, Tower-A,
            <br />
            Nehrunagar, Ambawadi,
            <br />
            Ahmedabad, Gujarat — 380015
          </address>
        </div>

        {/* =========================================
            SOCIAL ICONS
        ========================================== */}

        <div
          className="
            flex
            justify-center
            gap-4
            py-8

            2xl:gap-5
            2xl:py-12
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
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/25
                  text-white/80
                  transition-all
                  duration-200
                  hover:border-white
                  hover:bg-white/10
                  hover:text-white

                  2xl:h-14
                  2xl:w-14
                "
              >
                <Icon
                  className="
                    h-4
                    w-4

                    2xl:h-5
                    2xl:w-5
                  "
                />
              </a>
            );
          })}
        </div>

        {/* =========================================
            COPYRIGHT + LEGAL
        ========================================== */}

        <div
          className="
            flex
            flex-col
            items-center
            gap-3
            border-t
            border-white/15
            pt-6
            text-xs
            text-white/55

            sm:flex-row
            sm:justify-between

            2xl:pt-8
            2xl:text-sm
          "
        >
          <p>
            © {new Date().getFullYear()} WashPilot. All rights reserved.
          </p>

          <ul
            className="
              flex
              flex-wrap
              justify-center
              gap-x-5
              gap-y-2

              2xl:gap-x-8
            "
          >
            {legal.map((l) => (
              <li key={l}>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}