// src/service/matiere-service.js
const {
  Matiere,
  Chapitre,
  Enseignant,
  EnseignantMatiereEscadron,
  Escadron
} = require("../schemas/association");

async function createMatiere(data) {
  // on attend du client qu'il envoie, en plus des champs de la Matière,
  // un champ "assignations" :
  //
  // assignations = [
  //   { enseignantId: 5, escadrons: [1,2] },
  //   { enseignantId: 7, escadrons: [3] }
  // ]
  const { assignations = [], ...matiereData } = data;

  // 1️⃣ Création de la Matière
  const mat = await Matiere.create(matiereData);

  // 2️⃣ Préparation des lignes de jointure
  const liens = [];
  assignations.forEach(({ enseignantId, escadrons }) => {
    escadrons.forEach(escId => {
      liens.push({
        matiereId:      mat.id,
        enseignantId,
        escadronId:     escId
      });
    });
  });

  // 3️⃣ Bulk insert dans la table de jointure
  if (liens.length) {
    await EnseignantMatiereEscadron.bulkCreate(liens);
  }

  // 4️⃣ Recharger la Matière AVEC ses associations pour la renvoyer complète
  return Matiere.findByPk(mat.id, {
    include: [
      { model: Chapitre,   as: "chapitres"   },
      { model: Enseignant, as: "enseignants" },
      {
        model: EnseignantMatiereEscadron,
        as:    "enseignantMatiereEscadrons",
        include: [
          { model: Escadron, as: "escadron" }
        ]
      }
    ]
  });
}

async function findAllMatieres() {
  return Matiere.findAll({
    include: [
      { model: Chapitre,   as: "chapitres"   },
      { model: Enseignant, as: "enseignants" }
    ],
    order: [["id","ASC"]]
  });
}

// … les autres méthodes inchangées …

module.exports = {
  createMatiere,
  findAllMatieres,
  getMatiereById:   async id => Matiere.findByPk(id, {
                       include: [
                         { model: Chapitre,   as: "chapitres"   },
                         { model: Enseignant, as: "enseignants" }
                       ]
                     }),
  updateMatiere:   async (id, data) => {
                     const mat = await Matiere.findByPk(id);
                     if (!mat) return null;
                     await mat.update(data);
                     return mat;
                   },
  deleteMatiere:   id => Matiere.destroy({ where: { id } })
};
