

const request = require("request");

const forecast = (latitude, longtitude, callBack) => {
    const url = "https://api.openweathermap.org/data/2.5/weather?lat="
        + latitude + "&lon=" + longtitude
        + "&appid=9157486c4e230c6103f84ef43f553156&units=metric";

    request({ url, json: true }, (error, response) => {
        if (error) {
            callBack("Error Has Occured", undefined);
        } else if (response.body.error || !response.body.weather) {
            callBack("Weather data not found for these coordinates.", undefined);
        } else {
            callBack(undefined, "it is " + response.body.weather[0].description
                + " at " + response.body.name
                + " and temp : " + response.body.main.temp);
        }
    });
}

module.exports = forecast;