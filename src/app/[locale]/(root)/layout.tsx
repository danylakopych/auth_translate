import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import React from 'react'
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Toaster } from "@/components/ui/sonner"

const layout = async ({
  children
}: {
  children: React.ReactNode
  }) => {
  
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <div className="p-4 text-center">
        <h1 className="text-xl font-bold">Unauthorized</h1>
        <p className="mt-2">You must be logged in to view this page.</p>
      </div>
    );
  }

  return (
    <main className='flex h-screen'>
      <Sidebar user={session.user} />
      <section className='flex h-full flex-1 flex-col'>
        <Header session={session} />

        <div className="main-content">{children}</div>
        <Toaster />
      </section>
    </main>
  )
}

export default layout