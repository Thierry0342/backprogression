// src/controller/enseignants-controller.js

const {
  Enseignant,
  Matiere,
  EnseignantMatiereEscadron,
  Escadron
} = require("../schemas/association");

// Créer un enseignant + liaisons
exports.create = async (req, res) => {
  // On récupère bien `assignations` (pas `escadrons`)
  const { nom, grade, unite, matieres, assignations } = req.body;

  try {
    // 1️⃣ Création de l'enseignant
    const ens = await Enseignant.create({ nom, grade, unite });

    // 2️⃣ Préparation des lignes à insérer
    const liens = [];
    // assignations = [
    //   { matiereId: 3, escadrons: [1,2] },
    //   { matiereId: 5, escadrons: [4] }
    // ]
    assignations.forEach(({ matiereId, escadrons }) => {
      escadrons.forEach(escId => {
        liens.push({
          enseignantId:          ens.id,
          matiereId,
          escadronId:            escId
        });
      });
    });

    // 3️⃣ Bulk insert
    if (liens.length > 0) {
      await EnseignantMatiereEscadron.bulkCreate(liens);
    }

    // 4️⃣ On renvoie l’enseignant créé
    res.status(201).json(ens);
  } catch (err) {
    console.error("Erreur création enseignant :", err);
    res.status(500).json({ message: "Erreur création enseignant" });
  }
};

// Récupérer tout
exports.getAll = async (req, res) => {
  try {
    const list = await Enseignant.findAll({
      include: [
        // 1) Matières via l’alias "matieres"
        {
          model: Matiere,
          as:    "matieres",
          through: { attributes: [] }  // enlève les colonnes de la jointure si vous voulez
        },
        // 2) Jointure via l’alias correctement orthographié
        {
          model: EnseignantMatiereEscadron,
          as:    "enseignantMatiereEscadrons",  // ← doit matcher exactly l’alias de association.js
          include: [
            {
              model: Escadron,
              as:    "escadron"                // ← alias défini dans association.js pour Jct→Escadron
            }
          ]
        }
      ]
    });
    res.json(list);
  } catch (err) {
    console.error("Erreur récupération des enseignants :", err);
    res.status(500).json({ message: "Erreur récupération des enseignants" });
  }
};

// Récupérer 1 enseignant par ID
exports.getById = async (req, res) => {
  try {
    const ens = await Enseignant.findByPk(req.params.id, {
      include: [
        // inclure les matières
        { model: Matiere, as: "matieres", through: { attributes: [] } },
        // inclure la jointure + escadrons
        {
          model: EnseignantMatiereEscadron,
          as:    "enseignantMatiereEscadrons",
          include: [
            { model: Escadron, as: "escadron" }
          ]
        }
      ]
    });
    if (!ens) return res.status(404).json({ message: "Enseignant non trouvé" });
    res.json(ens);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur récupération" });
  }
};

// Mettre à jour
exports.update = async (req, res) => {
  const { nom, grade, unite, matieres, escadrons } = req.body;
  try {
    await Enseignant.update({ nom, grade, unite }, {
      where: { id: req.params.id }
    });
    // Supprimer et recréer les jointures
    await EnseignantMatiereEscadron.destroy({
      where: { enseignantId: req.params.id }
    });
    const liens = [];
    escadrons.forEach(({ matiereId, escadrons }) =>
      escadrons.forEach(escId =>
        liens.push({
          enseignantId: req.params.id,
          matiereId,
          escadronId: escId
        })
      )
    );
    await EnseignantMatiereEscadron.bulkCreate(liens);

    res.json({ message: "Modifié" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur mise à jour" });
  }
};

// Supprimer
exports.remove = async (req, res) => {
  try {
    await Enseignant.destroy({ where: { id: req.params.id } });
    res.json({ message: "Supprimé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur suppression" });
  }
};
