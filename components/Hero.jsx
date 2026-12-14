import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="top"
      className="
        relative min-h-screen overflow-hidden
        bg-cover bg-center bg-no-repeat
        text-white
      "
      style={{
        backgroundImage: "url('/images/HeroBg.webp')",
      }}
    >
      <div
        className="
          flex min-h-screen items-center
          px-5 pt-[1px] lg:pt-[72px]
          shell
        "
      >
        <div
          className="
            grid items-center
            
            gap-10
            lg:grid-cols-2
            lg:gap-8
            2xl:gap-16
            tablet:w-full
            tablet:grid-cols-1
            tablet:gap-14
          "
        >
          {/* ---------- copy ---------- */}

          <div className="hero-reveal text-center lg:text-left tablet:text-center">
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
                tablet:mx-auto
                tablet:max-w-3xl
                tablet:text-[3.5rem]
              "
            >
              All-in-One Automotive Business Management Software
            </h1>

            <p
              className="
                mx-auto
                mt-4
                max-w-xl
                text-xs
                leading-relaxed
                text-white/80
                lg:mx-0
                lg:mt-6
                lg:text-base
                2xl:mt-8
                2xl:max-w-2xl
                2xl:text-lg
                tablet:mx-auto
                tablet:mt-6
                tablet:text-base
              "
            >
              Manage bookings, billing, customers, staff, and daily operations
              across your automotive business with Zenoel.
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
                tablet:!mx-auto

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

         {/* ---------- illustration ---------- */}

<div className="flex w-full items-center justify-center">
  <div className="hero-reveal hero-reveal-delay flex w-full justify-center">
    <Image
      src="/images/hero.webp"
      alt="Zenoel"
      width={900}
      height={700}
      priority
      className="
        h-auto
        w-[90%]
        max-w-[700px]
        sm:w-[85%]
        lg:w-[100%]
        lg:max-w-[720px]
        2xl:max-w-[900px]
      "
    />
  </div>
</div>
        </div>
      </div>
    </section>
  );
}
