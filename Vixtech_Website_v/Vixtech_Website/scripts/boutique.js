
// ===== Boutique: listing, search, cart (localStorage) =====
(async function(){
  const list = document.getElementById('productList');
  const q = document.getElementById('search');
  const cartBadge = document.getElementById('cartCount');

  let products = [];
  let cart = JSON.parse(localStorage.getItem('vixtech_cart')||'[]');
  function saveCart(){ localStorage.setItem('vixtech_cart', JSON.stringify(cart)); updateBadge(); }
  function updateBadge(){ if(cartBadge) cartBadge.textContent = cart.length; }
  updateBadge();

  async function load(){
    const res = await fetch('data/products.json');
    products = await res.json();
    render(products);
  }

  function render(items){
    if(!list) return;
    list.innerHTML = '';
    items.forEach(p=>{
      const card = document.createElement('div');
      card.className = 'card product';
      card.innerHTML = `
        <img src="${p.img}" alt="${p.title}">
        <div class="title">${p.title}</div>
        <div><span class="badge">${p.tag}</span></div>
        <div>${p.price.toFixed(2)} $ • ⭐ ${p.rating}</div>
        <button class="btn" data-id="${p.id}">Ajouter au panier</button>
      `;
      list.appendChild(card);
    });
    list.querySelectorAll('button[data-id]').forEach(b=>{
      b.addEventListener('click', ()=>{
        const id = b.getAttribute('data-id');
        const item = products.find(x=>x.id===id);
        cart.push({...item, qty:1});
        toast('Ajouté au panier 🛒');
        saveCart();
      });
    });
  }

  if(q){
    q.addEventListener('input', ()=>{
      const term = q.value.toLowerCase();
      const filtered = products.filter(p=> p.title.toLowerCase().includes(term) || p.tag.toLowerCase().includes(term));
      render(filtered);
    });
  }

  load();
})();
