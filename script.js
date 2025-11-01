const apiKey = "dee0bbd2055c9738de48fb80067a04dd"
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="
const find = document.querySelector('.search input')
const citybtn = document.querySelector('.search .citybtn')
const weatherIcon = document.querySelector('.weather-card .temp-card img')


async function myweather(city) {

    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`)
        let data = await response.json();

        if (data.code === "404" || !data.name) {
            alert("City Not Found")
            return;
        }

        console.log(data)

        document.querySelector('.city').innerHTML = data.name
        document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + "°C"
        document.querySelector('.humidity').innerHTML = data.main.humidity + "%";
        document.querySelector('.windSp').innerHTML = data.wind.speed + "hmph";
        document.querySelector('.feels').innerHTML = Math.round(data.main.feels_like) + "°C"

        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "images/cloudy-day-1.svg"
        } else if (data.weather[0].main == "Clear sky") {
            weatherIcon.src = "images/day.svg"
        } else if (data.weather[0].main == "Thunderstorm") {
            weatherIcon.src = "images/thunder.svg"
        }
        else if (data.weather[0].main == "Mist") {
            weatherIcon.src = "images/rainy-2.svg"
        }
        else if (data.weather[0].main == "Haze") {
            weatherIcon.src = "images/cloudy-day-1.svg"
        }
        else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "images/rainy-7.svg"
        }
        else if (data.weather[0].main == "Snow") {
            weatherIcon.src = "images/snowy-2.svg"
        }


        // saving data to local storage
        localStorage.setItem("lastCity", city);

    } catch (error) {
        alert("⚠️ Error fetching weather data!");
        console.error(error);
    }
}


citybtn.addEventListener('click', () => {
    const city = find.value.trim()
    if(city){
        myweather(city)
    }
    else{
        alert("Please Enter a City Name")
    }
})




//data to get local storage 


window.addEventListener("load", () => {
    const lastCity = localStorage.getItem("lastCity")
    if (lastCity) myweather(lastCity)
})