const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.DB_HOST,       // db
  user: process.env.DB_USER,       // ecommerce_user
  password: process.env.DB_PASSWORD, // ecommerce_pass
  database: process.env.DB_NAME    // ecommerce
});

db.connect((err) => {
  if (err) {
    console.error("Erreur connexion MySQL:", err);
  } else {
    console.log("Connecté à MySQL 🎉");
  }
});

module.exports = db;
