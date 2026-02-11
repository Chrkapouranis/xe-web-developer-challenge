import { Area } from '../types';

const API_BASE = process.env.REACT_APP_API_BASE_URL;

export async function fetchAreas(query: string): Promise<Area[]> {
  if (query.length < 3) return [];
  const res = await fetch(`${API_BASE}/areas?input=${encodeURIComponent(query)}`);
  return res.json();
}
