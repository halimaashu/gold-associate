"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md items-center justify-center px-4">
      <div
        role="alert"
        className="w-full rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-xl"
      >
        <h1 className="font-[family-name:var(--font-nunito)] text-2xl font-extrabold text-gray-900">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          We couldn&apos;t load this page. Check that the server is running, then try again.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => reset()}
            className="flex-1 rounded-xl bg-[#e32026] px-4 py-3 text-sm font-semibold text-white hover:bg-[#c71b21]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-800 hover:border-[#e32026] hover:text-[#e32026]"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}