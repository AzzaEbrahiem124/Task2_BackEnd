
const request = require("request");

const geocode = (address, callback) => {
  
    const geocodeUrl = `https://api.maptiler.com/geocoding/${address}.json?key=CfTgPDA335KOedyAwidL&language=en&limit=1`;

    request({ url: geocodeUrl, json: true }, (error, response) => {
        if (error) {
            callback("Error Has Occured", undefined);
        } else if (!response.body.features || response.body.features.length === 0) {
            callback("unable to find location", undefined);
        } else {
            callback(undefined, {
                longtitude: response.body.features[0].center[0],
                latitude: response.body.features[0].center[1]
            });
        }
    });
}

module.exports = geocode;
