import { FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";

const offices = [
  { country: "India", address: "Ahmedabad, Gujarat - 380009", phone: "+91 7990-442127" },
  { country: "United States", address: "New York, NY", phone: "+1 (705) 288-7208" },
  { country: "Canada", address: "Toronto, Ontario", phone: "+1 (705) 288-7208" },
  { country: "United Kingdom", address: "London, United Kingdom", phone: "+44 96248-72630" },
];

const email = "info@zenoel.com";

export default function ContactOffices() {
  return (
    <section className="pt-16 lg:pt-24 2xl:pt-32">
      <div className="shell">
        <h2 className="h-section text-center font-semibold leading-[1.16]">
          Reach us directly
        </h2>
        <p className="lede mx-auto mt-4 max-w-xl text-center">
          Prefer to call or email? Our teams are available across these
          locations.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 2xl:mt-14 2xl:gap-7">
          {offices.map((o) => (
            <div
              key={o.country}
              className="rounded-2xl border border-brand-wash bg-white p-6 transition-shadow hover:shadow-lg 2xl:rounded-3xl 2xl:p-8"
            >
              <h3 className="font-display text-lg font-bold text-ink 2xl:text-xl">
                {o.country}
              </h3>

              <div className="mt-4 space-y-3 text-sm text-slate-body 2xl:text-base">
                <p className="flex items-start gap-2.5">
                  <FaLocationDot className="mt-1 h-3.5 w-3.5 shrink-0 text-brand" />
                  <span>{o.address}</span>
                </p>
                <a
                  href={`tel:${o.phone.replace(/[^\d+]/g, "")}`}
                  className="flex items-center gap-2.5 hover:text-brand"
                >
                  <FaPhone className="h-3.5 w-3.5 shrink-0 text-brand" />
                  <span>{o.phone}</span>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2.5 hover:text-brand"
                >
                  <FaEnvelope className="h-3.5 w-3.5 shrink-0 text-brand" />
                  <span>{email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
