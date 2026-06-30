var btn = document.getElementById("btnClima")
var ciudad = document.getElementById("ciudad")

btn.addEventListener('click' , function(){ 
    document.getElementById("estado").innerHTML = "consultando..."
})


fetch("https://geocoding-api.open-meteo.com/v1/search?name=CIUDAD&count=1")

.then(function(respuesta){
    if (!respuesta.ok){
        console.log("error en la carga de datos")
    }

    return respuesta.json()
})
.then(function(results){
    if (results == null || results == ""){
        console.log("Ciudad no encontrada")
    }
})

.catch (function(error){
    console.log("Error al obtener datos del tiempo")
})

fetch("https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON&current_weather=true")

.then(function(coordenadas){
    if(coordenadas.ok){
        console.log(current_weather.temperature)
        console.log(current_weather.windspeed)
        console.log(current_weather.weathercode)
    }
})

.catch (function(error){
    console.log("Error al obtener datos del tiempo")
})