const apiKey = "961e9d2b3b17e994c1cd8dd5da7d1649"; // Replace with your OpenWeather API key

document.getElementById("search-btn").addEventListener("click", () => {
    const city = document.getElementById("city-input").value.trim();
    if (city) {
        getWeather(city);
    }
});

function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then(data => {
            document.getElementById("error").textContent = "";
            document.getElementById("city-name").textContent = `${data.name}, ${data.sys.country}`;
            document.getElementById("temperature").textContent = `Temperature: ${data.main.temp}°C`;
            document.getElementById("description").textContent = `Condition: ${data.weather[0].description}`;
            document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;
            document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            // Save last searched city
            localStorage.setItem("lastCity", city);
        })
        .catch(error => {
            document.getElementById("error").textContent = error.message;
            document.getElementById("city-name").textContent = "";
            document.getElementById("temperature").textContent = "";
            document.getElementById("description").textContent = "";
            document.getElementById("humidity").textContent = "";
            document.getElementById("weather-icon").src = "";
        });
}

// Load last city on page load
window.onload = () => {
    const lastCity = localStorage.getItem("lastCity");
    if (lastCity) {
        getWeather(lastCity);
    }
};
