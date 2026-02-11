import { Ad } from "../types";

const API_BASE = process.env.REACT_APP_API_BASE_URL;

export async function createAd(ad: Ad): Promise<Ad> {
  const res = await fetch(`${API_BASE}/ads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(ad),
  });
  return res.json();
}

export async function getAds(): Promise<Ad[]> {
  const res = await fetch(`${API_BASE}/ads`);
  return res.json();
}

export async function getAdById(id: number): Promise<Ad> {
  const res = await fetch(`${API_BASE}/ads/${id}`);
  if (!res.ok) throw new Error("Ad not found");
  return res.json();
}

export async function updateAd(id: number, ad: Ad): Promise<Ad> {
  const res = await fetch(`${API_BASE}/ads/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(ad),
  });
  return res.json();
}
