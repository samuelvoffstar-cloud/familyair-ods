(function () {
var TIPOS = {
SERV: ['Servicios', '#0a6cff', '#e8f1ff', 'M4 7h16M4 12h10M4 17h7'],
COT: ['Cotizaciones', '#c2410c', '#fff1e6', 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5'],
FACT: ['Facturas y pagos', '#0e7553', '#e7f8f0', 'M12 3v18M16 7.5c0-1.7-1.8-2.5-4-2.5s-4 1-4 3 2 2.6 4 3 4 1.2 4 3.2-1.8 2.8-4 2.8-4-.9-4-2.7'],
MSG: ['Mensajes', '#0b8a7a', '#e3f7f4', 'M4 5h16v11H9l-5 4z'],
LLAM: ['Llamadas', '#6d3fd6', '#f0ebfd', 'M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z'],
NOTA: ['Notas', '#9a6700', '#fff6db', 'M5 4h14v12l-4 4H5zM15 20v-4h4M8 9h8M8 13h5']
};
var ORDEN = ['SERV', 'COT', 'FACT', 'MSG', 'LLAM', 'NOTA'];
var st = document.createElement('style');
st.textContent =
'.ln-cab{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}.ln-cab h2{margin:0;flex:1;min-width:160px}.ln-cab .acc{display:flex;gap:8px;flex-wrap:wrap}' +
'.ln-fil{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}.ln-fil button{background:#fff;border:1px solid #dfe6ee;color:#3d4a59;border-radius:99px;padding:5px 12px;font-size:12px;font-weight:800;box-shadow:none}' +
'.ln-fil button i{font-style:normal;color:#8593a3;margin-left:5px}.ln-fil button.on{background:#0a6cff;border-color:#0a6cff;color:#fff}.ln-fil button.on i{color:#d7e7ff}' +
'.ln-l{list-style:none;margin:0;padding:0;position:relative}.ln-l:before{content:"";position:absolute;left:15px;top:6px;bottom:6px;width:2px;background:#e8edf3;border-radius:2px}' +
'.ln-e{display:flex;gap:12px;padding:0 0 14px;position:relative}.ln-ic{flex:0 0 32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--f);color:var(--c);position:relative;box-shadow:0 0 0 4px #fff}' +
'.ln-ic svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
'.ln-b{flex:1;min-width:0;padding-top:4px}.ln-t{font-weight:800;font-size:14px;color:#1d2733;display:flex;gap:8px;flex-wrap:wrap;align-items:baseline}.ln-t .v{margin-left:auto;font-weight:900;color:#1d2733;white-space:nowrap}' +
'.ln-d{font-size:13px;color:#3d4a59;margin-top:2px;white-space:pre-line;overflow-wrap:anywhere}.ln-m{font-size:12px;color:#6b7785;margin-top:3px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}' +
'.ln-m a,.ln-m button.link{font-size:12px;font-weight:800}.ln-cor{background:#f1f4f8;color:#5f6b79;border-radius:99px;padding:1px 8px;font-size:11px;font-weight:800}' +
'.ln-dia{font-size:11px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#8593a3;margin:2px 0 10px 44px}' +
'.ln-vacio{color:#6b7785;font-size:13px;padding:6px 0 4px}.ln-mas{margin:2px 0 0 44px}' +
'.ln-f2{display:grid;grid-template-columns:minmax(0,1fr) 120px;gap:0 12px}@media(max-width:640px){.ln-t .v{margin-left:0}.ln-f2{grid-template-columns:1fr}}';
document.head.appendChild(st);

var icono = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + TIPOS[k][3] + '"/></svg>'; };
var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function nombreDia(d, hoy) {
if (d === hoy) return 'Hoy';
var a = new Date(hoy + 'T12:00:00Z'), b = new Date(d + 'T12:00:00Z'), n = Math.round((a - b) / 864e5);
if (n === 1) return 'Ayer';
var t = DIAS[b.getUTCDay()] + ' ' + b.getUTCDate() + ' de ' + MESES[b.getUTCMonth()];
return d.slice(0, 4) !== hoy.slice(0, 4) ? t + ' de ' + d.slice(0, 4) : t;
}

function pintar(cont, tipo, id) {
var L = { filtro: '', ver: 12, datos: null };
cont.innerHTML = '<div class="ln-cab"><h2>Línea de tiempo</h2></div><p class="gris">Trayendo lo que ha pasado con este ' + (tipo === 'prospecto' ? 'prospecto' : 'cliente') + '…</p>';
var dibujar = function () {
if (!cont.isConnected) return;
var r = L.datos, items = r.items || [];
var n = {}; items.forEach(function (e) { n[e.k] = (n[e.k] || 0) + 1; });
var lista = L.filtro ? items.filter(function (e) { return e.k === L.filtro; }) : items;
var vis = lista.slice(0, L.ver), dia = '';
cont.innerHTML = '<div class="ln-cab"><h2>Línea de tiempo</h2><div class="acc"><button class="sec" data-ln="NOTA">' + ICON.mas + ' Nota</button><button class="sec" data-ln="LLAMADA">Registrar llamada</button></div></div>' +
'<div class="ln-fil" role="tablist"><button class="' + (L.filtro ? '' : 'on') + '" data-f="">Todo<i>' + items.length + '</i></button>' +
ORDEN.filter(function (k) { return n[k]; }).map(function (k) { return '<button class="' + (L.filtro === k ? 'on' : '') + '" data-f="' + k + '">' + TIPOS[k][0] + '<i>' + n[k] + '</i></button>'; }).join('') + '</div>' +
(vis.length ? '<ul class="ln-l">' + vis.map(function (e) {
var d = String(e.f).slice(0, 10), cab = '';
if (d !== dia) { dia = d; cab = '<li class="ln-dia">' + esc(nombreDia(d, r.hoy)) + '</li>'; }
var T = TIPOS[e.k] || TIPOS.NOTA, hora = String(e.f).slice(11, 16);
return cab + '<li class="ln-e" style="--c:' + T[1] + ';--f:' + T[2] + '"><span class="ln-ic">' + icono(e.k) + '</span><div class="ln-b">' +
'<div class="ln-t">' + esc(e.t) + (e.v != null && e.v !== '' && e.v > 0 ? '<span class="v">' + esc(pesos(e.v)) + '</span>' : '') + '</div>' +
(e.d ? '<div class="ln-d">' + esc(e.d) + '</div>' : '') +
'<div class="ln-m">' + (hora && hora !== '00:00' ? '<span>' + esc(Number(hora.slice(0, 2)) + ':' + hora.slice(3)) + '</span>' : '') + (e.u ? '<span>' + esc(e.u) + '</span>' : '') +
(e.ods && tipo === 'cliente' ? '<a href="#orden/' + encodeURIComponent(e.ods) + '">Ver ' + esc(e.ods) + '</a>' : '') +
(e.corregido ? '<span class="ln-cor" title="Corregida ' + esc(e.corregido) + '">Corregida</span>' : '') +
(e.manual ? '<button class="link" data-cor="' + esc(e.id) + '">Corregir</button>' : '') + '</div></div></li>';
}).join('') + '</ul>' + (lista.length > L.ver ? '<div class="ln-mas"><button class="sec" id="lnMas">Ver más (' + (lista.length - L.ver) + ')</button></div>' : '')
: '<p class="ln-vacio">' + (items.length ? 'Nada de este tipo todavía.' : 'Todavía no hay movimientos registrados en la app con este ' + (tipo === 'prospecto' ? 'prospecto' : 'cliente') + '.') + '</p>');
cont.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { L.filtro = b.getAttribute('data-f'); L.ver = 12; dibujar(); }; });
cont.querySelectorAll('[data-ln]').forEach(function (b) { b.onclick = function () { escribir(b.getAttribute('data-ln')); }; });
cont.querySelectorAll('[data-cor]').forEach(function (b) { b.onclick = function () { var x = items.filter(function (e) { return e.id === b.getAttribute('data-cor'); })[0]; if (x) escribir(x.k === 'LLAM' ? 'LLAMADA' : 'NOTA', x); }; });
var mas = cont.querySelector('#lnMas'); if (mas) mas.onclick = function () { L.ver += 20; dibujar(); };
};
var escribir = function (que, x) {
var llamada = que === 'LLAMADA';
var m = modal((x ? 'Corregir ' : '') + (llamada ? (x ? 'llamada' : 'Registrar llamada') : (x ? 'nota' : 'Nota')),
(llamada ? '<div class="ln-f2"><div><label for="lnQ">Con quién habló</label><input id="lnQ" maxlength="80" placeholder="Ej.: Marta, administradora" value="' + esc(x ? x.conQuien || '' : '') + '"></div>' +
'<div><label for="lnDu">Minutos</label><input id="lnDu" inputmode="numeric" maxlength="3" placeholder="5" value="' + esc(x ? x.duracion || '' : '') + '"></div></div>' : '') +
(x ? '' : '<label for="lnFe">Fecha</label><input type="date" id="lnFe" value="' + hoyISO(0) + '" max="' + hoyISO(0) + '">') +
'<label for="lnT">' + (llamada ? 'Qué se habló o se acordó' : 'Nota') + '</label><textarea id="lnT" rows="4" maxlength="1000" placeholder="' + (llamada ? 'Ej.: Confirma el mantenimiento del sábado a las 8 a. m.' : 'Ej.: Prefiere los servicios los sábados en la mañana') + '">' + esc(x ? x.d : '') + '</textarea>' +
(x ? '<p class="gris">La versión anterior queda guardada en el registro.</p>' : '') +
'<div class="acciones"><button id="lnOk">Guardar</button></div>', 520);
var q = function (s) { return m.querySelector(s); };
q('#lnT').focus();
q('#lnOk').onclick = function () {
var b = this, t = q('#lnT').value.trim();
if (!t) return marcarError(q('#lnT'), llamada ? 'Escriba qué se habló o se acordó.' : 'Escriba la nota.');
b.disabled = true;
api('adminLineaNota', tipo, id, { tipo: que, texto: t, conQuien: q('#lnQ') ? q('#lnQ').value : '', duracion: q('#lnDu') ? q('#lnDu').value : '', fecha: q('#lnFe') ? q('#lnFe').value : '', idNota: x ? x.id : '' })
.then(function (r) { m.remove(); aviso(x ? 'Corrección guardada.' : llamada ? 'Llamada registrada.' : 'Nota guardada.', 2000, 'ok'); L.datos = r; dibujar(); })
.catch(function (e) { b.disabled = false; aviso(e.message, 4000, 'error'); });
};
};
return api('adminLinea', tipo, id).then(function (r) { L.datos = r; dibujar(); })
.catch(function (e) { if (cont.isConnected) cont.innerHTML = '<div class="ln-cab"><h2>Línea de tiempo</h2></div><p class="error">' + esc(e.message) + '</p>'; });
}

window.MOD_linea = { pintar: pintar };
})();
