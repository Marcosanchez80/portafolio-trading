/** Colores y tipografías del sitio: cámbialos aquí y ejecuta `npm run css` */
module.exports = {
  content: ['./index.html', './js/*.js'],
  theme: { extend: {
    colors: { carbon: '#0B0E11', panel: '#12171C', alza: '#00C805', baja: '#FF3B30', oro: '#D9AE55', tinta: '#F2F4F3', gris: '#A3ADB3' },
    fontFamily: { titulo: ['"Chakra Petch"', 'system-ui', 'sans-serif'], texto: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'] },
    maxWidth: { sitio: '1240px' },
  } },
};
