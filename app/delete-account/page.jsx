import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: {
    absolute: "Delete Account - Zenoel",
  },
  description: "How to delete your Zenoel account and data.",
  alternates: {
    canonical: "/delete-account",
  },
};

const deletionSteps = [
  {
    title:
      "Open the Zenoel app and log in. Tap your name at the top of the home screen.",
    image: "/delete-account/step-1-home.jpeg",
    width: 791,
    height: 1600,
    alt: "Zenoel home screen with an arrow pointing to the signed-in name at the top",
    caption: "Home screen — tap your name near the top.",
  },
  {
    title: "Open the “Account” screen by tapping your profile or the Account option.",
    image: "/delete-account/step-2-account.jpeg",
    width: 779,
    height: 1600,
    alt: "Zenoel Account screen showing account settings and profile options",
    caption: "Account screen — open your account settings.",
  },
  {
    title:
      "Scroll to the bottom and tap the red “Delete Account” button, then confirm the deletion when asked.",
    image: "/delete-account/step-3-delete.jpeg",
    width: 782,
    height: 1600,
    alt: "Zenoel Account screen with an arrow pointing to the red Delete Account button",
    caption: "Delete Account is at the bottom of the Account screen.",
  },
];

export default function DeleteAccountPage() {
  return (
    <main className="bg-slate-50 px-5 py-12 text-slate-800 sm:py-16">
      <article className="mx-auto w-full max-w-[800px] rounded-2xl bg-white px-5 py-8 shadow-sm sm:px-10 sm:py-12">
        <header className="mb-10 border-b border-slate-200 pb-8">
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Delete your Zenoel account
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-700 sm:text-lg">
            Zenoel is developed by Neel Patel. This page explains how to delete
            your account and what happens to your data.
          </p>
        </header>

        <section aria-labelledby="delete-in-app">
          <h2
            id="delete-in-app"
            className="font-display text-2xl font-bold leading-tight text-slate-950"
          >
            How to delete your account from the app
          </h2>
          <ol className="mt-6 space-y-8">
            {deletionSteps.map((step, index) => (
              <li key={step.image}>
                <p className="font-semibold leading-7 text-slate-800">
                  <span className="mr-2 text-[#2c4a8a]">
                    Step {index + 1}:
                  </span>
                  {step.title}
                </p>
                <figure className="mx-auto mt-4 w-full max-w-[280px] overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    width={step.width}
                    height={step.height}
                    className="h-auto w-full"
                  />
                  <figcaption className="border-t border-slate-200 px-3 py-3 text-center text-sm leading-5 text-slate-700">
                    {step.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="cant-access" className="mt-12">
          <h2
            id="cant-access"
            className="font-display text-2xl font-bold leading-tight text-slate-950"
          >
            Can&apos;t access the app?
          </h2>
          <p className="mt-3 leading-7 text-slate-700">
            If you can&apos;t log in or have uninstalled the app, email us at{" "}
            <a
              href="mailto:business.zenoel@gmail.com"
              className="font-semibold text-[#24417b] underline underline-offset-2 hover:text-[#172d5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24417b]"
            >
              business.zenoel@gmail.com
            </a>{" "}
            from your registered email address or phone number with the subject
            &apos;Delete my Zenoel account&apos;. We will verify your request
            and delete your account within 7 days.
          </p>
        </section>

        <section aria-labelledby="data-deleted" className="mt-10">
          <h2
            id="data-deleted"
            className="font-display text-2xl font-bold leading-tight text-slate-950"
          >
            What data is deleted
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-700 marker:text-[#2c4a8a]">
            <li>Account profile (name, email, phone number)</li>
            <li>Business information (shop name, address, invoice contact)</li>
            <li>Customer records</li>
            <li>Bookings</li>
            <li>Invoice settings and branding (logo, colours)</li>
            <li>Notification and WhatsApp settings</li>
            <li>App activity data</li>
          </ul>
        </section>

        <section aria-labelledby="data-kept" className="mt-10">
          <h2
            id="data-kept"
            className="font-display text-2xl font-bold leading-tight text-slate-950"
          >
            What data is kept
          </h2>
          {/* TODO: Replace [X] with the actual record-retention period before publishing. */}
          <p className="mt-3 leading-7 text-slate-700">
            Invoices, billing and payment records may be retained for up to [X]
            days / [X] years where required for legal, tax (GST) or accounting
            purposes, and are then permanently deleted.
          </p>
        </section>

        <section aria-labelledby="partial-deletion" className="mt-10">
          <h2
            id="partial-deletion"
            className="font-display text-2xl font-bold leading-tight text-slate-950"
          >
            Request deletion of some data only
          </h2>
          <p className="mt-3 leading-7 text-slate-700">
            To request deletion of specific data without deleting your account,
            email{" "}
            <a
              href="mailto:business.zenoel@gmail.com"
              className="font-semibold text-[#24417b] underline underline-offset-2 hover:text-[#172d5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24417b]"
            >
              business.zenoel@gmail.com
            </a>{" "}
            with details of the data you want removed.
          </p>
        </section>

        <footer className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Last updated:{" "}
            <time dateTime="2026-12-03">December 3, 2026</time>
          </p>
          <Link
            href="/"
            className="w-fit font-semibold text-[#24417b] underline underline-offset-2 hover:text-[#172d5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24417b]"
          >
            Back to homepage
          </Link>
        </footer>
      </article>
    </main>
  );
}
