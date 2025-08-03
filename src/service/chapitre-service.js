// src/service/chapitre-service.js
const { Chapitre, Matiere } = require("../schemas/association");

// Créer un chapitre
async function createChapitre(data) {
  return Chapitre.create(data);
}

// Lister tous les chapitres (avec leur matière)
async function findAllChapitres() {
  return Chapitre.findAll({
    include: [{ model: Matiere, as: "matiere" }],
    order: [["id","ASC"]]
  });
}

// Récupérer un chapitre par ID
async function getChapitreById(id) {
  return Chapitre.findByPk(id, {
    include: [{ model: Matiere, as: "matiere" }]
  });
}

// Mettre à jour un chapitre
async function updateChapitre(id, data) {
  const ch = await Chapitre.findByPk(id);
  if (!ch) return null;
  await ch.update(data);
  return ch;
}

// Supprimer un chapitre
async function deleteChapitre(id) {
  return Chapitre.destroy({ where: { id } });
}

module.exports = {
  createChapitre,
  findAllChapitres,
  getChapitreById,
  updateChapitre,
  deleteChapitre
};
