export function validation( plants, affichagePlants){
    const nom =document.querySelector("#nomTitre");
    const scientifique = document.querySelector("#scientifique");
    const formPlante = document.querySelector("#formPlante");
    const quantity = document.querySelector("#QuantiteForm")
    const prix = document.querySelector("#prix")
    const erreurTitre = document.querySelector("#erreurTitre")
    const erreurScientifique = document.querySelector("#erreurScientifique")
    const erreurQuantite = document.querySelector("#erreurQuantite")
    const erreurPrix = document.querySelector("#erreurPrix")
    
    const regex = /^[A-Za-zÀ-ÿ ]+$/ ;
    const regexQuantite = /^(0|[1-9]\d{0,3})$/;
    const regexPrix = /^\d{1,6}(.\d{1,2})?$/;
    
    
        if (!regex.test(nom.value.trim())) {
          erreurTitre.classList.remove("hidden")
          return false;
        }
        if(!regex.test(scientifique.value.trim())){
            erreurScientifique.classList.remove("hidden")
            return false;
        }
         if (!regexQuantite.test(quantity.value.trim())) { 
          erreurQuantite.classList.remove("hidden")
          return; 
        }
        if (!regexPrix.test(prix.value.trim())) {
          erreurPrix.classList.remove("hidden")
           return; 
          }



        
        for (const plant of plants) {
          const nomDouble = plant.name.toLowerCase() === nom.value.trim().toLowerCase();
          if (nomDouble && String(plant.id) !== formPlante.dataset.id) {
          alert("Cette plante existe déjà.");
          return false;
        }
      }
      erreurTitre.classList.add("hidden")
      erreurQuantite.classList.add("hidden")
      erreurPrix.classList.add("hidden")
      erreurScientifique.classList.add("hidden")
      return true
}