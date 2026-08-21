const bookings = [
  {
    initials: "RS",
    name: "Rahul Sharma",
    meta: "Foam Wash · 10:30 AM · Bay 1",
    amount: "₹450",
    status: "In process",
    tone: "bg-amber-50 text-amber-700",
  },
  {
    initials: "PM",
    name: "Priya Mehta",
    meta: "Full Detail · 11:15 AM · Bay 2",
    amount: "₹2,400",
    status: "Completed",
    tone: "bg-emerald-50 text-emerald-700",
  },
  {
    initials: "AK",
    name: "Amit Kumar",
    meta: "Interior Clean · 12:00 PM · Bay 1",
    amount: "₹800",
    status: "Payment due",
    tone: "bg-rose-50 text-rose-700",
  },
];

const bars = [55, 78, 44, 90, 66, 82, 71];

export default function PhoneMock() {
  return (
    <div className="relative w-full max-w-[340px]">
      <div className="absolute -inset-6 rounded-[3rem] bg-white/10" aria-hidden="true" />

      <div className="relative rounded-[2.5rem] border-[10px] border-brand-dark bg-brand-tint p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-brand-dark/30" aria-hidden="true" />

        {/* app header */}
        <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">
              NP
            </span>
            <span className="text-xs font-semibold text-ink">Neel Patel</span>
          </div>
          <span className="rounded-md bg-brand-tint px-2 py-1 text-[10px] font-semibold text-brand">
            Last 7 days
          </span>
        </div>

        {/* stat cards */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            ["Bookings", "38"],
            ["In process", "6"],
            ["Completed", "29"],
            ["Revenue", "₹47,250"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-white px-3 py-2.5">
              <p className="text-[10px] font-medium text-slate-body">{label}</p>
              <p className="mt-0.5 font-display text-base font-bold text-ink">
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* chart */}
        <div className="mt-2 rounded-xl bg-white px-3 py-3">
          <p className="text-[10px] font-semibold text-slate-body">
            Bookings this week
          </p>
          <div className="mt-2 flex h-16 items-end gap-1.5">
            {bars.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-t bg-brand/80"
              />
            ))}
          </div>
        </div>

        {/* today's bookings */}
        <div className="mt-2 rounded-xl bg-white px-3 py-3">
          <p className="text-[10px] font-semibold text-slate-body">
            Today&apos;s bookings
          </p>
          <ul className="mt-2 space-y-2">
            {bookings.map((b) => (
              <li key={b.initials} className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[9px] font-bold text-brand">
                  {b.initials}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-semibold text-ink">
                    {b.name}
                  </span>
                  <span className="block truncate text-[9px] text-slate-body">
                    {b.meta}
                  </span>
                </span>
                <span className="text-right">
                  <span className="block text-[11px] font-bold text-ink">
                    {b.amount}
                  </span>
                  <span
                    className={`mt-0.5 inline-block rounded px-1.5 py-0.5 text-[8px] font-semibold ${b.tone}`}
                  >
                    {b.status}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* bottom nav */}
        <div className="mt-3 flex items-center justify-between rounded-xl bg-white px-4 py-2.5 text-[9px] font-medium text-slate-body">
          <span className="text-brand">Home</span>
          <span>Customers</span>
          <span className="-mt-5 flex h-9 w-9 items-center justify-center rounded-full bg-brand text-lg font-light text-white shadow-lg shadow-brand/40">
            +
          </span>
          <span>Invoice</span>
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
