// components/DeleteButton.tsx
'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../axios';

export default function DeleteButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onDelete = async () => {
    if (!confirm('Delete this artist?')) return;
    setLoading(true);
    try {
      await api.delete(`/artist/${id}`);
      try { localStorage.removeItem('artistId'); } catch {}
      router.push('/artist');
    } catch (err: any) {
      alert(err?.response?.data?.message ?? 'Delete failed. Ensure you are authenticated as this artist.');
    } finally { setLoading(false); }
  };

  return (
    <button onClick={onDelete} disabled={loading}
      className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700 disabled:opacity-50">
      {loading ? 'Deleting...' : 'Delete'}
    </button>
  );
}
