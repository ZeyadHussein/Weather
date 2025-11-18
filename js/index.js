const API_KEY = "0c36d5e11ae84a508de203946250811";
const searchInput = document.getElementById("searchInput");
const findBtn = document.getElementById("findBtn");

function getDayName(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { weekday: "long" });
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "long" });
  return `${day} ${month}`;
}

/* WEATHER FUNCTION */
async function getWeather(city) {
  try {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3`;
    
    const response = await fetch(url);  
    const data = await response.json();

    if (!data.forecast) {
      alert("City not found. Please enter a valid name.");
      return;
    }

    console.log(data);

    document.getElementById("locationName").innerText = data.location.name;

    updateCard(data.forecast.forecastday[0], 1, data.current);
    updateCard(data.forecast.forecastday[1], 2);
    updateCard(data.forecast.forecastday[2], 3);
  } catch (error) {
    console.error("Error fetching weather:", error);
    alert("Network error. Try again later.");
  }
}

/* Update weather card */
function updateCard(dayData, index, current = null) {
  const date = dayData.date;
  const dayInfo = dayData.day;

  document.getElementById(`day${index}-name`).innerText = getDayName(date);
  document.getElementById(`day${index}-date`).innerText = formatDate(date);
  document.getElementById(`day${index}-temp`).innerText = `${dayInfo.avgtemp_c}°C`;
  document.getElementById(`day${index}-icon`).src = "https:" + dayInfo.condition.icon;
  document.getElementById(`day${index}-desc`).innerText = dayInfo.condition.text;

  if (index === 1 && current) {
    document.getElementById("day1-wind").innerText = `${dayInfo.maxwind_kph} km/h`;
    document.getElementById("day1-humidity").innerText = `${dayInfo.avghumidity}%`;
    document.getElementById("day1-dir").innerText = current.wind_dir || "N/A";
  }
}

/* ⭐ Debounce for live search */
let debounceTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  const city = searchInput.value.trim();

  debounceTimer = setTimeout(() => {
    if (city.length >= 1) {
      getWeather(city);
    }
  }, 600);
});

/* Enter key */
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = searchInput.value.trim();
    if (city) getWeather(city);
  }
});

/* Default loca when web is  loading */
getWeather("Cairo");
