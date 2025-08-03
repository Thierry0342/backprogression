// src/controllers/matiere-controller.js
const matiereService = require("../service/matiere-service");

// Créer une matière
async function createMatiere(req, res) {
  try {
    const mat = await matiereService.createMatiere(req.body);
    res.status(201).json(mat);
  } catch (err) {
    console.error("Création matière :", err);
    res.status(500).json({ error: "Erreur création matière" });
  }
}

// Lister toutes les matières
async function getAllMatieres(req, res) {
  try {
    const list = await matiereService.findAllMatieres();
    res.json(list);
  } catch (err) {
    console.error("Récupération matières :", err);
    res.status(500).json({ error: "Erreur récupération matières" });
  }
}

// Obtenir une matière par ID
async function getMatiereById(req, res) {
  try {
    const mat = await matiereService.getMatiereById(req.params.id);
    if (!mat) return res.status(404).json({ error: "Matière non trouvée" });
    res.json(mat);
  } catch (err) {
    console.error("Récupération matière :", err);
    res.status(500).json({ error: "Erreur récupération matière" });
  }
}

// Mettre à jour une matière
async function updateMatiere(req, res) {
  try {
    const updated = await matiereService.updateMatiere(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Matière non trouvée" });
    res.json({ message: "Mise à jour OK" });
  } catch (err) {
    console.error("MàJ matière :", err);
    res.status(500).json({ error: "Erreur mise à jour matière" });
  }
}

// Supprimer une matière
async function deleteMatiere(req, res) {
  try {
    const count = await matiereService.deleteMatiere(req.params.id);
    if (!count) return res.status(404).json({ error: "Matière non trouvée" });
    res.status(204).end();
  } catch (err) {
    console.error("Suppression matière :", err);
    res.status(500).json({ error: "Erreur suppression matière" });
  }
}

module.exports = {
  createMatiere,
  getAllMatieres,
  getMatiereById,
  updateMatiere,
  deleteMatiere
};
