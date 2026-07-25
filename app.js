const waypoints = [
  {n:1, name:'Taronga Zoo Wharf', c:[-33.845752,151.23978], note:'11:00 集合'},
  {n:2, name:'Bradleys Head Amphitheatre', c:[-33.8535,151.2465], note:'约 11:35'},
  {n:3, name:'Chowder Bay / Clifton Gardens', c:[-33.8397,151.2547], note:'约 12:45 午餐'},
  {n:4, name:'Sergeants’ Mess / Bungaree入口', c:[-33.8380,151.2568], note:'找上山楼梯'},
  {n:5, name:'Georges Head Lookout', c:[-33.8366013,151.2588806], note:'14:30 决策点'},
  {n:6, name:'Middle Head – Gubbuh Gubbuh', c:[-33.82604,151.26335], note:'炮台群'},
  {n:7, name:'Balmoral Beach', c:[-33.8246,151.2512], note:'目标 16:35'}
];

if (window.L) {
  const map = L.map('map', { zoomControl:true, scrollWheelZoom:false }).setView([-33.839,151.252], 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:19, attribution:'&copy; OpenStreetMap contributors' }).addTo(map);
  const line = L.polyline(waypoints.map(x=>x.c), {color:'#61e6d0', weight:4, opacity:.9, dashArray:'8 10', lineCap:'round'}).addTo(map);
  waypoints.forEach(p => {
    const icon = L.divIcon({className:'', html:`<div class="number-icon">${p.n}</div>`, iconSize:[28,28], iconAnchor:[14,14]});
    L.marker(p.c,{icon}).addTo(map).bindPopup(`<b>${p.n}. ${p.name}</b><br><span style="color:#a9c3cf">${p.note}</span>`);
  });
  map.fitBounds(line.getBounds(), {padding:[32,32]});
} else {
  document.getElementById('map').innerHTML = '<div style="padding:24px;color:#a9c3cf">地图暂时无法载入，请使用下方 Google Maps 按钮。</div>';
}

async function sharePage() {
  const data = { title: document.title, text: '明天的 Taronga → Middle Head → Balmoral 徒步路线，天气和逐段导航都在这里：', url: location.href };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(location.href);
      showToast('链接已复制');
    }
  } catch (err) {
    if (err && err.name !== 'AbortError') {
      try { await navigator.clipboard.writeText(location.href); showToast('链接已复制'); } catch (_) { showToast('长按地址栏复制链接'); }
    }
  }
}
function showToast(text) {
  const t=document.getElementById('toast'); t.textContent=text; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),1800);
}
document.getElementById('shareTop').addEventListener('click',sharePage);
document.getElementById('shareBottom').addEventListener('click',sharePage);
