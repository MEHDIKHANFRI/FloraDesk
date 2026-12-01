export async function affichagePlants(){
    const plants = document.querySelector("#plants");
    if (!plants) return;
    try{
        const response = await fetch("plants.json");
        const data = await response.json();
        plants.textContent ="";
        if (!response.ok) {
            throw new Error("Impossible de charger plants.json");
        }


        for(const plant of data.plants){
            const article = document.createElement("article");
            article.className="flex gap-4 rounded-2xl border border-[#DEDCCB] bg-[#F0F8FF] p-4 text-[#173328]"
            const image = document.createElement("img");
            image.src = plant.image;
            image.alt = plant.name;
            image.className ="h-40 w-auto rounded-xl object-cover sm:w-30"

            const infos = document.createElement("div");
            infos.className = "flex flex-1 flex-col items-start";
            
            const titre = document.createElement("h3");
            titre.textContent= plant.name;
            titre.className = "text-xl font-bold";

            const nomScientifique = document.createElement("p");
            nomScientifique.textContent = plant.scientificName;
            nomScientifique.className = "mb-3 text-sm italic text-gray-500";

            const category = document.createElement("p");
            category.textContent= plant.category;
            category.className ="rounded-full border border-[#2E7D32] px-3 py-1 text-sm text-[#2E7D32]";
           
            const quantity = document.createElement("p");
            quantity.textContent= `Quantité : ${plant.quantity}`;
            quantity.className = "mt-3 text-sm";

            const prix = document.createElement("p");
            prix.textContent = `Prix : ${plant.price} DH`;
            prix.className = "mt-2 font-semibold";

            const boutons = document.createElement("div");
            boutons.className = "mt-4 flex gap-2";

            const modifier = document.createElement("button");
            modifier.textContent = "Modifier";
           modifier.className ="modifier rounded-lg bg-white px-3 py-2 text-sm text-[#2E7D32] hover:bg-[#DDE8C4]"

            const supprimer = document.createElement("button");
            supprimer.textContent = "Suprrimer";
            supprimer.className = "supprimer rounded-lg bg-white px-3 py-2 text-sm text-[#2E7D32] hover:bg-[#DDE8C4]"
             
            boutons.append(modifier, supprimer);
            infos.append(titre, nomScientifique, category, quantity, prix, boutons);
            article.append(image, infos);
            plants.append(article);

        }

        
    }catch (error){
        alert("Erreur lors du chargement des plantes.");

    }
}