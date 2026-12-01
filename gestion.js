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