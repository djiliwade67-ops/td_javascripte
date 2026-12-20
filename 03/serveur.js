const express = require('express');
require('dotenv').config();
const produitRoute = require('./route/produitRoute');
const app = express();

const port = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(express.static('public'));
app.use(produitRoute);


app.listen(port, () =>{
    console.log("le serveur est lancer");
    
})