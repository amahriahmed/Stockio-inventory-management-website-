import { getSession, initHeader, requireLogin, applyRoles } from "./common.js";

requireLogin();
initHeader();
const session = getSession();

async function chargerProduits() {
  try {
    const reponse = await fetch(
      "https://dummyjson.com/products/category/mobile-accessories?limit=10",
    );
    if (!reponse.ok) {
      throw new Error("Erruer HTTP : " + reponse.status);
    }
    const donnees = await reponse.json();
    console.log(donnees.products);
  } catch (erreur) {
    console.error(erreur);
  }
}

if (session) {
  chargerProduits();
}

// produits.forEach((produit) => {
//   // créer la carte à partir du template, la remplir
//   grille.appendChild(carte);
// });

// applyRoles(); // après la boucle, quand tous les boutons existent
