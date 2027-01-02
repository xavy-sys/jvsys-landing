/*
ARCHIVO: api/ubicacion.js
VERSIÓN: v1.0.0
Devuelve la localidad aproximada del visitante para el banner de la portada.
La calcula Vercel a partir de la conexión; aquí no se guarda ni se envía a nadie.
*/
module.exports = function (req, res) {
  function leer(nombre) {
    try { return decodeURIComponent(req.headers[nombre] || ''); } catch (e) { return ''; }
  }
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ ciudad: leer('x-vercel-ip-city'), pais: leer('x-vercel-ip-country') }));
};
