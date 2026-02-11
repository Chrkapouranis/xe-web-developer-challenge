const request = require("supertest");
const app = require("../src/app");
const { Ad } = require("../src/models");

describe("Ads API", () => {
  describe("POST /api/ads", () => {
    it("should create an ad with valid data", async () => {
      const res = await request(app).post("/api/ads").send({
        title: "Test Apartment",
        description: "Nice test property",
        price: 100000,
        bathrooms: 2,
        levels: 1,
        propertyType: "rent",
        areaId: "area-1",
        areaName: "Athens",
        areaSecondary: "Greece",
      });
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("id");
      expect(res.body.title).toBe("Test Apartment");
    });

    it("should fail if required fields are missing", async () => {
      const res = await request(app).post("/api/ads").send({
        title: "",
      });
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty("message");
    });
  });

  describe("GET /api/ads", () => {
    it("should return all ads", async () => {
      await Ad.create({
        title: "A",
        description: "Desc",
        price: 1,
        bathrooms: 1,
        levels: 1,
        propertyType: "rent",
        areaId: "area-1",
        areaName: "Athens",
        areaSecondary: "Greece",
      });

      const res = await request(app).get("/api/ads");
      expect(res.status).toBe(200);
      expect(res.body.length).toBe(1);
    });
  });

  describe("GET /api/ads/:id", () => {
    it("should return the ad if it exists", async () => {
      const ad = await Ad.create({
        title: "B",
        description: "Desc",
        price: 2,
        bathrooms: 1,
        levels: 1,
        propertyType: "buy",
        areaId: "area-2",
        areaName: "Athens",
        areaSecondary: "Greece",
      });

      const res = await request(app).get(`/api/ads/${ad.id}`);
      expect(res.status).toBe(200);
      expect(res.body.title).toBe("B");
    });

    it("should return 404 if ad does not exist", async () => {
      const res = await request(app).get("/api/ads/9999");
      expect(res.status).toBe(404);
    });
  });

  describe("PUT /api/ads/:id", () => {
    it("should update an existing ad", async () => {
      const ad = await Ad.create({
        title: "C",
        description: "Old",
        price: 500,
        bathrooms: 1,
        levels: 1,
        propertyType: "rent",
        areaId: "area-3",
        areaName: "Athens",
        areaSecondary: "Greece",
      });

      const res = await request(app).put(`/api/ads/${ad.id}`).send({
        title: "C Updated",
        description: "New desc",
        price: 600,
        bathrooms: 2,
        levels: 2,
        propertyType: "buy",
        areaId: "area-4",
        areaName: "Thessaloniki",
        areaSecondary: "Greece",
      });

      expect(res.status).toBe(200);
      expect(res.body.title).toBe("C Updated");
      expect(res.body.price).toBe(600);
      expect(res.body.areaName).toBe("Thessaloniki");
    });

    it("should return 404 for non-existent ad", async () => {
      const res = await request(app).put("/api/ads/9999").send({
        title: "Doesn't matter",
      });
      expect(res.status).toBe(404);
    });
  });
});
