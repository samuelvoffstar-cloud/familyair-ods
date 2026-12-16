(function () {
var C = { tab: 'DIA', fecha: '', mes: '' };
var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
var TIPOS = { INGRESO: ['Ingreso', '#0e7553', '#e7f8f0'], EGRESO: ['Egreso', '#c92a2a', '#fdecec'], TRASLADO: ['Traslado', '#0a6cff', '#e8f1ff'], GMF: ['4x1000', '#8a5a00', '#fff3cd'] };
var st = document.createElement('style');
st.textContent =
'.ct-cu{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:4px 0 14px}' +
'.ct-c{background:var(--vidrio,#fff);border:1px solid var(--borde-v,#e3e8ee);box-shadow:var(--sombra-v,none);border-radius:18px;padding:14px 16px}' +
'.ct-c h4{margin:0;font-size:13px;color:#5f6b79;font-weight:800}.ct-c b{display:block;font-size:22px;font-weight:900;margin:4px 0 2px}' +
'.ct-c small{display:block;color:#5f6b79;font-size:12px;line-height:1.5}.ct-c.tot{background:linear-gradient(135deg,#1fb6ff,#0a6cff 55%,#0047e0);color:#fff;border:0}.ct-c.tot h4,.ct-c.tot small{color:#e6f1ff}' +
'.ct-up{color:#0e7553;font-weight:800}.ct-dn{color:#c92a2a;font-weight:800}.ct-c.tot .ct-up,.ct-c.tot .ct-dn{color:#fff}' +
'.ct-bar{height:7px;border-radius:99px;background:#eef3f9;overflow:hidden;margin-top:8px}.ct-bar i{display:block;height:100%;background:linear-gradient(90deg,#38a3ff,#0a6cff);border-radius:99px}.ct-bar.ex i{background:#e5484d}' +
'.ct-cuad{display:inline-block;margin-top:6px;font-size:12px;font-weight:800;border-radius:99px;padding:2px 9px}.ct-cuad.ok{background:#e7f8f0;color:#0e7553}.ct-cuad.no{background:#fdecec;color:#c92a2a}' +
'.ct-g{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px;align-items:start}' +
'.ct-tab{width:100%;border-collapse:collapse;font-size:13px}.ct-tab td,.ct-tab th{padding:8px 6px;border-bottom:1px solid #eef1f5;text-align:left;vertical-align:top}.ct-tab th{font-size:12px;color:#5f6b79}' +
'.ct-tab td.n,.ct-tab th.n{text-align:right;white-space:nowrap}.ct-tab tr.an td{color:#9aa5b1;text-decoration:line-through}.ct-tab tr.gm td{background:#fffdf3}' +
'.ct-et{display:inline-block;border-radius:99px;padding:2px 9px;font-size:11px;font-weight:800;white-space:nowrap}' +
'.ct-pc{display:flex;flex-direction:column;gap:8px}.ct-p{border:1px solid #e3e8ee;border-radius:14px;padding:10px 12px;background:#fff}.ct-p b{font-size:14px}.ct-p .gris{font-size:12px}' +
'.ct-p .acc{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}.ct-p .acc button{padding:5px 10px;font-size:12px}' +
'.ct-tipo{display:flex;gap:6px;margin:0 0 10px}.ct-tipo button{flex:1}.ct-tipo button.on{outline:2px solid #0a6cff}' +
'.ct-pl{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.ct-pl button{padding:4px 10px;font-size:12px}' +
'.ct-f2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}.ct-gmf{background:#fff7e0;color:#8a5a00;border-radius:12px;padding:8px 12px;font-size:13px;margin-top:8px}' +
'.ct-av{background:#fff7e0;color:#8a5a00;border-radius:14px;padding:10px 14px;font-size:13px;margin-bottom:12px}' +
'.ct-cat{display:flex;align-items:center;gap:8px;margin:6px 0;font-size:13px}.ct-cat span{width:150px;flex-shrink:0}.ct-cat i{display:block;height:12px;border-radius:99px;background:linear-gradient(90deg,#38a3ff,#0a6cff)}' +
'.ct-ml{display:none}' +
'@media(max-width:900px){.ct-cu{grid-template-columns:repeat(2,minmax(0,1fr))}.ct-g{grid-template-columns:1fr}}' +
'@media(max-width:640px){.ct-tab.mov{display:none}.ct-ml{display:flex;flex-direction:column;gap:8px}.ct-f2{grid-template-columns:1fr}.ct-c b{font-size:18px}}';
document.head.appendChild(st);

function vista(cont) { C.cont = cont; cont.innerHTML = cargando('Cargando…'); cargar(); }
function cargar() {
var cont = C.cont;
leer('adminConta', [C.fecha], function (r) { C.r = r; if (document.body.contains(cont)) pintar(); }).catch(function (e) { errorEn(cont, e); });
}
function poner(r) { C.r = r; C.fecha = r.fecha; VISTAS_T0('adminConta'); pintar(); }
function falla(e) { aviso(e.message, 6000, 'error'); }
function nomCuenta(id) { var x = (C.r.cuentasNombres || []).filter(function (c) { return c[0] === id; })[0]; return x ? x[1] : id; }
function num(v) { return Number(String(v || '').replace(/[^\d-]/g, '')) || 0; }
function mesTxt(m) { var p = m.split('-'); return MESES[Number(p[1]) - 1] + ' ' + p[0]; }
function etiqueta(t) { var x = TIPOS[t] || [t, '#5f6b79', '#eef1f5']; return '<span class="ct-et" style="color:' + x[1] + ';background:' + x[2] + '">' + x[0] + '</span>'; }
function firmado(n) { return (n < 0 ? '−' : '+') + pesos(Math.abs(n)); }
function signo(m) { return m.tipo === 'INGRESO' ? '+' : m.tipo === 'TRASLADO' ? '' : '−'; }

function pintar() {
var r = C.r, cont = C.cont;
if (!r.inicio) return pintarInicio();
cont.innerHTML = tabsHtml([['DIA', 'Movimiento diario'], ['INF', 'Informes']], C.tab) + '<div id="ctC"></div>';
$$('.tabs2 button', cont).forEach(function (b) { b.onclick = function () { C.tab = b.getAttribute('data-t'); pintar(); }; });
(C.tab === 'DIA' ? dia : informes)($('ctC'));
}

function pintarInicio() {
var r = C.r, cont = C.cont;
if (!r.puedeAdmin) { cont.innerHTML = '<div class="tarjeta"><p>La contabilidad todavía no arranca. Samuel debe fijar el saldo inicial de cada cuenta.</p></div>'; return; }
cont.innerHTML = '<div class="tarjeta" style="max-width:560px"><h3 style="margin-top:0">Arranque de la contabilidad</h3>' +
'<p class="gris" style="margin-top:0">Escriba el saldo real de cada cuenta al comenzar el día de arranque. De ahí en adelante la app calcula los saldos con cada movimiento.</p>' +
'<label>Fecha de arranque<input type="date" id="ciF" value="' + esc(r.hoy) + '" max="' + esc(r.hoy) + '"></label>' +
r.cuentasNombres.map(function (c) { return '<label>Saldo de ' + esc(c[1]) + '<input inputmode="numeric" data-ci="' + c[0] + '" placeholder="$0"></label>'; }).join('') +
'<div class="acciones der"><button id="ciOk">Arrancar</button></div></div>';
$$('[data-ci]', cont).forEach(montoEnVivo);
$('ciOk').onclick = function () {
var b = this, s = {};
$$('[data-ci]', cont).forEach(function (i) { s[i.getAttribute('data-ci')] = i.value.trim() === '' ? '' : String(num(i.value)); });
b.disabled = true;
api('adminContaInicio', $('ciF').value, s).then(function (x) { aviso('Contabilidad lista.', 2500, 'ok'); poner(x); }).catch(function (e) { b.disabled = false; falla(e); });
};
}
function montoEnVivo(i) {
i.addEventListener('input', function () { var n = String(i.value).replace(/[^\d]/g, ''); i.value = n ? '$' + Number(n).toLocaleString('es-CO') : ''; });
}

function dia(c) {
var r = C.r, cerrado = r.dia && r.dia.cerrado, editable = !cerrado && r.fecha >= r.inicio.fecha;
var tot = { ayer: 0, ent: 0, sal: 0, hoy: 0 };
r.cuentas.forEach(function (x) { tot.ayer += x.ayer; tot.ent += x.ent; tot.sal += x.sal; tot.hoy += x.hoy; });
var dif = function (x) { var d = x.hoy - x.ayer; return '<span class="' + (d >= 0 ? 'ct-up' : 'ct-dn') + '">' + (d >= 0 ? '+' : '−') + esc(pesos(Math.abs(d))) + '</span> frente a ayer'; };
var html = '';
if (r.sinCerrar && r.sinCerrar.length) html += '<div class="ct-av">Días sin cerrar: ' + r.sinCerrar.map(function (f) { return '<a href="#" class="enlace" data-ir="' + f + '">' + esc(fechaAmable(f)) + '</a>'; }).join(', ') + '.</div>';
html += '<div class="herramientas"><input type="date" id="ctF" value="' + esc(r.fecha) + '" min="' + esc(r.inicio.fecha) + '" max="' + esc(r.hoy) + '" aria-label="Día" style="width:auto">' +
(r.fecha !== r.hoy ? '<button class="sec" id="ctHoy">Hoy</button>' : '') + '<span style="flex:1"></span>' +
(editable ? '<button class="sec" id="ctCerrar">Cerrar el día</button><button id="ctNuevo">' + ICON.mas + 'Registrar movimiento</button>' :
cerrado ? '<span class="ct-cuad ok">Día cerrado por ' + esc(r.dia.por) + '</span>' + (r.puedeAdmin ? ' <button class="sec" id="ctReabrir">Reabrir</button>' : '') : '') + '</div>';
html += '<div class="ct-cu">' + r.cuentas.map(function (x) {
var bar = '';
if (x.tope) { var p = Math.min(100, x.usadoMes / x.tope * 100); bar = '<div class="ct-bar' + (x.usadoMes > x.tope ? ' ex' : '') + '"><i style="width:' + p + '%"></i></div><small>Tope exento 4x1000: ' + esc(pesosCorto(x.usadoMes)) + ' de ' + esc(pesosCorto(x.tope)) + '</small>'; }
var cu = cerrado && isFinite(x.real) ? (x.real === x.hoy ? '<span class="ct-cuad ok">Cuadra</span>' : '<span class="ct-cuad no">Descuadre de ' + esc(firmado(x.real - x.hoy)) + '</span>') : '';
return '<div class="ct-c"><h4>' + esc(x.nombre) + '</h4><b>' + esc(pesos(x.hoy)) + '</b><small>' + dif(x) + '</small><small>Ayer ' + esc(pesos(x.ayer)) + ' · entró ' + esc(pesos(x.ent)) + ' · salió ' + esc(pesos(x.sal)) + '</small>' + bar + cu + '</div>';
}).join('') + '<div class="ct-c tot"><h4>Total de las tres</h4><b>' + esc(pesos(tot.hoy)) + '</b><small>' + dif(tot) + '</small><small>Ayer ' + esc(pesos(tot.ayer)) + '</small></div></div>';
var movs = r.movimientos.slice().sort(function (a, b) { return a.creado < b.creado ? -1 : a.creado > b.creado ? 1 : a.tipo === 'GMF' ? 1 : -1; });
var tabla = movs.length ? '<table class="ct-tab mov"><thead><tr><th>Tipo</th><th>Concepto</th><th>Cuenta</th><th>Relación</th><th class="n">Valor</th><th></th></tr></thead><tbody>' + movs.map(function (m) {
return '<tr class="' + (m.anulado ? 'an' : '') + (m.tipo === 'GMF' ? ' gm' : '') + '"><td>' + etiqueta(m.tipo) + '</td><td><b>' + esc(m.concepto) + '</b><div class="gris">' + esc([m.categoria, m.tercero].filter(String).join(' · ')) + (m.obs ? '<br>' + esc(m.obs) : '') + (m.anulado ? '<br>Anulado: ' + esc(m.motivo) : '') + '</div></td>' +
'<td>' + esc(nomCuenta(m.cuenta)) + (m.tipo === 'TRASLADO' ? ' → ' + esc(nomCuenta(m.destino)) : '') + '</td><td>' + relacion(m) + '</td><td class="n"><b>' + signo(m) + esc(pesos(m.valor)) + '</b></td>' +
'<td class="n">' + (m.soporte ? '<button class="sec chico" data-sop="' + esc(m.id) + '">Soporte</button> ' : '') + (editable && !m.anulado && m.tipo !== 'GMF' ? '<button class="sec chico" data-an="' + esc(m.id) + '">Anular</button>' : '') + '</td></tr>';
}).join('') + '</tbody></table>' + '<div class="ct-ml">' + movs.map(function (m) {
return '<div class="ct-p"' + (m.anulado ? ' style="opacity:.55;text-decoration:line-through"' : '') + '><div style="display:flex;justify-content:space-between;gap:8px">' + etiqueta(m.tipo) + '<b>' + signo(m) + esc(pesos(m.valor)) + '</b></div><b>' + esc(m.concepto) + '</b><div class="gris">' + esc(nomCuenta(m.cuenta)) + (m.tipo === 'TRASLADO' ? ' → ' + esc(nomCuenta(m.destino)) : '') + ' · ' + esc([m.categoria, m.tercero].filter(String).join(' · ')) + '</div>' + (m.idOds || m.factura ? '<div>' + relacion(m) + '</div>' : '') +
'<div class="acc">' + (m.soporte ? '<button class="sec" data-sop="' + esc(m.id) + '">Soporte</button>' : '') + (editable && !m.anulado && m.tipo !== 'GMF' ? '<button class="sec" data-an="' + esc(m.id) + '">Anular</button>' : '') + '</div></div>';
}).join('') + '</div>' : '<p class="gris">No hay movimientos este día.</p>';
var pc = (r.porConfirmar || []);
html += '<div class="ct-g"><div class="tarjeta"><h3 style="margin-top:0">' + (r.fecha === r.hoy ? 'Movimientos de hoy' : 'Movimientos del ' + esc(fechaAmable(r.fecha).toLowerCase())) + '</h3>' + tabla + '</div>' +
'<div class="tarjeta"><h3 style="margin-top:0">Por confirmar <span class="gris" style="font-weight:700">' + pc.length + '</span></h3>' +
(pc.length ? '<p class="gris" style="margin-top:0;font-size:12px">Pagos registrados en las órdenes. Al confirmar quedan como ingreso del día del pago.</p><div class="ct-pc">' + pc.map(function (p) {
return '<div class="ct-p"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(p.idOds) + '</b><b>' + esc(pesos(p.valor)) + '</b></div><div class="gris">' + esc(p.cliente) + ' · ' + esc(fechaAmable(p.fecha)) + ' · ' + esc(p.forma === 'EFECTIVO' ? 'Efectivo' : 'Transferencia') + (p.referencia ? ' · ' + esc(p.referencia) : '') + '</div><div class="acc">' +
(p.cuenta ? '<button data-conf="' + esc(p.idOds) + '" data-c="EFECTIVO">Confirmar en Efectivo</button>' : '<button data-conf="' + esc(p.idOds) + '" data-c="C672">Entró a la 672</button><button data-conf="' + esc(p.idOds) + '" data-c="C1013">Entró a la 1013</button>') +
'<button class="sec" data-desc="' + esc(p.idOds) + '">No aplica</button></div></div>';
}).join('') + '</div>' : '<p class="gris" style="margin:0">No hay pagos de órdenes por confirmar.</p>') + '</div></div>';
c.innerHTML = html;
$('ctF').onchange = function () { if (this.value) { C.fecha = this.value; c.innerHTML = cargando('Cargando…'); cargar(); } };
if ($('ctHoy')) $('ctHoy').onclick = function () { C.fecha = ''; c.innerHTML = cargando('Cargando…'); cargar(); };
$$('[data-ir]', c).forEach(function (a) { a.onclick = function (e) { e.preventDefault(); C.fecha = a.getAttribute('data-ir'); c.innerHTML = cargando('Cargando…'); cargar(); }; });
if ($('ctNuevo')) $('ctNuevo').onclick = function () { registrar(); };
if ($('ctCerrar')) $('ctCerrar').onclick = cerrarDia;
if ($('ctReabrir')) $('ctReabrir').onclick = reabrir;
$$('[data-an]', c).forEach(function (b) { b.onclick = function () { anular(b.getAttribute('data-an')); }; });
$$('[data-sop]', c).forEach(function (b) { b.onclick = function () { var w = window.open('', '_blank'); api('adminContaSoporte', b.getAttribute('data-sop')).then(function (x) { if (w) w.location = x.url; else location.href = x.url; }).catch(function (e) { if (w) w.close(); falla(e); }); }; });
$$('[data-conf]', c).forEach(function (b) {
b.onclick = function () {
b.disabled = true;
api('adminContaConfirmar', b.getAttribute('data-conf'), b.getAttribute('data-c')).then(function (x) { aviso('Ingreso confirmado.', 2000, 'ok'); recargarCon(x); }).catch(function (e) { b.disabled = false; falla(e); });
};
});
$$('[data-desc]', c).forEach(function (b) {
b.onclick = function () {
confirmar('El pago de ' + b.getAttribute('data-desc') + ' sale de Por confirmar y no se registra. Úselo solo si ya se registró a mano o no corresponde.', 'Quitar').then(function (si) {
if (si) api('adminContaDescartar', b.getAttribute('data-desc')).then(function () { cargarYa(); }).catch(falla);
});
};
});
}
function recargarCon(x) { if (x.fecha === C.fecha) poner(x); else cargarYa(); }
function cargarYa() { VISTAS_T0('adminConta'); api('adminConta', C.fecha).then(poner).catch(falla); }
function relacion(m) {
var l = [];
if (m.idOds) l.push('<a href="#" class="enlace" onclick="ir(\'orden/' + esc(m.idOds) + '\');return false">' + esc(m.idOds) + '</a>');
if (m.factura) l.push(esc(m.factura));
return l.join(' · ') || '<span class="gris">—</span>';
}

function registrar(pl) {
var r = C.r, d = pl || { tipo: 'EGRESO', cuenta: 'EFECTIVO' };
var opCuenta = function (sel, sin) { return r.cuentasNombres.filter(function (c) { return c[0] !== sin; }).map(function (c) { return '<option value="' + c[0] + '"' + (c[0] === sel ? ' selected' : '') + '>' + esc(c[1]) + '</option>'; }).join(''); };
var m = modal('Registrar movimiento', '<div id="rgB"></div>', 620);
function cuerpo() {
var cats = r.categorias[d.tipo] || [];
$('rgB').innerHTML = (r.plantillas.length ? '<div class="ct-pl">' + r.plantillas.map(function (p, i) { return '<button class="sec" data-pl="' + i + '">' + esc(p.nombre) + '</button>'; }).join('') + '</div>' : '') +
'<div class="ct-tipo">' + ['INGRESO', 'EGRESO', 'TRASLADO'].map(function (t) { return '<button class="sec' + (d.tipo === t ? ' on' : '') + '" data-tp="' + t + '">' + TIPOS[t][0] + '</button>'; }).join('') + '</div>' +
'<div class="ct-f2"><label>Fecha<input type="date" id="rgF" value="' + esc(d.fecha || r.fecha) + '" min="' + esc(r.inicio.fecha) + '" max="' + esc(r.hoy) + '"></label>' +
'<label>Valor<input id="rgV" inputmode="numeric" placeholder="$0" value="' + (d.valor ? '$' + Number(d.valor).toLocaleString('es-CO') : '') + '"></label>' +
'<label>' + (d.tipo === 'TRASLADO' ? 'Sale de' : 'Cuenta') + '<select id="rgC">' + opCuenta(d.cuenta) + '</select></label>' +
(d.tipo === 'TRASLADO' ? '<label>Entra a<select id="rgD">' + opCuenta(d.destino, d.cuenta) + '</select></label>' :
'<label>Categoría<select id="rgK">' + cats.map(function (k) { return '<option' + (k === d.categoria ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '<option value="+">+ Nueva categoría</option></select></label>') + '</div>' +
'<label>Concepto<input id="rgT" maxlength="200" value="' + esc(d.concepto || '') + '" placeholder="' + (d.tipo === 'EGRESO' ? 'Ej.: Compra de tubería 3/8' : d.tipo === 'INGRESO' ? 'Ej.: Pago ODS-120' : 'Ej.: Consignación del efectivo') + '"></label>' +
(d.tipo !== 'TRASLADO' ? '<label>Tercero (cliente o proveedor)<input id="rgE" list="rgEL" maxlength="120" value="' + esc(d.tercero || '') + '"><datalist id="rgEL">' +
r.terceros.concat((AD.clientes || []).slice(0, 3000).map(function (x) { return x.nombre; })).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist></label>' : '') +
'<div class="ct-f2"><label>ODS relacionada (opcional)<input id="rgO" list="rgOL" maxlength="20" placeholder="ODS-123"><datalist id="rgOL">' + r.ordenes.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.cliente) + '</option>'; }).join('') + '</datalist></label>' +
'<label>Factura (opcional)<input id="rgFa" maxlength="40" placeholder="FV-2-61"></label></div>' +
'<label>Observaciones<textarea id="rgOb" rows="2" maxlength="1000"></textarea></label>' +
(d.tipo === 'EGRESO' ? '<label>Soporte (foto o PDF del comprobante)<input type="file" id="rgS" accept="image/jpeg,image/png,application/pdf"></label>' : '') +
'<div id="rgG"></div><label class="chk" style="margin-top:10px"><input type="checkbox" id="rgPl"> Guardar como plantilla</label>' +
'<input id="rgPn" maxlength="60" placeholder="Nombre de la plantilla (ej.: Arriendo)" style="display:none">' +
'<div class="acciones der"><button id="rgOk">Guardar</button></div>';
montoEnVivo($('rgV'));
$$('[data-tp]', m).forEach(function (b) { b.onclick = function () { leerForm(); d.tipo = b.getAttribute('data-tp'); d.categoria = ''; cuerpo(); }; });
$$('[data-pl]', m).forEach(function (b) { b.onclick = function () { var p = r.plantillas[Number(b.getAttribute('data-pl'))]; d = Object.assign({}, p, { fecha: $('rgF').value }); cuerpo(); }; });
$('rgC').onchange = function () { leerForm(); cuerpo(); };
if ($('rgK')) $('rgK').onchange = function () { if (this.value === '+') nuevaCategoria(); };
$('rgV').addEventListener('input', gmfAviso);
$('rgPl').onchange = function () { $('rgPn').style.display = this.checked ? '' : 'none'; if (this.checked) $('rgPn').focus(); };
$('rgOk').onclick = guardar;
gmfAviso();
}
function leerForm() {
d.fecha = $('rgF').value; d.valor = num($('rgV').value); d.cuenta = $('rgC').value; d.concepto = $('rgT').value;
if ($('rgD')) d.destino = $('rgD').value;
if ($('rgK') && $('rgK').value !== '+') d.categoria = $('rgK').value;
if ($('rgE')) d.tercero = $('rgE').value;
}
function gmfAviso() {
var g = $('rgG'); if (!g) return;
var cu = r.cuentas.filter(function (x) { return x.id === $('rgC').value; })[0], v = num($('rgV').value);
if (d.tipo === 'INGRESO' || !cu || !cu.tope || !v) { g.innerHTML = ''; return; }
var exc = Math.max(0, cu.usadoMes + v - cu.tope) - Math.max(0, cu.usadoMes - cu.tope), gmf = Math.round(exc * 0.004);
g.innerHTML = '<div class="ct-gmf">' + (gmf ? 'Este movimiento paga 4x1000 por ' + esc(pesos(gmf)) + ' (pasa el tope exento del mes). Queda en su propia fila como gasto bancario.' :
'Sin 4x1000: queda ' + esc(pesos(Math.max(0, cu.tope - cu.usadoMes - v))) + ' del tope exento del mes de ' + esc(cu.nombre) + '.') + '</div>';
}
function nuevaCategoria() {
var mm = modal('Nueva categoría', '<label>Nombre<input id="ncN" maxlength="40"></label><div class="acciones der"><button id="ncOk">Agregar</button></div>', 420);
var volver = function () { $('rgK').value = d.categoria || (r.categorias[d.tipo] || [])[0]; };
var q = mm.remove; mm.remove = function (v) { if ($('rgK') && $('rgK').value === '+') volver(); q(v); };
$('ncN').focus();
$('ncOk').onclick = function () {
var b = this; b.disabled = true;
api('adminContaCategoria', d.tipo, $('ncN').value).then(function (cats) { r.categorias = cats; leerForm(); d.categoria = $('ncN').value.trim(); mm.remove(); cuerpo(); $('rgK').value = d.categoria; })
.catch(function (e) { b.disabled = false; falla(e); });
};
}
function guardar() {
leerForm();
var b = $('rgOk'), f = $('rgS') && $('rgS').files[0];
var env = { fecha: d.fecha, tipo: d.tipo, cuenta: d.cuenta, destino: d.destino, valor: d.valor, concepto: d.concepto, categoria: d.categoria, tercero: d.tercero,
idOds: $('rgO').value, factura: $('rgFa').value, obs: $('rgOb').value, plantilla: $('rgPl').checked ? $('rgPn').value.trim() : '' };
if (!env.valor) { marcarError($('rgV'), 'Escriba el valor.'); return; }
if (!String(env.concepto).trim()) { marcarError($('rgT'), 'Escriba el concepto.'); return; }
if (d.tipo === 'EGRESO' && !f) { marcarError($('rgS'), 'Adjunte el soporte del egreso.'); return; }
if ($('rgPl').checked && !env.plantilla) { marcarError($('rgPn'), 'Escriba el nombre de la plantilla.'); return; }
if (f && f.size > 8 * 1024 * 1024) { marcarError($('rgS'), 'El soporte pesa más de 8 MB.'); return; }
b.disabled = true; b.textContent = 'Guardando…';
var listo = function (dataUrl) {
if (dataUrl) env.soporte = dataUrl;
api('adminContaRegistrar', env).then(function (x) { m.remove(); aviso('Movimiento registrado.', 2000, 'ok'); C.fecha = x.fecha; poner(x); })
.catch(function (e) { b.disabled = false; b.textContent = 'Guardar'; falla(e); });
};
if (!f) return listo('');
var rd = new FileReader(); rd.onload = function () { listo(rd.result); }; rd.onerror = function () { b.disabled = false; b.textContent = 'Guardar'; falla(new Error('No se pudo leer el archivo.')); }; rd.readAsDataURL(f);
}
cuerpo();
}

function anular(id) {
var mv = C.r.movimientos.filter(function (x) { return x.id === id; })[0];
var m = modal('Anular movimiento', '<p style="margin-top:0">' + esc(mv.concepto) + ' · ' + esc(pesos(mv.valor)) + '</p><p class="gris">No se borra: queda tachado con el motivo. Si generó 4x1000, también se anula.</p>' +
'<label>Motivo<input id="anM" maxlength="300" placeholder="Ej.: valor mal digitado"></label><div class="acciones der"><button class="peligro" id="anOk">Anular</button></div>', 460);
$('anM').focus();
$('anOk').onclick = function () {
var b = this; if (!$('anM').value.trim()) { marcarError($('anM'), 'Escriba el motivo.'); return; }
b.disabled = true;
api('adminContaAnular', id, $('anM').value).then(function (x) { m.remove(); poner(x); }).catch(function (e) { b.disabled = false; falla(e); });
};
}

function cerrarDia() {
var r = C.r;
var m = modal(r.fecha === r.hoy ? 'Cerrar el día de hoy' : 'Cerrar el ' + fechaAmable(r.fecha).toLowerCase(), '<p class="gris" style="margin-top:0">Escriba lo que de verdad hay en la caja y en cada banco al final del día.</p>' +
r.cuentas.map(function (x) { return '<div class="ct-f2" style="align-items:end"><label>' + esc(x.nombre) + ' · saldo real<input inputmode="numeric" data-cr="' + x.id + '" placeholder="$0"></label><div style="padding-bottom:12px" data-cc="' + x.id + '"><small class="gris">Calculado: ' + esc(pesos(x.hoy)) + '</small></div></div>'; }).join('') +
'<div id="crE" style="display:none"><label>Explique la diferencia<textarea id="crX" rows="2" maxlength="500" placeholder="Ej.: comisión del banco no registrada"></textarea></label><p class="gris" style="margin:0;font-size:12px">La diferencia queda como ajuste de cuadre del día, con esta explicación.</p></div>' +
'<div class="acciones der"><button id="crOk">Cerrar el día</button></div>', 520);
function revisar() {
var hay = false;
$$('[data-cr]', m).forEach(function (i) {
var x = r.cuentas.filter(function (k) { return k.id === i.getAttribute('data-cr'); })[0], box = m.querySelector('[data-cc="' + x.id + '"]');
if (i.value.trim() === '') { box.innerHTML = '<small class="gris">Calculado: ' + esc(pesos(x.hoy)) + '</small>'; return; }
var dif = num(i.value) - x.hoy; if (dif) hay = true;
box.innerHTML = '<small class="gris">Calculado: ' + esc(pesos(x.hoy)) + '</small><br>' + (dif ? '<span class="ct-cuad no">Descuadre de ' + esc(firmado(dif)) + '</span>' : '<span class="ct-cuad ok">Cuadra</span>');
});
$('crE').style.display = hay ? '' : 'none';
}
$$('[data-cr]', m).forEach(function (i) { montoEnVivo(i); i.addEventListener('input', revisar); });
$('crOk').onclick = function () {
var b = this, reales = {};
var vacio = $$('[data-cr]', m).filter(function (i) { return i.value.trim() === ''; })[0];
if (vacio) { marcarError(vacio, 'Escriba el saldo real.'); return; }
$$('[data-cr]', m).forEach(function (i) { reales[i.getAttribute('data-cr')] = String(num(i.value)); });
if ($('crE').style.display !== 'none' && !$('crX').value.trim()) { marcarError($('crX'), 'Explique la diferencia para cerrar el día.'); return; }
b.disabled = true;
api('adminContaCerrar', r.fecha, reales, $('crX').value).then(function (x) { m.remove(); aviso('Día cerrado.', 2500, 'ok'); poner(x); }).catch(function (e) { b.disabled = false; falla(e); });
};
}

function reabrir() {
var m = modal('Reabrir el día', '<p class="gris" style="margin-top:0">Los ajustes de cuadre de ese cierre se anulan; al cerrarlo otra vez se recalculan.</p><label>Motivo<input id="raM" maxlength="300"></label><div class="acciones der"><button id="raOk">Reabrir</button></div>', 460);
$('raM').focus();
$('raOk').onclick = function () {
var b = this; if (!$('raM').value.trim()) { marcarError($('raM'), 'Escriba el motivo.'); return; }
b.disabled = true;
api('adminContaReabrir', C.r.fecha, $('raM').value).then(function (x) { m.remove(); poner(x); }).catch(function (e) { b.disabled = false; falla(e); });
};
}

function informes(c) {
var r = C.r, mes = C.mes || r.hoy.slice(0, 7), l = [], d = new Date(Number(r.hoy.slice(0, 4)), Number(r.hoy.slice(5, 7)) - 1, 1);
for (var i = 0; i < 13; i++) { var k = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); if (k < r.inicio.fecha.slice(0, 7)) break; l.push(k); d.setMonth(d.getMonth() - 1); }
c.innerHTML = '<div class="herramientas"><select class="filt" id="ctM" aria-label="Mes">' + l.map(function (x) { return '<option value="' + x + '"' + (x === mes ? ' selected' : '') + '>' + mesTxt(x) + '</option>'; }).join('') + '</select><span style="flex:1"></span>' +
'<input type="date" id="ctD1" value="' + esc(mes + '-01') + '" aria-label="Desde" style="width:auto"> <input type="date" id="ctD2" value="' + esc(r.hoy) + '" aria-label="Hasta" style="width:auto"> <button class="sec" id="ctCsv">' + ICON.descargar + 'CSV para el contador</button></div><div id="ctI">' + cargando('Cargando…') + '</div>';
$('ctM').onchange = function () { C.mes = this.value; informes(c); };
$('ctCsv').onclick = function () {
var b = this; b.disabled = true;
api('adminContaMovimientos', $('ctD1').value, $('ctD2').value).then(function (l) {
b.disabled = false;
descargarCSV('contabilidad-' + $('ctD1').value + '-a-' + $('ctD2').value + '.csv', [
{ t: 'Fecha', k: 'fecha' }, { t: 'Tipo', csv: function (m) { return (TIPOS[m.tipo] || [m.tipo])[0]; } }, { t: 'Cuenta', csv: function (m) { return nomCuenta(m.cuenta); } },
{ t: 'Cuenta destino', csv: function (m) { return m.destino ? nomCuenta(m.destino) : ''; } }, { t: 'Concepto', k: 'concepto' }, { t: 'Categoría', k: 'categoria' }, { t: 'Tercero', k: 'tercero' },
{ t: 'Valor', k: 'valor' }, { t: 'ODS', k: 'idOds' }, { t: 'Factura', k: 'factura' }, { t: 'Observaciones', k: 'obs' }, { t: 'Soporte', csv: function (m) { return m.soporte ? 'Sí' : ''; } },
{ t: 'Estado', csv: function (m) { return m.anulado ? 'Anulado: ' + m.motivo : ''; } }, { t: 'Registró', k: 'por' }
], l);
}).catch(function (e) { b.disabled = false; falla(e); });
};
leer('adminContaInforme', [mes], function (x) {
if (!$('ctI')) return;
var max = Math.max.apply(null, x.categorias.map(function (k) { return k.valor; }).concat([1]));
var maxS = Math.max.apply(null, x.semanas.map(function (s) { return Math.max(s.ent, s.sal); }).concat([1]));
$('ctI').innerHTML = cifrasHtml([
['#12b886', 'Entradas', esc(pesosCorto(x.ent)), 'ingresos del mes'],
['#e5484d', 'Salidas', esc(pesosCorto(x.sal)), 'egresos, 4x1000 y ajustes'],
['az', 'Flujo neto', esc((x.neto < 0 ? '−' : '') + pesosCorto(Math.abs(x.neto))), 'entradas menos salidas'],
['#f08c00', '4x1000 pagado', esc(pesos(x.gmf)), 'sobre lo que pasó el tope']
]) + '<div class="ct-g" style="grid-template-columns:1fr 1fr"><div class="tarjeta"><h3 style="margin-top:0">Egresos por categoría</h3>' +
(x.categorias.length ? x.categorias.map(function (k) { return '<div class="ct-cat"><span>' + esc(k.nombre) + '</span><i style="width:' + Math.max(2, k.valor / max * 100) * 0.6 + '%"></i><b>' + esc(pesosCorto(k.valor)) + '</b></div>'; }).join('') : '<p class="gris">Sin egresos este mes.</p>') + '</div>' +
'<div class="tarjeta"><h3 style="margin-top:0">Flujo por semana</h3><p class="gris" style="margin-top:0">Días cerrados: ' + x.dias.cerrados + ' de ' + x.dias.total + '</p>' +
(x.semanas.length ? '<table class="ct-tab"><thead><tr><th>Semana</th><th class="n">Entró</th><th class="n">Salió</th><th class="n">Neto</th></tr></thead><tbody>' + x.semanas.map(function (s) {
return '<tr><td>Semana ' + s.semana + '<div class="ct-bar"><i style="width:' + s.ent / maxS * 100 + '%;background:#12b886"></i></div><div class="ct-bar"><i style="width:' + s.sal / maxS * 100 + '%;background:#e5484d"></i></div></td><td class="n">' + esc(pesos(s.ent)) + '</td><td class="n">' + esc(pesos(s.sal)) + '</td><td class="n"><b class="' + (s.ent - s.sal >= 0 ? 'ct-up' : 'ct-dn') + '">' + esc(firmado(s.ent - s.sal)) + '</b></td></tr>';
}).join('') + '</tbody></table>' : '<p class="gris">Sin movimientos este mes.</p>') + '</div></div>';
}).catch(function (e) { if ($('ctI')) errorEn($('ctI'), e); });
}

window.MOD_contabilidad = { vista: vista };
})();
