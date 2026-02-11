import React, { useState, useEffect } from "react";
import { Area, Ad } from "../types";
import Autocomplete from "./Autocomplete";
import { useNavigate, useLocation } from "react-router-dom";

interface AdFormProps {
  initialData?: Ad;
  onSubmit: (ad: Ad) => Promise<Ad>;
  submitLabel?: string;
}

export default function AdForm({
  initialData,
  onSubmit,
  submitLabel = "Create Ad",
}: AdFormProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [bathrooms, setBathrooms] = useState<number | "">("");
  const [levels, setLevels] = useState<number | "">("");
  const [area, setArea] = useState<Area | null>(null);
  const [propertyType, setPropertyType] = useState("rent");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!initialData) return;

    setTitle(initialData.title);
    setDescription(initialData.description || "");
    setPrice(initialData.price);
    setBathrooms(initialData.bathrooms);
    setLevels(initialData.levels);
    setPropertyType(initialData.propertyType);
    setArea({
      id: initialData.areaId,
      name: initialData.areaName,
      secondary: initialData.areaSecondary,
    });
  }, [initialData]);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);

    if (!title || !area || price === "" || bathrooms === "" || levels === "") {
      setMessage("Please fill in all required fields");
      setIsError(true);
      return;
    }

    if (title.length > 155) {
      setMessage("Title cannot exceed 155 characters");
      setIsError(true);
      return;
    }

    const payload: Ad = {
      title,
      description,
      price: Number(price),
      bathrooms: Number(bathrooms),
      levels: Number(levels),
      propertyType,
      areaId: area.id,
      areaName: area.name,
      areaSecondary: area.secondary,
    };

    try {
      const result = await onSubmit(payload);

      setMessage(`Ad saved successfully (ID ${result.id})`);
      setIsError(false);

      if (submitLabel === "Update Ad") {
        navigate(location.pathname, { state: payload });
      }
    } catch {
      setMessage("Failed to save ad");
      setIsError(true);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="min-w-64 w-[30%] p-4 bg-white rounded shadow space-y-4"
    >
      <div>
        <label htmlFor="title" className="block font-semibold">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          maxLength={155}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title (max 155 chars)"
          className="border p-2 rounded w-full"
          required
        />
      </div>

      <div>
        <label htmlFor="description" className="block font-semibold">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional description"
          className="border p-2 rounded w-full"
        />
      </div>

      <div>
        <label htmlFor="price" className="block font-semibold">
          Price
        </label>
        <input
          id="price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
          min={1}
          className="border p-2 rounded w-full"
          required
        />
      </div>

      <div>
        <label htmlFor="bathrooms" className="block font-semibold">
          Bathrooms
        </label>
        <input
          id="bathrooms"
          type="number"
          value={bathrooms}
          onChange={(e) =>
            setBathrooms(e.target.value === "" ? "" : Number(e.target.value))
          }
          min={1}
          className="border p-2 rounded w-full"
          required
        />
      </div>

      <div>
        <label htmlFor="levels" className="block font-semibold">
          Levels
        </label>
        <input
          id="levels"
          type="number"
          value={levels}
          onChange={(e) => setLevels(e.target.value === "" ? "" : Number(e.target.value))}
          min={1}
          className="border p-2 rounded w-full"
          required
        />
      </div>

      <div>
        <label htmlFor="type" className="block font-semibold">
          Type
        </label>
        <select
          id="type"
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
          className="border p-2 rounded w-full bg-white"
          required
        >
          <option value="rent">Rent</option> <option value="buy">Buy</option>
          <option value="exchange">Exchange</option>
          <option value="donation">Donation</option>
        </select>
      </div>

      <div>
        <label htmlFor="area" className="block font-semibold">
          Area
        </label>
        <Autocomplete value={area} onChange={setArea} />
      </div>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded w-full">
        {submitLabel}
      </button>

      {message && (
        <p className={`mt-2 ${isError ? "text-red-600" : "text-green-600"}`}>{message}</p>
      )}
    </form>
  );
}
