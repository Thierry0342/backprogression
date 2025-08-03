const chapitreService = require("../service/chapitre-service");

async function createChapitre(req, res) {
  try {
    const ch = await chapitreService.createChapitre(req.body);
    res.status(201).json(ch);
  } catch (err) {
    console.error("Création chapitre :", err);
    res.status(500).json({ error: "Erreur création chapitre" });
  }
}

async function getAllChapitres(req, res) {
  try {
    const list = await chapitreService.findAllChapitres();
    res.json(list);
  } catch (err) {
    console.error("Récupération chapitres :", err);
    res.status(500).json({ error: "Erreur récupération chapitres" });
  }
}

async function getChapitreById(req, res) {
  try {
    const ch = await chapitreService.getChapitreById(req.params.id);
    if (!ch) return res.status(404).json({ error: "Chapitre non trouvé" });
    res.json(ch);
  } catch (err) {
    console.error("Récup récupération chapitre :", err);
    res.status(500).json({ error: "Erreur récupération chapitre" });
  }
}

async function updateChapitre(req, res) {
  try {
    const updated = await chapitreService.updateChapitre(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Chapitre non trouvé" });
    res.json({ message: "Mise à jour OK" });
  } catch (err) {
    console.error("MàJ chapitre :", err);
    res.status(500).json({ error: "Erreur mise à jour chapitre" });
  }
}

async function deleteChapitre(req, res) {
  try {
    const count = await chapitreService.deleteChapitre(req.params.id);
    if (!count) return res.status(404).json({ error: "Chapitre non trouvé" });
    res.status(204).end();
  } catch (err) {
    console.error("Suppression chapitre :", err);
    res.status(500).json({ error: "Erreur suppression chapitre" });
  }
}

module.exports = {
  createChapitre,
  getAllChapitres,
  getChapitreById,
  updateChapitre,
  deleteChapitre
};
