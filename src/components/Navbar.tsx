"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Lộ trình" },
  { href: "/ipa", label: "IPA & V1-V2-V3" },
  { href: "/vocab", label: "Từ vựng" },
  { href: "/grammar", label: "Ngữ pháp" },
  { href: "/quiz", label: "Trắc nghiệm" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-sm">
            EN
          </span>
          <div>
            <p className="text-base font-bold leading-tight text-slate-900">
              English Starter
            </p>
            <p className="text-xs text-slate-500">Lộ trình chuẩn A0 – B1</p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-1 sm:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition sm:px-3 sm:text-sm ${
                  active
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
