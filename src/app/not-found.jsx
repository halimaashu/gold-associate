import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md items-center justify-center px-4">
      <div className="w-full rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-xl">
        <p className="font-[family-name:var(--font-nunito)] text-6xl font-extrabold text-[#e32026]">
          404
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-nunito)] text-2xl font-extrabold text-gray-900">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-xl bg-[#e32026] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c71b21]"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}