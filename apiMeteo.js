export async function getweather(city)
{
    const api = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr`;   
    try{
        const response = await fetch(api);
        if(!response.ok){throw new Error()}
        const results = await response.json();
        if(!results.results || results.results.length === 0)
        {
            throw new Error("Ville introuvable");
        }
        return results.results[0];
    }
    catch(error)
    {
        throw error;
    }
}
export async function getforecast(longitude,latitude){
    try{
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&daily=precipitation_sum&forecast_days=1&timezone=auto`)
        if(!response.ok)
            throw new Error(`HTTP Error ${response.status}`)
        const data = await response.json()
        console.log(data)
        return {
            ...data.current,
            precipitation: data.daily.precipitation_sum[0]
        }
    }
    catch(err){
        throw err
    }
}

export async function loadweather(city){
    const chargeTexte = document.querySelector("#chargeTexte");
    const erreurTexte = document.querySelector("#erreurTexte");
    const ville = document.querySelector("#ville");
    const temperature = document.querySelector("#temperature")
    const vent = document.querySelector("#vent");
    const precipitation = document.querySelector("#precipitation");

    erreurTexte.textContent="";
    chargeTexte.hidden = false;
    try{
        const cityData = await getweather(city);
        const weatherData =await getforecast(cityData.longitude,cityData.latitude)
        ville.textContent= cityData.name;
        temperature.textContent = weatherData.temperature_2m;
        vent.textContent = weatherData.wind_speed_10m;
        precipitation.textContent = weatherData.precipitation;

        conseil(weatherData.temperature_2m,weatherData.wind_speed_10m,weatherData.precipitation);
    } catch(error){
        erreurTexte.textContent = error.message;
    }finally{
        chargeTexte.hidden = true;
    }
}

function conseil(temperature, vent , precipitation){
    const conseil = document.querySelector("#conseil");

    if(temperature >=35){
        conseil.textContent = "Forte chaleur : surveiller l'hydratation des plantes."
    }else if(temperature<=2){
        conseil.textContent = "isque de gel : protéger les plantes fragiles."
    }else if (vent>=40){
        conseil.textContent = "Vent fort : mettre les plantes fragiles à l'abri."
    }else if (precipitation>0){
        conseil.textContent = "Risque de pluie : réduire l'arrosage extérieur."
    }else{
        conseil.textContent = "Conditions normales : maintenir l'arrosage habituel."
    }
}

export function searchcity(){
    const form = document.querySelector("#meteoForm");
    const cityInput = document.querySelector("#city");
    if(!form) return;

    form.addEventListener("submit", e=>{
        e.preventDefault();
        loadweather(cityInput.value.trim())
    })
}
