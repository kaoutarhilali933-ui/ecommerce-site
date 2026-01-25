const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API e-commerce fonctionne 🚀");
});

app.listen(3001, () => {
  console.log("Serveur backend démarré sur http://localhost:3001");
});