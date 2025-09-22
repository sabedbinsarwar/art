// app/artist/[id]/edit/page.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { use } from 'react';
import ArtistForm from '../../components/ArtistForm';
import { api } from '../../axios';
import type { Artist, UpdateArtistDto, CreateArtistDto } from '../../types';
import { useRouter } from 'next/navigation';

export default function EditArtistPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [artist, setArtist] = useState<Artist | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setLoading(true);
    api.get<Artist>(`/artist/${id}`)
      .then(r => setArtist(r.data))
      .catch(() => setMsg('Failed to load artist'))
      .finally(() => setLoading(false));
  }, [id]);

  const onPut = async (values: CreateArtistDto | UpdateArtistDto) => {
    setMsg(null);
    setLoading(true);
    try {
      await api.put(`/artist/${id}`, values);
      setMsg('Updated successfully');
      // if current user updated themself, refresh stored id or other UX
      setTimeout(() => router.push(`/artist/${id}`), 600);
    } catch (e: any) {
      setMsg(e?.response?.data?.message ?? 'Update failed');
    } finally { setLoading(false); }
  };

  if (loading && !artist) return <div>Loading...</div>;
  if (!artist) return <div>Artist not found</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Edit Artist</h1>
      <ArtistForm mode="update" initial={artist} onSubmit={onPut} submittingText="Updating..." />
      {msg && <p className="text-sm">{msg}</p>}
      <div className="text-sm text-gray-600">Rendering: Client Component (CSR with dynamic route)</div>
    </div>
  );
}
