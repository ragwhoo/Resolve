"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/courses", label: "Courses" },
  { href: "/problems", label: "Problems" },
];

interface NavbarProps {
  userName?: string | null;
  isAdmin: boolean;
}

export default function Navbar({ userName, isAdmin }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className="h-14 glass glass-glow border-b border-white/5 flex items-center px-6 sticky top-0 z-50">
      <Link
        href="/dashboard"
        className="flex items-center gap-2 font-bold text-ink text-lg mr-8 shrink-0"
      >
        <img src="/lmslogo.png" alt="LMS" className="h-14 w-14" />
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
                    ? "text-ink"
                    : "text-body hover:text-ink"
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
                ? "text-ink"
                : "text-body hover:text-ink"
            }
          >
            Admin
          </Link>
        )}
      </nav>

      <div className="ml-auto flex items-center gap-4 text-sm">
        {userName && (
          <Link href="/profile" className="text-body-strong font-medium hover:text-ink transition-colors">{userName}</Link>
        )}
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-body hover:text-ink transition-colors"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}
