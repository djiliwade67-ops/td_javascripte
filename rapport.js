// // 1. Créer un tableau de 5 utilisateurs
// const utilisateurs = [
//   { prenom: "Alice", nom: "Dupont", age: 19, status: true, role: "admin" },
//   { prenom: "Bob", nom: "Martin", age: 34, status: false, role: "user" },
//   { prenom: "Charlie", nom: "Bernard", age: 22, status: true, role: "admin" },
//   { prenom: "Diane", nom: "Petit", age: 40, status: true, role: "user" },
//   { prenom: "Eve", nom: "Durand", age: 25, status: false, role: "admin" }
// ];

// // 2. Fonction fléchée pour récupérer les admins actifs (Correction des espaces dans "admin")
// const getAdmins = (utilisateurs) => {
//   return utilisateurs.filter(user => user.role === "admin" && user.status === true);
// };
// let res = getAdmins(utilisateurs);
// console.log("Admins actifs :", res);

// // 3. Fonction pour afficher les informations d'un utilisateur (Correction de la déstructuration)
// const afficherUtilisateur = (utilisateur) => {
//   const { prenom, nom, role } = utilisateur;
//   console.log(`${prenom} ${nom} : ${role}`);
// };
// afficherUtilisateur(utilisateurs[2]);

// // 4. Créer un nouveau tableau contenant uniquement des objets simplifiés (map et déstructuration)
// const nouveautableau = utilisateurs.map(({ prenom, nom, role }) => ({ prenom, nom, role }));
// console.log("Tableau simplifié :", nouveautableau);

// // 5. Transformer le tableau pour grouper par rôle (reduce)
// const uti = utilisateurs.reduce((acc, utilisateur) => {
//   const { role } = utilisateur;
//   if (!acc[role]) {
//     acc[role] = [];
//   }
//   acc[role].push(utilisateur);
//   return acc;
// }, {});
// console.log("Groupé par rôle :", uti);

// // 6. Trouver le premier utilisateur âgé de 25 ans avec find
// const utilisateur25ans = utilisateurs.find(user => user.age === 25);
// console.log("Utilisateur de 25 ans :", utilisateur25ans);

// // 7. Ajouter un nouvel utilisateur dans un nouveau tableau appelé 'equi' (Spread operator)
// const equi = [...utilisateurs, { prenom: "Frank", nom: "Lemoine", age: 30, status: true, role: "user" }];
// console.log("Nouveau tableau 'equi' :", equi);

// const prix = [10, 25, 5, 40];
// const newtab = prix.map(n => n+10);
// console.log(newtab);

// const newtab1 = prix.filter(n => n>20)
// console.log(newtab1)

// const newtab2 = prix.reduce((total,n) => total + n , 0)
// console.log(newtab2)

// const notes = [12, 15, 8, 18];

// let total = 0;             
// for (const n of notes) {      
//   total = total + n;         
// }
// console.log(total);

// const somme = notes.reduce((total , n) => total + n ,0);
// console.log(somme);

// const max = notes.reduce((m,n) => Math.max(m, n) , 0)
// console.log(max)

const commandes = [
  { id: 1, client: "Awa",    montant: 120, statut: "livrée" },
  { id: 2, client: "Moussa", montant: 45,  statut: "annulée" },
  { id: 3, client: "Awa",    montant: 80,  statut: "livrée" },
  { id: 4, client: "Fatou",  montant: 200, statut: "en cours" },
  { id: 5, client: "Moussa", montant: 60,  statut: "livrée" },
];

// const livre = commandes.filter(user => user.statut === "livrée");
// console.log(livre);

// const montant = commandes.map(user => user.montant);
// console.log(montant);

// const chiffre_daffaire = commandes.filter(user => user.statut === "livrée").reduce((total,user) => total + user.montant , 0);
// console.log(chiffre_daffaire);

// const commandes = [
//   { id: 1, client: "Awa",    montant: 120, statut: "livrée" },
//   { id: 2, client: "Moussa", montant: 45,  statut: "annulée" },
// ];

// const resultat = commandes.filter(c => c.statut === "payée").reduce((total, c) => total + c.montant, 0);
// console.log(resultat);

const totalClienCommandeLivre = commandes.filter(user => user.statut === "livrée").reduce((total, c) => {
  total[c.client] = (total[c.client] || 0) + c.montant;
  return total;
}, {});

const totalCommande = commandes.reduce((total, c) => {
  total[c.client] = (total[c.client] || 0) + 1;
  return total;
}, {});

const { client, montant ,statut } = commandes;

const montants = commandes.map(({montant}) => montant);
const livrees = commandes.filter(({statut}) => statut === "livrée");

const affichage = commandes.map(({client,montant}) => `${client} : ${montant}`)
