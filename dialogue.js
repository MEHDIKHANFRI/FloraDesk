export function dialogue(){
    const dialoge = document.querySelector("#dialogPlante")
    const ouvrirDialogue = document.querySelector("#ouvrirDialogue");
    const AnnulerDialog = document.querySelector("#AnnulerDialog")
    const fermerDialog = document.querySelector("#fermerDialog");
    
    ouvrirDialogue.addEventListener("click", e=>{
        const form = document.querySelector("#formPlante");
        form.reset();
        delete form.dataset.id;
        if (!dialoge) return;

        document.querySelector("#titreDialogue").textContent = "Ajouter une plante";
        dialoge.showModal();
    })
    fermerDialog.addEventListener("click", e=>{
        dialoge.close();
    })
    AnnulerDialog.addEventListener("click", e=>{
        dialoge.close();
    })
    }