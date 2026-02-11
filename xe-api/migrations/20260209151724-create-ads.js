"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("ads", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: Sequelize.STRING(155),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      price: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      bathrooms: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      levels: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      propertyType: {
        type: Sequelize.ENUM("rent", "buy", "exchange", "donation"),
        allowNull: false,
      },
      areaId: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      areaName: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      areaSecondary: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("ads");
  },
};
