const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 3000;
const file = __dirname + "/reservations.json";

app.use(cors());
app.use(express.json());

// Sert les fichiers HTML, CSS et JS
app.use(express.static(__dirname + "/public"));

// Route GET : lire toutes les reservations
app.get("/reservations", (req, res) => {
  const data = fs.readFileSync(file, "utf8");
  const reservations = JSON.parse(data);
  res.json(reservations);
});

// Route POST : ajouter une reservation
app.post("/reservations", (req, res) => {
  const { nom, destination, date, personnes, transport, telephone } = req.body;

  // Verification simple
  if (!nom || !destination || !date || !personnes || !transport || !telephone) {
    return res.json({ message: "Tous les champs sont obligatoires" });
  }

  const data = fs.readFileSync(file, "utf8");
  const reservations = JSON.parse(data);

  const nouvelleReservation = {
    nom,
    destination,
    date,
    personnes,
    transport,
    telephone
  };
  reservations.push(nouvelleReservation);

  fs.writeFileSync(file, JSON.stringify(reservations, null, 2));

  res.json({ message: "Reservation ajoutee avec succes" });
});

app.listen(PORT, () => {
  console.log("Serveur lance sur http://localhost:" + PORT);
});
