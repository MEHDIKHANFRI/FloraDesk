import { affichagePlants } from "./inventaire.js";

export function filter(plants) {
  const recherche = document.querySelector("#recherche");
  const category = document.querySelector("#filtrageCategori");

  if (!recherche || !category) return;

  const filtrer = () => {
    const value = recherche.value.toLowerCase().trim();

    const resultat = plants.filter(
      (plant) =>
        (plant.name.toLowerCase().includes(value) ||
          plant.scientificName.toLowerCase().includes(value)) &&
        (category.value === "" || plant.category === category.value)
    );

    affichagePlants(resultat);
  };

  recherche.addEventListener("input", filtrer);
  category.addEventListener("change", filtrer);
}