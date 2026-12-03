import { local } from "./data.js";
export function ajouter(plants , affichagePlants , validation){
    const form = document.querySelector("#formPlante");
    const dialogue = document.querySelector("#dialogPlante");
    const nom = document.querySelector ("#nomTitre");
    const scientifique = document.querySelector("#scientifique");
    
    form.addEventListener("submit", e=>{
        e.preventDefault();

         if(!validation(plants)) return;

         const id = form.dataset.id;

        const nouvellePlante = {
            name: document.querySelector("#nomTitre").value.trim(),
            scientificName: document.querySelector("#scientifique").value.trim(),
            category: document.querySelector("#Catégorie").value,
            quantity: Number(document.querySelector("#QuantiteForm").value),
            price: Number(document.querySelector("#prix").value),
            image: document.querySelector("#image").value
        };
        if(id){
            const plante = plants.find(item => String(item.id)=== id);
            plante.name = nouvellePlante.name;
            plante.scientificName = nouvellePlante.scientificName;
            plante.category = nouvellePlante.category;
            plante.quantity = nouvellePlante.quantity;
            plante.price = nouvellePlante.price;
            plante.image = nouvellePlante.image;
            alert("La plante a été modofieé.")
        }else{
            nouvellePlante.id = Date.now();
            plants.push(nouvellePlante);
            alert("La plante a été ajoutée.")
        }
        local(plants);
        delete form.dataset.id;
        affichagePlants(plants);
        form.reset();
        dialogue.close();
    })
    
}

 export function supprimer(plants , affichagePlants){
    const plantsContainer = document.querySelector("#plants")
    const dialogueGestion = document.querySelector("#dialogueGestion");
    const AnnulerGestion = document.querySelector("#AnnulerGestion");
    const ConfirmerGestion = document.querySelector("#ConfirmerGestion");
    let idSupprimer = null;

    plantsContainer.addEventListener("click", e=>{
        const button = e.target.closest(".supprimer");
        if (!button) return;
        
        idSupprimer = button.dataset.id
        dialogueGestion.showModal();
    
    })
    AnnulerGestion.addEventListener("click", e=>{
        idSupprimer = null;
        dialogueGestion.close();
    })
    ConfirmerGestion.addEventListener("click" , e=>{
        const plantesRestantes = plants.filter(
          (plante) => String(plante.id) !== idSupprimer
        );

        plants.length = 0;

        for (const plante of plantesRestantes) {
          plants.push(plante);
        }
        local(plants);
        affichagePlants(plants);
        idSupprimer = null;
        dialogueGestion.close();
        })
}
export function modifier(plants){
    const container = document .querySelector("#plants");
    const dialog = document.querySelector("#dialogPlante");
    const form = document.querySelector("#formPlante");

    container.addEventListener("click", e=>{
        const button = e.target.closest(".modifier");
        if(!button) return;

        const plante = plants.find((item) => String(item.id) === button.dataset.id);
    
        if (!plante) return;

        document.querySelector("#nomTitre").value = plante.name;
        document.querySelector("#scientifique").value = plante.scientificName;
        document.querySelector("#Catégorie").value = plante.category;
        document.querySelector("#QuantiteForm").value = plante.quantity;
        document.querySelector("#prix").value = plante.price;
        document.querySelector("#image").value = plante.image;

        form.dataset.id = plante.id;
        const titreDialogue = document.querySelector("#titreDialogue");
        titreDialogue.textContent="Modifier une plante";
        dialog.showModal();
    })
}
