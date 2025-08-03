// src/routes/chapitres.js
const express = require("express");
const router = express.Router();
const chapitresCtrl = require("../controller/chapitre-controller");

// src/routes/chapitres-route.js
router.post("/",    chapitresCtrl.createChapitre);
router.get("/",     chapitresCtrl.getAllChapitres);
router.get("/:id",  chapitresCtrl.getChapitreById);
router.put("/:id",  chapitresCtrl.updateChapitre);
router.delete("/:id",chapitresCtrl.deleteChapitre);


module.exports = router;
