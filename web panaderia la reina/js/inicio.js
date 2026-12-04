/* ===== Página de inicio: banners y cotizar torta ===== */

/* --- Banners: solo se muestran los vigentes hoy y cambian solos cada 7 segundos --- */
(function(){
  if(window.__reinaCarrusel) return;           // evita que corra dos veces si el script se carga doble
  window.__reinaCarrusel=true;
  var hero=document.querySelector('.hero'), todos=[].slice.call(document.querySelectorAll('.slide')),
      caja=document.getElementById('puntos'), activos=[], actual=0, reloj=null, SEGUNDOS=7;

  function vigente(s){
    if(!REINA.vigente(s)) return false;
    var img=s.querySelector('img');            // si la foto todavía no existe, no se muestra ese banner
    if(s.getAttribute('data-roto')==='1' || (img && img.complete && img.naturalWidth===0)) return false;
    return true;
  }
  function ir(n){
    actual=(n+activos.length)%activos.length;
    todos.forEach(function(s){s.classList.remove('on')});
    activos[actual].classList.add('on');
    [].forEach.call(caja.children,function(x,i){x.classList.toggle('on',i===actual)});
  }
  function parar(){ if(reloj){clearInterval(reloj);reloj=null} }
  function arrancar(){ parar(); if(activos.length>1) reloj=setInterval(function(){ir(actual+1)},SEGUNDOS*1000) }
  function iniciar(){
    activos=todos.filter(vigente);
    // Los banners de temporada (los que tienen fechas "desde") van primero, para que se vean apenas abre la página
    activos.sort(function(x,y){return (y.hasAttribute('data-desde')?1:0)-(x.hasAttribute('data-desde')?1:0)});
    console.log('Fecha usada:',REINA.hoy,'| Banners activos:',activos.length);   // para revisar con F12 > Consola
    if(!activos.length) activos=[todos[0]];
    caja.innerHTML='';
    activos.forEach(function(_,i){var x=document.createElement('i');x.onclick=function(){ir(i);arrancar()};caja.appendChild(x)});
    var varios=activos.length>1;
    caja.style.display=varios?'flex':'none';
    document.getElementById('prev').style.display=document.getElementById('next').style.display=varios?'':'none';
    ir(0); arrancar();
  }
  todos.forEach(function(s){var img=s.querySelector('img'); if(img) img.addEventListener('error',function(){s.setAttribute('data-roto','1');iniciar()})});
  document.getElementById('prev').onclick=function(){ir(actual-1);arrancar()};
  document.getElementById('next').onclick=function(){ir(actual+1);arrancar()};
  // Se detiene cuando el cliente lo toca o pasa el mouse, para que pueda leer
  hero.addEventListener('mouseenter',parar); hero.addEventListener('mouseleave',arrancar);
  hero.addEventListener('touchstart',parar,{passive:true}); hero.addEventListener('touchend',arrancar);
  iniciar();
})();

/* --- Tarjeta "Momentos especiales": las fotos de tortas cambian solas cada 3,5 segundos --- */
document.querySelectorAll('.rota').forEach(function(caja){
  var fotos=[].slice.call(caja.querySelectorAll('img')), i=0;
  if(fotos.length<2) return;
  setInterval(function(){
    fotos[i].classList.remove('on'); i=(i+1)%fotos.length; fotos[i].classList.add('on');
  },3500);
});

/* --- Cotizar torta --- */
// Dibuja la tortica dividida en porciones (con el número en el centro)
document.querySelectorAll('.tarta').forEach(function(el){
  var n=+el.getAttribute('data-n'), s='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#F6C98A" stroke="#F08A24" stroke-width="3"/>';
  for(var i=0;i<n;i++){var a=2*Math.PI*i/n-Math.PI/2; s+='<line x1="50" y1="50" x2="'+(50+46*Math.cos(a)).toFixed(1)+'" y2="'+(50+46*Math.sin(a)).toFixed(1)+'" stroke="#fff" stroke-width="1.5"/>'}
  s+='<circle cx="50" cy="50" r="20" fill="#fff"/><text x="50" y="58.5" text-anchor="middle" font-size="24" font-weight="800" fill="#D8731A" font-family="Nunito,sans-serif">'+n+'</text></svg>';
  el.innerHTML=s;
});
// Solo si elige "Otra ocasión" aparece el campo "¿Cuál ocasión?"
var tipo=document.getElementById('tipo'), otraBox=document.getElementById('otraBox');
tipo.addEventListener('change',function(){otraBox.hidden=tipo.value!=='Otra ocasión'});
// Arma el mensaje ordenado (con el nombre del cliente) y abre WhatsApp
document.getElementById('formTorta').addEventListener('submit',function(e){
  e.preventDefault();
  var ocasion=tipo.value, otra=document.getElementById('otra').value.trim();
  if(ocasion==='Otra ocasión' && otra) ocasion+=' ('+otra+')';
  var t=document.querySelector('input[name="tam"]:checked'), f=document.getElementById('fecha').value.split('-').reverse().join('/');
  var obs=document.getElementById('obs').value.trim()||'Sin detalles por ahora';
  var msg='Hola, quiero cotizar una torta.\nNombre: '+document.getElementById('nombre').value.trim()+'\nOcasión: '+ocasion+'\nTamaño: '+t.value+' (aprox. '+t.getAttribute('data-por')+' porciones)\nFecha: '+f+'\nCómo la quiero: '+obs;
  window.open(REINA.wa(msg),'_blank');
});
