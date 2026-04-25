function getAI() {
  let crop = document.getElementById("crop").value;
  let soil = document.getElementById("soil").value;
  let rain = document.getElementById("rain").value;
  let temp = document.getElementById("temp").value;

  let output = document.getElementById("output");

  if (!crop || !soil || !rain || !temp) {
    output.innerHTML = "⚠️ Fill all fields";
    return;
  }

  let msg = `🌱 Crop: ${crop}<br>`;

  if (soil === "Loamy") msg += "✅ Best soil type<br>";
  if (rain < 40) msg += "💧 Need more irrigation<br>";
  if (temp > 35) msg += "🌡️ High temperature risk<br>";

  msg += "🤖 AI Suggestion: Use organic fertilizer & monitor daily.";

  output.innerHTML = msg;
}

/* MOBILE MENU */
function toggleMenu() {
  document.getElementById("nav").classList.toggle("active");
}
async function getWeather() {
  const city = document.getElementById("city").value;
  const result = document.getElementById("weatherResult");

  if (!city) {
    result.innerHTML = "⚠️ Please enter a city name";
    return;
  }

  try {
    // Free API (no key needed for demo purpose)
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=18.5204&longitude=73.8567&current_weather=true`);
    
    const data = await response.json();

    const temp = data.current_weather.temperature;
    const wind = data.current_weather.windspeed;

    result.innerHTML = `
      🌡️ Temperature: ${temp} °C <br>
      💨 Wind Speed: ${wind} km/h
    `;

  } catch (error) {
    result.innerHTML = "❌ Error fetching weather data";
  }
}
function analyzeSoil() {
  let ph = parseFloat(document.getElementById("ph").value);
  let moisture = parseFloat(document.getElementById("moisture").value);
  let nitrogen = parseFloat(document.getElementById("nitrogen").value);

  let result = document.getElementById("result");

  if (isNaN(ph) || isNaN(moisture) || isNaN(nitrogen)) {
    result.innerHTML = "⚠️ Please enter all values!";
    return;
  }

  let message = "";

  // pH Analysis
  if (ph < 6) {
    message += "🧪 Soil is Acidic. Add lime.<br>";
  } else if (ph > 7.5) {
    message += "🧪 Soil is Alkaline. Add organic matter.<br>";
  } else {
    message += "🧪 Soil pH is balanced.<br>";
  }

  // Moisture Analysis
  if (moisture < 30) {
    message += "💧 Low moisture. Increase irrigation.<br>";
  } else if (moisture > 70) {
    message += "💧 Too much water. Improve drainage.<br>";
  } else {
    message += "💧 Moisture is optimal.<br>";
  }

  // Nitrogen Analysis
  if (nitrogen < 20) {
    message += "🌿 Low nitrogen. Use fertilizers.<br>";
  } else {
    message += "🌿 Nitrogen level is good.<br>";
  }

  result.innerHTML = message;
}
function previewImage(event) {
  let image = document.getElementById("preview");
  image.src = URL.createObjectURL(event.target.files[0]);
  image.style.display = "block";
}

function analyzeCrop() {
  let result = document.getElementById("result");

  // Simple AI-like logic (demo purpose)
  let random = Math.random();

  if (random > 0.5) {
    result.innerHTML = "🌿 Crop Status: <span style='color:green'>Healthy</span>";
  } else {
    result.innerHTML = "⚠️ Crop Status: <span style='color:red'>Unhealthy (Pest/Disease Risk)</span><br>💡 Suggestion: Use pesticides & monitor moisture.";
  }
}
function submitForm(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let subject = document.getElementById("subject").value;
  let message = document.getElementById("message").value;
  let result = document.getElementById("result");

  if (!name || !email || !subject || !message) {
    result.innerHTML = "⚠️ Please fill all fields!";
    result.style.color = "red";
    return;
  }

  result.innerHTML = "✅ Message sent successfully!";
  result.style.color = "green";

  // Clear form
  document.querySelector("form").reset();
}