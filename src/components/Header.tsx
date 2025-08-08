'use client';

import LanguageSwitcher from './LanguageSwitcher';
import LogoutButton from './LogoutButton';
import Link from 'next/link';
import type { Session } from 'next-auth';
import { Button } from './ui/button';
import { Separator } from "@/components/ui/separator"

import { useTranslations } from 'next-intl';

type HeaderProps = {
  session: Session | null;
};

const Header = ({ session }: HeaderProps) => {
  const t = useTranslations('Header');
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between">

        <Link href={"/"}>
          <h1 className="text-3xl font-bold text-gray-900">TestApp</h1>
        </Link>
        


        <div className="space-x-4 flex items-center">
          <LanguageSwitcher />

          {session ? (
            <>
              <LogoutButton />
            </>
          ) : (
              <>
                <Separator orientation='vertical'/>
                <Button asChild variant="outline" size="sm">
                  <Link href="/sign-in">{t("sign-in")}</Link>
                </Button>

                <Button asChild variant="outline" size="sm">
                  <Link href="/sign-up">{t("sign-up")}</Link>
                </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
