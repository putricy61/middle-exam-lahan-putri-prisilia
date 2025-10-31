let weatherData = {
  temperature: 28,
  humidity: 55,
  windSpeed: 12
};
let tanam = false
if (weatherData.suhu < 20 || weatherData.suhu > 30 || weatherData.humidity > 50 || weatherData.windSpeed < 15 ){
  console.log("Cuaca cocok untuk bercocok tanam, sehingga tidak ada peringatan")
  tanam = true
  
}
let kondisi = tanam;
module.exports = {weatherData, kondisi}

