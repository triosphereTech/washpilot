import Image from "next/image";
import HeroIllustration from "@/public/images/hero.png";
import { FaArrowRight } from "react-icons/fa";
import HeroBg from "@/public/images/HeroBg.png";

export default function Hero() {
  return (
    <section
      id="top"
      className="
        relative min-h-screen overflow-hidden
        bg-cover bg-center bg-no-repeat
        text-white
      "
      style={{ backgroundImage: `url(${HeroBg.src})` }}
    >
      <div
        className="
          flex min-h-screen items-center
          px-1 pt-[1px] lg:pt-[72px]
          sm:px-8
          lg:px-10
          2xl:px-16
        "
      >
        <div
          className="
            shell mx-auto w-full
            grid items-center
            gap-10
            lg:grid-cols-2
            lg:gap-8
            2xl:max-w-[1800px]
            2xl:gap-16
          "
        >
          {/* ---------- copy ---------- */}
          <div className="hero-reveal text-center lg:text-left">
            <h1
              className="
                mx-auto
                max-w-2xl
                font-display font-semibold
                text-[1.7rem]
                leading-[1.12]
                tracking-tight
                sm:text-[2.8rem]
                lg:mx-0
                lg:text-[3.5rem]
                2xl:max-w-2xl
                2xl:text-[4.25rem]
                2xl:leading-[1.08]
              "
            >
              The All-in-One Booking & Billing Platform for Car Washes
            </h1>

            <p
              className="
                mx-auto
                mt-4
                max-w-xl
                text-xs
                lg:text-base
                leading-relaxed
                text-white/80
                lg:mx-0
                lg:mt-6
                2xl:mt-8
                2xl:max-w-2xl
                2xl:text-lg
              "
            >
              Streamline your bookings and billing, and keep every bay moving.
              Track every wash and every rupee with WashPilot.
            </p>

          <a
  href="#demo"
  className="
    !mx-auto
    mt-8
    flex w-fit
    items-center gap-2
    btn-ghost
    px-7 py-3
    text-lg

    lg:!mx-0

    2xl:mt-10
    2xl:px-8
    2xl:py-4
    2xl:text-xl
  "
>
  Take A FREE Demo
  <FaArrowRight />
</a>
          </div>

          {/* ---------- illustration ---------- */}
          <div className="flex items-center justify-center lg:justify-center">
            <div className="hero-reveal hero-reveal-delay">
              <Image
                src={HeroIllustration}
                alt="WashPilot"
                priority
                className="
                  h-auto
                  w-[700px]
                  max-w-[115%]
                  sm:w-[700px]
                  sm:max-w-full
                  lg:w-[720px]
                  2xl:w-[900px]
                "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}