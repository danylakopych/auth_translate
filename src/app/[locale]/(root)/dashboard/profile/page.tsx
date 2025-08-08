import { getCurrentUser } from "@/lib/actions/user.actions";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  const t = await getTranslations('Profile');

  if (!user) {
    redirect("/sign-in");
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{t("title")}</h1>
      <p><strong>{t("name")}</strong> {user.name}</p>
      <p><strong>{t("email")}</strong> {user.email}</p>
    </div>
  );
}
