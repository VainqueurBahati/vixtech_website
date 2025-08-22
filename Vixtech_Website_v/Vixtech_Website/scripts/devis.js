
// // ===== Quote/Devis Calculator =====
// (function(){
//   const form = document.getElementById('devisForm');
//   const out = document.getElementById('devisOut');

//   const PRICES = {
//     page: 80,               // base per page
//     ecommerce: 180,         // add-on for e-commerce
//     design: 120,            // brand/branding pack
//     seo: 90,                // on-page SEO
//     maintenance: 40,        // per month
//   };

//   function compute(data){
//     let total = data.pages * PRICES.page;
//     if(data.ecommerce) total += PRICES.ecommerce;
//     if(data.design) total += PRICES.design;
//     if(data.seo) total += PRICES.seo;
//     // Maintenance is monthly and optional - show separately
//     const monthly = data.maintenance ? PRICES.maintenance : 0;
//     return { total, monthly };
//   }

//   if(form){
//     form.addEventListener('input', ()=>{
//       const data = {
//         pages: Number(form.pages.value || 0),
//         ecommerce: form.ecommerce.checked,
//         design: form.design.checked,
//         seo: form.seo.checked,
//         maintenance: form.maintenance.checked,
//       };
//       const { total, monthly } = compute(data);
//       out.innerHTML = `<b>${total.toFixed(2)} $</b>${monthly?` + <span class="badge">${monthly} $/mois</span>`:''}`;
//     });
//     form.dispatchEvent(new Event('input'));
//   }

//   // Export quote as JSON
//   const exportBtn = document.getElementById('exportDevis');
//   if(exportBtn){
//     exportBtn.addEventListener('click', ()=>{
//       const data = {
//         pages: Number(form.pages.value || 0),
//         ecommerce: form.ecommerce.checked,
//         design: form.design.checked,
//         seo: form.seo.checked,
//         maintenance: form.maintenance.checked,
//         estimate: document.getElementById('devisOut').textContent.trim(),
//         date: new Date().toISOString()
//       };
//       const blob = new Blob([JSON.stringify(data,null,2)], {type:'application/json'});
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement('a');
//       a.href = url; a.download = 'devis_vixtech.json';
//       document.body.appendChild(a); a.click(); a.remove();
//       URL.revokeObjectURL(url);
//     });
//   }
// })();
