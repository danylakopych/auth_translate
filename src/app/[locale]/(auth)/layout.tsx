import React from 'react'

function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className='flex min-h-screen items-center justify-center bg-foreground text-input'>
      {children}
    </div>
  )
}

export default Layout;