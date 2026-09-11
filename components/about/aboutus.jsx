import React from "react";
import { FaLayerGroup, FaChartLine, FaUsers } from "react-icons/fa6";
const features = [
  {
    icon: FaLayerGroup,
    title: "Simplify Operations",
    description: "Manage your everyday work from one connected platform.",
  },
  {
    icon: FaUsers,
    title: "Stay in Control",
    description: "Keep customers, staff, billing, and expenses organized.",
  },
  {
    icon: FaChartLine,
    title: "Grow with Confidence",
    description:
      "Get the visibility you need to make better business decisions.",
  },
];
const AboutUs = () => {
  return (
    <section className=" bg-white py-16 sm:py-20 lg:pt-20 2xl:py-28 ">
      {" "}
      <div className="shell">
        {" "}
        {/* ========================================= MAIN CONTENT ========================================== */}{" "}
        <div className=" grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20 2xl:gap-28 ">
          {" "}
          {/* ========================================= LEFT ========================================== */}{" "}
          <div>
            {" "}
            <p className=" text-xs font-semibold uppercase tracking-[0.22em] text-[#172586] sm:text-sm ">
              {" "}
              Who We Are{" "}
            </p>{" "}
            <h2 className=" mt-4 max-w-xl text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-slate-900 sm:text-4xl lg:text-5xl 2xl:text-6xl ">
              {" "}
              One platform. <br />{" "}
              <span className="text-brand">
                {" "}
                Every part of your <br className="hidden sm:block" /> automotive
                business.{" "}
              </span>{" "}
            </h2>{" "}
          </div>{" "}
          {/* ========================================= RIGHT ========================================== */}{" "}
          <div className=" max-w-2xl lg:pt-8 ">
            {" "}
            <p className=" text-base font-medium leading-7 text-slate-800 sm:text-lg sm:leading-8 ">
              {" "}
              Zenoel helps automotive businesses replace scattered tools and
              manual work with one simple, connected platform.{" "}
            </p>{" "}
            <p className=" mt-5 text-sm leading-6 text-slate-500 sm:text-base sm:leading-7 ">
              {" "}
              From car washes and detailing studios to garages, service centers,
              repair shops, and modification businesses, Zenoel brings
              customers, staff, billing, expenses, services, and daily
              operations together in one place.{" "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
        {/* ========================================= FEATURE CARDS ========================================== */}{" "}
        <div className=" mt-14 grid grid-cols-1 border-t border-slate-200 sm:mt-16 md:grid-cols-3 ">
          {" "}
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={` py-7 md:px-7 md:py-8 ${index !== 0 ? "border-t border-slate-200 md:border-l md:border-t-0" : ""} `}
              >
                {" "}
                {/* ICON */}{" "}
                <div className=" flex h-10 w-10 items-center justify-center rounded-xl bg-[#172586]/8 text-[#172586] ">
                  {" "}
                  <Icon className="h-4 w-4" />{" "}
                </div>{" "}
                {/* TITLE */}{" "}
                <h3 className=" mt-5 text-base font-semibold text-slate-900 sm:text-lg ">
                  {" "}
                  {feature.title}{" "}
                </h3>{" "}
                {/* DESCRIPTION */}{" "}
                <p className=" mt-2 max-w-xs text-sm leading-6 text-slate-500 ">
                  {" "}
                  {feature.description}{" "}
                </p>{" "}
              </div>
            );
          })}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
};
export default AboutUs;
