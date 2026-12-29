/* ============================================================================
   CONFIGURACIÓN: este es el único archivo que necesitas editar para poner
   tus enlaces, tus proyectos y tu imagen principal.
   - Un enlace vacío ("") sale atenuado como pendiente.
   - Con mostrarPendientes: false, los enlaces vacíos se ocultan.
   ========================================================================== */
window.CONFIG = {
  nombre: "Fábrica de Traders",                  // ← nombre o marca (logo y footer)
  github: "https://github.com/Marcosanchez80",   // ← tu perfil de GitHub

  // ← SECCIÓN «EMPEZAR»: tu enlace de referido y dónde practicar sin dinero
  markets: "https://markets.xyz/join/smartytrader",
  practica: "https://marcosanchez80.github.io/graficos/",

  // ← IMAGEN PRINCIPAL: copia tu archivo en /assets y cambia la ruta.
  //   Ideal: horizontal (16:9), con fondo negro o transparente; el negro se funde con la página.
  imagenHero: "assets/hero-toro-vs-oso.webp",
  fondoVelas: false,                             // true dibuja velas detrás (útil si tu imagen no las trae)

  mostrarPendientes: false,                      // true muestra los enlaces vacíos como pendientes

  // ← REDES SOCIALES: pega la URL completa entre las comillas
  redes: [
    { nombre: "GitHub",      url: "https://github.com/Marcosanchez80" },
    { nombre: "TradingView", url: "" },          // https://www.tradingview.com/u/TU_USUARIO/
    { nombre: "X",           url: "" },          // https://x.com/TU_USUARIO
    { nombre: "LinkedIn",    url: "" },          // https://www.linkedin.com/in/TU_USUARIO
  ],

  /* PROYECTOS: copia y pega un bloque { ... } para agregar otra tarjeta.
     tipo:    "bot" | "indicador" | "backtesting" | "plataforma"  (lo usan los filtros)
     estado:  "En línea" | "Código público" | "Open Source" | "Bot Activo" | "Indicador" | "En desarrollo"
     enlace:  dirección que abre el botón "Abrir"
     ejemplo: true muestra la marca "Ejemplo"; bórralo cuando sea un proyecto real */
  proyectos: [
    {
      titulo: "Fábrica de Traders - Semana de mercados",
      tipo: "plataforma",
      estado: "En línea",
      tecnologias: ["HTML", "JavaScript"],
      descripcion: "Calendario económico de la semana con bitácora de trading: eliges tu activo, ves los datos que pueden moverlo y anotas tu plan y tus operaciones.",
      enlace: "https://claude.ai/artifact/BACXAbGJ71atZrh4nuZNWV",
    },
    {
      titulo: "Fábrica de Traders - Gráficos",
      tipo: "plataforma",
      estado: "Open Source",
      tecnologias: ["TypeScript", "Pine Script"],
      descripcion: "Plataforma de gráficos que corre en el navegador y ejecuta Pine Script, con datos de mercado reales y series macroeconómicas.",
      enlace: "https://marcosanchez80.github.io/graficos/",
    },
    {
      titulo: "Fábrica de Traders - Biblioteca",
      tipo: "plataforma",
      estado: "Código público",
      tecnologias: ["JavaScript", "HTML", "CSS"],
      descripcion: "Biblioteca de trading con obras gratuitas en español, enlazadas siempre a la fuente que las ofrece legalmente.",
      enlace: "https://marcosanchez80.github.io/biblioteca-trader/",
    },

    /* PLANTILLA: copia este bloque fuera del comentario y rellénalo
    {
      titulo: "Fábrica de Traders - Nombre",
      tipo: "bot",
      estado: "Bot Activo",
      tecnologias: ["Python"],
      descripcion: "Qué hace la estrategia o herramienta, en una o dos frases.",
      enlace: "https://marcosanchez80.github.io/TU_REPO/",
    },
    */
  ],

  /* VIDEOS TUTORIALES: pega bloques como este dentro de tutoriales: [ ... ]
     url:     enlace de YouTube, o un archivo propio en assets/videos (MP4 o WebM).
              GitHub no acepta archivos de más de 100 MB: los largos, mejor en YouTube.
     portada: imagen de la tarjeta (opcional; con YouTube se usa la suya).
     {
       titulo: "Cómo leer el RSI",
       descripcion: "Qué se aprende en el video, en una frase.",
       duracion: "8:30",
       url: "https://www.youtube.com/watch?v=ID_DEL_VIDEO",   // o "assets/videos/mi-video.mp4"
       portada: "",
     }, */
  tutoriales: [
  ],
};
