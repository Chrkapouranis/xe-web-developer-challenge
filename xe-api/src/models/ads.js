const { DataTypes, Model } = require("sequelize");
const { sequelize } = require("../db");

class Ad extends Model {}

Ad.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING(155), allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    price: { type: DataTypes.INTEGER, allowNull: false },
    bathrooms: { type: DataTypes.INTEGER, allowNull: false },
    levels: { type: DataTypes.INTEGER, allowNull: false },
    propertyType: {
      type: DataTypes.ENUM("rent", "buy", "exchange", "donation"),
      allowNull: false,
    },
    areaId: { type: DataTypes.STRING, allowNull: false },
    areaName: { type: DataTypes.STRING, allowNull: false },
    areaSecondary: { type: DataTypes.STRING, allowNull: true },
  },
  {
    sequelize,
    tableName: "ads",
    timestamps: true,
  },
);

module.exports = { Ad };
