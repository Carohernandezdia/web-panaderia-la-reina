/* ===== Ventas corporativas: muestra el tema elegido y arma el WhatsApp ===== */
(function(){
  var TEMAS={
    general:{titulo:'Ventas corporativas',texto:'Refrigerios, coffee break, kits y pedidos para tu empresa. Cuéntanos qué necesitas y te cotizamos por WhatsApp.',img:'tarjeta-refrigerios.jpg'},
    refrigerios:{titulo:'Refrigerios corporativos',texto:'Para reuniones, capacitaciones y jornadas de trabajo. Cuéntanos qué necesitas y te armamos la cotización.',img:'tarjeta-refrigerios.jpg'},
    coffee:{titulo:'Estación de tinto y aromáticas',texto:'Lo que en las empresas llaman “coffee break”: bebidas calientes con algo para acompañar. Cuéntanos para cuántas personas.',img:'desayuno.jpg'},
    kits:{titulo:'Kits navideños (anchetas)',texto:'Cajas de regalo con pan y dulces para sorprender a tus empleados y clientes. Una ancheta es una caja de regalo con varios productos.',img:'banner-navidad.jpg'},
    eventos:{titulo:'Pedidos para eventos',texto:'Eventos corporativos y familiares: tú nos dices qué necesitas y nosotros preparamos el pedido. No atendemos en el lugar del evento.',img:'tarjeta-eventos.jpg'}
  };
  var t=new URLSearchParams(location.search).get('tema'), x=TEMAS[t]||TEMAS.general;
  document.getElementById('tema-titulo').textContent=x.titulo;
  document.getElementById('tema-texto').textContent=x.texto;
  var img=document.getElementById('tema-img'); img.src='../assets/img/'+x.img; img.alt=x.titulo;
  document.title=x.titulo+' | Panadería La Reina, Zaragoza';
  // El mensaje de WhatsApp ya lleva el tema que eligió el cliente
  var msg='Hola, quiero cotizar: '+x.titulo+' (ventas corporativas).\nEmpresa:\nCantidad aproximada:\nFecha:';
  document.querySelectorAll('.js-cotizar').forEach(function(a){a.href=REINA.waVentas(msg)});
})();