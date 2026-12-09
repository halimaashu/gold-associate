import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#e32026] to-[#a3151a] px-6 py-12 text-center text-white shadow-xl sm:px-10 md:py-16">
          {/* soft glows */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-black/10 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-[family-name:var(--font-nunito)] text-3xl font-extrabold leading-tight md:text-4xl">
              Ready to take control of your department expenses?
            </h2>
            <p className="mt-3 text-base text-white/85">
              Sign in to add bills, review trends and keep every department on track.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/signup"
                className="w-full rounded-xl bg-white px-8 py-3 text-sm font-semibold text-[#e32026] shadow-md transition hover:bg-[#fff6f6] sm:w-auto"
              >
                Create an account
              </Link>
              <Link
                href="/login"
                className="w-full rounded-xl border border-white/60 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}