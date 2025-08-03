// src/schemas/matiere-schemas.js
const { DataTypes } = require("sequelize");
const sequelize = require("../data-access/database-connection");
const EnseignantMatiereEscadron = require("./EnseignantMatiereEscadron");
const Enseignant=require("./enseignant-schemas")
const Matiere = sequelize.define("Matiere", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  abreviation: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  horaire: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phase1: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  phase2: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  phase3: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  phase4: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  status: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
});

Matiere.belongsToMany(Enseignant, {
  through: EnseignantMatiereEscadron,
  foreignKey: "matiereId",
  onDelete: "CASCADE",
});

module.exports = Matiere;
