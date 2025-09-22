// components/MyProfileLink.tsx
'use client';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

export default function MyProfileLink() {
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    try {
      const s = localStorage.getItem('artistId');
      if (s) setId(s);
    } catch {}
  }, []);
  if (!id) return null;
  return <Link href={`/artist/${id}`} className="text-sm text-blue-600 hover:underline">My Profile</Link>;
}
