"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";

const faqs = [
  {
    q: "Can I offer membership or subscription packages?",
    a: "Yes. Zenoel supports recurring membership plans — weekly, monthly, or custom — so your loyal customers can subscribe to a package and you get predictable, recurring revenue.",
  },
  {
    q: "Can Zenoel make GST bills?",
    a: "Yes. Zenoel can add GST to your bills and show CGST and SGST. You can also turn GST off if your business does not use it.",
  },
  {
    q: "⁠How do I track which services are most popular or most profitable?",
    a: "Zenoel's analytics dashboard shows you service-wise revenue, booking trends, peak hours, and staff performance — so you can make smarter decisions about pricing and operations.",
  },
  {
    q: "How do wash packages work?",
    a: "You can create a package, such as 10 washes for one price. When a customer uses a wash, one wash is removed from their package. You can always see their remaining washes.",
  },
  {
    q: "Can I control what my staff can see?",
    a: "Yes. You can choose what each staff member can see and use. For example, your billing staff can make bills without seeing your business reports or bank details.",
  },
  {
    q: "How do I set up Zenoel?",
    a: "We help you add your services, prices, and customers. We also show your team how to use Zenoel. Most automotive businesses can start using it on the same day.",
  },
];

const reveal = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const faqReveal = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faqs"
      className="
        py-10
        lg:py-18

        2xl:py-26
      "
    >
      <div
        className="
          shell
          grid
          gap-12

          lg:grid-cols-[0.85fr_1.15fr]
          lg:items-start
          lg:gap-16

          
          2xl:grid-cols-[0.85fr_1.15fr]
          2xl:gap-24
         
        "
      >
        {/* ==============================
            LEFT SIDE
        =============================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.05,
          }}
          variants={reveal}
          className="
            lg:sticky
            lg:top-24

            2xl:top-28
          "
        >
          <span className="eyebrow 2xl:text-sm">
            FAQs
          </span>

          <h2
            className="
              h-section
              mt-6
              font-semibold

              2xl:mt-8
              2xl:max-w-2xl
              2xl:text-[4.25rem]
              2xl:leading-[1.08]
            "
          >
            Questions about
            <br />
            Zenoel
          </h2>

          <p
            className="
              lede
              mt-5

              2xl:mt-7
              2xl:max-w-2xl
              2xl:text-lg
              2xl:leading-relaxed
            "
          >
            Have a question about Zenoel? Here are some simple answers to
            the questions we hear most often.
          </p>

          {/* ==============================
              CONTACT CARD
          =============================== */}

          <div
            className="
            hidden lg:block
              mt-8
              overflow-hidden
              rounded-2xl
              bg-[#2C4A8A]
              p-6
              text-white

              sm:p-7

              2xl:mt-10
              2xl:max-w-xl
              2xl:rounded-[24px]
              2xl:p-9
            "
          >
            <h3
              className="
                text-lg
                font-bold

                2xl:text-2xl
              "
            >
              Have more questions?
            </h3>

            <p
              className="
                mt-2
                text-sm
                leading-6
                text-white/75

                2xl:mt-3
                2xl:text-base
                2xl:leading-7
              "
            >
              Talk to our team and we&apos;ll help you understand how
              Zenoel can work for your automotive business.
            </p>

            <a
              href="#demo"
              className="
                mt-5
                inline-flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-white
                transition-opacity
                hover:opacity-80

                2xl:mt-7
                2xl:text-base
              "
            >
              Contact us
              <FaArrowRight
                size={13}
                className="2xl:h-4 2xl:w-4"
              />
            </a>
          </div>
        </motion.div>

        {/* ==============================
            FAQ LIST
        =============================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.05,
          }}
          variants={reveal}
          className="
            space-y-3

            2xl:space-y-4
          "
        >
          {faqs.map((f, i) => {
            const isOpen = open === i;

            return (
              <motion.div
                key={f.q}
                variants={faqReveal}
                className={`
                  rounded-xl
                  border
                  transition-colors

                  2xl:rounded-2xl

                  ${
                    isOpen
                      ? "border-brand/30 bg-brand-tint/50"
                      : "border-brand-wash bg-white"
                  }
                `}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() =>
                      setOpen(isOpen ? -1 : i)
                    }
                    aria-expanded={isOpen}
                    className="
                      flex
                      w-full
                      items-start
                      justify-between
                      gap-4
                      px-5
                      py-5
                      text-left

                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-brand

                      sm:px-6

                      2xl:gap-6
                      2xl:px-8
                      2xl:py-7
                    "
                  >
                    <span
                      className="
                        text-[15px]
                        font-semibold
                        text-ink

                        2xl:text-lg
                      "
                    >
                      {f.q}
                    </span>

                    <span
                      className={`
                        mt-0.5
                        shrink-0
                        text-brand
                        transition-transform
                        duration-200

                        2xl:mt-1

                        ${isOpen ? "rotate-45" : ""}
                      `}
                      aria-hidden="true"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="2xl:h-6 2xl:w-6"
                      >
                        <path
                          d="M12 5v14M5 12h14"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <p
                    className="
                      px-5
                      pb-5
                      text-[15px]
                      leading-relaxed
                      text-slate-body

                      sm:px-6

                      2xl:px-8
                      2xl:pb-7
                      2xl:text-base
                      2xl:leading-7
                    "
                  >
                    {f.a}
                  </p>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
