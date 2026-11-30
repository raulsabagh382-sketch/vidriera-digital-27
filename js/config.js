/* =========================================================
   CONFIGURACIÓN — Vidriera Digital
   Acá se cambian el número, las redes, el dominio y los
   mensajes precargados de WhatsApp. Todo el sitio lee de acá.
   ========================================================= */
window.VD_CONFIG = {
  // Número de WhatsApp en formato internacional, sin "+", espacios ni guiones.
  whatsapp: '5493854492121',
  whatsappVisible: '+54 9 385 449-2121',

  instagramUrl: 'https://instagram.com/vidriera.digital26',
  instagramUsuario: '@vidriera.digital26',

  email: 'vidrieradigital27@gmail.com',

  // Dominio del sitio. Si pasás a dominio propio, cambialo acá
  // y también en los HTML (ver README, sección "Dominio propio").
  siteUrl: 'https://vidriera-digital-27.vercel.app',

  // Mensajes precargados de WhatsApp
  mensajes: {
    general: 'Hola Raúl, vi tu web y quiero consultar por una página para mi negocio.',
    servicio: function (servicio) {
      return 'Hola Raúl, quiero consultar por ' + servicio + '.';
    },
    proyecto: function (proyecto) {
      return 'Hola Raúl, vi el trabajo de ' + proyecto + ' y quiero algo parecido.';
    },
    // Sección "Para estudiantes": "una presentación" o "un video"
    estudiante: function (trabajo) {
      return 'Hola Raúl, soy estudiante y quiero consultar por ' + trabajo + '.';
    }
  }
};

/* Arma un link de WhatsApp con el mensaje codificado. */
window.VD_CONFIG.linkWhatsApp = function (texto) {
  var base = 'https://wa.me/' + window.VD_CONFIG.whatsapp;
  return texto ? base + '?text=' + encodeURIComponent(texto) : base;
};
