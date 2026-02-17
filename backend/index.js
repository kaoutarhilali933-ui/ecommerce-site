const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Route test
app.get("/", (req, res) => {
  res.send("API e-commerce fonctionne 🚀");
});

// Route GET produits
app.get("/products", (req, res) => {
  const sql = "SELECT * FROM products WHERE is_deleted = false";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Erreur SQL:", err);
      return res.status(500).json({ error: "Erreur serveur" });
    }
    res.json(results);
  });
});

// Lancer le serveur
app.listen(3001, () => {
  console.log("Serveur backend démarré sur http://localhost:3001");
});
