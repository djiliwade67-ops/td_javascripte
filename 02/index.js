//On dispose dun tableau de film contenant des objet id ,titre ,categorie et age minimale
//1) creer un middleware appeler verifierAccesFilm
//2) creer une route get/film/:id qui doit retourner les detaills d un films

const express = require("express");
const app = express();
const port = 3000;
const film_route = require('./route/filmRoute');

app.use(express.json());
 
app.use(film_route);

app.listen(port, () => {
  console.log("le serveur est lancer");
});


