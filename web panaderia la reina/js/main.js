/* ===== Datos y funciones compartidas por todas las páginas ===== */
var REINA={
  whatsapp:'573142334028',   // WhatsApp general de La Reina
  ventas:'573145183075'      // WhatsApp de ventas corporativas (Derly)
};   // WhatsApp de La Reina (57 = Colombia). Los enlaces del HTML también lo llevan.
(function(){
  var d=new Date(), p2=function(n){return ('0'+n).slice(-2)};
  // Fecha de hoy (año-mes-día). Para probar otra fecha: index.html?fecha=2026-12-24
  REINA.hoy=new URLSearchParams(location.search).get('fecha')||(d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()));
  // ¿Este elemento está vigente hoy? (usa data-desde y data-hasta)
  REINA.vigente=function(el){
    var desde=el.getAttribute('data-desde'), hasta=el.getAttribute('data-hasta');
    if(desde && REINA.hoy<desde) return false;
    if(hasta && REINA.hoy>hasta) return false;
    return true;
  };
  // Arma un enlace de WhatsApp con el mensaje ya escrito
  REINA.wa=function(texto){return 'https://wa.me/'+REINA.whatsapp+'?text='+encodeURIComponent(texto)};
  REINA.waVentas=function(texto){return 'https://wa.me/'+REINA.ventas+'?text='+encodeURIComponent(texto)};
  // Los enlaces con data-ventas abren el WhatsApp de ventas corporativas con ese mensaje
  document.querySelectorAll('[data-ventas]').forEach(function(a){a.href=REINA.waVentas(a.getAttribute('data-ventas'))});

  // Menú del celular
  var btn=document.getElementById('btnMenu'), menu=document.getElementById('menu');
  if(btn&&menu){
    btn.onclick=function(){menu.classList.toggle('open')};
    menu.querySelectorAll('a').forEach(function(a){a.onclick=function(){menu.classList.remove('open')}});
  }
  // Tarjetas con fechas (por ejemplo los kits navideños) se ocultan cuando se vencen
  document.querySelectorAll('.serv-card').forEach(function(c){c.hidden=!REINA.vigente(c)});
})();
