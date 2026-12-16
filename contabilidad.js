(function () {
var C = { tab: 'DIA', fecha: '', mes: '' };
var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
var TIPOS = { INGRESO: ['Ingreso', '#0e7553', '#e7f8f0'], EGRESO: ['Egreso', '#c92a2a', '#fdecec'], TRASLADO: ['Traslado', '#0a6cff', '#e8f1ff'], GMF: ['4x1000', '#8a5a00', '#fff3cd'] };
var st = document.createElement('style');
st.textContent =
'.ct-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:4px 0 16px}.ct-top .esp{flex:1}' +
'.ct-fecha{display:flex;align-items:center;gap:10px;font:900 18px Nunito,sans-serif;color:#0b1b33}.ct-fecha button{width:42px;height:42px;padding:0;border-radius:12px;font-size:18px;color:#0a5fd8}' +
'.ct-est{font:800 13px Nunito,sans-serif;border-radius:99px;padding:5px 14px;background:#fff4d6;color:#8a5a00;border:1px solid #f6dc95}.ct-est.ok{background:#e3f7ee;color:#0b7a50;border-color:#b5e6cf}' +
'.ct-cu{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:0 0 16px}' +
'.ct-c{background:var(--vidrio,#fff);border:1px solid var(--borde-v,#e3e8ee);box-shadow:var(--sombra-v,none);border-radius:18px;padding:16px 18px;position:relative;overflow:hidden}' +
'.ct-c:before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--c,#0a6cff)}' +
'.ct-c h4{margin:0 0 2px;font:900 13px Nunito,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#5f6b79}.ct-c .tit{font-size:12px;color:#8592a3;margin-bottom:8px}' +
'.ct-c b.s{display:block;font:900 26px Nunito,sans-serif;color:#0b1b33}.ct-c .d{font:800 13px Nunito,sans-serif}.ct-up{color:#0e9f6e}.ct-dn{color:#e5484d}' +
'.ct-c dl{display:grid;grid-template-columns:1fr auto;gap:3px 10px;margin:10px 0 0;font-size:13px}.ct-c dt{color:#5f6b79}.ct-c dd{margin:0;text-align:right;font-weight:800;color:#1f2933}' +
'.ct-tp{margin-top:10px;font-size:12px;color:#5f6b79}.ct-tp i{display:block;height:6px;border-radius:9px;background:#e6edf6;margin-top:5px;overflow:hidden}.ct-tp i s{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#38a3ff,#0a6cff)}' +
'.ct-tp.over i s{background:linear-gradient(90deg,#ffb066,#e5484d)}.ct-tp.over{color:#b4232a;font-weight:700}' +
'.ct-c.tot{background:linear-gradient(135deg,#1fb6ff,#0a6cff 55%,#0047e0);color:#fff;border:0}.ct-c.tot:before{display:none}.ct-c.tot h4,.ct-c.tot .tit,.ct-c.tot dt,.ct-c.tot .ct-tp{color:rgba(255,255,255,.85)}.ct-c.tot b.s,.ct-c.tot dd{color:#fff}.ct-c.tot .d{color:#c6ff3d}' +
'.ct-cr td{vertical-align:middle}.ct-cr input{width:150px;max-width:100%;text-align:right;font-weight:800;margin:0}.ct-cr input.mal{background:#fff1f1;border-color:#f2b8b8}.ct-info{background:#eef5ff;border:1px solid #cfe0fb;color:#0a5bd6;border-radius:14px;padding:12px 16px;font-size:14px;margin-top:12px}.ct-cuad{display:inline-block;margin-top:8px;font-size:12px;font-weight:800;border-radius:99px;padding:2px 9px}.ct-cuad.ok{background:#e7f8f0;color:#0e7553}.ct-cuad.no{background:#fdecec;color:#c92a2a}' +
'.ct-g{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:14px;align-items:start}.ct-h{display:flex;align-items:center;gap:8px;margin:0 0 12px}.ct-h h3{margin:0;flex:1}.ct-h small{font:700 13px Nunito,sans-serif;color:#5f6b79}' +
'.ct-tab{width:100%;border-collapse:collapse;font-size:14px}.ct-tab th{text-align:left;font:900 11px Nunito,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#5f6b79;padding:10px 8px;border-bottom:1px solid #e3eaf3;background:#f6f9fd}' +
'.ct-tab td{padding:11px 8px;border-bottom:1px solid #eef2f7;vertical-align:top}.ct-tab .n{text-align:right;white-space:nowrap;font-weight:800}.ct-tab .cat{display:block;font-size:12.5px;color:#8592a3}' +
'.ct-tab tr.mv{cursor:pointer}.ct-tab tr.mv:hover td{background:#f8fbff}.ct-tab tr.an td{color:#9aa5b1;text-decoration:line-through}' +
'.ct-tab tr.gmf td{background:#fbfcfe;color:#5f6b79;font-size:13px;padding-top:6px;padding-bottom:6px}.ct-tab tr.gmf td:first-child{padding-left:26px}.ct-tab tr.tot td{font-weight:900;background:#f6f9fd;border-top:1px solid #e3eaf3}' +
'.ct-tab .cu{font-weight:800;color:#1f2933}.ct-ane{display:inline-flex;align-items:center;gap:4px;color:#5f6b79;font-size:12.5px;font-weight:700;background:none;border:0;box-shadow:none;padding:0}.ct-ane svg{width:14px;height:14px}' +
'.ct-et{display:inline-block;border-radius:99px;padding:3px 9px;font:800 11px Nunito,sans-serif;white-space:nowrap}' +
'.ct-pc .it{display:flex;gap:10px;align-items:center;padding:12px 0;border-bottom:1px solid #e6edf6}.ct-pc .it:last-child{border:0}.ct-pc .it .x{flex:1;min-width:0}.ct-pc .it .x b{display:block;font-size:14px}.ct-pc .it .x small{color:#5f6b79;font-size:12.5px}' +
'.ct-pc .v{font:900 15px Nunito,sans-serif;color:#0e9f6e;white-space:nowrap}.ct-pc .bt{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;align-items:center}.ct-pc .bt button{padding:6px 12px;font-size:13px;border-radius:10px}.ct-pc .bt span{font-size:12px;color:#5f6b79}' +
'.ct-n{font:800 12px Nunito,sans-serif;background:#eaf2ff;color:#0a5bd6;padding:3px 9px;border-radius:99px}' +
'.ct-tipo{display:flex;gap:4px;margin:0 0 14px;padding:5px;border-radius:14px;background:#eef3fa;border:1px solid #e1e9f4}.ct-tipo button{flex:1;background:transparent;border:0;box-shadow:none;color:#5f6b79;font:800 15px Nunito,sans-serif;padding:10px;border-radius:10px}.ct-tipo button.on{background:#fff;box-shadow:0 4px 12px -6px rgba(16,42,84,.25);color:var(--tc)}.ct-lb{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.ct-lb .link{font-size:13px;font-weight:800}.ct-sop{display:flex;align-items:center;gap:10px;border:1.5px dashed #b9cbe4;background:#f5f9ff;border-radius:14px;padding:12px 16px;cursor:pointer;font-weight:800;color:#1f2933}.ct-sop svg{width:18px;height:18px;color:#5f6b79;flex:0 0 18px}.ct-sop span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ct-sop span.gris{font-weight:600;color:#8a96a3}.ct-sop em{font-style:normal;color:#0a6cff}.ct-sop input{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}' +
'.ct-pl{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px}.ct-pl>span{font:800 14px Nunito,sans-serif;color:#5f6b79;margin-right:4px}.ct-pl button{padding:6px 14px;font:800 13px Nunito,sans-serif;border-radius:99px;background:#f1f5fb;border:1px solid #e1e9f4;box-shadow:none;color:#1f2933}' +
'.ct-f2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}.ct-gmf{background:#fff7e0;color:#8a5a00;border-radius:12px;padding:8px 12px;font-size:13px;margin-top:8px}' +
'.ct-av{background:#fff7e0;color:#8a5a00;border-radius:14px;padding:10px 14px;font-size:13px;margin-bottom:12px}' +
'.ct-cat{display:grid;grid-template-columns:150px 1fr 110px;align-items:center;gap:12px;margin:10px 0;font-size:14px}.ct-cat b{text-align:right}.ct-cb{display:block}.ct-cat i{display:block;height:12px;border-radius:99px;background:linear-gradient(90deg,#ffb066,#f08c2e)}.ct-gi{grid-template-columns:1fr 1fr}@media(max-width:900px){.ct-gi{grid-template-columns:1fr}.ct-cat{grid-template-columns:110px 1fr 96px}}' +
'.ct-cf{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}.ct-cf h3{margin:0 0 4px}.ct-cf p.gris{margin:0 0 12px;font-size:13px}' +
'.ct-li{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #eef2f7;font-size:14px}.ct-li:last-child{border:0}.ct-li b{flex:1}.ct-li .gris{font-size:12.5px}' +
'.ct-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}.ct-chips span{font:800 12.5px Nunito,sans-serif;border:1px solid #dbe4ef;background:#fff;border-radius:99px;padding:5px 11px;color:#33475b}' +
'.ct-ml{display:none}' +
'@media(max-width:900px){.ct-cu{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ct-g,.ct-cf{grid-template-columns:1fr}.ct-c{padding:13px 14px}.ct-c b.s{font-size:20px}.ct-c dl{font-size:12px}}' +
'@media(max-width:640px){.ct-tab.mov{display:none}.ct-ml{display:flex;flex-direction:column}.ct-f2{grid-template-columns:1fr}.ct-fecha{font-size:15px}.ct-top .esp{display:none}.ct-top>button{flex:1}.ct-c dl{grid-template-columns:1fr}.ct-c dd{text-align:left;margin-bottom:4px}}' +
'.ct-mc{border-top:1px solid #e6edf6;padding:12px 4px;cursor:pointer}.ct-mc b{font-size:14px}.ct-mc .cnc{font-size:14px;margin-top:2px}.ct-mc .gris{font-size:12px}.ct-mt{display:flex;justify-content:space-between;gap:10px;background:#f5f8fc;border-radius:12px;padding:12px;font-weight:900;font-size:14px;margin-top:6px}';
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
cont.innerHTML = tabsHtml([['DIA', 'Movimiento diario'], ['INF', 'Informes'], ['CFG', 'Configuración']], C.tab) + '<div id="ctC"></div>';
$$('.tabs2 button', cont).forEach(function (b) { b.onclick = function () { C.tab = b.getAttribute('data-t'); pintar(); }; });
({ DIA: dia, INF: informes, CFG: configuracion })[C.tab]($('ctC'));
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

var DIAS_S = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
var CLIP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"/></svg>';
var INFO_CU = { EFECTIVO: ['Caja de la oficina', '#12a594'], C672: ['Bancolombia', '#0a6cff'], C1013: ['Bancolombia', '#f08c2e'] };
function fechaTexto(f) { var d = new Date(f + 'T12:00:00Z'); return DIAS_S[d.getUTCDay()] + ' ' + d.getUTCDate() + ' de ' + MESES[d.getUTCMonth()] + ' de ' + d.getUTCFullYear(); }
function diaMas(f, n) { return new Date(Date.parse(f + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
function irDia(f) { C.fecha = f; C.cont.querySelector('#ctC').innerHTML = cargando('Cargando…'); cargar(); }
function millones(v) { return (v / 1e6).toFixed(1).replace('.', ',') + ' M'; }

function dia(c) {
var r = C.r, cerrado = r.dia && r.dia.cerrado, editable = !cerrado && r.fecha >= r.inicio.fecha;
var tot = { ayer: 0, ent: 0, sal: 0, hoy: 0 };
r.cuentas.forEach(function (x) { tot.ayer += x.ayer; tot.ent += x.ent; tot.sal += x.sal; tot.hoy += x.hoy; });
var dif = function (x) { var d = x.hoy - x.ayer; return '<span class="d ' + (d >= 0 ? 'ct-up' : 'ct-dn') + '">' + (d >= 0 ? '▲ +' : '▼ −') + esc(pesos(Math.abs(d))) + ' frente a ayer</span>'; };
var filas = function (x) { return '<dl><dt>Saldo de ayer</dt><dd>' + esc(pesos(x.ayer)) + '</dd><dt>Entradas</dt><dd class="ct-up">+' + esc(pesos(x.ent)) + '</dd><dt>Salidas</dt><dd class="ct-dn">−' + esc(pesos(x.sal)) + '</dd></dl>'; };
var html = '';
if (r.sinCerrar && r.sinCerrar.length) html += '<div class="ct-av">Días sin cerrar: ' + r.sinCerrar.map(function (f) { return '<a href="#" class="enlace" data-ir="' + f + '">' + esc(fechaAmable(f)) + '</a>'; }).join(', ') + '.</div>';
html += '<div class="ct-top"><div class="ct-fecha"><button class="sec" id="ctAnt" aria-label="Día anterior"' + (r.fecha <= r.inicio.fecha ? ' disabled' : '') + '>‹</button><span>' + esc(fechaTexto(r.fecha)) + '</span>' +
'<button class="sec" id="ctSig" aria-label="Día siguiente"' + (r.fecha >= r.hoy ? ' disabled' : '') + '>›</button></div>' +
(cerrado ? '<span class="ct-est ok">Día cerrado por ' + esc(r.dia.por) + '</span>' : r.fecha < r.inicio.fecha ? '' : '<span class="ct-est">Día abierto · sin cerrar</span>') +
(r.fecha !== r.hoy ? '<button class="sec" id="ctHoy">Hoy</button>' : '') + '<span class="esp"></span>' +
(editable ? '<button class="sec" id="ctCerrar">Cerrar el día</button><button id="ctNuevo">+ Registrar movimiento</button>' :
cerrado && r.puedeAdmin ? '<button class="sec" id="ctReabrir">Reabrir el día</button>' : '') + '</div>';
html += '<div class="ct-cu">' + r.cuentas.map(function (x) {
var inf = INFO_CU[x.id] || ['', '#0a6cff'], tp;
if (x.tope) { var over = x.usadoMes > x.tope; tp = '<div class="ct-tp' + (over ? ' over' : '') + '">' + (over ? 'Tope exento superado: cobra 4x1000' : 'Exento de 4x1000 este mes') + ' · ' + millones(x.usadoMes) + ' de ' + millones(x.tope) + '<i><s style="width:' + Math.min(100, x.usadoMes / x.tope * 100) + '%"></s></i></div>'; }
else tp = '<div class="ct-tp">Sin 4x1000</div>';
var cu = cerrado && isFinite(x.real) ? (x.real === x.hoy ? '<span class="ct-cuad ok">✓ Cuadra</span>' : '<span class="ct-cuad no">Descuadre de ' + esc(firmado(x.real - x.hoy)) + '</span>') : '';
return '<div class="ct-c" style="--c:' + inf[1] + '"><h4>' + esc(x.nombre) + '</h4><div class="tit">' + esc(inf[0]) + '</div><b class="s">' + esc(pesos(x.hoy)) + '</b>' + dif(x) + filas(x) + tp + cu + '</div>';
}).join('') + '<div class="ct-c tot"><h4>Total</h4><div class="tit">Las tres cuentas</div><b class="s">' + esc(pesos(tot.hoy)) + '</b>' + dif(tot) + filas(tot) + '<div class="ct-tp">Traslados no suman como entrada ni salida</div></div></div>';
var movs = r.movimientos.slice().sort(function (a, b) { return a.creado < b.creado ? -1 : a.creado > b.creado ? 1 : a.tipo === 'GMF' ? 1 : -1; });
var nGmf = movs.filter(function (m) { return m.tipo === 'GMF' && !m.anulado; }).length, nMov = movs.length - nGmf;
var cuentaTxt = function (m) { return m.tipo === 'TRASLADO' ? esc(nomCuenta(m.cuenta).replace('Cuenta ', '')) + ' → ' + esc(nomCuenta(m.destino).replace('Cuenta ', '')) : esc(nomCuenta(m.cuenta)); };
var valTxt = function (m) { return '<td class="n ' + (m.tipo === 'INGRESO' ? 'ct-up' : m.tipo === 'TRASLADO' ? '' : 'ct-dn') + '">' + signo(m) + esc(pesos(m.valor)) + '</td>'; };
var sop = function (m) { return m.soporte ? '<button class="ct-ane" data-sop="' + esc(m.id) + '">' + CLIP + ' Ver</button>' : '<span class="gris">—</span>'; };
var tabla = movs.length ? '<div style="overflow:auto"><table class="ct-tab mov"><thead><tr><th>Tipo</th><th>Cuenta</th><th>Concepto</th><th>Relación</th><th>Soporte</th><th class="n">Valor</th></tr></thead><tbody>' + movs.map(function (m) {
if (m.tipo === 'GMF') return '<tr class="gmf' + (m.anulado ? ' an' : '') + '"><td colspan="5">↳ 4x1000 automático · Gastos bancarios</td>' + valTxt(m) + '</tr>';
return '<tr class="mv' + (m.anulado ? ' an' : '') + '" data-mv="' + esc(m.id) + '"><td>' + etiqueta(m.tipo) + '</td><td class="cu">' + cuentaTxt(m) + '</td><td>' + esc(m.concepto) +
'<span class="cat">' + esc([m.categoria, m.tercero].filter(String).join(' · ')) + (m.anulado ? ' · Anulado: ' + esc(m.motivo) : '') + '</span></td><td>' + relacion(m) + '</td><td>' + sop(m) + '</td>' + valTxt(m) + '</tr>';
}).join('') + '<tr class="tot"><td colspan="5">Entradas ' + esc(pesos(tot.ent)) + ' · Salidas ' + esc(pesos(tot.sal)) + '</td><td class="n ' + (tot.hoy - tot.ayer >= 0 ? 'ct-up' : 'ct-dn') + '">' + firmado(tot.hoy - tot.ayer) + '</td></tr></tbody></table></div>' +
'<div class="ct-ml">' + movs.map(function (m) {
return '<div class="ct-mc"' + (m.tipo !== 'GMF' ? ' data-mv="' + esc(m.id) + '"' : '') + (m.anulado ? ' style="opacity:.55;text-decoration:line-through"' : '') + '><div style="display:flex;justify-content:space-between;gap:8px">' + etiqueta(m.tipo) + '<b class="' + (m.tipo === 'INGRESO' ? 'ct-up' : m.tipo === 'TRASLADO' ? '' : 'ct-dn') + '">' + signo(m) + esc(pesos(m.valor)) + '</b></div><b>' + cuentaTxt(m) + '</b><div class="cnc">' + esc(m.concepto) + '</div><div class="gris">' + [m.categoria, m.tercero].filter(Boolean).map(esc).join(' · ') + '</div></div>';
}).join('') + '<div class="ct-mt"><span>Entradas ' + esc(pesos(tot.ent)) + ' · Salidas ' + esc(pesos(tot.sal)) + '</span><span class="' + (tot.hoy - tot.ayer >= 0 ? 'ct-up' : 'ct-dn') + '">' + firmado(tot.hoy - tot.ayer) + '</span></div></div>' : '<p class="gris">No hay movimientos este día.</p>';
var pc = (r.porConfirmar || []);
var ttlMov = r.fecha === r.hoy ? 'Movimientos de hoy' : 'Movimientos del ' + Number(r.fecha.slice(8)) + ' de ' + MESES[Number(r.fecha.slice(5, 7)) - 1];
html += '<div class="ct-g"><div class="tarjeta"><div class="ct-h"><h3>' + esc(ttlMov) + '</h3>' + (movs.length ? '<small>' + nMov + (nMov === 1 ? ' movimiento' : ' movimientos') + (nGmf ? ' · ' + nGmf + ' de 4x1000' : '') + '</small>' : '') + '</div>' + tabla + '</div>' +
'<div class="tarjeta ct-pc"><div class="ct-h"><h3>Por confirmar <span class="ct-n">' + pc.length + '</span></h3></div>' +
(pc.length ? '<p class="gris" style="margin:0 0 4px;font-size:13px">Pagos registrados en las órdenes. Confirme la cuenta y quedan en el día.</p>' + pc.map(function (p) {
var ef = p.forma === 'EFECTIVO';
return '<div class="it"><div class="x"><b>' + esc(p.idOds) + ' · ' + (ef ? 'Efectivo' : 'Transferencia') + '</b><small>' + esc(p.cliente) + (p.referencia ? ' · referencia ' + esc(p.referencia) : '') + (p.fecha !== r.fecha ? ' · ' + esc(fechaAmable(p.fecha)) : '') + '</small>' +
'<div class="bt">' + (p.cuenta ? '<button data-conf="' + esc(p.idOds) + '" data-c="EFECTIVO">Confirmar en Efectivo</button>' : '<span>¿A qué cuenta entró?</span><button class="sec" data-conf="' + esc(p.idOds) + '" data-c="C672">672</button><button class="sec" data-conf="' + esc(p.idOds) + '" data-c="C1013">1013</button>') +
'<button class="link" data-desc="' + esc(p.idOds) + '">No aplica</button></div></div><span class="v">+' + esc(pesos(p.valor)) + '</span></div>';
}).join('') : '<p class="gris" style="margin:0">No hay pagos de órdenes por confirmar.</p>') + '</div></div>';
c.innerHTML = html;
if ($('ctAnt')) $('ctAnt').onclick = function () { irDia(diaMas(r.fecha, -1)); };
if ($('ctSig')) $('ctSig').onclick = function () { irDia(diaMas(r.fecha, 1)); };
if ($('ctHoy')) $('ctHoy').onclick = function () { irDia(''); };
$$('[data-ir]', c).forEach(function (a) { a.onclick = function (e) { e.preventDefault(); irDia(a.getAttribute('data-ir')); }; });
if ($('ctNuevo')) $('ctNuevo').onclick = function () { registrar(); };
if ($('ctCerrar')) $('ctCerrar').onclick = cerrarDia;
if ($('ctReabrir')) $('ctReabrir').onclick = reabrir;
$$('[data-mv]', c).forEach(function (t) { t.onclick = function (e) { if (e.target.closest('a,button')) return; detalleMov(t.getAttribute('data-mv'), editable); }; });
$$('[data-sop]', c).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); verSoporte(b.getAttribute('data-sop')); }; });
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
function verSoporte(id) { var w = window.open('', '_blank'); api('adminContaSoporte', id).then(function (x) { if (w) w.location = x.url; else location.href = x.url; }).catch(function (e) { if (w) w.close(); falla(e); }); }
function detalleMov(id, editable) {
var mv = C.r.movimientos.filter(function (x) { return x.id === id; })[0]; if (!mv) return;
var fila = function (t, v) { return v ? '<div class="ct-li"><span class="gris" style="width:120px">' + t + '</span><b>' + v + '</b></div>' : ''; };
var m = modal(mv.concepto, '<div style="margin-bottom:8px">' + etiqueta(mv.tipo) + '</div>' +
fila('Valor', signo(mv) + esc(pesos(mv.valor))) + fila('Cuenta', esc(nomCuenta(mv.cuenta)) + (mv.destino ? ' → ' + esc(nomCuenta(mv.destino)) : '')) + fila('Categoría', esc(mv.categoria || '')) + fila('Tercero', esc(mv.tercero || '')) +
fila('Relación', mv.idOds || mv.factura ? relacion(mv) : '') + fila('Observaciones', esc(mv.obs || '')) + fila('Registró', esc(mv.por || '')) + (mv.anulado ? fila('Anulado', esc(mv.motivo || '')) : '') +
'<div class="acciones der">' + (mv.soporte ? '<button class="sec" id="dmSop">' + CLIP + ' Ver soporte</button>' : '') + (editable && !mv.anulado ? '<button class="sec" id="dmAn" style="color:#c92a2a">Anular</button>' : '') + '</div>', 520);
if ($('dmSop')) $('dmSop').onclick = function () { verSoporte(id); };
if ($('dmAn')) $('dmAn').onclick = function () { m.remove(); anular(id); };
}

function configuracion(c) {
var r = C.r, ini = r.inicio || {};
var cats = function (t) { return '<div class="ct-chips">' + (r.categorias[t] || []).map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>'; };
c.innerHTML = '<div class="ct-cf"><div class="tarjeta"><h3>Cuentas</h3><p class="gris">Saldos con los que arrancó la contabilidad el ' + esc(ini.fecha ? fechaTexto(ini.fecha).toLowerCase() : '') + '.</p>' +
r.cuentasNombres.map(function (cu) { var inf = INFO_CU[cu[0]] || ['']; return '<div class="ct-li"><b>' + esc(cu[1]) + ' <span class="gris" style="font-weight:600">' + esc(inf[0]) + '</span></b><span>' + esc(pesos(Number((ini.saldos || {})[cu[0]]) || 0)) + '</span></div>'; }).join('') +
'<h3 style="margin-top:18px">4x1000</h3><p class="gris">Tope exento por cuenta bancaria al mes: <b>' + esc(pesos(r.tope)) + '</b> (350 UVT). Lo que sale por encima del tope paga el 0,4 % y queda como Gastos bancarios. Efectivo no paga 4x1000.</p></div>' +
'<div class="tarjeta"><h3>Categorías</h3><p class="gris">Las que salen al registrar un movimiento.</p><b style="font-size:13px">Egresos</b>' + cats('EGRESO') + '<b style="font-size:13px">Ingresos</b>' + cats('INGRESO') +
'<div class="acciones"><button class="sec" data-nc="EGRESO">+ Categoría de egreso</button><button class="sec" data-nc="INGRESO">+ Categoría de ingreso</button></div>' +
'<h3 style="margin-top:18px">Plantillas</h3><p class="gris">Movimientos que se repiten. Se guardan al registrar un movimiento con "Guardar como plantilla".</p>' +
(r.plantillas.length ? r.plantillas.map(function (pl) { return '<div class="ct-li"><b>' + esc(pl.nombre) + '</b><span class="gris">' + esc((TIPOS[pl.tipo] || [''])[0] + (pl.valor ? ' · ' + pesos(num(pl.valor)) : '')) + '</span><button class="link" data-qp="' + esc(pl.nombre) + '">Quitar</button></div>'; }).join('') : '<p class="gris" style="margin:0">Todavía no hay plantillas.</p>') + '</div></div>';
$$('[data-nc]', c).forEach(function (b) {
b.onclick = function () {
var t = b.getAttribute('data-nc'), mm = modal(t === 'EGRESO' ? 'Nueva categoría de egreso' : 'Nueva categoría de ingreso', '<label for="cfN">Nombre</label><input id="cfN" maxlength="40"><div class="acciones der"><button id="cfOk">Guardar</button></div>', 420);
$('cfOk').onclick = function () { var bb = this; bb.disabled = true; api('adminContaCategoria', t, $('cfN').value).then(function (cs) { r.categorias = cs; mm.remove(); configuracion(c); }).catch(function (e) { bb.disabled = false; falla(e); }); };
};
});
$$('[data-qp]', c).forEach(function (b) {
b.onclick = function () { confirmar('¿Quitar la plantilla ' + b.getAttribute('data-qp') + '?', 'Quitar').then(function (si) { if (si) api('adminContaQuitarPlantilla', b.getAttribute('data-qp')).then(function (l) { r.plantillas = l; configuracion(c); }).catch(falla); }); };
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

var IC_CLIP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.5l-8.6 8.6a5 5 0 0 1-7.1-7.1l8.6-8.6a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l8-8"/></svg>';
function leerRelacion(txt) {
var partes = String(txt || '').split(/[,;]+/).map(function (x) { return x.trim(); }).filter(Boolean), ods = '', resto = [];
partes.forEach(function (x) { if (!ods && /^(ODS|GA|SC|PC)-\d+$/i.test(x)) ods = x.toUpperCase(); else resto.push(x); });
return { idOds: ods, factura: resto.join(', ').slice(0, 40) };
}
function registrar(pl) {
var r = C.r, d = pl || { tipo: 'EGRESO', cuenta: 'EFECTIVO' };
var opCuenta = function (sel, sin) { return r.cuentasNombres.filter(function (c) { return c[0] !== sin; }).map(function (c) { return '<option value="' + c[0] + '"' + (c[0] === sel ? ' selected' : '') + '>' + esc(c[1]) + '</option>'; }).join(''); };
var m = modal('Registrar movimiento', '<div id="rgB"></div>', 620);
function cuerpo() {
var cats = r.categorias[d.tipo] || [];
var COL = { INGRESO: '#0e7553', EGRESO: '#c92a2a', TRASLADO: '#0a5bd6' };
var rel = [d.idOds, d.factura].filter(Boolean).join(', ');
$('rgB').innerHTML = (r.plantillas.length ? '<div class="ct-pl"><span>Plantillas:</span>' + r.plantillas.map(function (p, i) { return '<button class="sec" data-pl="' + i + '">' + esc(p.nombre) + '</button>'; }).join('') + '</div>' : '') +
'<div class="ct-tipo" role="tablist">' + ['INGRESO', 'EGRESO', 'TRASLADO'].map(function (t) { return '<button type="button" role="tab" class="' + (d.tipo === t ? 'on' : '') + '" style="--tc:' + COL[t] + '" data-tp="' + t + '">' + TIPOS[t][0] + '</button>'; }).join('') + '</div>' +
'<div class="ct-f2"><label>Fecha *<input type="date" id="rgF" value="' + esc(d.fecha || r.fecha) + '" min="' + esc(r.inicio.fecha) + '" max="' + esc(r.hoy) + '"></label>' +
'<label>' + (d.tipo === 'TRASLADO' ? 'Sale de *' : 'Cuenta *') + '<select id="rgC">' + opCuenta(d.cuenta) + '</select></label>' +
(d.tipo === 'TRASLADO' ? '<label>Entra a *<select id="rgD">' + opCuenta(d.destino, d.cuenta) + '</select></label><span></span>' :
'<label><span class="ct-lb">Categoría *<button type="button" class="link" id="rgKn">+ Nueva categoría</button></span><select id="rgK">' + cats.map(function (k) { return '<option' + (k === d.categoria ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</select></label>' +
'<label>Tercero<input id="rgE" list="rgEL" maxlength="120" value="' + esc(d.tercero || '') + '" placeholder="Cliente o proveedor"><datalist id="rgEL">' +
r.terceros.concat((AD.clientes || []).slice(0, 3000).map(function (x) { return x.nombre; })).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist></label>') + '</div>' +
'<label>Concepto *<input id="rgT" maxlength="200" value="' + esc(d.concepto || '') + '" placeholder="' + (d.tipo === 'EGRESO' ? 'Ej.: Compra de tubería 3/8' : d.tipo === 'INGRESO' ? 'Ej.: Pago ODS-120' : 'Ej.: Consignación del efectivo') + '"></label>' +
'<div class="ct-f2"><label>Valor *<input id="rgV" inputmode="numeric" placeholder="$0" style="font-weight:900" value="' + (d.valor ? '$' + Number(d.valor).toLocaleString('es-CO') : '') + '"></label>' +
'<label>Relación con ODS o factura<input id="rgO" list="rgOL" maxlength="60" placeholder="ODS-123, FV-2-61" value="' + esc(rel) + '"><datalist id="rgOL">' + r.ordenes.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.cliente) + '</option>'; }).join('') + '</datalist></label></div>' +
(d.tipo === 'EGRESO' ? '<label>Soporte * (obligatorio en egresos)<span class="ct-sop" id="rgSz" tabindex="0" role="button">' + IC_CLIP + '<span class="gris" id="rgSn">Foto o PDF del comprobante</span><em id="rgSc">Adjuntar</em><input type="file" id="rgS" accept="image/jpeg,image/png,application/pdf"></span></label>' : '') +
'<label>Observaciones<textarea id="rgOb" rows="3" maxlength="1000">' + esc(d.obs || '') + '</textarea></label>' +
'<div id="rgG"></div><label class="chk" style="margin-top:10px"><input type="checkbox" id="rgPl"> Guardar como plantilla</label>' +
'<input id="rgPn" maxlength="60" placeholder="Nombre de la plantilla (ej.: Arriendo)" style="display:none">' +
'<div class="acciones der"><button type="button" class="sec" id="rgNo">Cancelar</button><button id="rgOk">Guardar movimiento</button></div>';
montoEnVivo($('rgV'));
$$('[data-tp]', m).forEach(function (b) { b.onclick = function () { leerForm(); d.tipo = b.getAttribute('data-tp'); d.categoria = ''; cuerpo(); }; });
$$('[data-pl]', m).forEach(function (b) { b.onclick = function () { var p = r.plantillas[Number(b.getAttribute('data-pl'))]; d = Object.assign({}, p, { fecha: $('rgF').value }); cuerpo(); }; });
$('rgC').onchange = function () { leerForm(); cuerpo(); };
if ($('rgKn')) $('rgKn').onclick = function (e) { e.preventDefault(); nuevaCategoria(); };
if ($('rgS')) {
$('rgSz').onclick = function (e) { if (e.target !== $('rgS')) { e.preventDefault(); $('rgS').click(); } };
$('rgSz').onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('rgS').click(); } };
$('rgS').onchange = function () { var f = this.files[0]; $('rgSn').textContent = f ? f.name : 'Foto o PDF del comprobante'; $('rgSn').className = f ? '' : 'gris'; $('rgSc').textContent = f ? 'Cambiar' : 'Adjuntar'; };
}
$('rgNo').onclick = function () { m.remove(); };
$('rgV').addEventListener('input', gmfAviso);
$('rgPl').onchange = function () { $('rgPn').style.display = this.checked ? '' : 'none'; if (this.checked) $('rgPn').focus(); };
$('rgOk').onclick = guardar;
gmfAviso();
}
function leerForm() {
d.fecha = $('rgF').value; d.valor = num($('rgV').value); d.cuenta = $('rgC').value; d.concepto = $('rgT').value;
if ($('rgD')) d.destino = $('rgD').value;
if ($('rgK')) d.categoria = $('rgK').value;
if ($('rgE')) d.tercero = $('rgE').value;
var rel = leerRelacion($('rgO').value); d.idOds = rel.idOds; d.factura = rel.factura; d.obs = $('rgOb').value;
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
idOds: d.idOds, factura: d.factura, obs: d.obs, plantilla: $('rgPl').checked ? $('rgPn').value.trim() : '' };
if (!env.valor) { marcarError($('rgV'), 'Escriba el valor.'); return; }
if (!String(env.concepto).trim()) { marcarError($('rgT'), 'Escriba el concepto.'); return; }
if (d.tipo === 'EGRESO' && !f) { marcarError($('rgSz'), 'Adjunte el soporte del egreso.'); return; }
if ($('rgPl').checked && !env.plantilla) { marcarError($('rgPn'), 'Escriba el nombre de la plantilla.'); return; }
if (f && f.size > 8 * 1024 * 1024) { marcarError($('rgSz'), 'El soporte pesa más de 8 MB.'); return; }
b.disabled = true; b.textContent = 'Guardando…';
var listo = function (dataUrl) {
if (dataUrl) env.soporte = dataUrl;
api('adminContaRegistrar', env).then(function (x) { m.remove(); aviso('Movimiento registrado.', 2000, 'ok'); C.fecha = x.fecha; poner(x); })
.catch(function (e) { b.disabled = false; b.textContent = 'Guardar movimiento'; falla(e); });
};
if (!f) return listo('');
var rd = new FileReader(); rd.onload = function () { listo(rd.result); }; rd.onerror = function () { b.disabled = false; b.textContent = 'Guardar movimiento'; falla(new Error('No se pudo leer el archivo.')); }; rd.readAsDataURL(f);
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
var r = C.r, dm = Number(r.fecha.slice(8)) + ' de ' + MESES[Number(r.fecha.slice(5, 7)) - 1];
var m = modal('Cerrar el día · ' + dm, '<p class="gris" style="margin-top:0">Digite lo que hay de verdad en la caja y en la app de Bancolombia. Al cerrar, el día queda bloqueado.</p>' +
'<div style="overflow:auto"><table class="ct-tab ct-cr"><thead><tr><th>Cuenta</th><th class="n">Calculado</th><th class="n">Saldo real</th><th class="n">Diferencia</th></tr></thead><tbody>' +
r.cuentas.map(function (x) { return '<tr><td class="cu">' + esc(x.nombre) + '</td><td class="n"><b>' + esc(pesos(x.hoy)) + '</b></td><td class="n"><input inputmode="numeric" data-cr="' + x.id + '" placeholder="$0" aria-label="Saldo real de ' + esc(x.nombre) + '"></td><td class="n" data-cc="' + x.id + '"><span class="gris">—</span></td></tr>'; }).join('') +
'</tbody></table></div>' +
'<div id="crE" style="display:none"><label id="crL">Explique el descuadre *<textarea id="crX" rows="3" maxlength="500" placeholder="Ej.: cuota de manejo que cobró el banco"></textarea></label><div class="ct-info" id="crI"></div></div>' +
'<div class="acciones der"><button type="button" class="sec" id="crNo">Cancelar</button><button id="crOk">Cerrar el día</button></div>', 640);
function revisar() {
var desc = [];
$$('[data-cr]', m).forEach(function (i) {
var x = r.cuentas.filter(function (k) { return k.id === i.getAttribute('data-cr'); })[0], box = m.querySelector('[data-cc="' + x.id + '"]');
i.classList.toggle('mal', false);
if (i.value.trim() === '') { box.innerHTML = '<span class="gris">—</span>'; return; }
var dif = num(i.value) - x.hoy;
if (dif) { desc.push({ x: x, dif: dif }); i.classList.toggle('mal', true); }
box.innerHTML = dif ? '<b class="ct-dn">' + esc(firmado(dif)) + '</b>' : '<b class="ct-up">✓ Cuadra</b>';
});
$('crE').style.display = desc.length ? '' : 'none';
$('crOk').textContent = desc.length ? 'Ajustar y cerrar el día' : 'Cerrar el día';
if (desc.length) {
$('crL').firstChild.nodeValue = 'Explique el descuadre de ' + desc.map(function (d) { return d.x.nombre.replace(/^Cuenta /, 'la '); }).join(' y ') + ' *';
$('crI').innerHTML = desc.map(function (d) { return 'Se crea ' + (d.dif < 0 ? 'un egreso' : 'un ingreso') + ' de ' + esc(pesos(Math.abs(d.dif))) + ' en ' + esc(d.x.nombre); }).join('; ') + ' como ajuste de cuadre con esta explicación, y el día cierra cuadrado.';
}
}
$$('[data-cr]', m).forEach(function (i) { montoEnVivo(i); i.addEventListener('input', revisar); });
$('crNo').onclick = function () { m.remove(); };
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
var r = C.r, mes = C.mes || r.hoy.slice(0, 7), primero = r.inicio.fecha.slice(0, 7), ultimo = r.hoy.slice(0, 7);
var mover = function (n) { var d = new Date(Number(mes.slice(0, 4)), Number(mes.slice(5, 7)) - 1 + n, 1); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); };
var nomMes = function (k) { var t = MESES[Number(k.slice(5, 7)) - 1]; return t.charAt(0).toUpperCase() + t.slice(1) + ' de ' + k.slice(0, 4); };
var mesC = MESES[Number(mes.slice(5, 7)) - 1].slice(0, 3);
c.innerHTML = '<div class="ct-top"><div class="ct-fecha"><button class="sec" id="ctMa" aria-label="Mes anterior"' + (mes <= primero ? ' disabled' : '') + '>‹</button><span>' + esc(nomMes(mes)) + '</span><button class="sec" id="ctMs" aria-label="Mes siguiente"' + (mes >= ultimo ? ' disabled' : '') + '>›</button></div><span class="esp"></span>' +
'<button class="sec" id="ctCsv">' + ICON.descargar + 'CSV para el contador</button></div><div id="ctI">' + cargando('Cargando…') + '</div>';
$('ctMa').onclick = function () { C.mes = mover(-1); informes(c); };
$('ctMs').onclick = function () { C.mes = mover(1); informes(c); };
$('ctCsv').onclick = function () {
var fin = mes === ultimo ? r.hoy : mover(1) + '-01';
if (mes !== ultimo) { var x = new Date(fin + 'T12:00:00Z'); x.setUTCDate(0); fin = x.toISOString().slice(0, 10); }
var m = modal('CSV para el contador', '<p class="gris" style="margin-top:0">Todos los movimientos del rango, con cuenta, categoría, tercero, ODS, factura y soporte.</p>' +
'<div class="ct-f2"><label>Desde<input type="date" id="ctD1" value="' + esc(mes + '-01') + '" max="' + esc(r.hoy) + '"></label><label>Hasta<input type="date" id="ctD2" value="' + esc(fin) + '" max="' + esc(r.hoy) + '"></label></div>' +
'<div class="acciones der"><button type="button" class="sec" id="ctCn">Cancelar</button><button id="ctCok">' + ICON.descargar + 'Descargar CSV</button></div>', 480);
$('ctCn').onclick = function () { m.remove(); };
$('ctCok').onclick = function () {
var b = this; b.disabled = true;
api('adminContaMovimientos', $('ctD1').value, $('ctD2').value).then(function (l) {
descargarCSV('contabilidad-' + $('ctD1').value + '-a-' + $('ctD2').value + '.csv', [
{ t: 'Fecha', k: 'fecha' }, { t: 'Tipo', csv: function (m) { return (TIPOS[m.tipo] || [m.tipo])[0]; } }, { t: 'Cuenta', csv: function (m) { return nomCuenta(m.cuenta); } },
{ t: 'Cuenta destino', csv: function (m) { return m.destino ? nomCuenta(m.destino) : ''; } }, { t: 'Concepto', k: 'concepto' }, { t: 'Categoría', k: 'categoria' }, { t: 'Tercero', k: 'tercero' },
{ t: 'Valor', k: 'valor' }, { t: 'ODS', k: 'idOds' }, { t: 'Factura', k: 'factura' }, { t: 'Observaciones', k: 'obs' }, { t: 'Soporte', csv: function (m) { return m.soporte ? 'Sí' : ''; } },
{ t: 'Estado', csv: function (m) { return m.anulado ? 'Anulado: ' + m.motivo : ''; } }, { t: 'Registró', k: 'por' }
], l);
m.remove();
}).catch(function (e) { b.disabled = false; falla(e); });
};
};
leer('adminContaInforme', [mes], function (x) {
if (!$('ctI')) return;
var max = Math.max.apply(null, x.categorias.map(function (k) { return k.valor; }).concat([1]));
$('ctI').innerHTML = cifrasHtml([
['#12b886', 'Entradas del mes', esc(pesosCorto(x.ent)), 'sin traslados'],
['#e5484d', 'Salidas del mes', esc(pesosCorto(x.sal)), x.gmf ? 'con 4x1000' : 'egresos y ajustes'],
['az', 'Flujo neto', esc((x.neto < 0 ? '−' : '+') + pesosCorto(Math.abs(x.neto))), 'entradas − salidas'],
['#f08c00', '4x1000 pagado', esc(pesos(x.gmf)), x.gmf ? 'sobre lo que pasó el tope exento' : 'ninguna cuenta pasó el tope']
]) + '<div class="ct-g ct-gi"><div class="tarjeta"><h3 style="margin-top:0">Egresos por categoría</h3>' +
(x.categorias.length ? x.categorias.map(function (k) { return '<div class="ct-cat"><span>' + esc(k.nombre) + '</span><span class="ct-cb"><i style="width:' + Math.max(1.5, k.valor / max * 100) + '%"></i></span><b>' + esc(pesos(k.valor)) + '</b></div>'; }).join('') : '<p class="gris">Sin egresos este mes.</p>') + '</div>' +
'<div class="tarjeta"><h3 style="margin-top:0">Flujo de caja por semana</h3>' +
(x.semanas.length ? '<div style="overflow:auto"><table class="ct-tab"><thead><tr><th>Semana</th><th class="n">Entradas</th><th class="n">Salidas</th><th class="n">Neto</th><th class="n">Cierre</th></tr></thead><tbody>' + x.semanas.map(function (s) {
var cie = s.dias ? (s.cerrados === s.dias ? '<b class="ct-up">✓ ' + s.cerrados + ' de ' + s.dias + '</b>' : '<b style="color:#b26b00">' + s.cerrados + ' de ' + s.dias + '</b>') : '<span class="gris">—</span>';
return '<tr><td>' + (s.desde ? s.desde + ' al ' + s.hasta + ' ' + mesC : 'Semana ' + s.semana) + '</td><td class="n"><b class="ct-up">' + esc(pesosCorto(s.ent)) + '</b></td><td class="n"><b class="ct-dn">' + esc(pesosCorto(s.sal)) + '</b></td><td class="n"><b>' + esc((s.ent - s.sal < 0 ? '−' : '+') + pesosCorto(Math.abs(s.ent - s.sal))) + '</b></td><td class="n">' + cie + '</td></tr>';
}).join('') + '</tbody></table></div><p class="gris" style="margin:12px 0 0;font-size:13px">Cierre: días cerrados contra el saldo real. Estos egresos reemplazan los gastos fijos estimados en Finanzas.</p>' : '<p class="gris">Sin movimientos este mes.</p>') + '</div></div>';
}).catch(function (e) { if ($('ctI')) errorEn($('ctI'), e); });
}

window.MOD_contabilidad = { vista: vista };
})();
