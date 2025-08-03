const { DataTypes } = require("sequelize");
const sequelize = require("../data-access/database-connection");

const Enseignant = sequelize.define("Enseignant", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING, allowNull: false },
  grade: { type: DataTypes.STRING, allowNull: false },
  unite: { type: DataTypes.STRING, allowNull: false },
});

module.exports = Enseignant;
