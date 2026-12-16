(function () {
var TIPOS = {
SERV: ['Servicios', '#0e9f6e', '#e3f6ee', 'M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z', 'Servicio'],
COT: ['Cotizaciones', '#e8871e', '#fff1e3', 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5', 'Cotización'],
FACT: ['Facturas y pagos', '#0a6cff', '#e6f0ff', 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3', 'Factura'],
MSG: ['Mensajes', '#16a34a', '#e4f7ea', 'M12 4a8 7 0 0 0-6.6 10.9L4 20l5.3-1.6A8 7 0 1 0 12 4z', 'Mensaje'],
LLAM: ['Llamadas', '#7c3aed', '#f1eafe', 'M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z', 'Llamada'],
NOTA: ['Notas', '#5f6b79', '#eef1f5', 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', 'Nota']
};
var ORDEN = ['SERV', 'COT', 'FACT', 'MSG', 'LLAM', 'NOTA'];
var st = document.createElement('style');
st.textContent =
'.ln-cab{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}.ln-cab h2{margin:0;flex:1;min-width:160px;font-size:17px;font-weight:800}.ln-cab .acc{display:flex;gap:10px;flex-wrap:wrap}' +
'.ln-cab .acc button{background:#fff;border:1px solid #dbe4ef;color:#0a5fd8;font-weight:800;box-shadow:none;border-radius:12px;padding:9px 16px}' +
'.ln-fil{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}.ln-fil button{background:#f1f5fa;border:1px solid #e1e8f1;color:#33475b;border-radius:99px;padding:7px 15px;font-size:13.5px;font-weight:800;box-shadow:none}' +
'.ln-fil button i{font-style:normal;margin-left:6px}.ln-fil button.on{background:linear-gradient(135deg,#1fb6ff,#0a6cff 55%,#0047e0);border-color:transparent;color:#fff;box-shadow:0 8px 18px -10px rgba(0,71,224,.8)}' +
'.ln-l{list-style:none;margin:0;padding:0;position:relative}.ln-l:before{content:"";position:absolute;left:16px;top:10px;bottom:10px;width:2px;background:#e3e9f1;border-radius:2px}' +
'.ln-e{display:flex;gap:12px;padding:0 0 18px;position:relative}.ln-ic{flex:0 0 34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;border:2px solid var(--c);color:var(--c);position:relative;box-shadow:0 0 0 4px #fff}' +
'.ln-ic svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}' +
'.ln-b{flex:1;min-width:0;padding-top:5px}.ln-t{font-weight:800;font-size:15px;color:#0f1d2e;display:flex;gap:8px;flex-wrap:wrap;align-items:center}' +
'.ln-tag{background:var(--f);color:var(--c);border-radius:99px;padding:2px 9px;font-size:11.5px;font-weight:800}.ln-t .v{font-weight:900;color:#0f1d2e;white-space:nowrap}' +
'.ln-tt{color:inherit;text-decoration:none}.ln-tt:hover{color:#0a5fd8;text-decoration:underline}' +
'.ln-t .fe{margin-left:auto;font-size:12.5px;font-weight:600;color:#8593a3;white-space:nowrap}' +
'.ln-d{font-size:13.5px;color:#4a5767;margin-top:4px;white-space:pre-line;overflow-wrap:anywhere}.ln-m{font-size:12px;color:#8593a3;margin-top:4px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}' +
'.ln-m a,.ln-m button.link{font-size:12px;font-weight:800}.ln-cor{background:#f1f4f8;color:#5f6b79;border-radius:99px;padding:1px 8px;font-size:11px;font-weight:800}' +
'.ln-dia{font-size:11.5px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;color:#7d8a99;margin:4px 0 12px;position:relative;z-index:1}.ln-dia span{background:#fff;padding:3px 8px 3px 0}' +
'.ln-vacio{color:#6b7785;font-size:13px;padding:6px 0 4px}.ln-mas{text-align:center;margin:4px 0 0}.ln-mas button{background:#fff;border:1px solid #dbe4ef;color:#0a5fd8;font-weight:800;box-shadow:none;border-radius:12px;padding:10px 26px}' +
'.ln-f2{display:grid;grid-template-columns:minmax(0,1fr) 120px;gap:0 12px}@media(max-width:640px){.ln-t .fe{margin-left:0;flex-basis:100%}.ln-f2{grid-template-columns:1fr}}';
document.head.appendChild(st);

var icono = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + TIPOS[k][3] + '"/></svg>'; };
var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
var MES3 = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
function nombreMes(d) { return MESES[Number(d.slice(5, 7)) - 1] + ' ' + d.slice(0, 4); }
function fechaCorta(f, hoy) {
var d = String(f).slice(0, 10), h = String(f).slice(11, 16), t = Number(d.slice(8, 10)) + ' ' + MES3[Number(d.slice(5, 7)) - 1];
if (d.slice(0, 4) !== String(hoy).slice(0, 4)) t += ' ' + d.slice(0, 4);
if (h && h !== '00:00') { var hh = Number(h.slice(0, 2)); t += ' · ' + ((hh % 12) || 12) + ':' + h.slice(3) + (hh < 12 ? ' a. m.' : ' p. m.'); }
return t;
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
ORDEN.filter(function (k) { return n[k]; }).map(function (k) { return '<button class="' + (L.filtro === k ? 'on' : '') + '" data-f="' + k + '">' + TIPOS[k][0].replace(' y pagos', '') + '<i>' + n[k] + '</i></button>'; }).join('') + '</div>' +
(vis.length ? '<ul class="ln-l">' + vis.map(function (e) {
var d = String(e.f).slice(0, 10), mes = d.slice(0, 7), cab = '';
if (mes !== dia) { dia = mes; cab = '<li class="ln-dia"><span>' + esc(nombreMes(d)) + '</span></li>'; }
var T = TIPOS[e.k] || TIPOS.NOTA, quien = e.u ? e.u + (e.d ? ' · ' : '') : '';
return cab + '<li class="ln-e" style="--c:' + T[1] + ';--f:' + T[2] + '"><span class="ln-ic">' + icono(TIPOS[e.k] ? e.k : 'NOTA') + '</span><div class="ln-b">' +
'<div class="ln-t">' + (e.ods && tipo === 'cliente' ? '<a class="ln-tt" href="#orden/' + encodeURIComponent(e.ods) + '" title="Abrir ' + esc(e.ods) + '">' + esc(e.t) + '</a>' : '<span>' + esc(e.t) + '</span>') + '<span class="ln-tag">' + esc(T[4]) + '</span>' + (e.v != null && e.v !== '' && e.v > 0 ? '<span class="v">' + esc(pesos(e.v)) + '</span>' : '') + '<span class="fe">' + esc(fechaCorta(e.f, r.hoy)) + '</span></div>' +
(quien || e.d ? '<div class="ln-d">' + esc(quien + (e.d || '')) + '</div>' : '') +
(e.corregido || e.manual ? '<div class="ln-m">' +
(e.corregido ? '<span class="ln-cor" title="Corregida ' + esc(e.corregido) + '">Corregida</span>' : '') +
(e.manual ? '<button class="link" data-cor="' + esc(e.id) + '">Corregir</button>' : '') + '</div>' : '') + '</div></li>';
}).join('') + '</ul>' + (lista.length > L.ver ? '<div class="ln-mas"><button class="sec" id="lnMas">Ver más</button></div>' : '')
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
