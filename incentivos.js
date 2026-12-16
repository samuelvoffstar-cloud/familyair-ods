(function () {
var I = { tab: 'META', mes: '' };
var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
var st = document.createElement('style');
st.textContent =
'.in-tab{width:100%;border-collapse:collapse;font-size:13px}.in-tab td,.in-tab th{padding:6px;border-bottom:1px solid #eef1f5;text-align:left;vertical-align:top}.in-tab td.n,.in-tab th.n{text-align:right;white-space:nowrap}' +
'.in-niv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:10px 0}.in-niv div{border:1px solid #e3e8ee;border-radius:12px;padding:10px 12px;background:#fff}.in-niv div.ok{border-color:#12b886;background:#effbf6}' +
'.in-niv b{display:block;font-size:15px}.in-niv small{color:#5f6b79}.in-bar{height:12px;border-radius:99px;background:#eef3f9;overflow:hidden;margin:8px 0}.in-bar i{display:block;height:100%;min-width:12px;background:linear-gradient(90deg,#38a3ff,#0a6cff);border-radius:99px}' +
'.in-falta{color:#b45309;font-size:13px;margin:6px 0}.in-sin{background:#fff7ed}.in-pag{color:#0e7553;font-weight:700;font-size:13px}.in-ens{display:inline-block;background:#fff3cd;color:#8a5a00;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:800;margin-left:6px}' +
'input.in-v{width:110px;padding:5px 7px;font-size:13px;text-align:right}.in-cfg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 16px}.in-cfg label{margin-top:0}' +
'@media(max-width:760px){.in-niv,.in-cfg{grid-template-columns:1fr}}';
document.head.appendChild(st);

function mesTxt(m) { var p = m.split('-'); return MESES[Number(p[1]) - 1] + ' ' + p[0]; }
function meses() {
var l = [], d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + 1);
for (var i = 0; i < 14; i++) { l.push(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2)); d.setMonth(d.getMonth() - 1); }
return l;
}
function vista(cont) { I.cont = cont; cont.innerHTML = cargando('Cargando…'); cargar(); }
function cargar() {
var cont = I.cont;
leer('adminIncentivos', [{ mes: I.mes }], function (t) { I.t = t; if (document.body.contains(cont)) pintar(); }).catch(function (e) { errorEn(cont, e); });
}
function poner(t) { I.t = t; VISTAS_T0('adminIncentivos'); pintar(); }
function falla(e) { aviso(e.message, 6000, 'error'); }

function pintar() {
var t = I.t, cont = I.cont, m = t.meta;
var con = t.contratistas.reduce(function (a, c) { return a + c.total; }, 0), sinV = t.contratistas.reduce(function (a, c) { return a + c.sinValor; }, 0);
var com = t.comercial.reduce(function (a, x) { return a + x.incentivo; }, 0), tec = m.tecnicos.reduce(function (a, x) { return a + x.bono; }, 0);
cont.innerHTML = '<div class="herramientas"><select class="filt" id="inMes" aria-label="Mes">' + meses().map(function (x) { return '<option value="' + x + '"' + (x === t.mes ? ' selected' : '') + '>' + mesTxt(x) + '</option>'; }).join('') + '</select>' +
(t.cuenta ? '' : '<span class="in-ens">Ensayo: cuenta desde ' + esc(mesTxt(t.inicio)) + '</span>') + '</div>' +
cifrasHtml([
['az', 'Meta del equipo', esc(m.nivel ? m.nivel.nombre : 'Sin nivel'), pesosCorto(m.valor) + ' facturado sin suministros'],
['#12b886', 'Bonos técnicos', esc(pesosCorto(tec)), m.tecnicos.length + ' vinculados'],
['#0a6cff', 'Incentivo comercial', esc(pesosCorto(com)), t.comercial.length + ' responsables'],
['#e5484d', 'Contratistas', esc(pesosCorto(con)), sinV ? sinV + ' órdenes sin valor' : 'todas con valor']
]) +
tabsHtml([['META', 'Equipo técnico'], ['COM', 'Comercial'], ['CON', 'Contratistas', t.contratistas.length], ['HIS', 'Pagos'], ['CFG', 'Configuración']], I.tab) + '<div id="inC"></div>';
$$('.tabs2 button', cont).forEach(function (b) { b.onclick = function () { I.tab = b.getAttribute('data-t'); pintar(); }; });
$('inMes').onchange = function () { I.mes = this.value; cont.querySelector('#inC').innerHTML = cargando('Cargando…'); cargar(); };
({ META: meta, COM: comercial, CON: contratistas, HIS: historial, CFG: config })[I.tab]($('inC'));
}

function niveles(l, actual) {
return '<div class="in-niv">' + l.map(function (n) { return '<div class="' + (actual && actual.min >= n.min ? 'ok' : '') + '"><b>' + esc(n.nombre) + ' · ' + esc(pesos(n.valor)) + '</b><small>desde ' + esc(pesosCorto(n.min)) + '</small></div>'; }).join('') + '</div>';
}
function botonPago(clave, valor, pagado) {
if (pagado) return '<span class="in-pag">Pagado ' + esc(fechaAmable(String(pagado.fecha).slice(0, 10))) + '</span> <button class="sec chico" data-pago="' + esc(clave) + '" data-v="0" data-no="1">Quitar</button>';
return valor > 0 ? '<button class="sec chico" data-pago="' + esc(clave) + '" data-v="' + valor + '">Marcar pagado</button>' : '';
}
function enlazarPagos(c) {
$$('[data-pago]', c).forEach(function (b) {
b.onclick = function () {
var no = b.getAttribute('data-no'), clave = b.getAttribute('data-pago'), v = Number(b.getAttribute('data-v'));
confirmar(no ? '¿Quitar la marca de pagado?' : '¿Marcar pagado ' + pesos(v) + ' de ' + mesTxt(I.t.mes) + '?', no ? 'Quitar' : 'Marcar pagado', !!no).then(function (si) {
if (!si) return;
b.disabled = true;
pantallaCarga(api('adminIncPagado', I.t.mes, clave, v, !no), 'Incentivos', no ? 'Quitando la marca…' : 'Marcando como pagado…', null).then(function (t) { aviso(no ? 'Marca quitada.' : 'Marcado como pagado.', 3000, 'exito'); poner(t); }).catch(function (e) { b.disabled = false; falla(e); });
});
};
});
}

function meta(c) {
var m = I.t.meta, max = m.niveles[m.niveles.length - 1].min;
c.innerHTML = '<div class="tarjeta"><h3>Meta del equipo técnico · ' + esc(mesTxt(I.t.mes)) + '</h3>' +
'<p>Valor facturado del mes: <b>' + esc(pesos(m.valor)) + '</b> (servicios liquidados en el mes, antes de IVA, sin suministros' + (m.retornos.length ? '; descuenta ' + m.retornos.length + ' retorno(s)' : '') + ').</p>' +
'<div class="in-bar"><i style="width:' + Math.max(0, Math.min(100, Math.round(m.valor * 100 / max))) + '%"></i></div>' + niveles(m.niveles, m.nivel) +
(m.siguiente ? '<p><b>Para decirle al equipo:</b> faltan ' + m.faltanMant + ' mantenimientos para el nivel ' + esc(m.siguiente.nombre) + ' (' + esc(pesos(m.siguiente.valor)) + ' cada uno).</p><p class="gris">Faltan ' + esc(pesos(m.falta)) + '; un mantenimiento promedio de los últimos 12 meses vale ' + esc(pesos(m.promMant)) + '. A los técnicos no se les dice la facturación.</p>' :
'<p><b>Nivel máximo alcanzado.</b></p>') + '</div>' +
'<div class="tarjeta"><h3>Bono de cada vinculado</h3><p class="gris">Mismo valor para los dos, proporcional a los días trabajados (lunes a sábado sin festivos). Lucas no entra. Bonificación no salarial por escrito (art. 128).</p>' +
(m.tecnicos.length ? '<table class="in-tab"><tr><th>Técnico</th><th class="n">Días trabajados</th><th class="n">Bono</th><th></th></tr>' + m.tecnicos.map(function (x) {
return '<tr><td>' + esc(x.nombre) + '</td><td class="n"><input class="in-v" type="number" min="0" max="31" data-dias="' + esc(x.usuario) + '" value="' + x.dias + '" aria-label="Días de ' + esc(x.nombre) + '"> / ' + x.habiles + '</td><td class="n"><b>' + esc(pesos(x.bono)) + '</b></td><td class="n">' + (I.t.cuenta ? botonPago('T:' + x.usuario, x.bono, x.pagado) : '') + '</td></tr>';
}).join('') + '</table>' : '<p class="gris">No hay técnicos vinculados activos. Escójalos en Configuración.</p>') + '</div>' +
'<div class="tarjeta"><h3>Órdenes que suman (' + m.ordenes.length + ')</h3>' + tablaOrdenes(m.ordenes.concat(m.retornos.map(function (r) { return { id: r.id, cliente: r.cliente, tipo: 'Retorno (descuenta)', valor: -r.valor }; }))) + '</div>';
$$('[data-dias]', c).forEach(function (inp) {
inp.onchange = function () {
api('adminIncDias', I.t.mes, inp.getAttribute('data-dias'), inp.value).then(function (t) { aviso('Días guardados.', 2500, 'exito'); poner(t); }).catch(falla);
};
});
enlazarPagos(c);
}
function tablaOrdenes(l) {
if (!l.length) return '<p class="gris">Ninguna.</p>';
return '<table class="in-tab"><tr><th>Orden</th><th>Cliente</th><th>Tipo</th><th class="n">Valor</th></tr>' + l.map(function (o) {
return '<tr><td><a href="#orden/' + encodeURIComponent(o.id) + '">' + esc(o.id) + '</a></td><td>' + esc(o.cliente) + '</td><td>' + esc(o.tipo || '') + '</td><td class="n">' + esc(pesos(o.valor)) + '</td></tr>';
}).join('') + '</table>';
}

function comercial(c) {
var l = I.t.comercial;
c.innerHTML = (l.length ? l.map(function (x) {
return '<div class="tarjeta"><h3>' + esc(x.nombre) + '</h3>' +
'<p>Ganancia neta de sus clientes nuevos: <b>' + esc(pesos(x.neta)) + '</b> · ' + x.clientes + ' clientes pagados en el mes</p>' + niveles(x.niveles, x.nivel) +
(x.siguiente ? '<p><b>Para decirle:</b> ' + (x.faltanClientes ? 'faltan unos ' + x.faltanClientes + ' clientes nuevos ganados y pagados' : 'le faltan clientes nuevos ganados y pagados') + ' para el nivel ' + esc(x.siguiente.nombre) + ' (' + esc(pesos(x.siguiente.valor)) + ').</p><p class="gris">Faltan ' + esc(pesos(x.falta)) + ' de ganancia neta. A ella no se le dicen la facturación ni la ganancia.</p>' : '<p><b>Nivel máximo alcanzado.</b></p>') +
(x.faltaGastosFijos ? '<p class="in-falta">Falta el % de gastos fijos del contador (Configuración): la ganancia todavía no los descuenta.</p>' : '') +
(x.faltaManoObra ? '<p class="in-falta">Hay órdenes sin costo de mano de obra técnica: revise Configuración y Contratistas.</p>' : '') +
(x.filas.length ? '<table class="in-tab"><tr><th>Orden</th><th>Cliente</th><th class="n">Cobrado</th><th class="n">Costos</th><th class="n">Gastos fijos</th><th class="n">Neta</th></tr>' + x.filas.map(function (f) {
return '<tr><td><a href="#orden/' + encodeURIComponent(f.id) + '">' + esc(f.id) + '</a></td><td>' + esc(f.cliente) + '</td><td class="n">' + esc(pesos(f.cobrado)) + '</td><td class="n">' + esc(pesos(f.costos)) + (f.manoObra == null ? ' *' : '') + '</td><td class="n">' + esc(pesos(f.fijos)) + '</td><td class="n">' + esc(pesos(f.neta)) + '</td></tr>';
}).join('') + '</table>' : '<p class="gris">Sin órdenes cobradas este mes de clientes ganados en sus primeros 90 días.</p>') +
(I.t.cuenta ? '<div class="acciones der">' + botonPago('E:' + x.usuario, x.incentivo, x.pagado) + '</div>' : '') + '</div>';
}).join('') : '<div class="tarjeta"><p class="gris" style="margin:0">Nadie lleva negocios en Prospectos.</p></div>') +
'<p class="gris">Ganancia neta = cobrado antes de IVA − materiales y equipos − transporte − costo de vinculados y contratistas − % de gastos fijos. Clientes ganados desde enero de 2027, sus primeros 90 días. Órdenes con retorno no cuentan. * sin costo de mano de obra.</p>';
enlazarPagos(c);
}

function contratistas(c) {
var l = I.t.contratistas;
c.innerHTML = '<div class="acciones"><button class="sec" id="inCsv">' + ICON.descargar + ' Descargar</button></div>' +
(l.length ? l.map(function (x) {
return '<div class="tarjeta"><h3>' + esc(x.nombre) + ' · ' + esc(pesos(x.total)) + (x.sinValor ? ' <span class="in-falta">· ' + x.sinValor + ' sin valor</span>' : '') + '</h3>' +
'<table class="in-tab"><tr><th>Orden</th><th>Cliente</th><th>Servicio</th><th>Tabla</th><th class="n">Valor real</th></tr>' + x.ordenes.map(function (o) {
var tabla = o.estimado == null ? '<span class="in-falta">' + esc(o.motivo || 'Sin tarifa') + '</span>' : esc(pesos(o.estimado)) + '<br><small class="gris">' + esc(o.detalle.map(function (d) { return d.concepto + (d.cant > 1 ? ' × ' + d.cant : ''); }).join(' + ')) + '</small>';
return '<tr class="' + (o.valor == null ? 'in-sin' : '') + '"><td><a href="#orden/' + encodeURIComponent(o.id) + '">' + esc(o.id) + '</a><br><small class="gris">' + esc(fechaAmable(o.fecha)) + '</small></td><td>' + esc(o.cliente) + '</td><td>' + esc(o.tipo) + (o.retorno ? ' · con retorno' : '') + '</td><td>' + tabla + '</td>' +
'<td class="n"><input class="in-v" type="number" min="0" step="1000" data-orden="' + esc(o.id) + '" data-u="' + esc(x.usuario) + '" value="' + (o.corregido != null ? o.corregido : '') + '" placeholder="' + (o.estimado != null ? o.estimado : 'Escribir') + '" aria-label="Valor real de ' + esc(o.id) + '"></td></tr>';
}).join('') + '</table><div class="acciones der">' + botonPago('C:' + x.usuario, x.total, x.pagado) + '</div></div>';
}).join('') : '<div class="tarjeta"><p class="gris" style="margin:0">Ningún contratista cerró servicios en ' + esc(mesTxt(I.t.mes)) + '.</p></div>') +
'<p class="gris">Costo estimado con la tabla base por cada contratista de la orden (responsable o apoyo). Escriba el valor real si fue distinto; vacío vuelve a la tabla. Garantías y sin cobro sí se pagan; los retornos no se pagan aparte. Los técnicos no ven tarifas.</p>';
$$('[data-orden]', c).forEach(function (inp) {
inp.onchange = function () {
api('adminIncCostoOrden', inp.getAttribute('data-orden'), inp.getAttribute('data-u'), inp.value).then(function () { aviso('Valor guardado.', 2500, 'exito'); VISTAS_T0('adminIncentivos'); cargar(); }).catch(falla);
};
});
$('inCsv').onclick = function () {
var filas = [];
l.forEach(function (x) { x.ordenes.forEach(function (o) { filas.push({ c: x.nombre, id: o.id, f: o.fecha, cl: o.cliente, s: o.tipo, e: o.estimado, v: o.valor, p: x.pagado ? 'SI' : 'NO' }); }); });
descargarCSV('contratistas-' + I.t.mes + '.csv', [{ t: 'Contratista', k: 'c' }, { t: 'Orden', k: 'id' }, { t: 'Fecha', k: 'f' }, { t: 'Cliente', k: 'cl' }, { t: 'Servicio', k: 's' }, { t: 'Tabla', k: 'e' }, { t: 'Valor', k: 'v' }, { t: 'Pagado', k: 'p' }], filas);
};
enlazarPagos(c);
}

function historial(c) {
var l = I.t.historial, nombre = {};
I.t.config.tecnicos.forEach(function (u) { nombre[u.usuario] = u.nombre; });
var tipo = { C: 'Contratista', T: 'Bono técnico', E: 'Incentivo comercial' };
c.innerHTML = '<div class="tarjeta"><h3>Pagos marcados</h3>' + (l.length ? '<table class="in-tab"><tr><th>Mes</th><th>Tipo</th><th>Persona</th><th class="n">Valor</th><th>Marcado</th></tr>' + l.map(function (p) {
var u = p.clave.slice(2);
return '<tr><td>' + esc(mesTxt(p.mes)) + '</td><td>' + esc(tipo[p.clave[0]]) + '</td><td>' + esc(nombre[u] || u) + '</td><td class="n">' + esc(pesos(p.valor)) + '</td><td>' + esc(fechaAmable(String(p.fecha).slice(0, 10))) + ' · ' + esc(p.por) + '</td></tr>';
}).join('') + '</table>' : '<p class="gris">Todavía no hay pagos marcados.</p>') + '</div>';
}

function config(c) {
var g = I.t.config;
var campo = function (id, txt, v, ayuda) { return '<div><label for="' + id + '">' + txt + '</label><input type="number" min="0" step="any" id="' + id + '" value="' + (v || v === 0 ? v : '') + '">' + (ayuda ? '<small class="gris">' + ayuda + '</small>' : '') + '</div>'; };
c.innerHTML = '<div class="tarjeta"><h3>Costo de los vinculados</h3><p class="gris">Costo por día = (salario × (1 + % prestaciones) + auxilio) ÷ días laborables. Hoy: <b>' + (I.t.costoDia ? esc(pesos(I.t.costoDia)) : 'sin calcular (falta el salario)') + '</b>.</p>' +
'<div class="in-cfg">' + campo('icSal', 'Salario mínimo 2027', g.salario) + campo('icAux', 'Auxilio de transporte 2027', g.auxilio) + campo('icPre', '% de prestaciones (contador)', g.prestaciones, 'Ej. 52') + campo('icDia', 'Días laborables al mes', g.diasLaborables) +
campo('icFij', '% de gastos fijos (contador)', g.gastosFijos, 'Gastos fijos del mes ÷ cobrado sin IVA, promedio 6 a 12 meses') + campo('icProm', 'Valor de un mantenimiento promedio', g.promMant, 'Se usa si hay pocos mantenimientos en los últimos 12 meses') + '</div>' +
'<label>Técnicos vinculados (los demás son contratistas; quien tiene rol de oficina no entra)</label>' +
g.tecnicos.filter(function (u) { return u.tipo !== 'JEFE'; }).map(function (u) { return '<label class="chk"><input type="checkbox" data-vinc="' + esc(u.usuario) + '"' + (u.tipo === 'VINCULADO' ? ' checked' : '') + '> ' + esc(u.nombre) + '</label>'; }).join('') +
'<div class="acciones der"><button id="icGuardar">Guardar</button></div></div>' +
'<div class="tarjeta"><h3>Tarifas base de contratistas</h3><p class="gris">Un cambio aplica desde este mes; los meses anteriores quedan con la tarifa que tenían.</p><table class="in-tab">' +
g.nombresTarifas.map(function (x) { return '<tr><td>' + esc(x[1]) + '</td><td class="n"><input class="in-v" type="number" min="0" step="1000" data-tar="' + x[0] + '" value="' + (g.tarifas[x[0]] || 0) + '" aria-label="' + esc(x[1]) + '"></td></tr>'; }).join('') +
'</table><div class="acciones der"><button id="icTar">Guardar tarifas</button></div></div>';
$('icGuardar').onclick = function () {
var b = this; b.disabled = true;
var vinc = $$('[data-vinc]', c).filter(function (x) { return x.checked; }).map(function (x) { return x.getAttribute('data-vinc'); });
pantallaCarga(api('adminIncConfig', { mes: I.t.mes, salario: $('icSal').value, auxilio: $('icAux').value, prestaciones: $('icPre').value, diasLaborables: $('icDia').value, gastosFijos: $('icFij').value, promMant: $('icProm').value, vinculados: vinc }), 'Incentivos', 'Guardando la configuración y recalculando…', null)
.then(function (t) { aviso('Configuración guardada.', 3000, 'exito'); poner(t); }).catch(function (e) { b.disabled = false; falla(e); });
};
$('icTar').onclick = function () {
var b = this, tar = {}; b.disabled = true;
$$('[data-tar]', c).forEach(function (x) { tar[x.getAttribute('data-tar')] = x.value; });
api('adminIncConfig', { mes: I.t.mes, tarifas: tar }).then(function (t) { aviso('Tarifas guardadas.', 3000, 'exito'); poner(t); }).catch(function (e) { b.disabled = false; falla(e); });
};
}

window.MOD_incentivos = { vista: vista };
})();
