import { affichagePlants } from "./inventaire.js";

export function filter(plants) {
  const recherche = document.querySelector("#recherche");
  const category = document.querySelector("#filtrageCategori");
  const trie = document.querySelector("#sort");
  const aucunPlante = document.querySelector("#aucunPlante");

  if (!recherche || !category || !trie) return;

  function filtrer() {
    const value = recherche.value.toLowerCase().trim();
    const categorie = category.value;

    const resultat = plants.filter((plant) => {
      const nomCorrespond = plant.name.toLowerCase().includes(value);
      const scientifiqueCorrespond =
        plant.scientificName.toLowerCase().includes(value);

      return (
        (nomCorrespond || scientifiqueCorrespond) &&
        (categorie === "" || plant.category === categorie)
      );
    });

    const choix = trie.value;

    if (choix === "name-asc") {
      resultat.sort((a, b) => a.name.localeCompare(b.name));
    } else if (choix === "name-desc") {
      resultat.sort((a, b) => b.name.localeCompare(a.name));
    } else if (choix === "price-asc") {
      resultat.sort((a, b) => a.price - b.price);
    } else if (choix === "price-desc") {
      resultat.sort((a, b) => b.price - a.price);
    } else if (choix === "stock-asc") {
      resultat.sort((a, b) => a.quantity - b.quantity);
    } else if (choix === "stock-desc") {
      resultat.sort((a, b) => b.quantity - a.quantity);
    }

    affichagePlants(resultat);

    if (aucunPlante) {
      aucunPlante.classList.toggle("hidden", resultat.length > 0);
    }
  }

  recherche.addEventListener("input", filtrer);
  category.addEventListener("change", filtrer);
  trie.addEventListener("change", filtrer);

  filtrer();
}