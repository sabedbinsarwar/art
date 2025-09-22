// app/artist/login/page.tsx
'use client';
import React, { useState } from 'react';
import { api } from '../axios';
import { useRouter } from 'next/navigation';
import type { Artist } from '../types';

export default function ArtistLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    if (!username || !password) { setMsg('Username and password required'); return; }
    setLoading(true);
    try {
      await api.post('/artist/login', { username, password });

      const listRes = await api.get<Artist[]>('/artist');
      const artists = listRes.data ?? [];
      const me = artists.find(a => a.username === username || a.email === username);
      if (me) {
        try { localStorage.setItem('artistId', String(me.id)); } catch {}
        setMsg('Login successful');
        router.push(`/artist/${me.id}`);
      } else {
        setMsg('Login successful; redirecting to artists list');
        router.push('/artist');
      }
    } catch (e: any) {
      setMsg(e?.response?.data?.message ?? 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Artist Login</h1>
      <form onSubmit={submit} className="space-y-4 rounded-md border bg-white p-4 shadow-sm">
        <div>
          <label className="block text-sm font-medium">Username or Email</label>
          <input className="mt-1 w-full rounded border px-3 py-2" value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input type="password" className="mt-1 w-full rounded border px-3 py-2" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" disabled={loading} className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
      <p className="text-sm text-gray-600">Authentication uses httpOnly cookie set by backend. Ensure CORS and cookie flags are correct on the backend.</p>
      {msg && <p className="text-sm mt-2">{msg}</p>}
    </div>
  );
}
