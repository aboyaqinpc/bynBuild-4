
(function(){
// طقس كربلاء من Open-Meteo
var box=document.getElementById('wx');
var URL_='https://api.open-meteo.com/v1/forecast?latitude=32.61&longitude=44.02&current=temperature_2m,weather_code,is_day';
function icon(c,day){return c===0?(day?'☀️':'🌙'):c<=2?(day?'🌤️':'☁️'):c===3?'☁️':c<=48?'🌫️':c>=95?'⛈️':(c>=71&&c<=77)||c===85||c===86?'❄️':'🌧️'}
function load(){
  fetch(URL_).then(function(r){return r.json()}).then(function(j){
    var w=j.current;box.textContent=icon(w.weather_code,w.is_day)+' '+Math.round(w.temperature_2m)+'°C';box.hidden=false;
  }).catch(function(){if(box.textContent.indexOf('°')<0){var h=new Date().getHours();box.textContent=(h>=6&&h<18?'🌤️':'🌙')+' --°C'}});
}
load();setInterval(load,30*60000);
})();
