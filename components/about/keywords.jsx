
import React from "react";

const keywords = [
  // Core software
  "automotive management software",
  "automotive business management software",
  "automotive management system",
  "automotive management app",
  "automotive business software",
  "vehicle service management software",
  "auto shop management software",
  "automotive workshop management software",

  // Car Wash
  "car wash management software",
  "car wash business management software",
  "car wash management system",
  "car wash billing software",
  "car wash invoicing software",
  "car wash POS software",
  "car wash customer management",
  "car wash staff management",
  "car wash expense management",
  "car wash reporting software",
  "car wash business software",
  "car wash management app",

  // Car Service
  "car service management software",
  "car service center management software",
  "car service billing software",
  "car service invoicing software",
  "car service shop management software",
  "auto service management software",
  "vehicle service management software",
  "car service workshop software",
  "automotive service center software",

  // Garage & Workshop
  "garage management software",
  "garage management system",
  "garage billing software",
  "garage invoicing software",
  "garage business management software",
  "auto garage management software",
  "auto workshop management software",
  "vehicle workshop management software",
  "mechanic shop management software",
  "automotive workshop software",

  // Auto Repair
  "auto repair shop management software",
  "auto repair management system",
  "auto repair billing software",
  "auto repair invoicing software",
  "auto repair customer management",
  "auto repair shop software",
  "automotive repair management software",
  "vehicle repair shop management software",

  // Detailing
  "car detailing management software",
  "car detailing business software",
  "car detailing shop management software",
  "auto detailing management system",
  "car detailing billing software",
  "car detailing customer management",

  // Modification & Customization
  "car modification shop management software",
  "auto modification business software",
  "car customization shop management software",
  "automotive customization software",
  "car accessories shop management software",
  "automotive modification business management",

  // Other Automotive Businesses
  "auto body shop management software",
  "auto body shop billing software",
  "tire shop management software",
  "wheel shop management software",
  "automotive parts shop management software",
  "vehicle maintenance management software",
  "automotive workshop billing software",

  // Business Operations
  "customer management software",
  "staff management software",
  "employee management software",
  "expense management software",
  "billing and invoicing software",
  "payment management software",
  "sales management software",
  "business expense tracking software",
  "business reporting software",
  "business dashboard software",
  "service management software",
  "appointment management software",
  "customer database software",
  "business operations management software",

  // Business owners & managers
  "software for car wash owners",
  "software for car wash managers",
  "software for auto repair shops",
  "software for garage owners",
  "software for automotive businesses",
  "software for automotive service centers",
  "software for car detailing businesses",
  "software for vehicle service businesses",

  // Geographic intent
  "car wash management software India",
  "car wash software USA",
  "car wash management software Canada",
  "car wash software UK",
  "automotive management software India",
  "automotive management software USA",
  "automotive management software Canada",
  "automotive management software UK",
];

const Keywords = () => {
  return (
    <section
      aria-label="Automotive business management software"
      className="
        bg-white
        py-10
        text-slate-600

        sm:py-12

        lg:py-14
      "
    >
      <div className="shell">

        {/* SEO CONTENT */}

        <div className="max-w-auto">
          <h2
            className="
              text-lg
              font-semibold
              tracking-tight
              text-slate-900

              sm:text-xl

              lg:text-4xl
            "
          >
            One Platform for Every Automotive Business
          </h2>

          {/* <p
            className="
              mt-4
              text-sm
              leading-6
              text-slate-500

              sm:text-base
              sm:leading-7
            "
          >
            Zenoel is an all-in-one automotive business management platform
            designed for car wash businesses, car detailing companies, auto
            repair shops, garages, workshops, car service centers, auto body
            shops, and vehicle modification businesses. Manage customers,
            staff, services, billing, invoices, payments, expenses, sales,
            and daily operations from one powerful platform.
          </p> */}

          {/* <p
            className="
              mt-3
              text-sm
              leading-6
              text-slate-500

              sm:text-base
              sm:leading-7
            "
          >
            Built for automotive businesses of different sizes, Zenoel helps
            owners and managers streamline their operations and gain better
            visibility into their business. Whether you operate a car wash,
            garage, auto service center, detailing studio, repair workshop, or
            car customization business, Zenoel brings your essential business
            management tools together in one place.
          </p> */}

          {/* KEYWORD COVERAGE */}

          <div
            className="
              mt-6
              flex
              flex-wrap
              gap-x-5
              gap-y-2
              text-justify
            "
          >
            {keywords.map((keyword) => (
              <span
                key={keyword}
                className="
                  text-[11px]
                  leading-5
                  bg-blue-100
                  px-2 py-1 rounded-full
                  text-brand/80

                  sm:text-xs
                "
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Keywords;
