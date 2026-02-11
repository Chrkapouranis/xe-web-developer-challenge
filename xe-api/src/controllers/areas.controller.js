const CACHE_TTL = parseInt(process.env.CACHE_TTL, 10) || 300000;
const PLACES_API_URL = process.env.PLACES_API_URL;

const cache = new Map();

if (process.env.NODE_ENV !== "test") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, value] of cache.entries()) {
      if (now - value.timestamp > CACHE_TTL) {
        cache.delete(key);
      }
    }
  }, CACHE_TTL);
}

async function getAreas(req, res) {
  const query = (req.query.input || "").trim();
  if (query.length < 3) return res.json([]);

  const cached = cache.get(query);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return res.json(cached.data);
  }

  try {
    const response = await fetch(`${PLACES_API_URL}?input=${encodeURIComponent(query)}`);

    if (!response.ok) {
      throw new Error("Autocomplete API failed");
    }

    const results = await response.json();

    const normalized = results.map((r) => ({
      id: r.placeId,
      name: r.mainText,
      secondary: r.secondaryText,
    }));

    cache.set(query, {
      timestamp: Date.now(),
      data: normalized,
    });

    res.json(normalized);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch areas" });
  }
}

module.exports = { getAreas };
