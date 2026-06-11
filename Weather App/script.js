import readline from 'readline/promises';
import chalk from 'chalk';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})



async function fetchdata(location) {

    const API_KEY = "51dbb1c7e80eb7370910cec8112e70e3";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}`;

    try {
        const data = await fetch(url)
        const res = await data.json();
        if(res){
            
            console.log("\n========================================");
            console.log("   🌤️  WEATHER INFORMATION  🌤️");
            console.log("========================================\n");
            console.log(`City : ${res.name}`)
            console.log(`Temperature : ${(res.main.temp - 273.15).toFixed(2)}\u00B0C`)
            console.log(`Description : ${res.weather[0].description}`)
            console.log(`Humidity : ${res.main.humidity}%`);
            console.log(`Wind Speed : ${res.wind.speed} m/s`)
            
            rl.close();
        }
        else{
            console.log("Somthing wrong plz try again")
        }
    } catch (err) {
        console.log("Error in fetching data ")
    }
}

async function location() {
    const city = await rl.question("Enter the city name : ", (cityname) => {
        return cityname;
    })
    fetchdata(city);
}
location()