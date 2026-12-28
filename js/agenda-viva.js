// La demo siempre muestra talleres por venir: arma las próximas fechas a partir de "agendaDemo" de cliente.json (cada 14 días).
// Va antes del kit, en la web y en /admin. Lo que el dueño cambia en el panel pisa esta lista.
(function () {
  var original = window.fetch;
  window.fetch = async function (u, o) {
    var r = await original.call(window, u, o);
    if (!/cliente\.json/.test(String((u && u.url) || u)) || !r.ok) return r;
    var c = await r.json();
    if (c.agendaDemo && !(c.eventos || []).length) {
      var ahora = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
      c.eventos = [];
      c.agendaDemo.forEach(function (n) {
        var p = n.ancla.split('-').map(Number), h = n.hora.split(':').map(Number), d = new Date(p[0], p[1] - 1, p[2], h[0], h[1]), k = 0;
        while (d.getTime() - 2 * 36e5 < ahora.getTime()) d.setDate(d.getDate() + 14);
        for (; k < 2; k++) {
          var f = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
          c.eventos.push({ id: n.tipo + '-' + f.slice(5).replace('-', ''), tipo: n.tipo, nombre: n.nombre, fecha: f, hora: n.hora, cupo: 12, precio: null, descripcion: n.descripcion, reserva: true });
          d.setDate(d.getDate() + 14);
        }
      });
    }
    return new Response(JSON.stringify(c), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
})();
