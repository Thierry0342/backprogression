// src/schemas/enseignant-matiere-escadron.js
const { DataTypes } = require('sequelize');
const sequelize = require('../data-access/database-connection');

const EnseignantMatiereEscadron = sequelize.define('EnseignantMatiereEscadron', {
  enseignantId: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Enseignants', // Nom de votre table Enseignants
      key: 'id',
    },
  },
  matiereId: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Matieres', // Nom de votre table Matieres
      key: 'id',
    },
  },
  escadronId: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Escadrons', // Vous devez avoir une table Escadrons avec un ID
      key: 'id',
    },
  },
});

module.exports = EnseignantMatiereEscadron;
