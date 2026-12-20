const express = require('express');
const route = express.Router();
const pool = require('../config/db');
const verifierSaisie = require('../middleware/produitMiddleware')

// route pour ajouter

route.get("/produit", async (req, res) => {
    try {
        const [liste] = await pool.execute("select * from produit");
        res.json(liste);
    } catch (error) {
        res.status(500).json({message : "erreur ", error});
    }
});

route.post('/produit' ,verifierSaisie, async (req, res) => {
    let { nom, prix, stock } = req.body;
    try {
        const [resultat] = await pool.execute("insert into produit (nom, prix, stock) values(?, ?, ?)"
            ,[nom, prix, stock]
        );
        res.status(201).json("le produit est ajouter")
    } catch (error){
        console.log(error);
        res.status(500).json("erreur du serveur")
    }
});

route.get('/produit/:id', async (req, res) => {
  try {
    const [lignes] = await pool.execute("select * from produit where id = ?", [req.params.id]);
    if (lignes.length === 0) return res.status(404).json("produit introuvable");
    res.json(lignes[0]);
  } catch (error) {
    res.status(500).json("erreur du serveur");
  }
});

module.exports = route;