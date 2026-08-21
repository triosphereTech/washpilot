function Shell({ children }) {
  return (
    <div className="relative rounded-3xl bg-brand-tint p-6 sm:p-9">
      <div
        className="absolute inset-x-8 bottom-8 top-16 rounded-2xl bg-brand-wash"
        aria-hidden="true"
      />
      <div className="relative space-y-4">{children}</div>
    </div>
  );
}

function Head({ children, tone = "amber" }) {
  const tones = {
    amber: "bg-amber-100/80 text-ink",
    green: "bg-emerald-100/80 text-ink",
    blue: "bg-brand text-white",
    rose: "bg-rose-100/80 text-ink",
  };
  return (
    <div className={`rounded-t-2xl px-4 py-3 font-display text-sm font-bold ${tones[tone]}`}>
      {children}
    </div>
  );
}

/* ---------------- GST invoicing ---------------- */
export function GstMock() {
  return (
    <Shell>
      <div className="mock-card overflow-hidden">
        <Head tone="green">GST summary</Head>
        <dl className="divide-y divide-brand-wash">
          {[
            ["Output GST", "₹1,89,000"],
            ["Input GST", "₹1,10,000"],
            ["GST payable", "₹79,000"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between px-4 py-3">
              <dt className="text-xs text-slate-body">{k}</dt>
              <dd className="font-display text-sm font-bold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mock-card ml-6 overflow-hidden sm:ml-12">
        <Head tone="amber">Invoice INV-000482</Head>
        <div className="space-y-2 px-4 py-3 text-xs">
          {[
            ["Foam wash — sedan", "₹450.00"],
            ["Interior vacuum", "₹250.00"],
            ["CGST 9%", "₹63.00"],
            ["SGST 9%", "₹63.00"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between text-slate-body">
              <span>{k}</span>
              <span className="font-medium text-ink">{v}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-brand-wash pt-2 font-display text-sm font-bold text-brand">
            <span>Grand total</span>
            <span>₹826.00</span>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------------- Bookings & bays ---------------- */
export function BookingMock() {
  const rows = [
    ["Bay 1", "Foam wash · Rahul S.", "In process", "bg-amber-100 text-amber-800"],
    ["Bay 2", "Full detail · Priya M.", "Completed", "bg-emerald-100 text-emerald-800"],
    ["Bay 3", "Ceramic coat · Amit K.", "Scheduled", "bg-brand-wash text-brand"],
  ];
  return (
    <Shell>
      <div className="mock-card overflow-hidden">
        <Head tone="blue">Today · 18 bookings</Head>
        <table className="w-full text-left text-xs">
          <tbody className="divide-y divide-brand-wash">
            {rows.map(([bay, job, status, tone]) => (
              <tr key={bay}>
                <td className="px-4 py-3 font-semibold text-ink">{bay}</td>
                <td className="px-2 py-3 text-slate-body">{job}</td>
                <td className="px-4 py-3 text-right">
                  <span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${tone}`}>
                    {status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mock-card ml-6 overflow-hidden px-4 py-4 sm:ml-12">
        <p className="text-xs font-semibold text-slate-body">Assign staff</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Suresh", "Vikram", "Imran", "Deepak"].map((n, i) => (
            <span
              key={n}
              className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                i === 1
                  ? "bg-brand text-white"
                  : "bg-brand-tint text-brand"
              }`}
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </Shell>
  );
}

/* ---------------- Packages & customers ---------------- */
export function PackageMock() {
  const pkgs = [
    ["Monthly Shine", "8 washes left of 12", "₹2,499", "72%"],
    ["Detail Club", "2 details left of 4", "₹6,999", "50%"],
    ["Bike Care", "5 washes left of 10", "₹999", "50%"],
  ];
  return (
    <Shell>
      <div className="mock-card overflow-hidden">
        <Head tone="rose">Active packages</Head>
        <ul className="divide-y divide-brand-wash">
          {pkgs.map(([name, left, price, pct]) => (
            <li key={name} className="px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ink">{name}</span>
                <span className="font-display text-xs font-bold text-brand">
                  {price}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-body">{left}</p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-brand-wash">
                <div
                  style={{ width: pct }}
                  className="h-1.5 rounded-full bg-brand"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mock-card ml-6 px-4 py-3 sm:ml-12">
        <p className="text-xs font-semibold text-slate-body">Customer</p>
        <p className="mt-1 font-display text-sm font-bold text-ink">
          Priya Mehta · GJ 01 KL 4488
        </p>
        <p className="mt-1 text-[11px] text-slate-body">
          14 visits · ₹18,300 lifetime · last seen 6 days ago
        </p>
      </div>
    </Shell>
  );
}

/* ---------------- Finance ---------------- */
export function FinanceMock() {
  return (
    <Shell>
      <div className="mock-card overflow-hidden">
        <Head tone="amber">Profit &amp; loss · this month</Head>
        <dl className="divide-y divide-brand-wash text-xs">
          {[
            ["Revenue", "₹7,66,920", "text-ink"],
            ["Expenses", "₹2,08,140", "text-rose-600"],
            ["Net profit", "₹5,58,780", "text-emerald-600"],
          ].map(([k, v, tone]) => (
            <div key={k} className="flex items-center justify-between px-4 py-3">
              <dt className="text-slate-body">{k}</dt>
              <dd className={`font-display text-sm font-bold ${tone}`}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="ml-6 grid grid-cols-2 gap-3 sm:ml-12">
        {[
          ["Cash", "₹1,24,500"],
          ["UPI", "₹4,92,300"],
          ["Card", "₹98,120"],
          ["Pending", "₹52,000"],
        ].map(([k, v]) => (
          <div key={k} className="mock-card px-3 py-3">
            <p className="text-[11px] text-slate-body">{k}</p>
            <p className="mt-0.5 font-display text-sm font-bold text-ink">{v}</p>
          </div>
        ))}
      </div>
    </Shell>
  );
}
