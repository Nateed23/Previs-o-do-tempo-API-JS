document.getElementById("search").addEventListener('submit',  async(event)=>{

    event.preventDefault()

const cityName = document.getElementById("city_name").value


if(!cityName){
  document.getElementById("climate").classList.remove('show')
   showAlert("escreva algo")
  return
    
}
const ApiKey = '8a60b2de14f7a17c7a11706b2cfcd87c'

const ApiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(cityName)}&appid=${ApiKey}&units=metric&lang=pt_br`;

const results = await fetch(ApiUrl)
const json = await results.json()
console.log(json)

if(json.cod === 200){
  showInfo({
 
    city: json.name,
    country: json.sys.country,
    temp: json.main.temp,
    tempMax: json.main.temp_max,
    tempMin: json.main.temp_min,
    description: json.weather[0].description,
    tempicon: json.weather[0].icon,
    windSpeed: json.wind.speed,
    humidity: json.main.humidity,
  })
   
}else{
  document.getElementById("climate").classList.remove('show')
  showAlert(`Não foi possivel localizar a região...
  
  <img src ='imagens/erro.svg'/>
  `)
}

})

function showAlert (msg){
    document.getElementById("alert").innerHTML = msg
}

function showInfo(json){
showAlert("")

document.getElementById("climate").classList.add('show')
document.getElementById('title').innerHTML = `${json.city}, ${json.country}` 
document.getElementById('temp_value').innerHTML = `${json.temp.toFixed(1)} <sup>c</sup>` 
document.getElementById('temp_description').innerHTML = `${json.description}` 

document.getElementById('temp_img').setAttribute('src', `https://openweathermap.org/img/wn/${json.tempicon}@2x.png`)


document.getElementById('temp_max').innerHTML = `${json.tempMax.toFixed(1).toString().replace('.', ',')} <sup>C°</sup>`;
document.getElementById('temp_min').innerHTML = `${json.tempMin.toFixed(1).toString().replace('.', ',')} <sup>C°</sup>`;
document.getElementById('humidity').innerHTML = `${json.humidity}%`;
document.getElementById('wind').innerHTML = `${json.windSpeed.toFixed(1)}km/h`;
}
