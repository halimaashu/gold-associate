const departments = [
  { name: "Quality", note: "Audits and quality tools" },
  { name: "HR", note: "People and workplace costs" },
  { name: "Operations", note: "Day-to-day running costs" },
  { name: "Marketing & Sales", note: "Campaigns and sales tools" },
  { name: "Customer Service", note: "Support and service costs" },
];

export default function Departments() {
  return (
    <section className="relative overflow-hidden bg-[#fff6f6] py-14 md:py-20">
      <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-[#e32026]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#e32026]/30 bg-white px-3 py-1 text-xs font-semibold text-[#e32026]">
            Departments
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-nunito)] text-3xl font-extrabold text-gray-900 md:text-4xl">
            One system for every team
          </h2>
          <p className="mt-3 text-base text-gray-600">
            Each department tracks the same three monthly costs, so comparing them is easy.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 md:mt-14">
          {departments.map((d) => (
            <li
              key={d.name}
              className="rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#e32026]/40 hover:shadow-lg"
            >
              <span
                aria-hidden="true"
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e32026] font-[family-name:var(--font-nunito)] text-lg font-extrabold text-white"
              >
                {d.name[0]}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-nunito)] text-base font-extrabold text-gray-900">
                {d.name}
              </h3>
              <p className="mt-1 text-xs leading-5 text-gray-500">{d.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}