import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/login", label: "Login" },
  { href: "/signup", label: "Sign up" },
];

const roleLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/add-expense", label: "Add Expense" },
];

const categories = ["Electricity Bill", "Office Supplies & Equipment", "Software Subscriptions"];

const Footer = () => {
  const year = "2026";

  return (
    <footer className="relative overflow-hidden border-t border-gray-200 bg-[#fff6f6]">
      {/* soft brand glow */}
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#e32026]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="font-[family-name:var(--font-nunito)] text-xl font-extrabold text-gray-900"
            >
              <span className="text-[#e32026]">GOLD</span> Associate
            </Link>
            <p className="mt-3 max-w-xs text-sm text-gray-600">
              A simple department expense tracker. One place for bills, budgets and
              monthly trends.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-[family-name:var(--font-nunito)] text-sm font-bold uppercase tracking-wide text-gray-900">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-gray-600 transition-colors hover:text-[#e32026]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Access */}
          <div>
            <h3 className="font-[family-name:var(--font-nunito)] text-sm font-bold uppercase tracking-wide text-gray-900">
              Access
            </h3>
            <ul className="mt-4 space-y-2">
              {roleLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-gray-600 transition-colors hover:text-[#e32026]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tracked categories */}
          <div>
            <h3 className="font-[family-name:var(--font-nunito)] text-sm font-bold uppercase tracking-wide text-gray-900">
              We Track
            </h3>
            <ul className="mt-4 space-y-2">
              {categories.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e32026]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-gray-200 pt-6 text-xs text-gray-500 sm:flex-row">
          <p>© {year} GOLD Associate. All rights reserved.</p>
          <p>Internship project · Department Expense Tracker</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;