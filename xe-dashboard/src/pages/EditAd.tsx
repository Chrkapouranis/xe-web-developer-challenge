import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { getAdById, updateAd } from "../api/ads";
import { Ad } from "../types";
import AdForm from "../components/AdForm";

export default function EditAdPage() {
  const { id } = useParams();
  const location = useLocation();
  const [ad, setAd] = useState<Ad | null>(location.state ?? null);
  const [loading, setLoading] = useState(!ad);

  useEffect(() => {
    getAdById(Number(id))
      .then(setAd)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-4 text-center">Loading...</p>;
  if (!ad) return <p className="p-4 text-center">Ad not found</p>;

  return (
    <div className="p-4 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4">Edit Ad</h1>

      <AdForm
        initialData={ad}
        submitLabel="Update Ad"
        onSubmit={(payload) => updateAd(ad.id!, payload)}
      />
    </div>
  );
}
