//Importation du module expresse
const express = require('express');
const qrcode = require('qrcode');
//Declaration de l'app express
const app = express();
   

app.get('/',(req, res)=>{
    res.send("<h1>hello word</h1>")
})

app.get('/genereqr', async (req, res) =>{
    const url = req.query.lien;
    let qrimage = await qrcode.toDataURL(url);
    res.send(`<img src = "${qrimage}">`)
})

app.get('/direbj',(req,res) =>{
    res.send("<p> Bonjour, route 2 </p>")
})

app.get('/listeclient',(req,res) =>{
    let client =[
        {prenom : "Moussa", nom : "sy" , telephone : "773154413"},
        {prenom : "khadim", nom : "lay" , telephone : "772154413"},
        {prenom : "fallou", nom : "fall" , telephone : "773199410"}
    ];
    res.json(client)
})

//Demarage du serveur
app.listen(7000, ()=>{
    console.log("serveur demarer sur le port 7000");
}); 

//creer un projet 001 qui genere un url et cree un fichir readmed qui vas expliquer tout se que jai fait
