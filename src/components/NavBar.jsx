"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bars, Xmark } from "@gravity-ui/icons";
// import { authClient } from "@/lib/auth-client";

import { authClient } from "../lib/auth-client"
const publicLinks = [{ href: "/", label: "Home" }];

const roleLinks = {
  admin: [
    { href: "/", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
    
  ],
  manager: [
    { href: "/", label: "Home" },
    { href: "/dashboard", label: "My Department" },
    { href: "/add-expense", label: "Add Expense" },
  ],
};

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const role = user?.role;

  const links = user ? roleLinks[role] || roleLinks.manager : publicLinks;

  // Close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          setOpen(false);
          router.push("/login");
          router.refresh();
        },
      },
    });
  };

  const linkClass = (href) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      pathname === href
        ? "bg-[#e32026]/10 text-[#e32026]"
        : "text-gray-700 hover:bg-gray-100"
    }`;

  const primaryBtn =
    "rounded-lg bg-[#e32026] px-4 py-2 text-sm font-semibold text-white hover:bg-[#c71b21]";
  const outlineBtn =
    "rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-800 hover:border-[#e32026] hover:text-[#e32026]";

  // Right-side actions (desktop)
  const DesktopActions = () => {
    if (isPending) {
      return <div className="ml-3 h-9 w-32 animate-pulse rounded-lg bg-gray-100" />;
    }
    if (user) {
      return (
        <div className="ml-3 flex items-center gap-3">
          <div className="text-right leading-tight">
            <p className="max-w-[140px] truncate text-sm font-semibold text-gray-900">
              {user.name[0].toUpperCase().split(" ")[0] + user.name.slice(1).split(" ")[0]}
            </p>
            <p className="text-[11px] font-medium capitalize text-[#e32026]">
              {role}
              {role === "manager" && user.department ? ` · ${user.department}` : ""}
            </p>
          </div>
          <button onClick={handleLogout} className={outlineBtn}>
            Logout
          </button>
        </div>
      );
    }
    return (
      <div className="ml-3 flex items-center gap-2">
        <Link href="/login" className={outlineBtn}>Login</Link>
        <Link href="/signup" className={primaryBtn}>Sign up</Link>
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-16">
        {/* Logo */}
        <Link
          href="/"
          className="font-[family-name:var(--font-nunito)] text-lg font-extrabold md:text-xl"
        >
          <span className="text-[#e32026]">GOLD</span> Associate
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
          <DesktopActions />
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
        >
          {open ? <Xmark width={22} height={22} /> : <Bars width={22} height={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-gray-200 bg-white px-4 pb-4 pt-2 md:hidden">
          {user && (
            <div className="mb-2 rounded-lg bg-[#fff6f6] px-3 py-2">
              <p className="truncate text-sm font-semibold text-gray-900">{user.name}</p>
              <p className="text-xs font-medium capitalize text-[#e32026]">
                {role}
                {role === "manager" && user.department ? ` · ${user.department}` : ""}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}

            {isPending ? null : user ? (
              <button
                onClick={handleLogout}
                className="mt-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-800"
              >
                Logout
              </button>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link href="/login" className="rounded-lg border border-gray-300 px-4 py-2.5 text-center text-sm font-semibold text-gray-800">
                  Login
                </Link>
                <Link href="/signup" className="rounded-lg bg-[#e32026] px-4 py-2.5 text-center text-sm font-semibold text-white">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;