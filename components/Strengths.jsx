"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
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

export default function Strengths() {
  return (
    <section
      id="features"
      className="
        pt-16
        lg:pt-24
        2xl:pt-32
      "
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.05,
        }}
        className="
          shell text-center

          2xl:max-w-[1800px]
          2xl:px-12
        "
      >
        {/* Eyebrow */}
        <motion.span
          variants={item}
          className="eyebrow 2xl:text-sm"
        >
          Strengths
        </motion.span>

        {/* Heading */}
        <motion.h2
          variants={item}
          className="
            h-section font-semibold mx-auto mt-6 max-w-3xl

            2xl:mt-8
            2xl:max-w-5xl
            2xl:text-[4.25rem]
            2xl:leading-[1.08]
          "
        >
          Tidy up the counter,
          <br className="hidden sm:block" /> grow the bays
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={item}
          className="
            lede mx-auto mt-5 max-w-2xl

            2xl:mt-7
            2xl:max-w-3xl
            text-sm
            2xl:text-lg
            2xl:leading-relaxed
          "
        >
          Everything a wash needs on a busy Sunday
        </motion.p>
      </motion.div>
    </section>
  );
}