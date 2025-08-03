// src/schemas/escadron-schemas.js
const { DataTypes } = require("sequelize");
const sequelize = require("../data-access/database-connection");

const Escadron = sequelize.define("Escadron", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
    },
  },
});

module.exports = Escadron;
