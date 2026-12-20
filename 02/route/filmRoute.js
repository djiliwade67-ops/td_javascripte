const express = require('express');
const routeur = express.Router();
const verifierAccesFilm = require('../middleware/filmMiddleware');

let film = [
  { id: 1, titre: "Ca", categorie: "Horreur", age_min: 19 },
  { id: 2, titre: "Titanic", categorie: "Romance", age_min: 20 },
  { id: 3, titre: "Mission Imposible", categorie: "Action", age_min: 16 },
  { id: 4, titre: "Avatar", categorie: "Science-Fiction", age_min: 12 },
  { id: 5, titre: "jocker", categorie: "Action", age_min: 18 },
];

routeur.get("/films/:id", verifierAccesFilm, (req, res) => {
  res.json(req.monfilm);
});

// creation d un route qui liste que les film autoriser selon l'age
routeur.get("/films", (req, res) => {
  let age = req.query.age;
  let filmeAuto = film.filter((f) => f.age_min <= age);
  res.json(filmeAuto);
});
// ajouter un film dans le tableau
routeur.post("/films", (req, res) => {
  const { titre, categorie, age_min } = req.body;
  let f = { id: film.length + 1, titre, categorie, age_min };
  film.push(f);
  res.status(200).json(f);
});

// afficher les films
routeur.get("/tous", (req, res) => {
  res.json(film);
});

// modifier un film
routeur.put("/films/:id", (req, res) => {
  let f = film.find((f) => f.id == req.params.id);
  if (!f) {
    return res.status(400).json("film introuvable");
  }
  let { titre, categorie, age_min } = req.body;
  f.titre = titre;
  f.categorie = categorie;
  f.age_min = age_min;
  res.json(f);
});

// supprimer un film

routeur.delete("/films/:id", (req, res) => {
  let index = film.findIndex(f => f.id == req.params.id);
  if(index == -1){
    return res.status(400).json("film introuvable");
  }
  film.splice(index,1);
  res.status(200).json("film supprimer avec sucess");
});

module.exports = routeur;