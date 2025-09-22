// components/ArtistForm.tsx
'use client';
import React, { useState } from 'react';
import type { CreateArtistDto, UpdateArtistDto } from '../types';

type Props = {
  mode: 'create' | 'update';
  initial?: Partial<CreateArtistDto>;
  onSubmit: (values: CreateArtistDto | UpdateArtistDto) => Promise<void>;
  submittingText?: string;
};

export default function ArtistForm({ mode, initial, onSubmit, submittingText }: Props) {
  const [values, setValues] = useState<CreateArtistDto>({
    username: initial?.username ?? '',
    password: '',
    email: initial?.email ?? '',
    bio: initial?.bio ?? '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!values.username || values.username.length < 3) e.username = 'Username must be at least 3 chars';
    if (mode === 'create') {
      if (!values.password || values.password.length < 6) e.password = 'Password must be at least 6 chars';
      if (!/[A-Z]/.test(values.password)) e.password = (e.password ? e.password + ' ' : '') + 'Password must contain an uppercase letter';
    } else if (values.password) {
      if (values.password.length < 6) e.password = 'Password must be at least 6 chars';
      if (!/[A-Z]/.test(values.password)) e.password = (e.password ? e.password + ' ' : '') + 'Password must contain an uppercase letter';
    }
    if (!values.email) e.email = 'Email required';
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = 'Invalid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (k: keyof CreateArtistDto) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues(v => ({ ...v, [k]: ev.target.value }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await onSubmit(values);
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={submit} className="space-y-4 rounded-md border bg-white p-4 shadow-sm">
      <div>
        <label className="block text-sm font-medium">Username</label>
        <input value={values.username} onChange={handleChange('username')} required minLength={3}
          className="mt-1 w-full rounded border px-3 py-2" />
        {errors.username && <p className="text-xs text-red-600 mt-1">{errors.username}</p>}
      </div>

      {mode === 'create' && (
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input type="password" value={values.password} onChange={handleChange('password')} required minLength={6}
            className="mt-1 w-full rounded border px-3 py-2" />
          {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
        </div>
      )}

      {mode === 'update' && (
        <div>
          <label className="block text-sm font-medium">New Password (leave empty to keep)</label>
          <input type="password" value={values.password} onChange={handleChange('password')}
            className="mt-1 w-full rounded border px-3 py-2" />
          {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium">Email</label>
        <input type="email" value={values.email} onChange={handleChange('email')} required
          className="mt-1 w-full rounded border px-3 py-2" />
        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium">Bio</label>
        <textarea value={values.bio ?? ''} onChange={handleChange('bio')} rows={3}
          className="mt-1 w-full rounded border px-3 py-2" />
      </div>

      <button type="submit" disabled={loading}
        className="inline-flex items-center rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50">
        {loading ? (submittingText ?? 'Submitting...') : mode === 'create' ? 'Register' : 'Update'}
      </button>
    </form>
  );
}
