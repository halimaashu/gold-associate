import React from "react";
import { TriangleThunderbolt, Pencil, Display, Calendar, ArrowUpRightFromSquare } from "@gravity-ui/icons";

const CATEGORY = {
  electricity: { label: "Electricity Bill", Icon: TriangleThunderbolt },
  office_supplies: { label: "Office Supplies", Icon: Pencil },
  software: { label: "Software", Icon: Display },
};

const formatMonth = (m) =>
  m
    ? new Date(`${m}-01T00:00:00`).toLocaleString("en-US", { month: "long", year: "numeric" })
    : "-";

const DepartmentExpanseCard = ({ expense }) => {
  const { amount, category, department, month, notes, receiptUrl } = expense;

  const cat = CATEGORY[category];
  const Icon = cat?.Icon;
  const title = cat?.label || String(category || "").replaceAll("_", " ");

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#e32026]/40 hover:shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e32026]/10 text-[#e32026] transition group-hover:bg-[#e32026] group-hover:text-white">
            {Icon && <Icon width={20} height={20} />}
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-[family-name:var(--font-nunito)] text-base font-extrabold text-gray-900">
              {title}
            </h3>
            <p className="truncate text-xs text-gray-500">{department}</p>
          </div>
        </div>

        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
          <Calendar width={12} height={12} />
          {formatMonth(month)}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Amount</p>
        <p className="mt-1 font-[family-name:var(--font-nunito)] text-3xl font-extrabold tracking-tight text-gray-900">
          ৳ {Number(amount || 0).toLocaleString("en-BD")}
        </p>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Notes</p>
          <p className="mt-2 line-clamp-3 min-h-[3.75rem] text-sm leading-6 text-gray-600">
            {notes || "No notes added"}
          </p>
        </div>

        {/* Receipt (receiptUrl is a string, not an array) */}
        <div className="mt-auto pt-5">
          {receiptUrl ? (
            <>
              <a
                href={receiptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-xl border border-gray-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={receiptUrl}
                  alt="Expense receipt"
                  loading="lazy"
                  className="h-40 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </a>
              <a
                href={receiptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#e32026] hover:underline"
              >
                View full receipt
                <ArrowUpRightFromSquare width={14} height={14} />
              </a>
            </>
          ) : (
            <p className="rounded-xl border border-dashed border-gray-200 px-3 py-4 text-center text-xs text-gray-400">
              No receipt attached
            </p>
          )}
        </div>
      </div>
    </article>
  );
};

export default DepartmentExpanseCard;