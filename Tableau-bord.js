import { fetchdata } from "./data.js";

export async function affichageTableBord() {
  const Refvalue = document.querySelector("#Refvalue");
  const stockValue = document.querySelector("#stockValue");
  const stockTotal = document.querySelector("#stockTotal");
  const stockCategorie = document.querySelector("#RefCategorie");

  if (!Refvalue) return;

  const plants = await fetchdata("./plants.json");

  let totalStock = 0;
  let totalPrix = 0;
  const categories = [];

  const statistiques = plants.reduce((total, plant) => {
      total.references++;
      total.stock += plant.quantity;
      total.prix += plant.price * plant.quantity;

      if (!total.categories.includes(plant.category)) {
        total.categories.push(plant.category);
      }

      return total;
    },
    { references: 0, stock: 0, prix: 0, categories: [] }
  );

  Refvalue.textContent = statistiques.references;
  stockValue.textContent = statistiques.stock;
  stockTotal.textContent = `${statistiques.prix} DH`;
  stockCategorie.textContent = statistiques.categories.length;
}