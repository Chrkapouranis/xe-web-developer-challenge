const { sequelize } = require("../src/db");
const { Ad } = require("../src/models");

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

beforeEach(async () => {
  await Ad.destroy({ where: {} });
});

afterAll(async () => {
  await sequelize.close();
});
