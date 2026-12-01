export async function fetchdata(data){
    try{
        const response = await fetch(data);
        if(!response.ok){
            throw new Error("Impossible de charger plants.json");
        }
        const plants = await response.json();
            return plants.plants;

    }catch(error){
        alert(error.message);

    }
}