(function () {
var C = { tab: 'HOY', resp: '', mes: '' };
var st = document.createElement('style');
st.textContent =
'.cm-it{border:1px solid var(--borde,#e3e8ee);border-radius:14px;background:#fff;padding:12px 14px;margin-bottom:10px}' +
'.cm-top{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.cm-top a{font-weight:800;color:inherit}.cm-me{font-size:13px;color:var(--gris,#5f6b79);margin-top:2px}' +
'.cm-t{font-size:12px;font-weight:800;border-radius:99px;padding:2px 9px;background:#e8f1ff;color:#0a56c2;white-space:nowrap}.cm-t.v{background:#fde8e8;color:#c4343a}' +
'.cm-acc{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}button.cm-b{padding:6px 11px;font-size:13px;font-weight:700;border-radius:10px;background:#fff;color:#1f2a37;border:1px solid #d6dde6;box-shadow:none}' +
'button.cm-b:hover{border-color:#0a6cff;color:#0a6cff;background:#fff}button.cm-b.ok{border-color:#12b886;color:#0e7553}button.cm-b.no{color:#c4343a}' +
'.cm-guion{background:#f6f9fc;border-radius:10px;padding:8px 10px;font-size:13px;margin-top:8px;white-space:pre-wrap}' +
'.cm-bar{display:grid;grid-template-columns:150px 1fr 70px;gap:8px;align-items:center;font-size:13px;margin:6px 0}.cm-bar i{display:block;height:12px;border-radius:99px;background:linear-gradient(90deg,#38a3ff,#0a6cff)}' +
'.cm-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}@media(max-width:760px){.cm-g{grid-template-columns:1fr}.cm-bar{grid-template-columns:110px 1fr 56px}}' +
'.cm-tab{width:100%;border-collapse:collapse;font-size:13px}.cm-tab td,.cm-tab th{padding:5px 6px;border-bottom:1px solid #eef1f5;text-align:left}.cm-tab td.n,.cm-tab th.n{text-align:right}' +
'.cm-falta{color:#b45309;font-size:13px;margin:6px 0}';
document.head.appendChild(st);

function vista(cont) {
C.cont = cont;
cont.innerHTML = cargando('Cargando…');
cargar();
}
function cargar() {
var cont = C.cont;
leer('adminProspTablero', [{ responsable: C.resp, mes: C.mes }], function (t) { C.t = t; if (document.body.contains(cont)) pintar(); }).catch(function (e) { errorEn(cont, e); });
}
function pintar() {
var t = C.t, cont = C.cont;
if (!t.todos && C.tab === 'INC') C.tab = 'HOY';
var venc = t.tareas.filter(function (x) { return x.vencida; }).length;
cont.innerHTML = cifrasHtml([
['az', 'Tareas de hoy', t.tareas.length, venc ? venc + ' vencidas' : 'al día'],
t.todos ? ['#0a6cff', 'Pronóstico', pesosCorto(t.pronostico), 'ponderado por etapa · ' + pesosCorto(t.enEmbudo) + ' en el embudo'] : ['#0a6cff', 'Negocios abiertos', t.abiertos, 'a su nombre'],
['#e5484d', 'Estancados', t.estancados.length, '10 días o más sin movimiento'],
['#12b886', 'Días al cierre', t.diasCierre == null ? '—' : t.diasCierre, 'promedio de los ganados']
]) + (t.todos ? '<div class="herramientas"><select class="filt" id="cmResp" aria-label="Responsable"><option value="">Todos los responsables</option>' +
t.responsables.map(function (u) { return '<option value="' + esc(u.usuario) + '"' + (u.usuario === C.resp ? ' selected' : '') + '>' + esc(u.nombre) + '</option>'; }).join('') + '</select></div>' : '') +
tabsHtml([['HOY', 'Mis tareas de hoy', t.tareas.length], ['TAB', 'Tablero']].concat(t.todos ? [['INC', 'Incentivo']] : []), C.tab) + '<div id="cmC"></div>';
$$('.tabs2 button', cont).forEach(function (b) { b.onclick = function () { C.tab = b.getAttribute('data-t'); pintar(); }; });
if ($('cmResp')) $('cmResp').onchange = function () { C.resp = this.value; cargar(); };
({ HOY: tareas, TAB: tablero, INC: incentivo })[C.tab]($('cmC'));
}

function guion(x) {
var n = x.contacto ? String(x.contacto).split(' ')[0] : '';
return 'Buen día' + (n ? ', ¿hablo con ' + n + '?' : '.') + ' Le habla ' + String(SES.nombre || '').split(' ')[0] + ' de Family Air, empresa de aire acondicionado en Medellín. ' +
'Le escribimos por WhatsApp sobre el mantenimiento de los equipos de ' + x.nombre + '. ¿Quién se encarga de los aires allá? ' +
'¿Cada cuánto les hacen mantenimiento? Podemos pasar a revisarlos sin costo de diagnóstico y dejarle la cotización. ¿Qué día le queda bien esta semana?';
}
function tareas(c) {
var t = C.t;
if (!t.tareas.length) { c.innerHTML = '<div class="tarjeta"><p class="gris" style="margin:0">No hay tareas para hoy. Las próximas salen en la ficha de cada negocio.</p></div>'; return; }
c.innerHTML = t.tareas.map(function (x) {
var cel = esCelular(x.telefono);
var b = function (a, txt, cls) { return '<button class="cm-b ' + (cls || '') + '" data-a="' + a + '" data-id="' + esc(x.id) + '">' + txt + '</button>'; };
return '<div class="cm-it"><div class="cm-top"><div><a href="#prospectos/' + encodeURIComponent(x.id) + '">' + esc(x.nombre) + '</a>' +
'<div class="cm-me">' + esc([x.estado, x.contacto, x.telefono, x.valor ? pesos(x.valor) : ''].filter(Boolean).join(' · ')) + '</div></div>' +
'<span class="cm-t' + (x.vencida ? ' v' : '') + '">' + esc((x.tarea || 'Seguimiento') + (x.tareaHora ? ' ' + x.tareaHora : '')) + (x.vencida ? ' · vencida ' + esc(fechaAmable(x.proxSeguimiento)) : '') + '</span></div>' +
(x.proponerPerdido ? '<p class="cm-me">14 días sin respuesta: se propone marcarlo Perdido (No respondió).</p>' : '') +
(x.tarea === 'Llamar' ? '<details><summary class="cm-me">Guion de la llamada</summary><div class="cm-guion">' + esc(guion(x)) + '</div></details>' : '') +
'<div class="cm-acc">' + (x.telefono ? '<a class="btn sec" href="tel:' + esc(telLimpio(x.telefono)) + '">' + ICON.tel + ' Llamar</a>' : '') +
(cel && x.tarea === 'WhatsApp' ? '<a class="btn sec" href="#prospectos/' + encodeURIComponent(x.id) + '">Escribir (ficha)</a>' : '') +
(x.proponerPerdido ? b('perder', 'Marcar perdido', 'no') : '') + b('hecha', 'Hecha', 'ok') + (x.estado === 'Nuevo' || x.estado === 'Contactado' ? b('nocontesto', 'No contestó') : '') + '</div></div>';
}).join('');
$$('[data-a]', c).forEach(function (bt) {
bt.onclick = function () {
var id = bt.getAttribute('data-id'), a = bt.getAttribute('data-a'), x = C.t.tareas.filter(function (y) { return y.id === id; })[0];
if (a === 'nocontesto') return hecha(x, 'NO_CONTESTO', {}, bt);
if (a === 'perder') return confirmar('¿Marcar ' + x.nombre + ' como Perdido por No respondió?', 'Marcar perdido', true).then(function (si) {
if (si) api('adminProspecto', x.id, { estado: 'Perdido', motivoPerdida: 'No respondió', nota: '14 días sin respuesta' }).then(listo('Marcado perdido.')).catch(falla);
});
siguiente(x);
};
});
}
function listo(msg) { return function () { aviso(msg, 3000, 'exito'); VISTAS_T0('adminProsp'); cargar(); }; }
function falla(e) { aviso(e.message, 6000, 'error'); }
function hecha(x, res, d, bt) {
if (bt) bt.disabled = true;
api('adminProspTareaHecha', x.id, Object.assign({ resultado: res }, d)).then(function (nx) {
listo(res === 'NO_CONTESTO' ? 'Anotado. Siguiente: ' + (nx.tarea || '') + ' ' + fechaAmable(nx.proxSeguimiento) + '.' : 'Hecha. Siguiente: ' + nx.tarea + ' ' + fechaAmable(nx.proxSeguimiento) + '.')();
}).catch(function (e) { if (bt) bt.disabled = false; falla(e); });
}
function siguiente(x) {
var m = modal('Hecha · ' + x.nombre, '<label for="cmNota">¿Qué pasó?</label><textarea id="cmNota" rows="2" placeholder="Qué dijo, qué quedó pendiente…"></textarea>' +
'<label for="cmTar">Siguiente tarea</label><div class="ev-fh"><select id="cmTar">' + ['Llamar', 'WhatsApp', 'Visita', 'Enviar cotización', 'Seguimiento de cotización', 'Seguimiento'].map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select>' +
'<input type="date" id="cmFecha" min="' + hoyISO(0) + '" value="' + hoyISO(2) + '" aria-label="Fecha"><input type="time" id="cmHora" step="900" aria-label="Hora"></div>' +
'<p class="gris">Si el cliente respondió, cambie la etapa en la ficha del negocio.</p><div class="acciones der"><button id="cmOk">Guardar</button></div>', 480);
m.querySelector('#cmOk').onclick = function () {
var f = m.querySelector('#cmFecha').value;
if (!f) return marcarError(m.querySelector('#cmFecha'), 'Escoja la fecha.');
m.remove();
hecha(x, 'HECHO', { nota: m.querySelector('#cmNota').value.trim(), tarea: m.querySelector('#cmTar').value, fecha: f, hora: m.querySelector('#cmHora').value });
};
}

function barras(l, max) {
return l.map(function (x) { return '<div class="cm-bar"><span>' + esc(x[0]) + '</span><i style="width:' + (max ? Math.max(2, Math.round(x[1] * 100 / max)) : 0) + '%"></i><b>' + esc(x[2]) + '</b></div>'; }).join('');
}
function tablaGrupo(titulo, l) {
if (!l.length) return '';
return '<div class="tarjeta"><h3>' + esc(titulo) + '</h3><table class="cm-tab"><tr><th></th><th class="n">Negocios</th><th class="n">Ganados</th><th class="n">Cierre</th>' + (C.t.todos ? '<th class="n">Valor ganado</th>' : '') + '</tr>' +
l.map(function (x) { var c = x.ganados + x.perdidos; return '<tr><td>' + esc(x.nombre) + '</td><td class="n">' + x.total + '</td><td class="n">' + x.ganados + '</td><td class="n">' + (c ? Math.round(x.ganados * 100 / c) + ' %' : '—') + '</td>' + (C.t.todos ? '<td class="n">' + esc(pesosCorto(x.valorGanado)) + '</td>' : '') + '</tr>'; }).join('') + '</table></div>';
}
function tablero(c) {
var t = C.t, e = t.etapas, max = e[0] ? e[0].llegaron : 0;
var conv = e.map(function (x, i) { var p = i && e[i - 1].llegaron ? Math.round(x.llegaron * 100 / e[i - 1].llegaron) + ' %' : String(x.llegaron); return [x.etapa, x.llegaron, p]; });
var perd = t.motivos.reduce(function (a, x) { return a + x.n; }, 0);
c.innerHTML = '<div class="cm-g"><div class="tarjeta"><h3>Conversión por etapa</h3><p class="gris">Negocios que llegaron a cada etapa y el % que pasó desde la anterior.</p>' + barras(conv, max) + '</div>' +
'<div class="tarjeta"><h3>Motivos de pérdida</h3>' + (perd ? barras(t.motivos.map(function (x) { return [x.motivo, x.n, Math.round(x.n * 100 / perd) + ' %']; }), t.motivos[0].n) : '<p class="gris">Sin negocios perdidos.</p>') + '</div>' +
tablaGrupo('Por origen', t.origenes) + tablaGrupo('Por sector', t.sectores) +
(t.airton ? '<div class="tarjeta"><h3>Retorno de Airton</h3><p>USD ' + String(t.airton.usd).replace('.', ',') + ' gastados en Claude · ' + t.airton.ganados + ' clientes ganados de sus campañas · ' + esc(pesos(t.airton.cobrado)) + ' cobrado a esos clientes.</p></div>' : '') +
'<div class="tarjeta"><h3>Estancados</h3>' + (t.estancados.length ? t.estancados.map(function (x) { return '<p><a href="#prospectos/' + encodeURIComponent(x.id) + '"><b>' + esc(x.nombre) + '</b></a> <span class="gris">· ' + esc(x.estado) + ' · ' + x.dias + ' días sin movimiento' + (x.valor ? ' · ' + esc(pesosCorto(x.valor)) : '') + '</span></p>'; }).join('') : '<p class="gris">Ninguno.</p>') + '</div></div>';
}
function incentivo(c) {
var t = C.t, mesTxt = function (m) { var p = m.split('-'); return ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][Number(p[1]) - 1] + ' ' + p[0]; };
var meses = []; for (var i = 0; i < 6; i++) { var d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i); meses.push(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2)); }
c.innerHTML = '<div class="herramientas"><select class="filt" id="cmMes" aria-label="Mes">' + meses.map(function (m) { return '<option value="' + m + '"' + (m === t.mes ? ' selected' : '') + '>' + mesTxt(m) + '</option>'; }).join('') + '</select></div>' +
(t.incentivos.length ? t.incentivos.map(function (x) {
return '<div class="tarjeta"><h3>' + esc(x.nombre) + ' · ' + esc(mesTxt(x.mes)) + (x.cuenta ? '' : ' · ensayo, no se paga') + '</h3>' +
'<p>Ganancia neta: <b>' + esc(pesos(x.neta)) + '</b> · ' + x.clientes + ' clientes nuevos pagados · nivel: <b>' + esc(x.nivel ? x.nivel.nombre + ' (' + pesos(x.nivel.valor) + ')' : 'ninguno') + '</b></p>' +
(x.siguiente ? '<p class="gris">Para ' + esc(x.siguiente.nombre) + ' (' + esc(pesos(x.siguiente.valor)) + ') faltan ' + esc(pesos(x.falta)) + (x.faltanClientes ? ' ≈ ' + x.faltanClientes + ' clientes nuevos como los de este mes' : '') + '. Comuníquelo en clientes, no en pesos.</p>' : '') +
(x.faltaGastosFijos ? '<p class="cm-falta">Falta el % de gastos fijos que da el contador (propiedad PCT_GASTOS_FIJOS): la cifra todavía no los descuenta.</p>' : '') +
(x.faltaManoObra ? '<p class="cm-falta">Hay órdenes sin costo de mano de obra técnica (salario sin configurar o contratista sin tarifa): complételo en Incentivos.</p>' : '') +
(x.filas.length ? '<table class="cm-tab"><tr><th>Orden</th><th>Cliente</th><th class="n">Cobrado</th><th class="n">Costos</th><th class="n">Gastos fijos</th><th class="n">Neta</th></tr>' + x.filas.map(function (f) {
return '<tr><td><a href="#orden/' + encodeURIComponent(f.id) + '">' + esc(f.id) + '</a></td><td>' + esc(f.cliente) + '</td><td class="n">' + esc(pesos(f.cobrado)) + '</td><td class="n">' + esc(pesos(f.costos)) + '</td><td class="n">' + esc(pesos(f.fijos)) + '</td><td class="n">' + esc(pesos(f.neta)) + '</td></tr>';
}).join('') + '</table>' : '<p class="gris">Sin órdenes cobradas este mes de clientes ganados en sus primeros 90 días.</p>') + '</div>';
}).join('') : '<div class="tarjeta"><p class="gris" style="margin:0">Sin incentivos para mostrar.</p></div>') +
'<p class="gris">Niveles sobre la ganancia neta de los clientes que la persona ganó, sus primeros 90 días: Bueno $100.000 desde $2 M, Muy bueno $200.000 desde $4 M, Excelente $300.000 desde $6 M. Neta = cobrado antes de IVA − materiales y suministros − transporte − mano de obra técnica − gastos fijos. Órdenes con retorno no cuentan. Cuenta desde enero de 2027.</p>';
$('cmMes').onchange = function () { C.mes = this.value; cargar(); };
}

window.MOD_comercial = { vista: vista };
})();
