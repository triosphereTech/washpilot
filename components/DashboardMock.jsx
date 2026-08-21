/* Desktop dashboard mockup rendered in a browser frame — no images needed. */

const stats = [
  { label: "Revenue today", value: "₹47,250", delta: "+12.4%", up: true },
  { label: "Bookings", value: "38", delta: "+6", up: true },
  { label: "Avg. ticket", value: "₹1,243", delta: "+3.1%", up: true },
  { label: "Pending payments", value: "₹5,200", delta: "-₹1,800", up: false },
];

const bars = [42, 58, 47, 72, 63, 88, 76, 54, 69, 92, 81, 66];

const rows = [
  ["#B-1042", "Rahul Sharma", "Foam Wash · Sedan", "Bay 1", "₹450", "In process", "bg-amber-100 text-amber-800"],
  ["#B-1041", "Priya Mehta", "Full Detailing", "Bay 2", "₹2,400", "Completed", "bg-emerald-100 text-emerald-800"],
  ["#B-1040", "Amit Kumar", "Interior Clean", "Bay 1", "₹800", "Payment due", "bg-rose-100 text-rose-700"],
  ["#B-1039", "Sneha Desai", "Ceramic Coating", "Bay 3", "₹8,500", "Scheduled", "bg-brand-wash text-brand"],
];

const nav = ["Dashboard", "Bookings", "Customers", "Invoices", "Packages", "Staff", "Banking"];

export default function DashboardMock() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#F6F8FC] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.55)] sm:rounded-2xl">
      {/* browser chrome */}
      <div className="flex items-center gap-3 border-b border-brand-wash bg-white px-4 py-2.5 sm:px-5 sm:py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span className="mx-auto flex w-full max-w-xs items-center justify-center gap-1.5 rounded-md bg-brand-tint px-3 py-1 text-[10px] font-medium text-slate-body sm:text-[11px]">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="2" />
          </svg>
          app.washpilot.com
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>

      <div className="flex">
        {/* sidebar */}
        <aside className="hidden w-44 shrink-0 border-r border-brand-wash bg-white px-3 py-4 md:block">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li
                key={item}
                className={`rounded-lg px-3 py-2 text-[12px] font-medium ${
                  i === 0 ? "bg-brand text-white" : "text-slate-body"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-lg bg-brand-tint px-3 py-3">
            <p className="text-[10px] font-semibold text-brand">Advanced plan</p>
            <p className="mt-0.5 text-[10px] text-slate-body">Valid till 14 Mar 2027</p>
          </div>
        </aside>

        {/* main */}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-sm font-bold text-ink sm:text-base">Good morning, Neel</p>
              <p className="text-[10px] text-slate-body sm:text-[11px]">Here&apos;s how the wash is running today.</p>
            </div>
            <span className="rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-semibold text-brand ring-1 ring-brand-wash sm:text-[11px]">
              Last 7 days
            </span>
          </div>

          {/* stat cards */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl bg-white p-3 ring-1 ring-brand-wash">
                <p className="truncate text-[10px] font-medium text-slate-body">{s.label}</p>
                <div className="mt-1 flex items-baseline justify-between gap-1">
                  <p className="font-display text-sm font-extrabold text-ink sm:text-base">{s.value}</p>
                  <p className={`text-[9px] font-semibold ${s.up ? "text-emerald-600" : "text-rose-600"}`}>
                    {s.delta}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[1.15fr_0.85fr]">
            {/* chart */}
            <div className="rounded-xl bg-white p-3.5 ring-1 ring-brand-wash">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold text-ink">Revenue, last 12 days</p>
                <span className="flex items-center gap-1 text-[9px] text-slate-body">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" /> Collected
                </span>
              </div>
              <div className="mt-3 flex h-24 items-end gap-1.5 sm:h-28" aria-hidden="true">
                {bars.map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-sm bg-brand-tint">
                    <div style={{ height: `${h}%` }} className="w-full rounded-t-sm bg-brand transition-all" />
                  </div>
                ))}
              </div>
            </div>

            {/* payment split */}
            <div className="rounded-xl bg-white p-3.5 ring-1 ring-brand-wash">
              <p className="text-[11px] font-semibold text-ink">Payment split</p>
              <div className="mt-3 space-y-2.5">
                {[
                  ["UPI", "₹28,900", "62%"],
                  ["Cash", "₹12,150", "26%"],
                  ["Card", "₹6,200", "12%"],
                ].map(([k, v, pct]) => (
                  <div key={k}>
                    <div className="flex justify-between text-[10px]">
                      <span className="font-medium text-ink">{k}</span>
                      <span className="text-slate-body">{v}</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-brand-tint">
                      <div style={{ width: pct }} className="h-1.5 rounded-full bg-brand" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-lg bg-brand-tint px-2.5 py-2 text-[10px]">
                <span className="font-semibold text-brand">GST payable:</span>{" "}
                <span className="text-slate-body">₹7,920 this month</span>
              </div>
            </div>
          </div>

          {/* bookings table */}
          <div className="mt-2.5 hidden overflow-hidden rounded-xl bg-white ring-1 ring-brand-wash sm:block">
            <div className="flex items-center justify-between px-3.5 py-2.5">
              <p className="text-[11px] font-semibold text-ink">Today&apos;s bookings</p>
              <span className="text-[10px] font-medium text-brand">View all</span>
            </div>
            <table className="w-full text-left text-[10px]">
              <thead>
                <tr className="border-y border-brand-wash bg-brand-tint/50 text-slate-body">
                  <th className="px-3.5 py-2 font-medium">Booking</th>
                  <th className="px-2 py-2 font-medium">Customer</th>
                  <th className="hidden px-2 py-2 font-medium lg:table-cell">Service</th>
                  <th className="px-2 py-2 font-medium">Bay</th>
                  <th className="px-2 py-2 font-medium">Amount</th>
                  <th className="px-3.5 py-2 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-wash">
                {rows.map(([id, name, service, bay, amt, status, tone]) => (
                  <tr key={id}>
                    <td className="px-3.5 py-2 font-medium text-slate-body">{id}</td>
                    <td className="px-2 py-2 font-semibold text-ink">{name}</td>
                    <td className="hidden px-2 py-2 text-slate-body lg:table-cell">{service}</td>
                    <td className="px-2 py-2 text-slate-body">{bay}</td>
                    <td className="px-2 py-2 font-semibold text-ink">{amt}</td>
                    <td className="px-3.5 py-2 text-right">
                      <span className={`inline-block rounded-md px-1.5 py-0.5 text-[9px] font-semibold ${tone}`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
