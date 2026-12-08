export async function getweather(city)
{
    const api = `https://geocoding-api.open-meteo.com/v1/search?name=${(city)}&count=1&language=fr`;   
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
        const data = await response.json();
        console.log(data)
        return {
            temperature_2m: data.current.temperature_2m,
            wind_speed_10m: data.current.wind_speed_10m,
            precipitation: data.daily.precipitation_sum[0]
        };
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

        conseil(weatherData.precipitation);
    } catch(error){
        erreurTexte.textContent = error.message;
        ville.textContent="--";
        temperature.textContent = "--";
        vent.textContent = "--";
        precipitation.textContent = "--";
    }finally{
        chargeTexte.hidden = true;
    }
}

function conseil(rainProbability) {
  const advice = document.querySelector("#conseil");

  if (rainProbability <= 10) {
    advice.textContent = "Temps sec : vérifiez l'humidité du sol et maintenez un arrosage régulier.";
  } else if (rainProbability <= 30) {
    advice.textContent = "Faible risque de pluie : surveillez les prévisions et l'humidité du sol.";
  } else if (rainProbability <= 60) {
    advice.textContent = "Risque modéré : adaptez l'arrosage aux précipitations attendues.";
  } else if (rainProbability <= 80) {
    advice.textContent = "Risque élevé : réduisez l'arrosage extérieur.";
  } else {
    advice.textContent = "Très fort risque de pluie : suspendez l'arrosage extérieur.";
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