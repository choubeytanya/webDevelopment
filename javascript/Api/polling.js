//Polling is sending a request to the server at regular intervals to check for new data or updates. It is a technique used in web development to keep the client updated with the latest information from the server without requiring the user to manually refresh the page.

let api =
  "https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=Asia%2FKolkata";

  setInterval(() => {
    fetch(api)
    .then((response) => {
        return response.json();
    }).then((data) => {
        console.log(data);
    }).catch(() => {
        console.log("Error");
    })
}, 5000); // Polling every 5 seconds