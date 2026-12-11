(function () {
var MOTIVOS = [['', 'Sin motivo'], ['CLIENTE', 'Llamar o escribir a cliente'], ['COBRO', 'Cobro'], ['ORDEN', 'Orden'], ['COMPRA', 'Compra'], ['PROVEEDOR', 'Proveedor'], ['OTRO', 'Otro']];
var REPETIR = [['', 'No se repite'], ['DIA', 'Cada día'], ['SEMANA', 'Cada semana'], ['MES', 'Cada mes']];
var P = { datos: null, nueva: { fecha: '', hora: '', motivo: '', urgente: false, repetir: '', idCliente: '', idOds: '' } };

var st = document.createElement('style');
st.textContent =
'.pd-cap{display:flex;gap:8px;align-items:center}.pd-cap input{flex:1;font-size:17px;padding:12px 14px}' +
'.pd-mic{flex:none;width:46px;height:46px;border-radius:12px;padding:0;display:grid;place-items:center}.pd-mic.on{background:#e5484d;color:#fff}' +
'.pd-op{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;align-items:center}' +
'button.pd-chip{border:1px solid #d6dde6;background:#fff;color:#1f2a37;border-radius:999px;padding:6px 12px;font-size:13.5px;font-weight:700;box-shadow:none}button.pd-chip:hover{background:#f1f6fd}' +
'button.pd-chip.on{background:#0a6cff;border-color:#0a6cff;color:#fff}button.pd-chip.urg.on{background:#e5484d;border-color:#e5484d}' +
'.pd-op input,.pd-op select{width:auto;padding:6px 8px;font-size:13.5px}' +
'.pd-g{margin:18px 0 6px;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--gris,#5f6b79);display:flex;gap:8px;align-items:center}' +
'.pd-g.venc{color:#e5484d}.pd-g .n{background:#5f6b79;color:#fff;border-radius:999px;padding:1px 8px;font-size:12px;font-weight:800}.pd-g.venc .n{background:#e5484d}' +
'.pd-it{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid var(--borde,#e3e8ee);border-radius:14px;background:#fff;margin-bottom:8px}' +
'.pd-it.venc{border-color:#f3b4b6;background:#fff7f7}.pd-it.hecha{opacity:.6}.pd-it.hecha .pd-tx{text-decoration:line-through}' +
'button.pd-ck{flex:none;width:24px;height:24px;border-radius:50%;border:2px solid #9aa6b2;background:#fff;box-shadow:none;padding:0;margin-top:1px;display:grid;place-items:center;color:#fff}button.pd-ck:hover{background:#eef5ff;border-color:#0a6cff}' +
'button.pd-ck.si{background:#12b886;border-color:#12b886}.pd-ck svg{width:14px;height:14px}' +
'.pd-cu{flex:1;min-width:0;cursor:pointer}.pd-tx{font-weight:600;word-wrap:break-word}.pd-me{font-size:12.5px;color:var(--gris,#5f6b79);margin-top:2px;display:flex;flex-wrap:wrap;gap:4px 10px}' +
'.pd-me .urg{color:#e5484d;font-weight:700}.pd-me a{color:#0a6cff}.pd-pos{flex:none;font-size:12.5px;padding:5px 9px}' +
'.pd-vacio{text-align:center;color:var(--gris,#5f6b79);padding:24px 8px}' +
'.pd-ini.contenido{padding-bottom:0;margin-bottom:-6px}.pd-ini .tarjeta{padding:14px 16px}.pd-ini h3{margin:0 0 8px;font-size:15px;display:flex;justify-content:space-between;align-items:center}' +
'.pd-ini li{list-style:none;padding:4px 0;font-size:14px}.pd-ini ul{margin:0;padding:0}.pd-ini .urg{color:#e5484d;font-weight:700}';
document.head.appendChild(st);

var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function hoy() { return (P.datos && P.datos.hoy) || hoyISO(); }
function dia(n) { var p = hoy().split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2] + n); return iso(d); }
function proxLunes() { var p = hoy().split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); return iso(d); }
var CHIPS = [['Hoy', function () { return hoy(); }], ['Mañana', function () { return dia(1); }], ['Próximo lunes', proxLunes], ['En una semana', function () { return dia(7); }]];
var DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
function fechaTxt(f) {
if (!f) return '';
if (f === hoy()) return 'Hoy';
if (f === dia(1)) return 'Mañana';
if (f === dia(-1)) return 'Ayer';
var p = f.split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]);
return DIAS[d.getDay()] + ' ' + p[2] + ' ' + MESES[p[1] - 1] + (p[0] !== Number(hoy().slice(0, 4)) ? ' ' + p[0] : '');
}
function nombreCliente(id) { var c = (AD.clientes || []).filter(function (x) { return x.id === id; })[0]; return c ? c.nombre : id; }
function cuenta(d) {
var n = (d.vencidas || 0) + (d.deHoy || 0), el = document.querySelector('[data-cuenta="pendientes"]');
if (el) { el.style.display = n ? '' : 'none'; el.textContent = n; }
}
function grupos(items) {
var h = hoy(), g = { venc: [], hoy: [], prox: [], sin: [], hechas: [] };
items.forEach(function (x) {
if (x.hecha) g.hechas.push(x);
else if (!x.fecha) g.sin.push(x);
else if (x.fecha < h) g.venc.push(x);
else if (x.fecha === h) g.hoy.push(x);
else g.prox.push(x);
});
var orden = function (a, b) { return (a.fecha + (a.hora || '99')).localeCompare(b.fecha + (b.hora || '99')) || (b.urgente - a.urgente); };
g.venc.sort(orden); g.hoy.sort(orden); g.prox.sort(orden);
g.sin.sort(function (a, b) { return (b.urgente - a.urgente) || String(b.creada).localeCompare(String(a.creada)); });
g.hechas.sort(function (a, b) { return String(b.hechaEn).localeCompare(String(a.hechaEn)); });
return g;
}

function vista(cont) {
cont.innerHTML = '<div class="tarjeta"><form class="pd-cap" id="pdForm" autocomplete="off"><input id="pdTexto" placeholder="¿Qué tiene pendiente?" maxlength="500" aria-label="¿Qué tiene pendiente?">' +
(reconocedor() ? '<button type="button" class="sec pd-mic" id="pdMic" title="Dictar" aria-label="Dictar">' + ICON.mic + '</button>' : '') +
'<button type="submit">Anotar</button></form><div class="pd-op" id="pdOp"></div></div><div id="pdLista">' + cargando('Cargando…') + '</div>';
opcionesNueva();
$('pdForm').onsubmit = function (e) { e.preventDefault(); anotar(); };
if ($('pdMic')) $('pdMic').onclick = dictar;
if (P.datos) pintar();
api('adminPendientes').then(function (d) { P.datos = d; cuenta(d); if ($('pdLista')) pintar(); }).catch(function (e) { if ($('pdLista')) $('pdLista').innerHTML = '<p class="error">' + esc(e.message) + '</p>'; });
if (!matchMedia('(max-width: 640px)').matches) setTimeout(function () { if ($('pdTexto')) $('pdTexto').focus(); }, 50);
}

function opcionesNueva() {
var n = P.nueva, el = $('pdOp'); if (!el) return;
el.innerHTML = CHIPS.map(function (c, i) { return '<button type="button" class="pd-chip' + (n.fecha && n.fecha === c[1]() ? ' on' : '') + '" data-ch="' + i + '">' + c[0] + '</button>'; }).join('') +
'<input type="date" id="pdFecha" value="' + esc(n.fecha) + '" aria-label="Fecha">' +
(n.fecha ? '<input type="time" id="pdHora" value="' + esc(n.hora) + '" aria-label="Hora">' : '') +
'<button type="button" class="pd-chip urg' + (n.urgente ? ' on' : '') + '" id="pdUrg">Urgente</button>' +
'<button type="button" class="pd-chip" id="pdMas">' + (n.motivo || n.idCliente || n.idOds || n.repetir ? 'Más ✓' : 'Más…') + '</button>';
$$('[data-ch]', el).forEach(function (b) { b.onclick = function () { var f = CHIPS[+b.getAttribute('data-ch')][1](); n.fecha = n.fecha === f ? '' : f; if (!n.fecha) n.hora = ''; opcionesNueva(); }; });
$('pdFecha').onchange = function () { n.fecha = this.value; if (!n.fecha) n.hora = ''; opcionesNueva(); };
if ($('pdHora')) $('pdHora').onchange = function () { n.hora = this.value; };
$('pdUrg').onclick = function () { n.urgente = !n.urgente; opcionesNueva(); };
$('pdMas').onclick = function () { editar(null); };
}

function anotar() {
var t = $('pdTexto').value.trim();
if (!t) { $('pdTexto').focus(); return; }
var d = JSON.parse(JSON.stringify(P.nueva)); d.texto = t;
var bt = $('pdForm').querySelector('[type=submit]'); bt.disabled = true;
api('adminPendienteGuardar', d).then(function (r) {
P.datos = r; cuenta(r); bt.disabled = false;
$('pdTexto').value = ''; P.nueva = { fecha: '', hora: '', motivo: '', urgente: false, repetir: '', idCliente: '', idOds: '' };
opcionesNueva(); pintar(); vibrar(10); $('pdTexto').focus();
}).catch(function (e) { bt.disabled = false; aviso(e.message, 0, 'error'); });
}

function linea(x) {
var h = hoy(), venc = !x.hecha && x.fecha && x.fecha < h;
var me = [];
if (x.urgente && !x.hecha) me.push('<span class="urg">Urgente</span>');
if (x.fecha) me.push(esc(fechaTxt(x.fecha)) + (x.hora ? ' · ' + esc(x.hora) : ''));
if (x.repetir) me.push('↻ ' + esc(REPETIR.filter(function (r) { return r[0] === x.repetir; })[0][1].toLowerCase()));
if (x.motivo) me.push(esc((MOTIVOS.filter(function (m) { return m[0] === x.motivo; })[0] || ['', x.motivo])[1]));
if (x.idCliente) me.push('<a href="#cliente/' + encodeURIComponent(x.idCliente) + '" data-ir>' + esc(nombreCliente(x.idCliente)) + '</a>');
if (x.idOds) me.push('<a href="#orden/' + encodeURIComponent(x.idOds) + '" data-ir>' + esc(x.idOds) + '</a>');
if (x.hecha && x.hechaEn) me.push('Hecha ' + esc(fechaTxt(String(x.hechaEn).slice(0, 10))));
return '<div class="pd-it' + (venc ? ' venc' : '') + (x.hecha ? ' hecha' : '') + '" data-id="' + esc(x.id) + '">' +
'<button class="pd-ck' + (x.hecha ? ' si' : '') + '" data-ck title="' + (x.hecha ? 'Reabrir' : 'Marcar hecha') + '" aria-label="' + (x.hecha ? 'Reabrir' : 'Marcar hecha') + '">' + (x.hecha ? CHECK : '') + '</button>' +
'<div class="pd-cu" data-ed><div class="pd-tx">' + esc(x.texto) + '</div>' + (me.length ? '<div class="pd-me">' + me.join('') + '</div>' : '') + '</div>' +
(x.hecha ? '' : '<button class="sec pd-pos" data-pos>Posponer</button>') + '</div>';
}

function pintar() {
var el = $('pdLista'); if (!el || !P.datos) return;
var g = grupos(P.datos.items), html = '';
var bloque = function (t, l, cls) { if (l.length) html += '<div class="pd-g ' + (cls || '') + '">' + t + ' <span class="n">' + l.length + '</span></div>' + l.map(linea).join(''); };
bloque('Vencidas', g.venc, 'venc'); bloque('Hoy', g.hoy); bloque('Próximas', g.prox); bloque('Sin fecha', g.sin);
if (!g.venc.length && !g.hoy.length && !g.prox.length && !g.sin.length) html = '<div class="pd-vacio"><b>Nada pendiente.</b><br>Escriba arriba lo que no se le puede olvidar y presione Enter.</div>';
if (g.hechas.length) html += '<details style="margin-top:14px"><summary class="pd-g" style="cursor:pointer">Hechas (90 días) <span class="n">' + g.hechas.length + '</span></summary>' + g.hechas.map(linea).join('') + '</details>';
el.innerHTML = html;
$$('.pd-it', el).forEach(function (it) {
var x = P.datos.items.filter(function (i) { return i.id === it.getAttribute('data-id'); })[0];
it.querySelector('[data-ck]').onclick = function () { hecho(x); };
it.querySelector('[data-ed]').onclick = function (e) { if (e.target.closest('[data-ir]')) return; editar(x); };
var pos = it.querySelector('[data-pos]'); if (pos) pos.onclick = function () { posponer(x); };
});
}

function hecho(x) {
var antes = JSON.parse(JSON.stringify(x));
if (x.repetir && !x.hecha) { x.hechaEn = ''; } else x.hecha = !x.hecha;
pintar(); if (x.hecha || x.repetir) vibrar(10);
api('adminPendienteHecho', x.id, !antes.hecha).then(function (r) {
P.datos = r; cuenta(r); pintar();
if (!antes.hecha) aviso(antes.repetir ? 'Hecha. Vuelve ' + fechaTxt((r.items.filter(function (i) { return i.id === x.id; })[0] || {}).fecha).toLowerCase() + '. Toque para deshacer.' : 'Hecha. Toque aquí para deshacer.', 5000, 'exito', function () { deshacer(antes); });
}).catch(function (e) { aviso(e.message, 0, 'error'); api('adminPendientes').then(function (r) { P.datos = r; pintar(); }); });
}
function deshacer(antes) {
var d = JSON.parse(JSON.stringify(antes)); d.hecha = antes.hecha;
api('adminPendienteGuardar', d).then(function (r) { P.datos = r; cuenta(r); pintar(); }).catch(function (e) { aviso(e.message, 0, 'error'); });
}

function guardar(d, m) {
return api('adminPendienteGuardar', d).then(function (r) { P.datos = r; cuenta(r); pintar(); if (m) m.remove(); return r; }).catch(function (e) { aviso(e.message, 0, 'error'); throw e; });
}

function posponer(x) {
var ahora = new Date(), h1 = new Date(ahora.getTime() + 3600e3);
var op = [['+1 hora', iso(h1), ('0' + h1.getHours()).slice(-2) + ':' + ('0' + h1.getMinutes()).slice(-2)], ['Mañana', dia(1), x.hora], ['Próxima semana', proxLunes(), x.hora]];
var m = modal('Posponer', '<p class="gris" style="margin-top:0">' + esc(x.texto) + '</p><div class="acciones">' + op.map(function (o, i) { return '<button class="sec" data-p="' + i + '">' + o[0] + '</button>'; }).join('') + '</div>', 420);
$$('[data-p]', m).forEach(function (b) {
b.onclick = function () { var o = op[+b.getAttribute('data-p')], d = JSON.parse(JSON.stringify(x)); d.fecha = o[1]; d.hora = o[2] || ''; b.disabled = true; guardar(d, m).then(function () { aviso('Pospuesto para ' + fechaTxt(d.fecha).toLowerCase() + (d.hora ? ' a las ' + d.hora : '') + '.', 0, 'exito'); }, function () { b.disabled = false; }); };
});
}

function editar(x) {
var nueva = !x, d = JSON.parse(JSON.stringify(x || P.nueva));
var clientes = (AD.clientes || []).slice(0, 3000);
var m = modal(nueva ? 'Más opciones' : 'Editar pendiente',
(nueva ? '' : '<label>Pendiente<textarea id="peTexto" rows="2" maxlength="500">' + esc(d.texto) + '</textarea></label>') +
'<div class="fila"><label>Fecha<input type="date" id="peFecha" value="' + esc(d.fecha || '') + '"></label><label>Hora (opcional)<input type="time" id="peHora" value="' + esc(d.hora || '') + '"></label></div>' +
'<div class="fila"><label>Motivo<select id="peMotivo">' + MOTIVOS.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === (d.motivo || '') ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
'<label>Repetir<select id="peRep">' + REPETIR.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === (d.repetir || '') ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label></div>' +
'<label>Cliente (opcional)<input id="peCli" list="peCliL" value="' + esc(d.idCliente ? nombreCliente(d.idCliente) : '') + '" placeholder="Escriba el nombre"><datalist id="peCliL">' +
clientes.map(function (c) { return '<option value="' + esc(c.nombre) + '">'; }).join('') + '</datalist></label>' +
'<label>Orden (opcional)<input id="peOds" value="' + esc(d.idOds || '') + '" placeholder="ODS-123"></label>' +
'<label class="chk"><input type="checkbox" id="peUrg"' + (d.urgente ? ' checked' : '') + '> Urgente</label>' +
'<div class="acciones der">' + (nueva ? '' : '<button class="sec peligro" id="peBorrar" style="margin-right:auto">Eliminar</button>') + '<button id="peOk">' + (nueva ? 'Listo' : 'Guardar') + '</button></div>', 520);
$('peOk').onclick = function () {
var cli = $('peCli').value.trim(), c = clientes.filter(function (k) { return k.nombre === cli; })[0];
if (cli && !c && cli !== nombreCliente(d.idCliente)) { aviso('Escoja el cliente de la lista.', 0, 'error'); $('peCli').focus(); return; }
d.fecha = $('peFecha').value; d.hora = d.fecha ? $('peHora').value : ''; d.motivo = $('peMotivo').value; d.repetir = $('peRep').value;
d.idCliente = cli ? (c ? c.id : d.idCliente) : ''; d.idOds = $('peOds').value.trim().toUpperCase(); d.urgente = $('peUrg').checked;
if (d.repetir && !d.fecha) { aviso('Para repetirlo, ponga la fecha.', 0, 'error'); return; }
if (nueva) { P.nueva = d; m.remove(); opcionesNueva(); if ($('pdTexto')) $('pdTexto').focus(); return; }
d.texto = $('peTexto').value.trim();
var b = this; b.disabled = true; guardar(d, m).catch(function () { b.disabled = false; });
};
if ($('peBorrar')) $('peBorrar').onclick = function () {
confirmar('¿Eliminar este pendiente? No se puede recuperar.', 'Eliminar', true).then(function (si) {
if (!si) return;
api('adminPendienteBorrar', x.id).then(function (r) { P.datos = r; cuenta(r); pintar(); m.remove(); aviso('Eliminado.', 0, 'exito'); }).catch(function (e) { aviso(e.message, 0, 'error'); });
});
};
}

function reconocedor() { return window.SpeechRecognition || window.webkitSpeechRecognition; }
var rec = null;
function dictar() {
var b = $('pdMic');
if (rec) { rec.stop(); return; }
var R = reconocedor(); rec = new R(); rec.lang = 'es-CO'; rec.interimResults = true;
var base = $('pdTexto').value ? $('pdTexto').value.replace(/\s*$/, ' ') : '';
rec.onresult = function (e) { var t = ''; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; $('pdTexto').value = base + t; };
rec.onend = function () { rec = null; if (b) b.classList.remove('on'); if ($('pdTexto')) $('pdTexto').focus(); };
rec.onerror = function (e) { if (e.error === 'not-allowed') aviso('Permita el micrófono para dictar.', 0, 'error'); };
b.classList.add('on'); rec.start();
}

function inicio(cont) {
var pon = function (d) {
cuenta(d);
var g = grupos(d.items), l = g.venc.concat(g.hoy), viejo = $('pdIni');
if (viejo) viejo.remove();
if (!l.length || !cont.parentNode) return;
var t = document.createElement('div'); t.id = 'pdIni'; t.className = 'pd-ini contenido';
t.innerHTML = '<div class="tarjeta"><h3>Mis pendientes de hoy <a href="#pendientes" class="enlace-btn">Ver todos →</a></h3><ul>' + l.slice(0, 5).map(function (x) {
return '<li>' + (x.fecha < d.hoy ? '<span class="urg">Vencido</span> · ' : x.urgente ? '<span class="urg">Urgente</span> · ' : '') + esc(x.texto) + (x.hora ? ' <span class="gris">· ' + esc(x.hora) + '</span>' : '') + '</li>';
}).join('') + (l.length > 5 ? '<li class="gris">y ' + (l.length - 5) + ' más</li>' : '') + '</ul></div>';
cont.parentNode.insertBefore(t, cont);
t.querySelector('a').onclick = function (e) { e.preventDefault(); ir('pendientes'); };
};
if (P.datos) pon(P.datos);
api('adminPendientes').then(function (d) { P.datos = d; if ((AD.ruta || 'inicio') === 'inicio') pon(d); else cuenta(d); }).catch(function () {});
}

window.MOD_pendientes = { vista: vista, inicio: inicio };
})();
