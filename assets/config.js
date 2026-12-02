/* =========================================================
   BIZKO — PANEL DE EDICIÓN  ✏️
   Cambia aquí los datos de tu negocio. Es el ÚNICO lugar
   que necesitas tocar para contacto, dominio y precios.
   (Guía paso a paso en COMO-EDITAR.md)
   ========================================================= */
window.BIZKO_CONFIG = {

  /* ---- Contacto (se usa en botones de WhatsApp, correo y formulario) ---- */
  whatsapp: "573116521878",            // solo dígitos, con código de país, sin +
  email: "holabizkoapp@outlook.com",   // correo de contacto
  domain: "plataformabizko.online",    // tu dominio (sin https://)

  /* ---- Mensajes por defecto ---- */
  waText: "Hola bizko 👋 Quiero empezar con mi negocio.",
  mailSubject: "Quiero conocer bizko",
  mailBody: "Hola, me interesa bizko para mi negocio.",

  /* ---- Precios (US$/mes). 'm' = mensual · 'y' = anual (equivalente/mes) ---- */
  /* Al cambiar un precio aquí, se actualiza en las tarjetas Y en la tabla
     de comparación automáticamente. */
  plans: {
    basico:  { m: 5,  y: 4  },
    negocio: { m: 9,  y: 7  },
    pro:     { m: 20, y: 16 }
  }
};
