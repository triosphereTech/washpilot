import { GstMock, BookingMock, PackageMock, FinanceMock } from "./MockPanel";

const spotlights = [
  {
    title: "Bookings, bays and staff",
    body: "Take a booking at the counter or over the phone, drop it onto a free bay and assign the crew. Everyone sees the same queue, so nobody double-books the pressure washer.",
    points: [
      "Live bay and queue status through the day",
      "Assign staff per job and track who did what",
      "Walk-ins added in seconds, no slot juggling",
    ],
    Mock: BookingMock,
    flip: false,
  },
  {
    title: "GST invoicing that just adds up",
    body: "Tax is worked out on every bill and split into CGST and SGST for you. Turn GST off entirely if your business doesn't charge it — the invoice adjusts itself.",
    points: [
      "CGST / SGST split at your own rate",
      "Share or print the invoice as a PDF",
      "GSTR-ready summaries for your accountant",
    ],
    Mock: GstMock,
    flip: true,
  },
  {
    title: "Packages that keep cars coming back",
    body: "Sell monthly wash plans and detailing bundles, then let the app count down the visits. Redeeming a package at the counter takes one tap and leaves a clean record.",
    points: [
      "Wash credits deducted automatically on redemption",
      "Expiry dates and balances visible to the counter",
      "Customer history with vehicles and lifetime spend",
    ],
    Mock: PackageMock,
    flip: false,
  },
  {
    title: "Money in, money out, in one place",
    body: "Collect by cash, UPI or card against the right bank account, log the day's expenses, and read the profit without exporting anything to a spreadsheet.",
    points: [
      "Payment split by method and bank account",
      "Expenses, salaries and supplies tracked daily",
      "Profit and loss ready whenever you open the app",
    ],
    Mock: FinanceMock,
    flip: true,
  },
];

export default function FeatureSpotlights() {
  return (
    <div className="pb-8 2xl:pb-16">
      {spotlights.map(({ title, body, points, Mock, flip }) => (
        <section
          key={title}
          className="
            py-14
            lg:py-20

            2xl:py-28
          "
        >
          <div
            className="
              shell grid items-center gap-10
              lg:grid-cols-2
              lg:gap-16

              2xl:max-w-[1800px]
              2xl:grid-cols-[0.9fr_1.1fr]
              2xl:gap-24
              2xl:px-12
            "
          >
            {/* TEXT */}
            <div
              className={`
                ${flip ? "lg:order-2" : ""}
              `}
            >
              <h3
                className="
                  h-block

                  2xl:max-w-3xl
                  2xl:text-[3.25rem]
                  2xl:leading-[1.1]
                "
              >
                {title}
              </h3>

              <p
                className="
                  lede mt-5

                  2xl:mt-7
                  2xl:max-w-2xl
                  2xl:text-lg
                  2xl:leading-relaxed
                "
              >
                {body}
              </p>

              <ul
                className="
                  mt-7 space-y-3.5

                  2xl:mt-9
                  2xl:space-y-5
                "
              >
                {points.map((p) => (
                  <li
                    key={p}
                    className="
                      flex gap-3 text-[15px] text-ink

                      2xl:gap-4
                      2xl:text-lg
                    "
                  >
                    <span className="tick 2xl:mt-1" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* MOCKUP */}
            <div
              className={`
                ${flip ? "lg:order-1" : ""}

                2xl:flex
                2xl:justify-center
              `}
            >
              <div className="w-full 2xl:max-w-[760px]">
                <Mock />
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}