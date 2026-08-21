import Image from "next/image";
import HeroIllustration from "@/public/images/hero.png";
import { FaArrowRight } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden bg-gradient-to-r from-[#172586] to-[#111b5f] text-white"
    >
      <div className="relative pt-[72px]">
        <div
          className="
            shell grid items-center gap-12 py-16
            lg:grid-cols-[1.02fr_1.30fr] lg:py-24

            2xl:max-w-[1800px]
            2xl:grid-cols-[1fr_1.25fr]
            2xl:gap-16
            2xl:py-28
          "
        >
          {/* ---------- copy ---------- */}
          <div className="animate-rise">
            <h1
              className="
                max-w-2xl
                font-display text-[2.2rem] font-semibold leading-[1.12] tracking-tight
                lg:text-[3.5rem]

                2xl:max-w-3xl
                2xl:text-[4.25rem]
                2xl:leading-[1.08]
              "
            >
              The All-in-One Booking & Billing Platform for Car Washes
            </h1>

            <p
              className="
                mt-3 lg:mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-md

                2xl:mt-8
           git remote add origin https://github.com/triosphereTech/washpilot.git     2xl:max-w-2xl
                2xl:text-lg
                2xl:leading-relaxed
              "
            >
              Streamline your bookings and billing, and keep every bay moving.
              Track every wash and every rupee with WashPilot.
            </p>

            <a
              href="#demo"
              className="
                mt-9 flex w-fit items-center gap-2
                btn-ghost px-7 py-3 text-lg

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
          <div className="flex justify-center lg:justify-end">
            <div className="animate-rise [animation-delay:120ms]">
              <Image
                src={HeroIllustration}
                alt="WashPilot"
                priority
                className="
                  w-[900px]

                  2xl:w-[1100px]
                "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}