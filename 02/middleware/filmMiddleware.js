const verifierAccesFilm = (req, res, next) => {
  let idFilm = req.params.id;
  let age = req.query.age;
  const films = film.find((f) => f.id == idFilm && f.age_min <= age);
  if (!films) {
    return res
      .status(403)
      .json({ message: "Acces interdit au moins de " + age + "ans" });
  }
  req.monfilm = films;
  next();
};

module.exports = verifierAccesFilm ;