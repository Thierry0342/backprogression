// src/routes/index.js
const express = require("express");
const router  = express.Router();

// GET / → message d’accueil
router.get("/", (req, res) => {
  res.send("Bienvenue sur l'API PROGRESSION");
});

module.exports = router;
