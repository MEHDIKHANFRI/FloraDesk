export async function getweather(city)
{
    const api = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`;   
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
    const api = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation,rain,showers,snowfall,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,daylight_duration,sunshine_duration,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&forecast_days=7&timezone=auto`
      try{  
        const response = await fetch(api);
        if(!response.ok){throw new  Error("Service météo indisponible")}
        const results = await response.json();
        console.log(results);
        return results.current;
    }
    catch(error)
    {
        throw error;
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
