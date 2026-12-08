import HeroBg from "@/public/images/HeroBg.webp";

export default function ContactHero() {
  return (
    <section
      className="relative min-h-[420px] overflow-hidden bg-cover bg-center bg-no-repeat text-white sm:min-h-[460px] lg:min-h-[520px] 2xl:min-h-[580px]"
      style={{ backgroundImage: `url(${HeroBg.src})` }}
    >
      <div className="absolute inset-0 bg-[#101b68]/20" />

      <div className="shell relative z-10 flex min-h-[420px] items-center sm:min-h-[460px] lg:min-h-[520px] 2xl:min-h-[580px]">
        <div className="max-w-3xl pt-16 sm:pt-20 lg:max-w-4xl 2xl:max-w-5xl">
          <h1 className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/70 sm:text-sm lg:mb-5">
            Contact Zenoel
          </h1>

          <p className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl 2xl:text-[78px]">
            Let&apos;s talk about{" "}
            <span className="text-white/70">your business</span>
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-white/80 sm:text-base sm:leading-7 lg:mt-7 lg:text-lg">
            Questions about features, pricing or getting set up? Send us a
            message and our team will get back to you within one working day.
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 right-0 z-10 hidden h-[280px] w-[280px] rounded-full bg-white/5 blur-3xl lg:block 2xl:h-[380px] 2xl:w-[380px]" />
    </section>
  );
}
