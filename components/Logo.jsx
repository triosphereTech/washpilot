export default function Logo({ tone = "dark", size = "md" }) {
  const light = tone === "light";
  const box = size === "lg" ? "h-12 w-12" : "h-10 w-10";

  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`${box} inline-flex items-center justify-center rounded-xl ${
          light ? "bg-white text-brand" : "bg-brand text-white"
        }`}
        aria-hidden="true"
      >
        {/* Droplet + speed line: the "wash" and the "pilot" */}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3.2c3.1 3.6 5.2 6.5 5.2 9.1A5.2 5.2 0 0 1 12 17.5a5.2 5.2 0 0 1-5.2-5.2c0-2.6 2.1-5.5 5.2-9.1Z"
            fill="currentColor"
          />
          <path
            d="M3 19.6h7.5M13.6 19.6H21"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`font-display text-xl font-extrabold tracking-tight ${
          light ? "text-white" : "text-ink"
        }`}
      >
        Wash<span className={light ? "text-brand-soft" : "text-brand"}>Pilot</span>
      </span>
    </span>
  );
}
