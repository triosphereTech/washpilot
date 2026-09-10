"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const rows = [
  // ["Offline billing mode", true, true],
  ["Multi-counter billing", true, true],
  ["Multi-user access", true, true],
  ["Booking & bay management", true, true],
  ["GST invoicing (CGST / SGST)", true, true],
  ["Customer & vehicle history", true, true],
  ["24/7 customer support", true, true],
  ["On-site training & installation", true, true],
  ["Wash packages & memberships", true, true],
  ["Multi-branch / franchise view", true, true],
  ["Staff roles & permissions", true, true],
  ["Expense & bank reconciliation", true, true],
  ["Profit & loss reporting", true, true],
  ["WhatsApp API", true, true],
  ["WhatsApp Number Onboarding", false, true],
  ["Custom Mobile App", false, true],
["Custom Web Portal", false, true],
  // ["Doorstep / fleet job sheets", false, true],
];

const VISIBLE = 8;

function Tick() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      className="
        mx-auto
        text-brand

        2xl:h-6
        2xl:w-6
      "
      aria-hidden="true"
    >
      <path
        d="M5 12.5l4.5 4.5L19 7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Cross() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="
        mx-auto
        text-brand-wash

        2xl:h-5
        2xl:w-5
      "
      aria-hidden="true"
    >
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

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

export default function Pricing() {
  const [expanded, setExpanded] = useState(false);

  const shown = expanded
    ? rows
    : rows.slice(0, VISIBLE);

  return (
    <section
      id="pricing"
      className="
        py-10
        lg:py-18
        2xl:py-26
      "
    >
      <div
        className="
          shell

         
        "
      >
        {/* =========================================
            HEADING
        ========================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.05,
          }}
          variants={reveal}
          className="text-center"
        >
          <span className="eyebrow 2xl:text-sm">
            Plans
          </span>

          <h2
            className="
              h-section
              mx-auto
              mt-6
              max-w-2xl
              font-semibold

              2xl:mt-8
              2xl:max-w-4xl
              2xl:text-[4.25rem]
              2xl:leading-[1.08]
            "
          >
            Two plans,
            <br />
            no surprise line items
          </h2>

          <p
            className="
              lede
              mx-auto
              mt-5
              max-w-2xl

              2xl:mt-7
              2xl:max-w-3xl
              2xl:text-lg
              2xl:leading-relaxed
            "
          >
            Start with Basic if you run one wash. Move to Advanced when you
            add packages, branches or a team you need to control.
          </p>
        </motion.div>

        {/* =========================================
            PRICING TABLE
        ========================================== */}

      <motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{
    once: true,
    amount: 0.05,
  }}
  variants={reveal}
  className="
    relative
    mt-14
    w-full
    overflow-visible
    rounded-2xl
    border
    border-brand-wash

    2xl:mt-20
    2xl:rounded-[28px]
  "
>
          <table
            className="
              w-full
              table-fixed
              border-collapse
              text-left

              2xl:table-auto
              2xl:text-base
            "
          >
            <caption className="sr-only">
              Feature comparison between the Basic and Advanced plans
            </caption>

            {/* =========================================
                HEADER
            ========================================== */}

            <thead>
              <tr className="bg-white  rounded-2xl">
                {/* KEY FEATURES */}

               <th
  scope="col"
  className="
    w-[36%]
    rounded-2xl
    border-b
    border-brand-wash
    px-3
    py-5
    text-center
    align-middle

    sm:p-7

    2xl:w-auto
    2xl:p-10
    2xl:text-left
  "
>
  <span
    className="
      block
      font-display
      text-[17px]
      font-bold
      leading-6
      text-ink

      sm:text-xl

      2xl:text-2xl
      2xl:leading-7
    "
  >
    Key features
  </span>

  <span
    className="
      mt-2
      hidden
      text-xs
      font-normal
      leading-relaxed
      text-slate-body

      sm:block

      2xl:mt-3
      2xl:text-sm
    "
  >
    What you get on each plan.
  </span>
</th>

                {/* BASIC */}

               <th
  scope="col"
  className="
    w-[32%]
    rounded-2xl
    border-b
    border-l
    border-brand-wash
    px-2
    py-5
    text-center
    align-middle

    sm:p-6


  "
>
  <span
    className="
      block
      whitespace-nowrap
      font-display
      text-[17px]
      font-extrabold
      leading-none
      text-ink

      sm:text-2xl

      2xl:text-3xl
    "
  >
    Basic
  </span>

  <a
    href="#demo"
    className="
      btn-outline
      mt-4
      hidden
      w-full
      text-xs

      sm:block
      sm:text-sm

      2xl:mt-6
      2xl:px-6
      2xl:py-3
      2xl:text-base
    "
  >
    Book a demo
  </a>
</th>

                {/* ADVANCED */}

              <th
  scope="col"
  className="
    relative
    z-20
    w-[32%]
    rounded-tr-2xl
    border-b
    border-l
    border-brand-wash
    bg-brand-tint
    px-2
    py-5
    text-center
    align-middle

    sm:p-6


  "
>
  <span
    className="
      absolute
      left-1/2
      top-0
      z-50
      -translate-x-1/2
      -translate-y-[65%]
      whitespace-nowrap
      rounded-full
      bg-brand
      px-3
      py-1.5
      text-[10px]
      font-bold
      tracking-wide
      text-white
      shadow-sm

      sm:px-3
      sm:py-1.5

      2xl:px-3
      2xl:py-1.5
      2xl:text-xs
    "
  >
    🔥 Popular
  </span>

  <span
    className="
      block
      whitespace-nowrap
      font-display
      text-[17px]
      font-extrabold
      leading-none
      text-ink

      sm:text-2xl

      2xl:text-3xl
    "
  >
    Advanced
  </span>

  <a
    href="#demo"
    className="
      btn-primary
      mt-4
      hidden
      w-full
      text-xs

      sm:block
      sm:text-sm

      2xl:mt-6
      2xl:px-6
      2xl:py-3
      2xl:text-base
    "
  >
    Book a demo
  </a>
</th>
              </tr>
            </thead>

            {/* =========================================
                TABLE BODY
            ========================================== */}

            <tbody>
             {shown.map(([label, basic, advanced], index) => {
  const isLastRow = index === shown.length - 1;

  return (
    <tr
      key={label}
      className="
        border-b
        border-brand-wash
        last:border-0
      "
    >
      {/* FEATURE */}
      <th
        scope="row"
        className="
          w-[36%]
          px-3
          py-3.5
          text-left
          text-sm
          font-medium
          leading-5
          text-slate-body
        "
      >
        {label}
      </th>

      {/* BASIC */}
      <td
        className="
          w-[32%]
          border-l
          border-brand-wash
          px-2
          py-3.5
          text-center
          align-middle
        "
      >
        {basic ? <Tick /> : <Cross />}
      </td>

      {/* ADVANCED — ONLY LAST CELL GETS rounded-br-2xl */}
      <td
        className={`
          w-[32%]
          border-l
          border-brand-wash
          bg-brand-tint/60
          px-2
          py-3.5
          text-center
          align-middle

          ${isLastRow ? "rounded-br-2xl" : ""}

          sm:p-4

          2xl:w-auto
          2xl:px-8
          2xl:py-6
        `}
      >
        {advanced ? <Tick /> : <Cross />}
      </td>
    </tr>
  );
})}
            </tbody>
          </table>
        </motion.div>

        {/* =========================================
            SHOW MORE
        ========================================== */}

        <motion.button
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.05,
          }}
          variants={reveal}
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="
            mt-4
            w-full
            rounded-xl
            border
            border-brand
            bg-white
            py-3.5
            text-sm
            font-semibold
            text-brand
            transition-colors
            hover:bg-brand-tint

            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-brand

            2xl:mt-5
            2xl:rounded-2xl
            2xl:py-5
            2xl:text-base
          "
        >
          {expanded
            ? "Show less"
            : "Show all features"}
        </motion.button>
      </div>
    </section>
  );
}


// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";

// const rows = [
//   ["Offline billing mode", true, true],
//   ["Multi-counter billing", true, true],
//   ["Multi-user access", true, true],
//   ["Booking & bay management", true, true],
//   ["GST invoicing (CGST / SGST)", true, true],
//   ["Customer & vehicle history", true, true],
//   ["24/7 customer support", true, true],
//   ["On-site training & installation", true, true],
//   ["Wash packages & memberships", false, true],
//   ["Multi-branch / franchise view", false, true],
//   ["Staff roles & permissions", false, true],
//   ["Expense & bank reconciliation", false, true],
//   ["Profit & loss reporting", false, true],
//   ["Doorstep / fleet job sheets", false, true],
// ];

// const VISIBLE = 9;

// function Tick() {
//   return (
//     <svg
//       width="26"
//       height="26"
//       viewBox="0 0 24 24"
//       fill="none"
//       className="
//         mx-auto
//         text-brand

//         2xl:h-7
//         2xl:w-7
//       "
//       aria-hidden="true"
//     >
//       <path
//         d="M5 12.5l4.5 4.5L19 7"
//         stroke="currentColor"
//         strokeWidth="2.6"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }

// function Cross() {
//   return (
//     <svg
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       fill="none"
//       className="
//         mx-auto
//         text-brand-wash

//         2xl:h-6
//         2xl:w-6
//       "
//       aria-hidden="true"
//     >
//       <path
//         d="M6 6l12 12M18 6L6 18"
//         stroke="currentColor"
//         strokeWidth="2.4"
//         strokeLinecap="round"
//       />
//     </svg>
//   );
// }

// const reveal = {
//   hidden: {
//     opacity: 0,
//     y: 35,
//   },

//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// export default function Pricing() {
//   const [expanded, setExpanded] = useState(false);

//   const shown = expanded
//     ? rows
//     : rows.slice(0, VISIBLE);

//   const lastIndex = shown.length - 1;

//   return (
//     <section
//       id="pricing"
//       className="
//         py-20
//         lg:py-24
//         2xl:py-32
//       "
//     >
//       <div
//         className="
//           shell

//           2xl:max-w-[1800px]
//           2xl:px-12
//         "
//       >
//         {/* =========================================
//             HEADING
//         ========================================== */}

//         <motion.div
//           initial="hidden"
//           whileInView="visible"
//           viewport={{
//             once: true,
//             amount: 0.05,
//           }}
//           variants={reveal}
//           className="text-center"
//         >
//           <span className="eyebrow 2xl:text-sm">
//             Plans
//           </span>

//           <h2
//             className="
//               h-section
//               mx-auto
//               mt-6
//               max-w-2xl
//               font-semibold

//               2xl:mt-8
//               2xl:max-w-4xl
//               2xl:text-[4.25rem]
//               2xl:leading-[1.08]
//             "
//           >
//             Two plans,
//             <br />
//             no surprise line items
//           </h2>

//           <p
//             className="
//               lede
//               mx-auto
//               mt-5
//               max-w-2xl

//               2xl:mt-7
//               2xl:max-w-3xl
//               2xl:text-lg
//               2xl:leading-relaxed
//             "
//           >
//             Start with Basic if you run one wash. Move to Advanced when you
//             add packages, branches or a team you need to control.
//           </p>
//         </motion.div>

//         {/* =========================================
//             PRICING TABLE
//             (no outer border, no overflow-hidden so
//              the badge can sit outside the table)
//         ========================================== */}

//         <motion.div
//           initial="hidden"
//           whileInView="visible"
//           viewport={{
//             once: true,
//             amount: 0.05,
//           }}
//           variants={reveal}
//           className="
//             relative
//             mt-16
//             w-full

//             2xl:mt-20
//           "
//         >
//           <table
//             className="
//               w-full
//               table-fixed
//               border-separate
//               border-spacing-0
//               text-left

//               2xl:table-auto
//               2xl:text-base
//             "
//           >
//             <caption className="sr-only">
//               Feature comparison between the Basic and Advanced plans
//             </caption>

//             {/* =========================================
//                 HEADER
//             ========================================== */}

//             <thead>
//               <tr>
//                 {/* KEY FEATURES */}

//                 <th
//                   scope="col"
//                   className="
//                     w-[40%]
//                     border-b
//                     border-brand-wash
//                     px-1
//                     pb-5
//                     pt-6
//                     text-center
//                     align-bottom

//                     sm:px-4
//                     sm:pb-7

//                     2xl:w-auto
//                     2xl:px-6
//                     2xl:pb-10
//                     2xl:text-left
//                   "
//                 >
//                   <span
//                     className="
//                       block
//                       font-display
//                       text-[19px]
//                       font-bold
//                       leading-6
//                       text-ink

//                       sm:text-xl

//                       2xl:text-2xl
//                       2xl:leading-7
//                     "
//                   >
//                     Key
//                     <br className="sm:hidden" />{" "}
//                     Features
//                   </span>

//                   <span
//                     className="
//                       mt-2
//                       hidden
//                       text-xs
//                       font-normal
//                       leading-relaxed
//                       text-slate-body

//                       sm:block

//                       2xl:mt-3
//                       2xl:text-sm
//                     "
//                   >
//                     What you get on each plan.
//                   </span>
//                 </th>

//                 {/* BASIC */}

//                 <th
//                   scope="col"
//                   className="
//                     w-[30%]
//                     border-b
//                     border-brand-wash
//                     px-2
//                     pb-5
//                     pt-6
//                     text-center
//                     align-bottom

//                     sm:px-4
//                     sm:pb-7

//                     2xl:w-auto
//                     2xl:px-8
//                     2xl:pb-10
//                   "
//                 >
//                   <span
//                     className="
//                       block
//                       whitespace-nowrap
//                       font-display
//                       text-[19px]
//                       font-bold
//                       leading-none
//                       text-ink

//                       sm:text-2xl

//                       2xl:text-3xl
//                     "
//                   >
//                     Basic
//                   </span>

//                   {/* DESKTOP BUTTON */}

//                   <a
//                     href="#demo"
//                     className="
//                       btn-outline
//                       mt-4
//                       hidden
//                       w-full
//                       text-xs

//                       sm:block
//                       sm:text-sm

//                       2xl:mt-6
//                       2xl:px-6
//                       2xl:py-3
//                       2xl:text-base
//                     "
//                   >
//                     Book a demo
//                   </a>
//                 </th>

//                 {/* ADVANCED */}

//                 <th
//                   scope="col"
//                   className="
//                     relative
//                     w-[30%]
//                     rounded-t-2xl
//                     border-b
//                     border-brand-wash
//                     bg-brand-tint
//                     px-2
//                     pb-5
//                     pt-6
//                     text-center
//                     align-bottom

//                     sm:px-4
//                     sm:pb-7

//                     2xl:w-auto
//                     2xl:rounded-t-[28px]
//                     2xl:px-8
//                     2xl:pb-10
//                   "
//                 >
//                   {/* POPULAR BADGE */}

//                   <span
//                     className="
//                       absolute
//                       left-1/2
//                       top-0
//                       z-10
//                       -translate-x-1/2
//                       -translate-y-[60%]
//                       whitespace-nowrap
//                       rounded-full
//                       bg-brand
//                       px-4
//                       py-1.5
//                       text-[11px]
//                       font-bold
//                       tracking-wide
//                       text-white
//                       shadow-sm

//                       sm:px-4

//                       2xl:px-5
//                       2xl:py-2
//                       2xl:text-xs
//                     "
//                   >
//                     🔥 Popular
//                   </span>

//                   <span
//                     className="
//                       block
//                       whitespace-nowrap
//                       font-display
//                       text-[19px]
//                       font-bold
//                       leading-none
//                       text-ink

//                       sm:text-2xl

//                       2xl:text-3xl
//                     "
//                   >
//                     Advanced
//                   </span>

//                   {/* DESKTOP BUTTON */}

//                   <a
//                     href="#demo"
//                     className="
//                       btn-primary
//                       mt-4
//                       hidden
//                       w-full
//                       text-xs

//                       sm:block
//                       sm:text-sm

//                       2xl:mt-6
//                       2xl:px-6
//                       2xl:py-3
//                       2xl:text-base
//                     "
//                   >
//                     Book a demo
//                   </a>
//                 </th>
//               </tr>
//             </thead>

//             {/* =========================================
//                 TABLE BODY
//             ========================================== */}

//             <tbody>
//               {shown.map(([label, basic, advanced], i) => {
//                 const isLast = i === lastIndex;

//                 return (
//                   <tr key={label}>
//                     {/* FEATURE */}

//                     <th
//                       scope="row"
//                       className={`
//                         w-[40%]
//                         px-1
//                         py-4
//                         text-left
//                         text-[15px]
//                         font-medium
//                         leading-6
//                         text-ink

//                         sm:px-4
//                         sm:py-5
//                         sm:text-base

//                         2xl:w-auto
//                         2xl:px-6
//                         2xl:py-6
//                         2xl:text-base
//                         ${isLast ? "" : "border-b border-brand-wash"}
//                       `}
//                     >
//                       {label}
//                     </th>

//                     {/* BASIC */}

//                     <td
//                       className={`
//                         w-[30%]
//                         px-2
//                         py-4
//                         text-center
//                         align-middle

//                         sm:px-4
//                         sm:py-5

//                         2xl:w-auto
//                         2xl:px-8
//                         2xl:py-6
//                         ${isLast ? "" : "border-b border-brand-wash"}
//                       `}
//                     >
//                       {basic ? <Tick /> : <Cross />}

//                       <span className="sr-only">
//                         {basic
//                           ? "Included in Basic"
//                           : "Not in Basic"}
//                       </span>
//                     </td>

//                     {/* ADVANCED */}

//                     <td
//                       className={`
//                         w-[30%]
//                         bg-brand-tint
//                         px-2
//                         py-4
//                         text-center
//                         align-middle

//                         sm:px-4
//                         sm:py-5

//                         2xl:w-auto
//                         2xl:px-8
//                         2xl:py-6
//                         ${
//                           isLast
//                             ? "rounded-b-2xl 2xl:rounded-b-[28px]"
//                             : "border-b border-brand-wash"
//                         }
//                       `}
//                     >
//                       {advanced ? <Tick /> : <Cross />}

//                       <span className="sr-only">
//                         {advanced
//                           ? "Included in Advanced"
//                           : "Not in Advanced"}
//                       </span>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </motion.div>

//         {/* =========================================
//             SHOW MORE
//         ========================================== */}

//         <motion.button
//           initial="hidden"
//           whileInView="visible"
//           viewport={{
//             once: true,
//             amount: 0.05,
//           }}
//           variants={reveal}
//           type="button"
//           onClick={() => setExpanded((v) => !v)}
//           aria-expanded={expanded}
//           className="
//             mt-6
//             w-full
//             rounded-xl
//             border
//             border-brand
//             bg-white
//             py-4
//             text-base
//             font-semibold
//             text-brand
//             transition-colors
//             hover:bg-brand-tint

//             focus-visible:outline
//             focus-visible:outline-2
//             focus-visible:outline-offset-2
//             focus-visible:outline-brand

//             2xl:mt-8
//             2xl:rounded-2xl
//             2xl:py-5
//             2xl:text-base
//           "
//         >
//           {expanded
//             ? "Show Less"
//             : "Show More"}
//         </motion.button>
//       </div>
//     </section>
//   );
// }