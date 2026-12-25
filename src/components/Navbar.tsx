"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Lộ trình", shortLabel: "Lộ trình", icon: "🏠" },
  { href: "/ipa", label: "IPA & V1-V2-V3", shortLabel: "IPA", icon: "🗣️" },
  { href: "/vocab", label: "Từ vựng", shortLabel: "Từ vựng", icon: "🗂️" },
  { href: "/grammar", label: "Ngữ pháp", shortLabel: "Ngữ pháp", icon: "📘" },
  { href: "/quiz", label: "Trắc nghiệm", shortLabel: "Quiz", icon: "✅" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Top Header (slim on mobile, full nav on md+) */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-xs font-bold text-white shadow-sm sm:h-9 sm:w-9 sm:text-sm">
              EN
            </span>
            <div>
              <p className="text-sm font-bold leading-tight text-slate-900 sm:text-base">
                English Starter
              </p>
              <p className="text-[11px] text-slate-500 sm:text-xs">
                Lộ trình chuẩn A0 – B1
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1.5 md:flex">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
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

          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 md:hidden">
            A0 → B1
          </span>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar (app-like 1-thumb navigation) */}
      <nav
        aria-label="Điều hướng điện thoại"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <div className="grid grid-cols-5">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center py-2 text-[11px] font-semibold transition ${
                  active ? "text-indigo-600" : "text-slate-500"
                }`}
              >
                <span className="text-base leading-none">{item.icon}</span>
                <span className="mt-1 truncate">{item.shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
