import { Check, Picture, Display } from "@gravity-ui/icons";

const items = [
  {
    Icon: Check,
    title: "Missing-bill reminders",
    text: "See at a glance which departments haven't submitted a cost type for the current month.",
  },
  {
    Icon: Picture,
    title: "AI receipt notes in Bangla",
    text: "Upload a receipt photo and get a short note, ready to edit before saving.",
  },
  {
    Icon: Display,
    title: "Filters and live charts",
    text: "Filter by department, month or cost type, and follow trends with simple charts.",
  },
];

export default function SmartFeatures() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Left: heading */}
        <div>
          <span className="inline-block rounded-full border border-[#e32026]/30 bg-[#fff6f6] px-3 py-1 text-xs font-semibold text-[#e32026]">
            Smart extras
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-nunito)] text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
            Small features that save real time
          </h2>
          <p className="mt-3 max-w-md text-base text-gray-600">
            Built to remove the boring parts of expense tracking, so managers can finish
            quickly and admins always see the full picture.
          </p>
        </div>

        {/* Right: feature list */}
        <ul className="space-y-4">
          {items.map(({ Icon, title, text }) => (
            <li
              key={title}
              className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-[#e32026]/40 hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e32026]/10 text-[#e32026]">
                <Icon width={20} height={20} />
              </span>
              <div className="min-w-0">
                <h3 className="font-[family-name:var(--font-nunito)] text-base font-extrabold text-gray-900">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-gray-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}