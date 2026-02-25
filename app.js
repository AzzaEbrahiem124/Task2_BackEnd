
const forecast = require("./weather_data/forecast");
const geocode = require("./weather_data/geocode");

const country = process.argv[2];

if (!country) {
    console.log("Please provide a city or country name");
    process.exit(1);
}

geocode(country, (error, data) => {
    if (error) {
        console.log("error : ", error);
        return;
    }

    console.log("Latitude : ", data.latitude);
    console.log("Longtitude : ", data.longtitude);

    forecast(data.latitude, data.longtitude, (error, weatherData) => {
        if (error) {
            console.log("error : ", error);
            return;
        }

       
        if (!weatherData) {
            console.log("Error: Weather data not found for these coordinates.");
        } else {
            console.log("Data : ", weatherData);
        }
    });
});
