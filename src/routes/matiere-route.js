// src/routes/matiere-route.js
const express       = require("express");
const router        = express.Router();
const matieresCtrl  = require("../controller/matiere-controller");

// Création
router.post("/", matieresCtrl.createMatiere);

// Récupérer tous
router.get("/", matieresCtrl.getAllMatieres);

// Récupérer par ID
router.get("/:id", matieresCtrl.getMatiereById);

// Mettre à jour par ID
router.put("/:id", matieresCtrl.updateMatiere);

// Supprimer par ID
router.delete("/:id", matieresCtrl.deleteMatiere);

module.exports = router;
