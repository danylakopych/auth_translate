import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/sign-in");
  const t = await getTranslations('Dashboard');

  return (
    <div className="flex min-h-screen">
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">{t("title")}</h1>
        
      </main>
    </div>
  );
}