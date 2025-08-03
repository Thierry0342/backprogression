// app.js
require("dotenv").config();
const mysql = require("mysql2/promise");
const path = require("path");
const express = require("express");
const logger = require("morgan");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// 1) Création de la DB si besoin
async function ensureDatabase() {
  const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;
  const conn = await mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
  });
  await conn.query(
    `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`
     CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
  );
  await conn.end();
  console.log("✅ Base vérifiée ou créée avec succès.");
}

(async () => {
  try {
    await ensureDatabase();

    // 2) Import Sequelize **après** la création de la DB
    const sequelize = require("./src/data-access/database-connection");

    // 3) Import des modèles + associations
    require("./src/schemas/index");        // définitions de Matiere, Chapitre, Enseignant
    require("./src/schemas/association");  // installation des hasMany/belongsTo

    // 4) Synchronisation
    await sequelize.sync({ alter: true });
    console.log("✅ Database synchronized");

    // 5) Create Express app
    const app = express();
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(cors());
    app.use(logger("dev"));
    app.use(cookieParser());
    app.use(express.static(path.join(__dirname, "public")));

    // 6) Mount routers
    const escadronRoutes = require("./src/routes/escadron-route");
    app.use("/api/matieres",    require("./src/routes/matiere-route"));
    app.use("/api/chapitres",   require("./src/routes/chapitres-route"));
    app.use("/api/enseignants", require("./src/routes/enseignant-route"));
    app.use("/api/escadrons", escadronRoutes);
    

    // 7) 404 & error handlers
    app.use((req, res) => res.status(404).send("404 not found"));
    app.use((err, req, res, next) => {
      console.error(err);
      res.status(err.status || 500).send("error");
    });

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () =>
      console.log(`🚀 Server listening on http://localhost:${PORT}`)
    );

  } catch (err) {
    console.error("❌ Échec du démarrage :", err);
    process.exit(1);
  }
})();
