
// ===== Simple Appointment Scheduler (Calendly-like) =====
(function(){
  const cal = document.getElementById('calendar');
  const slotsEl = document.getElementById('slots');
  const confirmEl = document.getElementById('confirmSlot');

  const times = ["09:00","10:00","11:00","13:30","15:00","16:30","18:00"];
  let selected = { date: null, time: null };

  function renderCalendar(monthOffset=0){
    const today = new Date();
    const first = new Date(today.getFullYear(), today.getMonth()+monthOffset, 1);
    const last = new Date(today.getFullYear(), today.getMonth()+1+monthOffset, 0);
    const startDay = first.getDay() || 7; // monday=1..7
    const days = last.getDate();

    cal.innerHTML = '';
    const title = document.createElement('div');
    title.style.display='flex'; title.style.justifyContent='space-between'; title.style.alignItems='center';
    const label = document.createElement('h3');
    label.textContent = first.toLocaleString('fr-FR', { month:'long', year:'numeric' });
    const nav = document.createElement('div');
    const prev = document.createElement('button'); prev.className='btn ghost'; prev.textContent='◀';
    const next = document.createElement('button'); next.className='btn ghost'; next.textContent='▶';
    nav.append(prev,next); title.append(label, nav); cal.appendChild(title);

    prev.addEventListener('click', ()=> renderCalendar(monthOffset-1));
    next.addEventListener('click', ()=> renderCalendar(monthOffset+1));

    const grid = document.createElement('div');
    grid.className='grid grid-4';
    grid.style.gridTemplateColumns='repeat(7,1fr)';
    const weekdays = ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];
    weekdays.forEach(w=>{
      const el = document.createElement('div'); el.style.opacity=.7; el.style.fontWeight='700'; el.textContent=w; grid.appendChild(el);
    });

    // empty cells
    for(let i=1;i<startDay;i++){
      const cell = document.createElement('div'); cell.innerHTML=''; grid.appendChild(cell);
    }

    for(let d=1; d<=days; d++){
      const date = new Date(first.getFullYear(), first.getMonth(), d);
      const cell = document.createElement('button');
      cell.className='btn dark'; cell.style.padding='10px'; cell.textContent=d;
      const isPast = date < new Date(new Date().toDateString());
      if(isPast){ cell.disabled=true; cell.style.opacity=.4; }
      cell.addEventListener('click', ()=>{
        selected.date = date.toISOString().slice(0,10);
        renderSlots();
      });
      grid.appendChild(cell);
    }

    cal.appendChild(grid);
  }

  function renderSlots(){
    slotsEl.innerHTML = '';
    if(!selected.date){ slotsEl.innerHTML = '<p>Sélectionnez d’abord une date.</p>'; return; }
    const wrap = document.createElement('div'); wrap.className='grid grid-4';
    times.forEach(t=>{
      const b = document.createElement('button'); b.className='btn'; b.textContent=t;
      b.addEventListener('click', ()=>{ selected.time=t; updateConfirm(); });
      wrap.appendChild(b);
    });
    slotsEl.appendChild(wrap);
    updateConfirm();
  }

  function updateConfirm(){
    if(selected.date && selected.time){
      confirmEl.disabled=false;
      confirmEl.textContent = `Confirmer ${selected.date} à ${selected.time}`;
    } else {
      confirmEl.disabled=true;
      confirmEl.textContent = 'Choisissez une date et une heure';
    }
  }

  if(cal){
    renderCalendar(0);
    document.getElementById('confirmSlot').addEventListener('click', ()=>{
      const entries = JSON.parse(localStorage.getItem('vixtech_slots')||'[]');
      entries.push({...selected, createdAt:new Date().toISOString()});
      localStorage.setItem('vixtech_slots', JSON.stringify(entries));
      toast('Rendez-vous réservé ✅');
      // open mailto prefilled
      const subject = encodeURIComponent('Rendez-vous Vixtech');
      const body = encodeURIComponent(`Bonjour Vixtech,\n\nJe confirme mon rendez-vous le ${selected.date} à ${selected.time}.\n\nMerci.`);
      window.location.href = `mailto:vixtech243@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
