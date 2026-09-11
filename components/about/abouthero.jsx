import React from "react";
import Image from "next/image";
import HeroBg from "@/public/images/HeroBg.webp";
import {
  FaCar,
  FaScrewdriverWrench,
  FaWarehouse,
  FaWandMagicSparkles,
} from "react-icons/fa6";
const industries = [
  { label: "Car Wash", icon: FaCar },
  { label: "Auto Service", icon: FaScrewdriverWrench },
  { label: "Garages & Workshops", icon: FaWarehouse },
  { label: "Detailing & Modifications", icon: FaWandMagicSparkles },
];
const AboutHero = () => {
  return (
    <section
      className=" relative min-h-[520px] overflow-hidden bg-cover bg-center bg-no-repeat text-white sm:min-h-[560px] lg:min-h-[620px] 2xl:min-h-[680px] "
      style={{ backgroundImage: `url(${HeroBg.src})` }}
    >
      {" "}
      {/* ========================================= BACKGROUND OVERLAY ========================================== */}{" "}
      <div className=" absolute inset-0 bg-[#101b68]/20 " />{" "}
      {/* ========================================= HERO CONTENT ========================================== */}{" "}
      <div className=" shell relative z-10 flex min-h-[520px] items-center sm:min-h-[560px] lg:min-h-[620px] 2xl:min-h-[680px] ">
        {" "}
        <div className=" max-w-3xl pt-10 sm:pt-14 lg:max-w-4xl lg:pt-10 2xl:max-w-5xl ">
          {" "}
          {/* ========================================= EYEBROW ========================================== */}{" "}
          <h1 className=" mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/70 sm:text-sm lg:mb-5 ">
            {" "}
            About Zenoel{" "}
          </h1>{" "}
          {/* ========================================= HEADING ========================================== */}{" "}
          <p className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-6xl 2xl:text-[78px] ">
            {" "}
            Helping Automotive{" "}
            <span className="text-white/70"> Businesses </span>{" "}
          </p>{" "}
          {/* ========================================= DESCRIPTION ========================================== */}{" "}
          <p className=" mt-5 max-w-3xl text-sm leading-6 text-white/80 sm:mt-2 sm:text-base sm:leading-7 lg:mt-7 lg:text-lg lg:leading-7 ">
            {" "}
            One platform to manage your customers, staff, billing, expenses, and
            daily operations.{" "}
          </p>{" "}
          {/* ========================================= INDUSTRIES ========================================== */}{" "}
          <div className=" mt-3 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-7 sm:gap-x-8 ">
            {" "}
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.label}
                  className=" flex items-center gap-2.5 text-white/80 "
                >
                  {" "}
                  <span className=" flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 ">
                    {" "}
                    <Icon className="h-3.5 w-3.5" />{" "}
                  </span>{" "}
                  <span className=" text-xs font-medium sm:text-sm ">
                    {" "}
                    {industry.label}{" "}
                  </span>{" "}
                </div>
              );
            })}{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* ========================================= DECORATIVE GLOW ========================================== */}{" "}
      <div className=" pointer-events-none absolute bottom-0 right-0 z-10 hidden h-[280px] w-[280px] rounded-full bg-white/5 blur-3xl lg:block 2xl:h-[380px] 2xl:w-[380px] " />{" "}
    </section>
  );
};
export default AboutHero;
