export async function affichageTableBord() {
    
    try{
        const Refvalue = document.querySelector("#Refvalue")
        const stockValue = document.querySelector("#stockValue");
        const stockTotal = document.querySelector("#stockTotal");
        if (!Refvalue) return;

        const response = await fetch ("plants.json")
        
        if (!response.ok) {
            throw new Error("Impossible de charger plants.json");
        }
        const data = await response.json();
        const plants = data.plants;

        Refvalue.textContent= plants.length;

        let totalStock = 0;
        let totalPrix = 0;
    for(const plant of data.plants){
        totalStock += plant.quantity;
        totalPrix += plant.price * plant.quantity;
    }
    stockValue.textContent= totalStock;
    stockTotal.textContent = `${totalPrix} DH`;
    }catch(error){
        alert("Impossible de charger les données de l'inventaire. Veuillez réessayer.");
    }
    
}