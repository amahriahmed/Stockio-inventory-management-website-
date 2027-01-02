import { getSession, initHeader, requireLogin, applyRoles } from "./common.js";

requireLogin();
initHeader();
const session = getSession();
let tousLesProduits = [];

async function chargerProduits() {
  try {
    if (localStorage.getItem("products")) {
      return JSON.parse(localStorage.getItem("products"));
    }
    const reponse = await fetch(
      "https://dummyjson.com/products?limit=0&select=title,description,category,price,stock,brand,thumbnail",
    );
    if (!reponse.ok) {
      throw new Error("Erreur HTTP : " + reponse.status);
    }
    const donnees = await reponse.json();
    const categories = ["smartphones", "mobile-accessories", "laptops"];
    const grades = donnees.products.filter((p) => {
      return categories.includes(p.category);
    });
    const produits = grades.map((g) => {
      return {
        id: g.id,
        name: g.title,
        description: g.description,
        category: g.category,
        stock: g.stock,
        price: Math.round(g.price * 10),
        image: g.thumbnail,
        supplier: g.brand || "Fournisseur inconnu",
      };
    });
    localStorage.setItem("products", JSON.stringify(produits));
    return produits;
  } catch (erreur) {
    console.error(erreur);
  }
}

if (session) {
  tousLesProduits = await chargerProduits();
  if (tousLesProduits) {
    afficherProduits(tousLesProduits);
  }
}

const champRecherche = document.getElementById("search");
champRecherche.addEventListener("input", () => {
  const term = champRecherche.value.toLowerCase().trim();
  const resultat = tousLesProduits.filter((p) => {
    return (
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.supplier.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term)
    );
  });
  afficherProduits(resultat);
});
function afficherProduits(produits) {
  const noResult = document.getElementById("no-result");

  if (produits.length === 0) noResult.classList.remove("d-none");
  else noResult.classList.add("d-none");
  const grille = document.getElementById("product-grid");
  const modele = document.getElementById("product-card-template");
  grille.innerHTML = "";

  produits.forEach((produit) => {
    const carte = modele.content.cloneNode(true);

    const lien = carte.querySelector('[data-field="name"]');
    lien.textContent = produit.name;
    lien.href = "product.html?id=" + produit.id;

    const img = carte.querySelector("img");
    img.src = produit.image;
    img.alt = produit.name;

    const boite = carte.querySelector(".stock-box");
    const qty = carte.querySelector(".qty");
    qty.textContent = produit.stock;

    const description = carte.querySelector('[data-field="description"]');
    description.textContent = produit.description;

    const supplier = carte.querySelector('[data-field="supplier"]');
    supplier.textContent = produit.supplier;

    const boutonModifier = carte.querySelector('[data-action="edit"]');
    boutonModifier.href = "add-product.html?id=" + produit.id;

    const boutonSupprimer = carte.querySelector('[data-action="delete"]');
    boutonSupprimer.dataset.id = produit.id;

    if (produit.stock > 10) {
      boite.classList.add("stock-ok");
    } else {
      boite.classList.add("stock-low");
    }

    grille.appendChild(carte);
  });

  applyRoles();
}

const formulaireRecherche = document.getElementById("search-form");
formulaireRecherche.addEventListener("submit", (event) => {
  event.preventDefault();
});

document
  .getElementById("product-grid")
  .addEventListener("click", async (event) => {
    const bouton = event.target.closest('[data-action="delete"]');
    if (!bouton) return;
    if (session.role !== "admin") return;
    const id = Number(bouton.dataset.id);
    const produit = tousLesProduits.find((p) => p.id === id);
    if (!produit) return;
    const result = await Swal.fire({
      title: "Supprimer ce produit ?",
      text: "Voulez-vous supprimer " + produit.name + " ?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    });
    if (!result.isConfirmed) return;
    tousLesProduits = tousLesProduits.filter((p) => p.id !== id);
    localStorage.setItem("products", JSON.stringify(tousLesProduits));
    afficherProduits(tousLesProduits);
     await Swal.fire({
      title: "Supprimé",
      text: produit.name,
      icon: "success",
    });
  });
