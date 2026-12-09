const stats = [
  { value: "5", label: "Departments" },
  { value: "3", label: "Cost types" },
  { value: "2", label: "User roles" },
  { value: "1", label: "Place for every bill" },
];

export default function Stats() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 md:py-10">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <dt className="order-2 mt-1 text-sm text-gray-600">{s.label}</dt>
            <dd className="font-[family-name:var(--font-nunito)] text-3xl font-extrabold text-[#e32026] md:text-4xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}