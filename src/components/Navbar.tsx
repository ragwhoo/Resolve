"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/courses", label: "Courses" },
  { href: "/problems", label: "Problems" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const user = session?.user;
  const isAdmin = user?.role === "ADMIN";

  return (
    <header className="h-14 bg-white shadow-sm border-b border-zinc-200 flex items-center px-6 sticky top-0 z-50">
      <Link
        href="/dashboard"
        className="font-bold text-blue-600 text-lg mr-8 shrink-0"
      >
        LMS
      </Link>

      <nav className="flex items-center gap-6 text-sm font-medium">
        {NAV_LINKS.map((link) => {
          const isActive = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                isActive
                  ? "text-blue-600"
                  : "text-zinc-600 hover:text-zinc-900"
              }
            >
              {link.label}
            </Link>
          );
        })}
        {isAdmin && (
          <Link
            href="/admin"
            className={
              pathname.startsWith("/admin")
                ? "text-blue-600"
                : "text-zinc-600 hover:text-zinc-900"
            }
          >
            Admin
          </Link>
        )}
      </nav>

      <div className="ml-auto flex items-center gap-4 text-sm">
        {user?.name && (
          <span className="text-zinc-700 font-medium">{user.name}</span>
        )}
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}
