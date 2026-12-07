export  function affichagePlants(plantsData){
    const plants = document.querySelector("#plants");
    if (!plants) return;

    plants.replaceChildren();
    


        for(const plant of plantsData){
            const article = document.createElement("article");
            article.className="flex flex-col  gap-4 rounded-2xl border border-[#DEDCCB] bg-[#F0F8FF] p-4 text-[#173328]"
            article.dataset.id = plant.id;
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
            quantity.className = "mt-3 text-sm";
            const quantityNombre = document.createElement("span");
            quantityNombre.className = "quantityNombre";
            quantityNombre.textContent = plant.quantity;
            quantity.append("Quantité : ", quantityNombre);

            const prix = document.createElement("p");
            prix.className = "mt-2 font-semibold";
            const prixNombre = document.createElement("span");
            prixNombre.className = "prixNombre";
            prixNombre.textContent = plant.price;
            prix.append("Prix : ", prixNombre, " DH");

            const boutons = document.createElement("div");
            boutons.className = "mt-4 flex flex-col gap-3 md:flex-row md:gap-3";

            const modifier = document.createElement("button");
            modifier.textContent = "Modifier";
            modifier.className ="modifier rounded-lg bg-white px-3 py-2 text-sm text-[#2E7D32] hover:bg-[#DDE8C4]"
            modifier.dataset.id = plant.id;

            const supprimer = document.createElement("button");
            supprimer.textContent = "Suprrimer";
            supprimer.className = "supprimer rounded-lg bg-white px-3 py-2 text-sm text-[#2E7D32] hover:bg-[#DDE8C4]"
            
            supprimer.dataset.id = plant.id;
    

            boutons.append(modifier, supprimer);
            infos.append(titre, nomScientifique, category, quantity);
            if(plant.quantity <=5){
                const stockCritique = document.createElement("p")
                stockCritique.textContent ="Stock critique"
                stockCritique.className ="stockCritique mt-2 rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-amber-800"
                infos.append(stockCritique)
            }
            infos.append(prix,boutons)
            article.append(image, infos);
            plants.append(article);

        }

        
    }