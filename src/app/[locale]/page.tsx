// app/[locale]/page.tsx
import { getServerSession } from 'next-auth';
import { getTranslations } from 'next-intl/server';
import auth from '@/lib/auth';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';

export default async function HomePage() {
  const session = await getServerSession(auth);
  const t = await getTranslations('Home');

  return (
    <main className="min-h-screen bg-gray-50">

      <Header session={session} />

      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">{t('title')}</h1>
        <p className="mb-2">
          {session
            ? t('loggedIn', { username: session.user?.name })
            : t('loggedOut')}
        </p>
        {session && (
          <Button>
            <a href="/dashboard">{t('dashboard')}</a>
          </Button>
        )}
      </div>
    </main>
  );
}
