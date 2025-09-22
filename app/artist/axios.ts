// axios.ts (frontend root)
import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3000', // backend URL
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});
