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

  for (const plant of plants) {
    totalStock += plant.quantity;
    totalPrix += plant.price * plant.quantity;

    if (!categories.includes(plant.category)) {
      categories.push(plant.category);
    }
  }

  Refvalue.textContent = plants.length;
  stockValue.textContent = totalStock;
  stockTotal.textContent = `${totalPrix} DH`;
  stockCategorie.textContent = categories.length;
}