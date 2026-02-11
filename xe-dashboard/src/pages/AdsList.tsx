import { useEffect, useState } from "react";
import { getAds } from "../api/ads";
import { Ad } from "../types";
import { useNavigate } from "react-router-dom";

export default function AdsListPage() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [error, setError] = useState("");

  useEffect(() => {
    getAds()
      .then(setAds)
      .catch(() => setError("Failed to load ads"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-4 text-center animate-pulse">Loading...</p>;
  if (error) return <p className="p-4 text-center text-red-600">{error}</p>;
  if (!ads.length) return <p className="p-4 text-center">No ads yet.</p>;

  return (
    <div className="p-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {ads.map((ad) => (
        <div
          key={ad.id}
          className="border rounded p-4 shadow cursor-pointer hover:shadow-lg transition"
          onClick={() => navigate(`/ads/${ad.id}/edit`, { state: ad })}
        >
          <h2 className="font-bold text-lg">{ad.title}</h2>
          {ad.description && <p className="text-gray-600">{ad.description}</p>}

          <p className="mt-2 font-semibold">Price: {ad.price}</p>
          <p>
            Area: {ad.areaName} {ad.areaSecondary ? `(${ad.areaSecondary})` : ""}
          </p>
          <p>
            {ad.levels} {ad.levels > 1 ? "levels" : "level"}, {ad.bathrooms}{" "}
            {ad.bathrooms > 1 ? "bathrooms" : "bathroom"}
          </p>
          <p>Type: {ad.propertyType}</p>
        </div>
      ))}
    </div>
  );
}
