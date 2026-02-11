const express = require("express");
const {
  createAd,
  getAds,
  updateAd,
  getAdById,
} = require("../controllers/ads.controller");

const router = express.Router();

router.get("/", getAds);
router.post("/", createAd);
router.put("/:id", updateAd);
router.get("/:id", getAdById);

module.exports = router;
