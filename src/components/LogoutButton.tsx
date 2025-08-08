import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

const LogoutButton = () => {
  const t = useTranslations('Logout');
  return (
    <Button onClick={() => signOut({ callbackUrl: "/" })}>
      {t("logout")}
    </Button>
  );
};

export default LogoutButton;
