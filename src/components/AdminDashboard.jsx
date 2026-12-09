"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TriangleThunderbolt, Pencil, Display } from "@gravity-ui/icons";

const BRAND = "#e32026";

const DEPARTMENTS = ["Quality", "HR", "Operations", "Marketing & Sales", "Customer Service"];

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

const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid #e5e7eb",
  fontSize: 12,
};

export default function AdminDashboard({ user, data = [] }) {
  const [dept, setDept] = useState("");
  const [month, setMonth] = useState("");
  const [category, setCategory] = useState("");
  const [showAll, setShowAll] = useState(false);

  const allDepartments = useMemo(
    () => [...new Set([...DEPARTMENTS, ...data.map((e) => e.department).filter(Boolean)])],
    [data]
  );
  const allMonths = useMemo(() => [...new Set(data.map((e) => e.month))].sort().reverse(), [data]);

  // Filters apply to everything below the header
  const rows = useMemo(
    () =>
      data.filter(
        (e) => (!dept || e.department === dept) && (!month || e.month === month) && (!category || e.category === category)
      ),
    [data, dept, month, category]
  );

  const stats = useMemo(() => {
    const total = rows.reduce((s, e) => s + Number(e.amount || 0), 0);
    const byMonth = {};
    const byCategory = {};
    const byDept = Object.fromEntries(allDepartments.map((d) => [d, 0]));

    rows.forEach((e) => {
      const a = Number(e.amount || 0);
      byMonth[e.month] = (byMonth[e.month] || 0) + a;
      byCategory[e.category] = (byCategory[e.category] || 0) + a;
      byDept[e.department] = (byDept[e.department] || 0) + a;
    });

    const months = Object.keys(byMonth).sort();
    const latest = months.at(-1);
    const prev = months.at(-2);
    const change = latest && prev && byMonth[prev] ? ((byMonth[latest] - byMonth[prev]) / byMonth[prev]) * 100 : null;

    const deptChart = Object.entries(byDept)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
    const top = deptChart[0]?.value > 0 ? deptChart[0] : null;

    const trend = months.slice(-12).map((m) => ({ month: monthName(m), total: byMonth[m] }));
    const catMax = Math.max(0, ...Object.values(byCategory));

    return { total, byMonth, byCategory, months, latest, change, deptChart, top, trend, catMax };
  }, [rows, allDepartments]);

  // Missing bills for the current month (uses all data, not the filters)
  const missing = useMemo(() => {
    const done = {};
    data
      .filter((e) => e.month === thisMonth())
      .forEach((e) => {
        (done[e.department] ||= new Set()).add(e.category);
      });
    return allDepartments
      .map((d) => ({
        department: d,
        missing: Object.keys(CATEGORY).filter((c) => !done[d]?.has(c)),
      }))
      .filter((x) => x.missing.length > 0);
  }, [data, allDepartments]);

  const sorted = useMemo(
    () => [...rows].sort((a, b) => b.month.localeCompare(a.month) || a.department.localeCompare(b.department)),
    [rows]
  );
  const visible = showAll ? sorted : sorted.slice(0, 10);
  const hasFilter = dept || month || category;

  const clearFilters = () => {
    setDept("");
    setMonth("");
    setCategory("");
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 md:py-10">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#e32026] to-[#a3151a] p-6 text-white shadow-xl sm:p-8">
        <div className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <span className="relative inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
          Admin · All departments
        </span>
        <h1 className="relative mt-3 truncate font-[family-name:var(--font-nunito)] text-2xl font-extrabold sm:text-3xl">
          Welcome back, {user?.name?.split(" ")[0] || "Admin"}
        </h1>
        <p className="relative mt-1 text-sm text-white/85">Company spending at a glance.</p>
      </div>

      {/* Filters */}
      <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
          <div>
            <label htmlFor="f-dept" className="mb-1 block text-xs font-medium text-gray-600">
              Department
            </label>
            <select id="f-dept" value={dept} onChange={(e) => setDept(e.target.value)} className={selectClass}>
              <option value="">All departments</option>
              {allDepartments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-month" className="mb-1 block text-xs font-medium text-gray-600">
              Month
            </label>
            <select id="f-month" value={month} onChange={(e) => setMonth(e.target.value)} className={selectClass}>
              <option value="">All months</option>
              {allMonths.map((m) => (
                <option key={m} value={m}>
                  {monthName(m, true)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-cat" className="mb-1 block text-xs font-medium text-gray-600">
              Cost type
            </label>
            <select id="f-cat" value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>
              <option value="">All types</option>
              {Object.entries(CATEGORY).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasFilter}
            className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-[#e32026] hover:text-[#e32026] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear filters
          </button>
        </div>
      </section>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard accent label="Total spend" value={money(stats.total)} sub={`${rows.length} bills`} />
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
          label="Active departments"
          value={`${stats.deptChart.filter((d) => d.value > 0).length} / ${allDepartments.length}`}
          sub="With recorded spending"
        />
        <StatCard label="Top spender" value={stats.top?.name || "-"} sub={stats.top ? money(stats.top.value) : "No data yet"} />
      </div>

      {/* Missing-bill reminder (bonus) */}
      {missing.length > 0 && (
        <div role="status" className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
          <p className="font-semibold">Missing bills for {monthName(thisMonth(), true)}</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {missing.map(({ department, missing: m }) => (
              <li key={department} className="flex flex-wrap items-center gap-2">
                <span className="font-medium">{department}:</span>
                {m.map((c) => (
                  <span key={c} className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                    {CATEGORY[c].label}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Panel title="Department comparison" subtitle="Total spend, highest first" className="lg:col-span-3">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.deptChart} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={0} />
                <YAxis
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={44}
                  tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip formatter={(v) => money(v)} cursor={{ fill: "#fff1f1" }} contentStyle={tooltipStyle} />
                <Bar dataKey="value" name="Spend" radius={[8, 8, 0, 0]}>
                  {stats.deptChart.map((d, i) => (
                    <Cell key={d.name} fill={i === 0 ? BRAND : "#f4a3a5"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="By cost type" subtitle="Share of the filtered spend" className="lg:col-span-2">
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

      <Panel title="Monthly trend" subtitle="Company total per month">
        {stats.trend.length ? (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={BRAND} stopOpacity={0.25} />
                    <stop offset="100%" stopColor={BRAND} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={44}
                  tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip formatter={(v) => money(v)} contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="total"
                  name="Total"
                  stroke={BRAND}
                  strokeWidth={2.5}
                  fill="url(#trendFill)"
                  dot={{ r: 3, fill: BRAND }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-sm text-gray-500">No data for these filters.</p>
        )}
      </Panel>

      {/* Bills table */}
      <Panel title="All bills" subtitle={`${sorted.length} of ${data.length} bills`}>
        {sorted.length ? (
          <>
            <div className="-mx-2 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-wide text-gray-500">
                    <th className="px-2 pb-3 font-semibold">Month</th>
                    <th className="px-2 pb-3 font-semibold">Department</th>
                    <th className="px-2 pb-3 font-semibold">Cost type</th>
                    <th className="px-2 pb-3 text-right font-semibold">Amount</th>
                    <th className="px-2 pb-3 text-right font-semibold">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {visible.map((e) => {
                    const cat = CATEGORY[e.category];
                    return (
                      <tr key={e._id || `${e.department}-${e.month}-${e.category}`} className="hover:bg-gray-50">
                        <td className="px-2 py-3 text-gray-800">{monthName(e.month, true)}</td>
                        <td className="px-2 py-3 font-medium text-gray-800">{e.department}</td>
                        <td className="px-2 py-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e32026]/10 px-2.5 py-1 text-xs font-semibold text-[#e32026]">
                            {cat && <cat.Icon width={12} height={12} />}
                            {cat?.label || e.category}
                          </span>
                        </td>
                        <td className="px-2 py-3 text-right font-semibold text-gray-900">{money(e.amount)}</td>
                        <td className="px-2 py-3 text-right">
                          {e.receiptUrl ? (
                            <a
                              href={e.receiptUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs font-semibold text-[#e32026] hover:underline"
                            >
                              View
                            </a>
                          ) : (
                            <span className="text-xs text-gray-400">None</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {sorted.length > 10 && (
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="mt-4 w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-[#e32026] hover:text-[#e32026] sm:w-auto"
              >
                {showAll ? "Show fewer" : `Show all ${sorted.length} bills`}
              </button>
            )}
          </>
        ) : (
          <p className="py-6 text-center text-sm text-gray-500">
            {data.length ? "No bills match these filters." : "No bills have been recorded yet."}
          </p>
        )}
      </Panel>
    </main>
  );
}