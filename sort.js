import { affichagePlants } from "./inventaire.js";
export function tri(plants){
    const trie = document.querySelector("#sort")
        trie.addEventListener("change", e=>{
            const choix = trie.value;
            const resultat = plants.slice();
            if(choix == "name-asc"){
                resultat.sort((a,b) => a.name.localeCompare(b.name));
            }else if(choix == "name-desc"){
               resultat.sort((a,b) => b.name.localeCompare(a.name)); 
            }else if(choix == "price-asc"){
               resultat.sort((a, b) => a.price - b.price); 
            }else if(choix == "price-desc"){
               resultat.sort((a, b) => b.price - a.price); 
            }else if(choix == "stock-asc"){
               resultat.sort((a, b) => a.quantity - b.quantity); 
            }else if(choix == "stock-desc"){
               resultat.sort((a, b) => b.quantity - a.quantity); 
            }
            affichagePlants(resultat);
        })
}