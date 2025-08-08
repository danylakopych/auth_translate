"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";

type SidebarProps = {
  user: { name?: string; email?: string; id?: string };
};

export default function Sidebar({ user }: SidebarProps) {

  const t = useTranslations('Sidebar');

  return (
    <aside className="w-64 bg-gray-100 p-4 flex flex-col gap-6">
      <div>
        <p className="font-semibold mb-4">{t("welcome")} {user.name || user.email}</p>
      </div>

      <nav className="flex flex-col gap-2">
        <Link href="/dashboard/products" className="hover:underline">
          {t("products")}
        </Link>
        <Link href="/dashboard/profile" className="hover:underline">
          {t("profile")}
        </Link>
      </nav>
    </aside>
  );
}
