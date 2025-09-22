// app/artist/[id]/page.tsx
import Link from 'next/link';
import { api } from '../axios';
import type { Artist } from '../types';
import DeleteButton from '../components/DeleteButton';
import ArtQuickPatch from '../components/ArtQuickPatch'; // optional (PATCH demo)

export const dynamic = 'force-dynamic';

async function getArtist(id: string): Promise<Artist> {
  const res = await api.get<Artist>(`/artist/${id}`);
  return res.data;
}

export default async function ArtistDetailPage({ params }: { params: { id: string } }) {
  const artist = await getArtist(params.id);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <h1 className="text-2xl font-semibold">{artist.username}</h1>
        <div className="flex gap-2">
          <Link href={`/artist/${params.id}/edit`} className="rounded bg-emerald-600 px-3 py-2 text-white hover:bg-emerald-700">Edit</Link>
          <DeleteButton id={params.id} />
        </div>
      </div>

      <div className="rounded border bg-white p-4 shadow-sm">
        <p><span className="font-medium">Username:</span> {artist.username}</p>
        <p><span className="font-medium">Email:</span> {artist.email}</p>
        {artist.bio && <p className="mt-2 whitespace-pre-wrap">{artist.bio}</p>}
      </div>

      {/* Optional: demonstrate a PATCH request (art quick update) */}
      <div>
        <h2 className="text-lg font-semibold">Quick demo: patch an art (PATCH)</h2>
        <ArtQuickPatch />
      </div>

      <div className="text-sm text-gray-600">Rendering: Server Component (SSR with dynamic route)</div>
    </div>
  );
}
