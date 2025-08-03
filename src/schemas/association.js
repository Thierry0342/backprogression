// src/schemas/association.js
const {
  sequelize,
  Matiere,
  Chapitre,
  Enseignant,
  Escadron,
  EnseignantMatiereEscadron
} = require("./index");

// 1️⃣ Matière → n Chapitres
Matiere.hasMany(Chapitre, {
  foreignKey: "matiereId",
  as:         "chapitres",
  onDelete:   "CASCADE"
});
Chapitre.belongsTo(Matiere, {
  foreignKey: "matiereId",
  as:         "matiere"
});

// 2️⃣ Enseignant ↔ Matière via la jointure
Enseignant.belongsToMany(Matiere, {
  through:   EnseignantMatiereEscadron,
  foreignKey:"enseignantId",
  otherKey:  "matiereId",
  as:        "matieres"
});
Matiere.belongsToMany(Enseignant, {
  through:   EnseignantMatiereEscadron,
  foreignKey:"matiereId",
  otherKey:  "enseignantId",
  as:        "enseignants"
});

// 3️⃣ HasMany direct sur la jointure pour récupérer les escadrons
Enseignant.hasMany(EnseignantMatiereEscadron, {
  foreignKey:"enseignantId",
  as:        "enseignantMatiereEscadrons"
});
EnseignantMatiereEscadron.belongsTo(Enseignant, {
  foreignKey:"enseignantId",
  as:        "enseignant"
});

// 4️⃣ Jointure ↔ Escadron
EnseignantMatiereEscadron.belongsTo(require("./escadron-schemas"), {
  foreignKey:"escadronId",
  as:        "escadron"
});
require("./escadron-schemas").hasMany(EnseignantMatiereEscadron, {
  foreignKey:"escadronId",
  as:        "assignations"
});
EnseignantMatiereEscadron.belongsTo(Matiere, {
  foreignKey: "matiereId",
  as: "matiere"
});
Matiere.hasMany(EnseignantMatiereEscadron, {
  foreignKey: "matiereId",
  as: "enseignantMatiereEscadrons"
});
module.exports = { sequelize, Matiere, Chapitre, Enseignant,
                   Escadron: require("./escadron-schemas"),
                   EnseignantMatiereEscadron };
