// app/artist/layout.tsx
import Link from 'next/link';
import React from 'react';
import MyProfileLink from '../artist/components/MyProfileLink';

export const dynamic = 'force-dynamic';

export default function ArtistLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <Link href="/artist" className="font-semibold text-xl">Artists</Link>
            <MyProfileLink />
            <Link href="/artist/register" className="text-sm text-blue-600 hover:underline">Register</Link>
            <Link href="/artist/login" className="text-sm text-blue-600 hover:underline">Login</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl p-4">{children}</main>
      <footer className="mx-auto max-w-5xl p-4 text-sm text-gray-500">Artist module</footer>
    </div>
  );
}
