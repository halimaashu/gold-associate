import { Pencil, Display, Lock } from "@gravity-ui/icons";

const features = [
  {
    Icon: Pencil,
    title: "Add expenses fast",
    text: "Managers record monthly bills in under a minute, with a receipt photo and an optional AI note in Bangla.",
    tag: "For Managers",
  },
  {
    Icon: Display,
    title: "Smart admin dashboard",
    text: "See total company spending, compare all departments and follow monthly trends in one place.",
    tag: "For Admins",
  },
  {
    Icon: Lock,
    title: "Your department only",
    text: "Each manager sees only their own department's bills and history, with simple filters by month and cost type.",
    tag: "Role-based access",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#e32026]/30 bg-[#fff6f6] px-3 py-1 text-xs font-semibold text-[#e32026]">
            Features
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-nunito)] text-3xl font-extrabold text-gray-900 md:text-4xl">
            Everything your team needs to track expenses
          </h2>
          <p className="mt-3 text-base text-gray-600">
            Electricity, office supplies and software bills, organized for every department.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-14">
          {features.map(({ Icon, title, text, tag }) => (
            <article
              key={title}
              className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#e32026]/40 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e32026]/10 text-[#e32026] transition group-hover:bg-[#e32026] group-hover:text-white">
                <Icon width={22} height={22} />
              </span>
              <h3 className="mt-5 font-[family-name:var(--font-nunito)] text-lg font-extrabold text-gray-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[#e32026]">
                {tag}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}