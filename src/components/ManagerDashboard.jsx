"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, TriangleThunderbolt, Pencil, Display, Calendar } from "@gravity-ui/icons";
import DepartmentExpanseCard from "./ui/DepartmentExpanseCard";

const CATEGORY = {
  electricity: { label: "Electricity", Icon: TriangleThunderbolt },
  office_supplies: { label: "Office Supplies", Icon: Pencil },
  software: { label: "Software", Icon: Display },
};

const money = (n) => `৳ ${Math.round(Number(n) || 0).toLocaleString("en-BD")}`;

const monthName = (m, long = false) =>
  m
    ? new Date(`${m}-01T00:00:00`).toLocaleString("en-US", {
        month: long ? "long" : "short",
        ...(long && { year: "numeric" }),
      })
    : "-";

const thisMonth = () => new Date().toISOString().slice(0, 7);

const selectClass =
  "w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-[#e32026] focus:ring-2 focus:ring-[#e32026]/20";

function StatCard({ label, value, sub, accent }) {
  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm ${
        accent
          ? "border-transparent bg-gradient-to-br from-[#e32026] to-[#a3151a] text-white"
          : "border-gray-200 bg-white"
      }`}
    >
      <p className={`text-xs font-semibold uppercase tracking-wide ${accent ? "text-white/80" : "text-gray-500"}`}>
        {label}
      </p>
      <p className="mt-2 truncate font-[family-name:var(--font-nunito)] text-2xl font-extrabold sm:text-3xl">
        {value}
      </p>
      <p className={`mt-1 truncate text-xs ${accent ? "text-white/85" : "text-gray-500"}`}>{sub}</p>
    </div>
  );
}

function Panel({ title, subtitle, className = "", children }) {
  return (
    <section className={`rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 ${className}`}>
      <h2 className="font-[family-name:var(--font-nunito)] text-lg font-extrabold text-gray-900">{title}</h2>
      <p className="text-xs text-gray-500">{subtitle}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

const ManagerDashboard = ({ user, data = [] }) => {
  
  const [month, setMonth] = useState("");
  const [category, setCategory] = useState("");

  const stats = useMemo(() => {
    const total = data.reduce((s, e) => s + Number(e.amount || 0), 0);

    const byMonth = {};
    const byCategory = {};
    data.forEach((e) => {
      byMonth[e.month] = (byMonth[e.month] || 0) + Number(e.amount || 0);
      byCategory[e.category] = (byCategory[e.category] || 0) + Number(e.amount || 0);
    });

    const months = Object.keys(byMonth).sort();
    const latest = months.at(-1);
    const prev = months.at(-2);
    const change =
      latest && prev && byMonth[prev] ? ((byMonth[latest] - byMonth[prev]) / byMonth[prev]) * 100 : null;

    const trend = months.slice(-6);
    const trendMax = Math.max(0, ...trend.map((m) => byMonth[m]));
    const catMax = Math.max(0, ...Object.values(byCategory));
    const topCat = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

    return {
      total,
      byMonth,
      byCategory,
      months,
      latest,
      change,
      avg: months.length ? total / months.length : 0,
      trend,
      trendMax,
      catMax,
      topCat,
    };
  }, [data]);

  // Which cost types are still missing for the current month
  const missing = useMemo(() => {
    const done = new Set(data.filter((e) => e.month === thisMonth()).map((e) => e.category));
    return Object.keys(CATEGORY).filter((c) => !done.has(c));
  }, [data]);

  const filtered = useMemo(
    () =>
      data
        .filter((e) => (!month || e.month === month) && (!category || e.category === category))
        .sort((a, b) => b.month.localeCompare(a.month)),
    [data, month, category]
  );

  const filteredTotal = filtered.reduce((s, e) => s + Number(e.amount || 0), 0);
  const hasFilter = month || category;

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 md:py-10">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-[#fff6f6] p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#e32026]/10 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <span className="inline-block rounded-full border border-[#e32026]/30 bg-white px-3 py-1 text-xs font-semibold text-[#e32026]">
              Manager · {user?.department || "No department"}
            </span>
            <h1 className="mt-3 truncate font-[family-name:var(--font-nunito)] text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Welcome back, {user?.name?.split(" ")[0] || "Manager"}
            </h1>
            <p className="mt-1 text-sm text-gray-600">Your department&apos;s bills at a glance.</p>
          </div>
          <Link
            href="/add-expense"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#e32026] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#e32026]/30 transition hover:bg-[#c71b21]"
          >
            <Plus width={16} height={16} />
            Add expense
          </Link>
        </div>
      </div>

      {/* Missing-bill reminder (bonus feature) */}
      {missing.length > 0 && (
        <div role="status" className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
          <p className="font-semibold">Bills still missing for {monthName(thisMonth(), true)}</p>
          <p className="mt-1 flex flex-wrap gap-2">
            {missing.map((c) => (
              <span key={c} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-amber-800">
                {CATEGORY[c].label}
              </span>
            ))}
          </p>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard accent label="Total spend" value={money(stats.total)} sub={`${data.length} bills recorded`} />
        <StatCard
          label={stats.latest ? monthName(stats.latest, true) : "Latest month"}
          value={money(stats.latest ? stats.byMonth[stats.latest] : 0)}
          sub={
            stats.change === null
              ? "No previous month"
              : `${stats.change > 0 ? "+" : "-"}${Math.abs(stats.change).toFixed(1)}% vs last month`
          }
        />
        <StatCard
          label="Monthly average"
          value={money(stats.avg)}
          sub={`Across ${stats.months.length} month${stats.months.length === 1 ? "" : "s"}`}
        />
        <StatCard
          label="Biggest cost"
          value={stats.topCat ? CATEGORY[stats.topCat[0]]?.label || stats.topCat[0] : "-"}
          sub={stats.topCat ? money(stats.topCat[1]) : "No data yet"}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Panel title="Monthly trend" subtitle="Last 6 months" className="lg:col-span-3">
          {stats.trend.length ? (
            <div className="flex h-52 items-end gap-2 sm:gap-4">
              {stats.trend.map((m) => {
                const h = stats.trendMax ? (stats.byMonth[m] / stats.trendMax) * 100 : 0;
                const isLatest = m === stats.latest;
                return (
                  <div key={m} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <span className="text-[10px] font-semibold text-gray-500 sm:text-xs">
                      {Math.round(stats.byMonth[m] / 1000)}k
                    </span>
                    <div
                      className={`w-full rounded-t-lg ${
                        isLatest ? "bg-gradient-to-t from-[#e32026] to-[#ff6b6f]" : "bg-gray-200"
                      }`}
                      style={{ height: `${Math.max(h, 4)}%` }}
                    />
                    <span className="text-[10px] text-gray-500 sm:text-xs">{monthName(m)}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No data yet.</p>
          )}
        </Panel>

        <Panel title="By cost type" subtitle="Share of total spend" className="lg:col-span-2">
          <div className="space-y-5">
            {Object.entries(CATEGORY).map(([key, { label, Icon }]) => {
              const value = stats.byCategory[key] || 0;
              const pct = stats.catMax ? (value / stats.catMax) * 100 : 0;
              const share = stats.total ? Math.round((value / stats.total) * 100) : 0;
              return (
                <div key={key}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex min-w-0 items-center gap-2 font-semibold text-gray-800">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#e32026]/10 text-[#e32026]">
                        <Icon width={15} height={15} />
                      </span>
                      <span className="truncate">{label}</span>
                    </span>
                    <span className="shrink-0 text-gray-600">
                      {money(value)} <span className="text-xs text-gray-400">· {share}%</span>
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#e32026] to-[#ff6b6f]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>

      {/* Bills + filters */}
      <section>
        <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-nunito)] text-xl font-extrabold text-gray-900">
              Past bills
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {filtered.length} of {data.length} bills
              {hasFilter ? ` · ${money(filteredTotal)}` : ""}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:flex sm:items-end">
            <div className="sm:w-48">
              <label htmlFor="f-month" className="mb-1 block text-xs font-medium text-gray-600">
                Month
              </label>
              <select id="f-month" value={month} onChange={(e) => setMonth(e.target.value)} className={selectClass}>
                <option value="">All months</option>
                {[...stats.months].reverse().map((m) => (
                  <option key={m} value={m}>
                    {monthName(m, true)}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:w-48">
              <label htmlFor="f-cat" className="mb-1 block text-xs font-medium text-gray-600">
                Cost type
              </label>
              <select
                id="f-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={selectClass}
              >
                <option value="">All types</option>
                {Object.entries(CATEGORY).map(([key, { label }]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {hasFilter && (
              <button
                type="button"
                onClick={() => {
                  setMonth("");
                  setCategory("");
                }}
                className="col-span-2 rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-[#e32026] hover:text-[#e32026] sm:col-span-1"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((expense) => (
              <DepartmentExpanseCard key={expense._id || expense.id} expense={expense} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-4 py-14 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e32026]/10 text-[#e32026]">
              <Calendar width={22} height={22} />
            </span>
            <h3 className="mt-4 font-[family-name:var(--font-nunito)] text-lg font-extrabold text-gray-900">
              {data.length ? "No bills match these filters" : "No bills yet"}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {data.length
                ? "Try a different month or cost type."
                : "Add your first monthly bill to see it here."}
            </p>
            {!data.length && (
              <Link
                href="/add-expense"
                className="mt-5 inline-block rounded-xl bg-[#e32026] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c71b21]"
              >
                Add expense
              </Link>
            )}
          </div>
        )}
      </section>
    </main>
  );
};

export default ManagerDashboard;