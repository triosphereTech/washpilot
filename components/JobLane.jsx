/* The signature visual: one car's journey through the wash, gate-in to invoice. */

const steps = [
  { label: "Booked", meta: "10:12 AM · walk-in", state: "done" },
  { label: "Vehicle in bay", meta: "10:18 AM · Bay 2", state: "done" },
  { label: "Wash in progress", meta: "Suresh · Foam + interior", state: "active" },
  { label: "Payment collected", meta: "UPI · HDFC ••4402", state: "next" },
  { label: "Invoice sent", meta: "INV-000482 · GST included", state: "next" },
];

function Dot({ state }) {
  if (state === "done") {
    return (
      <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 12.5l4.5 4.5L19 7"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }
  if (state === "active") {
    return (
      <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white">
        <span className="absolute inset-0 rounded-full bg-white/40 animate-ping" aria-hidden="true" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-brand" />
      </span>
    );
  }
  return (
    <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-brand-deep">
      <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
    </span>
  );
}

export default function JobLane() {
  return (
    <div className="relative w-full max-w-[420px]">
      {/* soft shadow pad behind the card */}
      <div
        className="absolute -inset-3 rounded-[2rem] bg-brand/[0.07]"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[1.6rem] bg-brand-deep p-6 text-white shadow-[0_40px_80px_-32px_rgba(28,53,102,0.65)] sm:p-8">
        {/* faint grid inside the card */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative">
          {/* vehicle header */}
          <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
            <div>
              <p className="font-display text-base font-bold tracking-tight">
                GJ 01 KL 4488
              </p>
              <p className="mt-1 text-xs text-white/55">
                Honda City · Priya Mehta
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white/80">
              Bay 2
            </span>
          </div>

          {/* the lane */}
          <ol className="relative mt-6 space-y-6">
            {/* connector rail */}
            <span
              className="absolute left-[13px] top-3 bottom-3 w-px bg-white/15"
              aria-hidden="true"
            />
            <span
              className="absolute left-[13px] top-3 h-[42%] w-px bg-white"
              aria-hidden="true"
            />

            {steps.map((s) => (
              <li key={s.label} className="relative flex items-start gap-4">
                <Dot state={s.state} />
                <div className="min-w-0 pt-0.5">
                  <p
                    className={`text-sm font-semibold ${
                      s.state === "next" ? "text-white/45" : "text-white"
                    }`}
                  >
                    {s.label}
                  </p>
                  <p
                    className={`mt-0.5 truncate text-[11px] ${
                      s.state === "next" ? "text-white/30" : "text-white/55"
                    }`}
                  >
                    {s.meta}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* total */}
          <div className="mt-7 flex items-center justify-between rounded-xl bg-white/[0.07] px-4 py-3.5">
            <span className="text-xs text-white/60">Bill total</span>
            <span className="text-right">
              <span className="block font-display text-lg font-extrabold">
                ₹826.00
              </span>
              <span className="block text-[10px] text-white/45">
                incl. CGST + SGST
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
