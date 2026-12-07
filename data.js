export function local(plants) {
  localStorage.setItem("floraDeskPlants", JSON.stringify(plants));
}
export async function fetchdata(data) {
    const aucunPlants = document.querySelector("#aucunPlante");

    try {
    let plants;
    const storage = localStorage.getItem("floraDeskPlants");

    if (storage) {
          plants = JSON.parse(storage);
    }else{
        const response = await fetch(data);

        if (!response.ok) {
          throw new Error("Impossible de charger plants.json");
        }

        const resultat = await response.json();
        plants = resultat.plants;
        local(plants);
    }

    if (aucunPlants) {
        aucunPlants.classList.toggle("hidden", plants.length > 0);
    }

    return plants;
    } catch (error) {
    console.log(error.message);

    if (aucunPlants) {
        aucunPlants.classList.remove("hidden");
    }
    return [];
  }
}