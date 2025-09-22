// components/ArtQuickPatch.tsx
'use client';
import React, { useState } from 'react';
import { api } from '../axios';

export default function ArtQuickPatch() {
  const [artId, setArtId] = useState('');
  const [title, setTitle] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const doPatch = async () => {
    if (!artId || !title) { setMsg('Art id and new title required'); return; }
    setLoading(true);
    setMsg(null);
    try {
      await api.patch(`/art/${artId}`, { title }); // backend: PATCH /art/:id exists
      setMsg('Patched art successfully');
    } catch (e: any) {
      setMsg(e?.response?.data?.message ?? 'Patch failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="mt-2 space-y-2 rounded border p-3 bg-white">
      <div>
        <label className="block text-sm">Art ID</label>
        <input className="mt-1 w-full rounded border px-3 py-2" value={artId} onChange={e => setArtId(e.target.value)} />
      </div>
      <div>
        <label className="block text-sm">New Title</label>
        <input className="mt-1 w-full rounded border px-3 py-2" value={title} onChange={e => setTitle(e.target.value)} />
      </div>
      <div className="flex gap-2">
        <button onClick={doPatch} disabled={loading}
          className="rounded bg-amber-600 px-3 py-2 text-white hover:bg-amber-700 disabled:opacity-50">
          {loading ? 'Patching...' : 'Patch Art'}
        </button>
      </div>
      {msg && <p className="text-sm">{msg}</p>}
    </div>
  );
}
