const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const adsRoutes = require("./routes/ads.routes");
const areasRoutes = require("./routes/areas.routes");
const { errorHandler } = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/ads", adsRoutes);
app.use("/api/areas", areasRoutes);

app.get("/health", (_, res) => res.json({ status: "ok" }));

app.use(errorHandler);

module.exports = app;
