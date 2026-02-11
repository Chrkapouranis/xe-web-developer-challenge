import React, { useState, useEffect, useRef } from "react";
import { Area } from "../types";
import { fetchAreas } from "../api/areas";

interface AutocompleteProps {
  value: Area | null;
  onChange: (area: Area | null) => void;
}

export default function Autocomplete({ value, onChange }: AutocompleteProps) {
  const [input, setInput] = useState(value ? formatArea(value) : "");
  const [options, setOptions] = useState<Area[]>([]);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);

  const suppressFetchRef = useRef(false);

  function formatArea(area: Area) {
    return area.secondary ? `${area.name} ${area.secondary}` : area.name;
  }

  const fetchOptions = async (query: string) => {
    setLoading(true);
    try {
      const results = await fetchAreas(query);
      setOptions(results);
    } catch {
      setOptions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (area: Area) => {
    suppressFetchRef.current = true;

    setInput(formatArea(area));
    onChange(area);
    setOptions([]);
    setHighlightIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!options.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) => (prev + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) => (prev - 1 + options.length) % options.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightIndex >= 0 && highlightIndex < options.length) {
        handleSelect(options[highlightIndex]);
      }
    } else if (e.key === "Escape") {
      setOptions([]);
      setHighlightIndex(-1);
    }
  };

  useEffect(() => {
    if (!isFocused) return;

    const handler = setTimeout(() => {
      if (input.length >= 3) {
        fetchOptions(input);
      } else {
        setOptions([]);
      }
    }, 300);

    return () => clearTimeout(handler);
  }, [input, isFocused]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOptions([]);
        setHighlightIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setInput(value ? formatArea(value) : "");
  }, [value]);

  return (
    <div className="relative" ref={wrapperRef}>
      <input
        id="area"
        type="text"
        value={input}
        onChange={(e) => {
          suppressFetchRef.current = false;
          setInput(e.target.value);
          onChange(null);
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onKeyDown={handleKeyDown}
        placeholder="Type area name..."
        className="border p-2 rounded w-full"
        required
        aria-label="area"
      />

      {loading && (
        <div className="absolute right-2 top-2 text-gray-400 text-sm">Loading...</div>
      )}

      {options.length > 0 && (
        <ul className="absolute z-10 w-full bg-white border rounded mt-1 max-h-60 overflow-auto shadow-lg">
          {options.map((opt, idx) => (
            <li
              key={opt.id}
              onClick={() => handleSelect(opt)}
              className={`p-2 cursor-pointer ${
                idx === highlightIndex ? "bg-blue-500 text-white" : "hover:bg-gray-200"
              }`}
            >
              <span className="font-medium">{opt.name}</span>
              {opt.secondary && (
                <span className="text-gray-500 ml-1">({opt.secondary})</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
