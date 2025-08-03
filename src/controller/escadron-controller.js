// src/controller/escadron-controller.js
const Escadron = require("../schemas/escadron-schemas");

exports.getAll = async (req, res) => {
  try {
    const list = await Escadron.findAll();
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur récupération escadrons" });
  }
};

exports.getById = async (req, res) => {
  try {
    const e = await Escadron.findByPk(req.params.id);
    if (!e) return res.status(404).json({ message: "Non trouvé" });
    res.json(e);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur récupération escadron" });
  }
};

exports.create = async (req, res) => {
  try {
    const newE = await Escadron.create({ nom: req.body.nom });
    res.status(201).json(newE);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur création escadron" });
  }
};

exports.update = async (req, res) => {
  try {
    await Escadron.update(
      { nom: req.body.nom },
      { where: { id: req.params.id } }
    );
    res.json({ message: "Mis à jour" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur mise à jour escadron" });
  }
};

exports.remove = async (req, res) => {
  try {
    await Escadron.destroy({ where: { id: req.params.id } });
    res.json({ message: "Supprimé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur suppression escadron" });
  }
};
