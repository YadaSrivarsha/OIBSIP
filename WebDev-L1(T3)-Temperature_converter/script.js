function convertTemperature() {
  const temperature = parseFloat(
    document.getElementById("temperature").value
  );

  const fromUnit =
    document.getElementById("fromUnit").value;

  const toUnit =
    document.getElementById("toUnit").value;

  const result =
    document.getElementById("result");

  if (isNaN(temperature)) {
    result.textContent =
      "Please enter a valid temperature.";
    return;
  }

  if (fromUnit === toUnit) {
    let symbol = "";

    if (toUnit === "celsius") {
      symbol = "°C";
    } else if (toUnit === "fahrenheit") {
      symbol = "°F";
    } else {
      symbol = "K";
    }

    result.textContent =
      `${temperature.toFixed(2)} ${symbol}`;
    return;
  }

  let converted;

  switch (fromUnit + "-" + toUnit) {

    case "celsius-fahrenheit":
      converted = (temperature * 9 / 5) + 32;
      result.textContent =
        `${converted.toFixed(2)} °F`;
      break;

    case "celsius-kelvin":
      converted = temperature + 273.15;
      result.textContent =
        `${converted.toFixed(2)} K`;
      break;

    case "fahrenheit-celsius":
      converted = (temperature - 32) * 5 / 9;
      result.textContent =
        `${converted.toFixed(2)} °C`;
      break;

    case "fahrenheit-kelvin":
      converted =
        ((temperature - 32) * 5 / 9) + 273.15;
      result.textContent =
        `${converted.toFixed(2)} K`;
      break;

    case "kelvin-celsius":
      converted = temperature - 273.15;
      result.textContent =
        `${converted.toFixed(2)} °C`;
      break;

    case "kelvin-fahrenheit":
      converted =
        ((temperature - 273.15) * 9 / 5) + 32;
      result.textContent =
        `${converted.toFixed(2)} °F`;
      break;

    default:
      result.textContent =
        "Conversion not supported.";
  }
}