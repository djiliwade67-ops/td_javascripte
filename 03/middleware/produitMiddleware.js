const verifierSaisie = (req , res, next) =>{
    const {nom, prix, stock} = req.body;
    if(prix <= 0 || stock < 0){
        return res.status(400).json("prix et stock doivent etre possitive")
    }
    if (nom == undefined){
        return res.status(400).json("le nom est obligatoire")
    };

    next();
}

module.exports = verifierSaisie