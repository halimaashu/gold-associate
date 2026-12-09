const faqs = [
  {
    q: "Who can add expenses?",
    a: "Only department managers can add bills for their own department. Admins review spending across all departments.",
  },
  {
    q: "Can a manager see other departments?",
    a: "No. A manager's dashboard shows only their own department's costs and past bills.",
  },
  {
    q: "What expenses are tracked?",
    a: "Three monthly costs per department: electricity bill, office supplies and equipment, and software subscriptions.",
  },
  {
    q: "How do receipts work?",
    a: "Upload a receipt photo when adding a bill. You can also generate a short note from it with AI, and edit it before saving.",
  },
];

export default function Faq() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#e32026]/30 bg-[#fff6f6] px-3 py-1 text-xs font-semibold text-[#e32026]">
            FAQ
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-nunito)] text-3xl font-extrabold text-gray-900 md:text-4xl">
            Common questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm open:border-[#e32026]/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-[family-name:var(--font-nunito)] text-base font-extrabold text-gray-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="text-xl leading-none text-[#e32026] transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}