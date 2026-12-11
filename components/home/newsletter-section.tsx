import { NewsletterForm } from "./newsletter-form";

export function NewsletterSection() {
  return (
    <section
      id="kapcsolat"
      className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-22 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-md bg-violet-blue focus-on-dark px-6 py-10 text-white sm:px-10 sm:py-12">
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-pale-kings-blue">
              Ne maradj le
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">
              Az új ajánlatok érkezzenek hozzád.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
              Hetente egyszer küldünk válogatást a frissen felkerült, érdekes
              járművekből.
            </p>
          </div>

          <NewsletterForm />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-16 size-64 rounded-full border-[28px] border-white/10"
        />
      </div>
    </section>
  );
}
