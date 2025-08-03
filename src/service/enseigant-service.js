// src/services/enseignants-service.js
const { Enseignant, Matiere } = require("../schemas");

// Créer un enseignant
async function createEnseignant(data) {
  return Enseignant.create(data);
}

// Lister tous les enseignants (avec leur matière)
async function findAllEnseignants() {
  return Enseignant.findAll({
    include: { model: Matiere, as: "matiere", attributes: ["id", "nom"] },
    order: [["id", "ASC"]],
  });
}

// Récupérer un enseignant par son ID
async function getEnseignantById(id) {
  return Enseignant.findByPk(id, {
    include: { model: Matiere, as: "matiere" },
  });
}

// Mettre à jour un enseignant
async function updateEnseignant(id, data) {
  const ens = await Enseignant.findByPk(id);
  if (!ens) return null;
  await ens.update(data);
  return ens;
}

// Supprimer un enseignant
async function deleteEnseignant(id) {
  return Enseignant.destroy({ where: { id } });
}

module.exports = {
  createEnseignant,
  findAllEnseignants,
  getEnseignantById,
  updateEnseignant,
  deleteEnseignant,
};
