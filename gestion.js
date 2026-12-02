 export function supprimer(plants , affichagePlants){
    const plantsContainer = document.querySelector("#plants")
    const supprimer = document.querySelector(".supprimer");
    const dialogueGestion = document.querySelector("#dialogueGestion");
    const AnnulerGestion = document.querySelector("#AnnulerGestion");
    const ConfirmerGestion = document.querySelector("#ConfirmerGestion");
    let indexSupprimer = null

    plantsContainer.addEventListener("click", e=>{
        const button = e.target.closest(".supprimer");
        if (!button) return;
        indexSupprimer  = Number(button.dataset.index);
        dialogueGestion.showModal();
    
    })
    AnnulerGestion.addEventListener("click", e=>{
        dialogueGestion.close();
    })
    ConfirmerGestion.addEventListener("click" , e=>{
        e.preventDefault();
        plants.splice(indexSupprimer,1);
        affichagePlants(plants);
        indexSupprimer=null;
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

        const index = Number(button.dataset.index);
        const id = button.dataset.id;
        let plant;

        for(const item of plants){
            if(item.id== id){
                plant = item
                break
            }
        }

        document.querySelector("#nomTitre").value = plant.name;
        document.querySelector("#scientifique").value = plant.scientificName;
        document.querySelector("#Catégorie").value = plant.category;
        document.querySelector("#QuantiteForm").value = plant.quantity;
        document.querySelector("#prix").value = plant.price;
        document.querySelector("#image").value = plant.image;

        form.dataset.id = id;
        const titreDialogue = document.querySelector("#titreDialogue");
        titreDialogue.textContent="Modifier une plante";
        dialog.showModal();
    })
}
