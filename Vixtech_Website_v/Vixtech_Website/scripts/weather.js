
// ===== Weather Demo using Open-Meteo (no API key) =====
(async function(){
  const box = document.getElementById('weatherBox');
  if(!box) return;

  function show(msg){ box.innerHTML = msg; }

  try{
    // Try geolocation (fallback: Bukavu, DRC)
    let lat = -2.5136, lon = 28.8600; // Bukavu default
    if(navigator.geolocation){
      await new Promise(resolve => {
        navigator.geolocation.getCurrentPosition(
          pos => { lat = pos.coords.latitude; lon = pos.coords.longitude; resolve(); },
          () => resolve(),
          {timeout:2500}
        );
      });
    }
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code`;
    const res = await fetch(url);
    const data = await res.json();
    const t = data.current?.temperature_2m;
    const h = data.current?.relative_humidity_2m;
    show(`<b>Météo</b> : ${t}°C • Humidité ${h}%`);
  }catch(e){
    show('Météo indisponible pour le moment.');
  }
})();
