// src/schemas/EnseignantMatiereEscadron.js
const { DataTypes } = require("sequelize");
const sequelize      = require("../data-access/database-connection");

const Jct = sequelize.define("EnseignantMatiereEscadron", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  enseignantId: {
    type: DataTypes.INTEGER,
    allowNull: false
    // plus de `unique: true` ici
  },
  matiereId: {
    type: DataTypes.INTEGER,
    allowNull: false
    // plus de `unique: true` ici non plus
  },
  escadronId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  timestamps: false,
  uniqueKeys: {
    // On définit notre propre contrainte UNIQUE sur le triplet
    uniq_emt_esc: {         
      fields: ["enseignantId", "matiereId", "escadronId"]
    }
  }
});

module.exports = Jct;
