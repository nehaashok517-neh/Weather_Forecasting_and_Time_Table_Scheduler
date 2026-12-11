const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherDisplay = document.getElementById('weatherDisplay');
const statusMessage = document.getElementById('statusMessage');

// Selecting UI update fields
const cityName = document.getElementById('cityName');
const weatherDesc = document.getElementById('weatherDesc');
const tempValue = document.getElementById('tempValue');
const humidityValue = document.getElementById('humidityValue');
const windValue = document.getElementById('windValue');

// Select the main card container to update its background image
const weatherCard = document.querySelector('.weather-card');


// Function to update the entire webpage background dynamically
// Function to update the entire webpage background dynamically
function updateWeatherBackground(description) {
    const desc = description.toLowerCase();
    
    if (desc.includes('rain') || desc.includes('shower') || desc.includes('drizzle')) {
        document.body.style.backgroundImage = "url('rainy.png')";
    } else if (desc.includes('cloud') || desc.includes('overcast') || desc.includes('mist') || desc.includes('fog')) {
        document.body.style.backgroundImage = "url('cloudy.png')"; // Maps your new cloudy picture!
    } else if (desc.includes('wind') || desc.includes('gale') || desc.includes('storm')) {
        document.body.style.backgroundImage = "url('windy.png')";
    } else if (desc.includes('sun') || desc.includes('clear')) {
        document.body.style.backgroundImage = "url('sunny.png')";
    } else {
        // Fallback dark theme if nothing else matches
        document.body.style.backgroundImage = "url('default.png')";
    }
}

// Async Function handler interfacing with the web mapping server
async function fetchWeather(city) {
    try {
        statusMessage.textContent = "Fetching localized data matrices...";
        weatherDisplay.classList.add('d-none');
        
        // Asynchronous non-blocking fetch execution call
        const response = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
        
        if (!response.ok) {
            throw new Error("Location not found within database logs.");
        }
        
        const data = await response.json();
        
        // Parse current condition vectors out of the JSON tree
        const current = data.current_condition[0];
        const area = data.nearest_area[0];
        
        // Bind attributes straight into the live UI DOM nodes
        cityName.textContent = `${area.areaName[0].value}, ${area.country[0].value}`;
        const descriptionText = current.weatherDesc[0].value;
        weatherDesc.textContent = descriptionText;
        tempValue.textContent = `${current.temp_C}°C`;
        humidityValue.textContent = `${current.humidity}%`;
        windValue.textContent = `${current.windspeedKmph} km/h`;
        
        // Dynamically change the card background based on description text
        updateWeatherBackground(descriptionText);
        
        // Toggle view containers
        statusMessage.classList.add('d-none');
        weatherDisplay.classList.remove('d-none');
        
    } catch (error) {
        statusMessage.classList.remove('d-none');
        statusMessage.innerHTML = `<span class="text-danger">⚠️ Error: ${error.message}</span>`;
        weatherCard.style.backgroundImage = "none"; // Clear background on error
    }
}

// Add click listener event loop parameters
searchBtn.addEventListener('click', () => {
    const input = cityInput.value.trim();
    if (input) {
        fetchWeather(input);
    }
});

// Handle text field carriage return executions
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});
// Set the initial default background image on page load
document.body.style.backgroundImage = "url('default.png')";