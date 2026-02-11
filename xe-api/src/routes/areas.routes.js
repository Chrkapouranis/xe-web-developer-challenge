const express = require("express");
const { getAreas } = require("../controllers/areas.controller");

const router = express.Router();

router.get("/", getAreas);

module.exports = router;
