const express = require("express");
const { error } = require("node:console");
const { isNumberObject } = require("node:util/types");
const app = express();
const port  = 3000;


app.use(express.json())

let produits = [
{ id: 1, nom: "Ordinateur Portable", prix: 450000, stock: 5 },
{ id: 2, nom: "Souris", prix: 1500, stock: 20 },
{ id: 3, nom: "Clavier mécanique", prix: 3500, stock: 0 }
];

const verifierProduit = (req,res,next) =>{
    const v = req.body;
    if(!v.nom || !v.prix || !v.stock >0){
        return res.status(400).json({ erreur: "Données invalides" })
    }else{
        next();
    }
}

app.post('/produit',verifierProduit ,(req,res) => {
    const {nom , prix , stock} = req.body;
    let p = {id: produits.length + 1, nom, prix , stock};
    produits.push(p);
    res.status(201).json(p)
})

app.delete('/produit/:id', (req,res) =>{
    let index = produits.findIndex(f => f.id == req.params.id);
    if(index == -1){
      return res.status(400).json("film introuvable");
    } 

    produits.splice(index,1);
    res.status(200).json("produit supprimer avec success")
    
})


app.get('/produit' , (req,res) =>{
     a = req.query.enStock;
    if(a === "true") {
        produits_dispo = produits.filter((f) => f.stock > 0);
        res.json(produits_dispo)
    } else if (!a){
        {res.json(produits);}
    } else{
        res.json(produits);
    };
    
})

app.get('/produit/:id' , (req,res) =>{
    let id = req.params.id;
    let produit = produits.find(f => f.id === Number(id));
    if(produit){
        res.json(produit);
    } else{
        res.status(404).json({error: "Produit introuvable"})
    }
});

app.delete('/produit/:id', (req,res) =>{
    let index = produits.findIndex(f => f.id = req.params.id);
    if(index == -1){
      return res.status(400).json("film introuvable");
    } else{
        produits.splice(index,1);
        res.status(200).json("produit supprimer avec success");
    }
})

app.listen(port, () =>{
    console.log("le serveur est en marche")
})
