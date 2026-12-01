export function validation( plants, affichagePlants){
    const nom =document.querySelector("#nomTitre");
    const scientifique = document.querySelector("#scientifique");
    const formPlante = document.querySelector("#formPlante");
    const regex = /^[A-Za-zÀ-ÿ ]+$/ ;
    formPlante.addEventListener("submit", e=>{
        e.preventDefault();
        if (!regex.test(nom.value.trim())) {
        alert("Le nom de la plante contient des caractères invalides.");
        return;
        }
        if(!regex.test(scientifique.value.trim())){
            alert("Le scientifique de la plante contient des caractères invalides");
            return;
        }
        for (const plant of plants) {
      if (plant.name.toLowerCase() === nom.value.trim().toLowerCase()) {
        alert("Cette plante existe déjà.");
        return;
      }
    }

    const nouvellePlante = {
      name: nom.value.trim(),
      scientificName: scientifique.value.trim(),
      category: document.querySelector("#Catégorie").value,
      quantity: Number(document.querySelector("#QuantiteForm").value),
      price: Number(document.querySelector("#prix").value),
      image: document.querySelector("#image").value
    };

    plants.push(nouvellePlante);
    affichagePlants(plants);

    alert("La plante a été ajoutée.");
    formPlante.reset();
    document.querySelector("#dialogPlante").close();
              })

}