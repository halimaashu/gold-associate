const steps = [
  {
    title: "Sign in",
    text: "Log in with your work account. You land on the right dashboard for your role.",
  },
  {
    title: "Add or review bills",
    text: "Managers add monthly bills with a receipt. Admins review every department.",
  },
  {
    title: "Track trends and alerts",
    text: "Follow monthly trends and get reminders when a bill is missing.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#fff6f6] py-14 md:py-20">
      {/* soft brand glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#e32026]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#e32026]/30 bg-white px-3 py-1 text-xs font-semibold text-[#e32026]">
            How it works
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-nunito)] text-3xl font-extrabold text-gray-900 md:text-4xl">
            From bill to insight in three steps
          </h2>
          <p className="mt-3 text-base text-gray-600">
            A simple flow that keeps every department up to date.
          </p>
        </div>

        {/* Steps */}
        <ol className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e32026] font-[family-name:var(--font-nunito)] text-base font-extrabold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-nunito)] text-lg font-extrabold text-gray-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}