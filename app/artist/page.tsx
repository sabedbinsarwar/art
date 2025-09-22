// app/artist/page.tsx
import Link from 'next/link';
import { api } from './axios';
import type { Artist } from './types';

export const dynamic = 'force-dynamic';

async function getArtists(): Promise<Artist[]> {
  const res = await api.get<Artist[]>('/artist');
  return res.data ?? [];
}

export default async function ArtistListPage() {
  const artists = await getArtists();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Artists</h1>
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {artists.map(a => (
          <li key={a.id} className="rounded border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{a.username}</p>
                {a.bio && <p className="text-sm text-gray-600 line-clamp-2">{a.bio}</p>}
              </div>
              <Link href={`/artist/${a.id}`} className="text-blue-600 hover:underline">View</Link>
            </div>
          </li>
        ))}
      </ul>
      <div className="text-sm text-gray-600">Rendering: Server Component (SSR)</div>
    </div>
  );
}
