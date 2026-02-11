const { Ad } = require("../models/ads");
const { ValidationError } = require("sequelize");

const createAd = async (req, res) => {
  try {
    const ad = await Ad.create(req.body);
    res.status(201).json(ad);
  } catch (err) {
    if (err instanceof ValidationError) {
      return res.status(400).json({
        message: "Validation error",
        errors: err.errors.map((e) => ({
          field: e.path,
          message: e.message,
        })),
      });
    }

    console.error(err);
    res.status(500).json({ message: "Failed to create ad" });
  }
};

async function getAds(req, res) {
  try {
    const ads = await Ad.findAll({ order: [["createdAt", "DESC"]] });
    res.json(ads);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch ads" });
  }
}

async function updateAd(req, res) {
  const { id } = req.params;

  try {
    const ad = await Ad.findByPk(id);

    if (!ad) {
      return res.status(404).json({ message: "Ad not found" });
    }

    const {
      title,
      description,
      price,
      bathrooms,
      levels,
      propertyType,
      areaId,
      areaName,
      areaSecondary,
    } = req.body;

    await ad.update({
      title,
      description,
      price,
      bathrooms,
      levels,
      propertyType,
      areaId,
      areaName,
      areaSecondary,
    });

    res.json(ad);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update ad" });
  }
}

async function getAdById(req, res) {
  const { id } = req.params;

  try {
    const ad = await Ad.findByPk(id);

    if (!ad) {
      return res.status(404).json({ message: "Ad not found" });
    }

    res.json(ad);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch ad" });
  }
}

module.exports = { createAd, getAds, updateAd, getAdById };
