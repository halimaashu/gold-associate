"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeSlash } from "@gravity-ui/icons";
// import { authClient } from "@/lib/auth-client";
import { authClient } from "../../lib/auth-client";

const departments = [
  "Quality",
  "HR",
  "Operations",
  "Marketing & Sales",
  "Customer Service",
];

const inputClass =
  "w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#e32026] focus:ring-2 focus:ring-[#e32026]/20";

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    password: "",
    confirm: "",
  });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 8) {
      return setError("Password must be at least 8 characters.");
    }
    if (form.password !== form.confirm) {
      return setError("Passwords do not match.");
    }

    setLoading(true);
    const { error: authError } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      department: form.department,
    });

    if (authError) {
      setError(authError.message || "Could not create the account.");
      setLoading(false);
      return;
    }

    router.replace("/dashboard"); // both roles use /dashboard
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
            Set up your department in a minute.
          </h1>
          <p className="mt-4 max-w-md text-white/85">
            Create a manager account to add monthly bills and track your
            department's costs.
          </p>
        </div>

        <p className="relative text-xs text-white/70">
          © {new Date().getFullYear()} GOLD Associate
        </p>
      </section>

      {/* Form panel */}
      <section className="flex items-center justify-center bg-[#fff6f6] px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-6 block font-[family-name:var(--font-nunito)] text-xl font-extrabold text-gray-900 md:hidden"
          >
            <span className="text-[#e32026]">GOLD</span> Associate
          </Link>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8">
            <h2 className="font-[family-name:var(--font-nunito)] text-2xl font-extrabold text-gray-900">
              Create account
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Manager accounts only. Admins are created by the system.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>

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
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="department"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Department
                </label>
                <select
                  id="department"
                  name="department"
                  required
                  value={form.department}
                  onChange={onChange}
                  className={`${inputClass} bg-white`}
                >
                  <option value="" disabled>
                    Select your department
                  </option>
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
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
                    autoComplete="new-password"
                    required
                    value={form.password}
                    onChange={onChange}
                    placeholder="At least 8 characters"
                    className={`${inputClass} pr-12`}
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

              <div>
                <label
                  htmlFor="confirm"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Confirm password
                </label>
                <input
                  id="confirm"
                  name="confirm"
                  type={show ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={form.confirm}
                  onChange={onChange}
                  placeholder="Repeat your password"
                  className={inputClass}
                />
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
                disabled={
                  loading ||
                  !form.name ||
                  !form.email ||
                  !form.department ||
                  !form.password
                }
                className="w-full rounded-xl bg-[#e32026] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#e32026]/30 transition hover:bg-[#c71b21] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create account"}
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#e32026] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
