// app/artist/register/page.tsx
'use client';
import { useRouter } from 'next/navigation';
import ArtistForm from '../components/ArtistForm';
import { api } from '../axios';
import type { CreateArtistDto } from '../types';
import React, { useState } from 'react';

export default function RegisterArtistPage() {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = async (values: CreateArtistDto) => {
    setMessage(null);
    try {
      await api.post('/artist/register', values);
      setMessage('Registered successfully. You can now login.');
      setTimeout(() => router.push('/artist/login'), 800);
    } catch (e: any) {
      setMessage(e?.response?.data?.message ?? 'Registration failed');
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Register as Artist</h1>
      <ArtistForm mode="create" onSubmit={onSubmit} submittingText="Registering..." />
      {message && <p className="text-sm text-gray-700">{message}</p>}
    </div>
  );
}
