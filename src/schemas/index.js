// src/schemas/index.js
const sequelize  = require("../data-access/database-connection");
const Matiere    = require("./matiere-schemas");
const Chapitre   = require("./chapitre-schemas");
const Enseignant = require("./enseignant-schemas");
const Escadron   = require("./escadron-schemas");
const Jct         = require("./EnseignantMatiereEscadron");

module.exports = {
  sequelize,
  Matiere,
  Chapitre,
  Enseignant,
  Escadron,
  EnseignantMatiereEscadron: Jct
};
