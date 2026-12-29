/* =====================================================================
   data.js · TODO EL CONTENIDO QUE CAMBIA SEGUIDO ESTÁ ACÁ
   ---------------------------------------------------------------------
   Para sumar un video o un testimonio:
     1. Copiá un bloque { ... }, completo, con la coma del final.
     2. Pegalo PRIMERO en su lista (lo de arriba se muestra primero).
     3. Cambiá los textos, guardá y subí este archivo a GitHub.
   No hace falta tocar index.html ni sw.js.

   Cuidado con las comillas: si un texto lleva comillas dobles adentro,
   escribilas así: \"
   ===================================================================== */

const DATA = {

  /* ---------- Datos del consultorio ---------- */
  consultorio: {
    // Número de WhatsApp: código de país + 9 + área + número, solo dígitos.
    // Este es FICTICIO y no existe: reemplazalo por uno real antes de usarlo.
    whatsapp: "5491100000000",
    mensaje: "¡Hola! Quiero sacar un turno en Sonrisa Viva.",

    direccion: "Av. de los Jacarandás 1234, piso 2, Buenos Aires",
    telefono: "(011) 0000-0000",
    email: "hola@sonrisaviva.example",

    horarios: [
      { dias: "Lunes a viernes", horas: "9 a 19 h" },
      { dias: "Sábados",         horas: "9 a 13 h" },
      { dias: "WhatsApp",        horas: "Las 24 horas" },
    ],

    // Borrá la línea de la red que el consultorio no use.
    redes: [
      { nombre: "Instagram", url: "https://www.instagram.com/" },
      { nombre: "Facebook",  url: "https://www.facebook.com/" },
      { nombre: "YouTube",   url: "https://www.youtube.com/" },
    ],
  },

  /* ---------- Servicios ----------
     titulo · descripcion (una o dos oraciones) · imagen (URL o archivo,
     por ejemplo "img/ortodoncia.jpg") · alt (qué se ve en la foto)      */
  servicios: [
    {
      titulo: "Ortodoncia",
      descripcion: "Brackets o alineadores transparentes para ordenar tu sonrisa, a cualquier edad.",
      imagen: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=70",
      alt: "Persona colocándose un alineador transparente",
    },
    {
      titulo: "Implantes",
      descripcion: "Recuperá una pieza perdida y volvé a masticar con seguridad.",
      imagen: "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?auto=format&fit=crop&w=900&q=70",
      alt: "Modelo de un implante dental",
    },
    {
      titulo: "Estética y blanqueamiento",
      descripcion: "Aclaramos el tono y corregimos detalles con un resultado natural.",
      imagen: "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?auto=format&fit=crop&w=900&q=70",
      alt: "Primer plano de una sonrisa blanca",
    },
    {
      titulo: "Odontopediatría",
      descripcion: "Primeras visitas con juego y paciencia, para que vuelvan sin miedo.",
      imagen: "https://images.unsplash.com/photo-1758205307836-0829c799890b?auto=format&fit=crop&w=900&q=70",
      alt: "Odontólogo revisando los dientes de un nene",
    },
    {
      titulo: "Limpieza y prevención",
      descripcion: "Controles y limpiezas periódicas para resolver a tiempo lo que todavía es chico.",
      imagen: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=70",
      alt: "Control dental con espejo",
    },
  ],

  /* ---------- Videos ----------
     url: pegá el enlace tal cual lo copiás de YouTube (también Shorts) o
          de Vimeo. También sirve un archivo propio, como "videos/caso.mp4".
     miniatura: opcional. Si la dejás en "" y el video es de YouTube, se usa
          la portada de YouTube.
     Los tres de muestra abren cortos libres de la Fundación Blender: son
     solo para probar el reproductor.                                      */
  videos: [
    {
      titulo: "Volver a reírse a carcajadas",
      descripcion: "Un tratamiento de ortodoncia contado de principio a fin.",
      url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      miniatura: "https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?auto=format&fit=crop&w=800&q=70",
    },
    {
      titulo: "La primera visita de Benja",
      descripcion: "Cómo preparamos a los más chicos para su primer control.",
      url: "https://www.youtube.com/watch?v=eRsGyueVLvQ",
      miniatura: "https://images.unsplash.com/photo-1653508310895-62141575a3a9?auto=format&fit=crop&w=800&q=70",
    },
    {
      titulo: "Un implante, paso a paso",
      descripcion: "Qué pasa en cada etapa y cuánto tiempo lleva.",
      url: "https://www.youtube.com/watch?v=R6MlUcmOul8",
      miniatura: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=70",
    },
  ],

  /* ---------- Testimonios ----------
     estrellas: número del 1 al 5.
     Los de muestra son inventados: reemplazalos por reseñas reales, con
     permiso del paciente, y poné testimoniosDeEjemplo en false.           */
  testimoniosDeEjemplo: true,
  testimonios: [
    {
      nombre: "Mariana G.",
      tratamiento: "Ortodoncia",
      texto: "Me explicaron cada paso antes de empezar. A los 38 pensé que ya era tarde y hoy me río sin taparme la boca.",
      estrellas: 5,
    },
    {
      nombre: "Julián R.",
      tratamiento: "Implantes",
      texto: "Llegué con mucho miedo por una mala experiencia anterior. Fueron con calma y no sentí dolor.",
      estrellas: 5,
    },
    {
      nombre: "Carolina P.",
      tratamiento: "Odontopediatría",
      texto: "Mi hija de cinco años ahora pregunta cuándo volvemos. Saqué el turno por WhatsApp un domingo a la noche.",
      estrellas: 5,
    },
    {
      nombre: "Ernesto V.",
      tratamiento: "Limpieza y prevención",
      texto: "Puntuales y claros con los costos. Me avisaron el día anterior y en media hora estaba listo.",
      estrellas: 4,
    },
    {
      nombre: "Sofía L.",
      tratamiento: "Estética y blanqueamiento",
      texto: "Quería algo natural y eso fue lo que hicieron. Nadie nota qué cambió, pero todos me dicen que estoy distinta.",
      estrellas: 5,
    },
    {
      nombre: "Raúl M.",
      tratamiento: "Implantes",
      texto: "Volví a comer una manzana a mordiscones. Parece una pavada, pero para mí fue enorme.",
      estrellas: 5,
    },
  ],
};
