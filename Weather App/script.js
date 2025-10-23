// API: http://api.weatherapi.com/v1/current.json?key=YOUR_KEY&q=LOCATION&aqi=no

const temperatureField = document.querySelector('.temp p');
const locationField = document.querySelector('.time_location p:first-child');
const dateandtimeField = document.querySelector('.time_location p:last-child');
const conditionField = document.querySelector('.condition p:last-child');
const searchField = document.querySelector('.search_area');
const searchButton = document.querySelector('.search_button');
const form = document.querySelector('form');

form.addEventListener('submit', searchForLocation);

let targetLocation = 'Mumbai';

// // Fetch weather data

const fetchResults = async (targetLocation) => {
  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=fbe316f70cc944fb9ed84046251209&q=${targetLocation}&aqi=no`;
    const res = await fetch(url);
    const data = await res.json();

    const locationName = data.location.name;
    const time = data.location.localtime;
    const temp = data.current.temp_c;
    const condition = data.current.condition.text;
    const iconUrl = data.current.condition.icon; // get icon path

    updateDetails(temp, locationName, time, condition, iconUrl);
  } catch (error) {
    alert("Location not found! Please try again.");
  }
};


// Update UI

function updateDetails(temp, locationName, time, condition, iconUrl){
    temperatureField.innerText = `${temp}°C`;
    locationField.innerText = locationName;
    dateandtimeField.innerText = time;
    conditionField.innerText = condition;

    // Set weather icon
    const weatherIcon = document.getElementById('weather_icon');
    weatherIcon.src = `https:${iconUrl}`; // API provides a relative URL like "//cdn.weatherapi.com/..."
}

// Handle search
function searchForLocation(e) {
  e.preventDefault();
  const target = searchField.value.trim();
  if (target) {
    fetchResults(target);
  } else {
    alert("Please enter a location!");
  }
  searchField.value = "";
}

// Load default location
fetchResults(targetLocation);
