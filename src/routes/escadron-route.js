// src/routes/escadron-route.js
const express = require("express");
const router  = express.Router();
const ctrl    = require("../controller/escadron-controller");

// ATTENTION : bien passer la référence à la fonction, **sans** parenthèses
router.get(   "/",     ctrl.getAll    );
router.get(   "/:id",  ctrl.getById   );
router.post(  "/",     ctrl.create    );
router.put(   "/:id",  ctrl.update    );
router.delete("/:id",  ctrl.remove    );

module.exports = router;
