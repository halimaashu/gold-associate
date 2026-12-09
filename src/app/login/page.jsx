"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeSlash } from "@gravity-ui/icons";
// import { authClient } from "/lib/auth-client";

import { authClient } from "../../lib/auth-client";

// Demo accounts (remove in production). Match them to your seed script.
const demo = [
  { label: "Admin", email: "halima520ashu@gmail.com", password: "12345678" },
  { label: "Manager", email: "quality@gmail.com", password: "12345678" },
];

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: authError } = await authClient.signIn.email({
      email: form.email.trim(),
      password: form.password,
    });

    if (authError) {
      setError(authError.message || "Invalid email or password.");
      setLoading(false);
      return;
    }

    // Both roles use /dashboard, which shows the right view by role
    router.replace("/dashboard");
    router.refresh();
  };

  return (
    <main className="grid min-h-screen md:grid-cols-2">
      {/* Brand panel (desktop only) */}
      <section className="relative hidden overflow-hidden bg-[#e32026] p-12 text-white md:flex md:flex-col md:justify-between">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-black/10 blur-2xl" />

        <Link
          href="/"
          className="relative font-[family-name:var(--font-nunito)] text-2xl font-extrabold"
        >
          GOLD Associate
        </Link>

        <div className="relative">
          <h1 className="font-[family-name:var(--font-nunito)] text-4xl font-extrabold leading-tight lg:text-5xl">
            Every bill. Every department. One place.
          </h1>
          <p className="mt-4 max-w-md text-white/85">
            Sign in to add expenses, review monthly trends and keep your
            department on budget.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold">
            {["Electricity", "Office Supplies", "Software"].map((c) => (
              <span key={c} className="rounded-full bg-white/15 px-3 py-1.5">
                {c}
              </span>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-white/70">© 2026 GOLD Associate</p>
      </section>

      {/* Form panel */}
      <section className="flex items-center justify-center bg-[#fff6f6] px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link
            href="/"
            className="mb-6 block font-[family-name:var(--font-nunito)] text-xl font-extrabold text-gray-900 md:hidden"
          >
            <span className="text-[#e32026]">GOLD</span> Associate
          </Link>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8">
            <h2 className="font-[family-name:var(--font-nunito)] text-2xl font-extrabold text-gray-900">
              Welcome back
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Sign in with your work account.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#e32026] focus:ring-2 focus:ring-[#e32026]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={show ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={form.password}
                    onChange={onChange}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-gray-300 py-3 pl-4 pr-12 text-sm outline-none transition focus:border-[#e32026] focus:ring-2 focus:ring-[#e32026]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    aria-label={show ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-gray-500 hover:text-[#e32026]"
                  >
                    {show ? (
                      <EyeSlash width={18} height={18} />
                    ) : (
                      <Eye width={18} height={18} />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !form.email || !form.password}
                className="w-full rounded-xl bg-[#e32026] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#e32026]/30 transition hover:bg-[#c71b21] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            {/* Demo accounts */}
            <div className="mt-6 border-t border-gray-200 pt-5">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Demo accounts
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {demo.map((d) => (
                  <button
                    key={d.label}
                    type="button"
                    onClick={() =>
                      setForm({ email: d.email, password: d.password })
                    }
                    className="rounded-xl border border-gray-300 px-3 py-2.5 text-sm font-semibold text-gray-800 transition hover:border-[#e32026] hover:text-[#e32026]"
                  >
                    Fill as {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-gray-500">
            New manager?{" "}
            <Link
              href="/signup"
              className="font-semibold text-[#e32026] hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
