export function validation( plants, affichagePlants){
    const nom =document.querySelector("#nomTitre");
    const scientifique = document.querySelector("#scientifique");
    const formPlante = document.querySelector("#formPlante");
    const regex = /^[A-Za-zÀ-ÿ ]+$/ ;
    
        if (!regex.test(nom.value.trim())) {
        alert("Le nom de la plante contient des caractères invalides.");
        return false;
        }
        if(!regex.test(scientifique.value.trim())){
            alert("Le scientifique de la plante contient des caractères invalides");
            return false;
        }

        for (const plant of plants) {
          const nomDouble = plant.name.toLowerCase() === nom.value.trim().toLowerCase();
          if (nomDouble && String(plant.id) !== formPlante.dataset.id) {
          alert("Cette plante existe déjà.");
          return false;
        }
      }
      return true
}