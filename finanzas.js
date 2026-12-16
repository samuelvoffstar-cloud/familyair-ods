(function () {
var F = { tab: 'GEN', mes: '' };
var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
var MC = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
var C = { az: '#0a6cff', na: '#f08c2e', ag: '#12a594', am: '#e8b100', gr: '#c3cbd5', ro: '#e5484d', ve: '#0e9f6e', mg: '#e87ba4' };
var st = document.createElement('style');
st.textContent =
'.fn-top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px}.fn-mes{display:flex;align-items:center;gap:4px;font-weight:800;font-size:15px}.fn-mes button{width:34px;height:34px;padding:0;border-radius:99px}' +
'.fn-top .esp{flex:1}.fn-tab{width:100%;border-collapse:collapse;font-size:13px}.fn-tab td,.fn-tab th{padding:6px 8px;border-bottom:1px solid #eef1f5;text-align:left}.fn-tab td.n,.fn-tab th.n{text-align:right;white-space:nowrap}' +
'.fn-tab tr.tot td{font-weight:800;border-top:2px solid #dfe4ea}.fn-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}' +
'.fn-bar .pair{position:relative}.fn-bar .pair i{min-width:6px}.fn-bar small{font-size:11.5px}' +
'.fn-mt{position:absolute;left:4%;right:4%;border-top:2px dashed;height:0;pointer-events:none}.ley{flex-wrap:wrap}' +
'.fn-cas{height:250px;padding-top:26px}.fn-cas .pair{display:block}.fn-cas .pair i{position:absolute;left:12%;right:12%;width:auto;max-width:none;border-radius:7px}.fn-cas .pair i em{position:absolute;bottom:100%;left:-20%;right:-20%;text-align:center;font-style:normal;font-size:12px;font-weight:800;color:#1f2933;margin-bottom:4px;white-space:nowrap}' +
'.fn-cas small{white-space:normal;text-align:center;line-height:1.2;min-height:28px}.fn-cas small .c{display:none}' +
'.fn-cas .fn-lv{position:absolute;left:-8%;right:-8%;height:0;border-top:2px dotted #b8c2cf;pointer-events:none}.fn-cas .pair i.fn-sd{height:0;background:none}.fn-cas .pair i.fn-sd em{color:#8a96a3;font-weight:700}' +
'.fn-cas .fn-pct{display:block;font-size:10.5px;font-weight:700;color:#8a96a3}.fn-aviso{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:#fff6e0;border:1px solid #f3dc9b;color:#7a5600;font-size:13px}' +
'@media(max-width:760px){.fn-cas{gap:3px;padding-left:0;padding-right:0}.fn-cas small{font-size:10px;min-height:14px}.fn-cas small .l{display:none}.fn-cas small .c{display:inline}.fn-cas .pair i em{font-size:9.5px;left:-40%;right:-40%}.fn-bar small{font-size:10px}}' +
'.fn-rcf .res{margin:4px 0 14px}' +
'.fn-rec{display:flex;flex-direction:column}.fn-rec .f{display:grid;grid-template-columns:minmax(150px,32%) 1fr 96px 58px;gap:14px;align-items:center;padding:11px 6px;border-bottom:1px solid rgba(15,40,80,.07);font-size:14px}' +
'.fn-rec .f>span:first-child{font-weight:800;color:#1f2933}.fn-rec .f b,.fn-rec .f em{white-space:nowrap}.fn-rec .f b{text-align:right;font-weight:900;color:#1f2933;font-variant-numeric:tabular-nums}.fn-rec .f em{font-style:normal;text-align:right;color:#6b7a8c;font-weight:800;font-size:12.5px;font-variant-numeric:tabular-nums}' +
'.fn-rec .f .b{height:10px;border-radius:99px;background:rgba(10,108,255,.08);overflow:hidden}.fn-rec .f .b i{display:block;height:100%;border-radius:99px;min-width:6px;background:linear-gradient(90deg,var(--c1),var(--c2));box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 4px 10px -4px var(--c2)}' +
'.fn-rec .f.res>span:first-child:before{content:"− ";color:#8a96a3}.fn-rec .f.res b:before{content:"− ";color:#8a96a3;font-weight:800}.fn-rec .f.top{padding-top:4px}.fn-rec .f.top b{font-size:17px}' +
'.fn-rec .f .falta{grid-column:2/5;display:flex;align-items:center;justify-content:space-between;gap:10px}.fn-rec .f .falta button{padding:6px 14px;font-size:12.5px}' +
'.fn-rec .f.tot{border-bottom:0;margin-top:8px;padding:14px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(43,217,122,.12),rgba(15,169,104,.06));box-shadow:0 0 0 1px rgba(15,169,104,.2) inset}' +
'.fn-rec .f.tot>span:first-child{color:#0b6b45}.fn-rec .f.tot b{font-size:21px;color:#0b8a55}.fn-rec .f.tot em{color:#0b6b45}.fn-rec .f.tot small{display:block;font-weight:700;color:#5f6b79;font-size:11.5px;margin-top:2px}' +
'.fn-rec .f.tot.neg{background:rgba(229,72,77,.07);box-shadow:0 0 0 1px rgba(229,72,77,.22) inset}.fn-rec .f.tot.neg b,.fn-rec .f.tot.neg>span:first-child{color:#c0262d}' +
'.fn-100{display:flex;height:16px;border-radius:99px;overflow:hidden;background:rgba(10,108,255,.08);margin:2px 0 10px;box-shadow:inset 0 1px 2px rgba(15,40,80,.08)}.fn-100 i{display:block;height:100%;min-width:4px;background:linear-gradient(180deg,var(--c1),var(--c2));box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}.fn-100 i+i{border-left:2px solid #fff}' +
'.fn-ley{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:12px;font-weight:800;color:#5f6b79;margin-bottom:8px}.fn-ley span{display:inline-flex;align-items:center;gap:6px}.fn-ley span:before{content:"";width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,var(--c1),var(--c2))}' +
'@media(max-width:760px){.fn-rec .f{grid-template-columns:minmax(0,1fr) auto auto;gap:6px 10px}.fn-rec .f.tot b{font-size:18px}.fn-rec .f>span:nth-child(2):empty{display:none}.fn-rec .f .b{grid-column:1/4;grid-row:2;height:8px}.fn-rec .f .falta{grid-column:1/4;grid-row:2}.fn-rec .f.tot{padding:12px}}' +
'.fn-hb{display:grid;grid-template-columns:minmax(90px,38%) 1fr auto;gap:6px 10px;align-items:center;font-size:13px}.fn-hb .b{height:12px;border-radius:99px;background:#eef3f9;overflow:hidden}.fn-hb .b i{display:block;height:100%;border-radius:99px}.fn-hb>b{font-weight:800}' +
'.fn-meta{height:12px;border-radius:99px;background:#eef3f9;overflow:hidden;margin:8px 0}.fn-meta i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#38a3ff,#0a6cff)}.fn-pronto{text-align:center;padding:40px 16px;color:#5f6b79}.fn-pronto b{display:block;font-size:17px;color:#1f2933;margin-bottom:6px}' +
'.fn-sc{overflow-x:auto;-webkit-overflow-scrolling:touch}.fn-g2>div{min-width:0}.fn-neg{color:#c0262d}.fn-pos{color:#0e7553}.fn-nota{font-size:12px;color:#5f6b79;margin-top:8px}' +
'@media(max-width:760px){.fn-g2{grid-template-columns:1fr}}';
document.head.appendChild(st);

function mesTxt(m) { var p = m.split('-'); return MESES[Number(p[1]) - 1] + ' ' + p[0]; }
function mesCorto(m) { return MC[Number(m.slice(5)) - 1]; }
function mover(m, n) { var p = m.split('-').map(Number), d = new Date(p[0], p[1] - 1 + n, 1); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
function pct(a, b) { return b ? Math.round((a - b) * 1000 / b) / 10 : null; }
function varHtml(a, b, txt) { var v = pct(a, b); return v == null ? (txt ? 'sin dato ' + txt : '') : (v > 0 ? '+' : '') + String(v).replace('.', ',') + ' % ' + (txt || ''); }
function num(v) { return String(v == null ? '—' : v).replace('.', ','); }
function falla(e) { aviso(e.message, 6000, 'error'); }

function vista(cont, partes) {
F.cont = cont;
if (partes && partes[1]) F.tab = partes[1];
cont.innerHTML = cargando('Calculando…');
cargar();
}
function cargar() {
var cont = F.cont;
leer('adminFinanzas', [{ mes: F.mes }], function (d) { F.d = d; if (!F.mes) F.mes = d.mes; if (document.body.contains(cont)) pintar(); }).catch(function (e) { errorEn(cont, e); });
}

function tabs(d) {
var l = [['GEN', 'General']];
if (d.todo) l.push(['REN', 'Rentabilidad']);
l.push(['CAR', 'Cartera']);
if (d.todo) l.push(['CLI', 'Clientes']);
l.push(['OPE', 'Operación']);
if (d.todo) l.push(['PRO', 'Proyección'], ['PLA', 'Planeación financiera'], ['TES', 'Tesorería']);
return l;
}

function pintar() {
var d = F.d, cont = F.cont, g = d.general;
var ok = tabs(d).map(function (t) { return t[0]; });
if (ok.indexOf(F.tab) < 0) F.tab = 'GEN';
var actual = d.mes === d.hoy.slice(0, 7);
cont.innerHTML = '<div class="fn-top"><div class="fn-mes"><button class="sec" id="fnAnt" aria-label="Mes anterior">‹</button><span>' + esc(mesTxt(d.mes)) + '</span>' +
'<button class="sec" id="fnSig" aria-label="Mes siguiente"' + (actual ? ' disabled' : '') + '>›</button></div><span class="esp"></span>' +
'<button class="sec" id="fnCierre">Cierre del mes (PDF)</button><button class="sec" id="fnCsv">' + (window.ICON && ICON.descargar ? ICON.descargar : '') + ' Descargar CSV</button></div>' +
tabsHtml(tabs(d), F.tab) + '<div id="fnC"></div><p class="fn-nota">Valores antes de IVA. Actualizado ' + esc(String(d.actualizado).slice(11, 16)) + '. Garantías y retornos no suman ingresos.</p>';
$$('.tabs2 button', cont).forEach(function (b) { b.onclick = function () { F.tab = b.getAttribute('data-t'); pintar(); }; });
$('fnAnt').onclick = function () { F.mes = mover(d.mes, -1); $('fnC').innerHTML = cargando('Calculando…'); cargar(); };
$('fnSig').onclick = function () { if (!actual) { F.mes = mover(d.mes, 1); $('fnC').innerHTML = cargando('Calculando…'); cargar(); } };
$('fnCierre').onclick = cierreMes;
$('fnCsv').onclick = function () {
descargarCSV('finanzas-' + d.mes + '.csv', [{ t: 'Mes', k: 'mes' }, { t: 'Servicios', k: 'servicios' }, { t: 'Mano de obra', k: 'manoObra' }, { t: 'Materiales', k: 'materiales' },
{ t: 'Suministros', k: 'suministros' }, { t: 'Transporte', k: 'transporte' }, { t: 'Liquidado', k: 'liquidado' }, { t: 'Cobrado', k: 'cobrado' }, { t: 'Garantías', k: 'garantias' }, { t: 'Anuladas', k: 'anuladas' }], g.tabla);
};
({ GEN: general, REN: rentabilidad, CAR: cartera, CLI: clientes, OPE: operacion, PRO: proyeccion, PLA: pronto, TES: pronto })[F.tab]($('fnC'));
}

function techo(v) { if (!(v > 0)) return 1; var p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }
var GR = {}; GR[C.az] = '#38a3ff,#0a6cff'; GR[C.na] = '#ffb066,#f08a24'; GR[C.ag] = '#4fd8c6,#0f9e8c'; GR[C.am] = '#ffd25e,#e8a800';
GR[C.gr] = '#e6ebf1,#c3cbd5'; GR[C.ro] = '#ff8f93,#e5484d'; GR[C.ve] = '#4fd9a1,#0e9f6e'; GR[C.mg] = '#f7b0cb,#e2689a';
function gr(c, lado) { return 'linear-gradient(' + (lado ? '90deg' : '180deg') + ',' + (GR[c] || c + ',' + c) + ')'; }
function ley(l) { return '<div class="ley">' + l.map(function (x) { return '<span><i style="background:' + gr(x.color) + (x.linea ? ';height:3px;border-radius:2px;vertical-align:3px' : '') + '"></i>' + esc(x.nombre) + '</span>'; }).join('') + '</div>'; }
function columnas(etq, series, linea, on) {
var max = 0;
series.concat(linea || []).forEach(function (s) { s.valores.forEach(function (v) { if (v > max) max = v; }); });
max = techo(max);
var alto = function (v) { return v > 0 ? Math.max(1.5, Math.round(v * 1000 / max) / 10) : 0; };
var h = '<div class="barras fn-bar">';
etq.forEach(function (e, k) {
var tit = [e].concat(series.concat(linea || []).map(function (se) { return se.nombre + ': ' + (se.fmt ? se.fmt(se.valores[k] || 0) : pesos(se.valores[k] || 0)); })).join(' · ');
h += '<div class="m' + (k === on ? ' on' : '') + '" title="' + esc(tit) + '"><div class="pair">' + series.map(function (se) { return '<i style="height:' + alto(se.valores[k]) + '%;background:' + gr(se.color) + '"></i>'; }).join('') +
(linea || []).map(function (li) { return li.valores[k] > 0 ? '<b class="fn-mt" style="bottom:' + alto(li.valores[k]) + '%;border-color:' + li.color + '"></b>' : ''; }).join('') + '</div><small>' + esc(e) + '</small></div>';
});
return h + '</div>' + ley(series.concat((linea || []).map(function (l) { return { nombre: l.nombre, color: l.color, linea: 1 }; })));
}
function hbarras(l, color) {
var max = l.reduce(function (a, x) { return Math.max(a, Math.abs(x.v)); }, 0) || 1;
return '<div class="fn-hb">' + l.map(function (x) {
return '<span>' + esc(x.t) + '</span><span class="b"><i style="width:' + Math.round(Math.abs(x.v) * 100 / max) + '%;background:' + gr(x.c || color || C.az, 1) + '"></i></span><b>' + esc(x.f || pesosCorto(x.v)) + '</b>';
}).join('') + '</div>';
}
var AZULES = [['#8fdcff', '#3cc2ff'], ['#3cc2ff', '#1fb6ff'], ['#38a3ff', '#0a6cff'], ['#1a7dff', '#0047e0'], ['#2a55d8', '#00309e']], VERDE = ['#2bd97a', '#0fa968'];
function recibo(c, g) {
var faltaVin = !!g.sinCostoDia, faltaFij = !g.gastosFijos, completa = !faltaVin && !faltaFij, tot = c.total || 0;
var pct = function (v) { return tot ? num(Math.round(v * 1000 / tot) / 10) + ' %' : '–'; };
var tono = function (t) { return '--c1:' + t[0] + ';--c2:' + t[1]; };
var costos = [['Materiales y suministros', c.materiales, AZULES[0]], ['Transporte', c.transporte, AZULES[1]], ['Contratistas', c.contratistas, AZULES[2]],
['Vinculados', c.vinculados, AZULES[3], faltaVin], ['Gastos fijos', c.fijos, AZULES[4], faltaFij]];
var max = costos.reduce(function (a, x) { return Math.max(a, x[3] ? 0 : x[1] || 0); }, 0) || 1, conf = typeof puede === 'function' && puede('incentivos');
var sumaCostos = costos.reduce(function (a, x) { return a + (x[3] ? 0 : x[1] || 0); }, 0);
var nombreGan = completa ? 'Ganancia neta' : 'Ganancia antes de ' + [faltaVin ? 'vinculados' : '', faltaFij ? 'gastos fijos' : ''].filter(String).join(' y ');
var gan = Math.max(0, c.neta), seg = costos.filter(function (x) { return !x[3] && x[1] > 0; }).map(function (x) { return [x[0], x[1], x[2]]; }).concat([[completa ? 'Ganancia' : 'Queda', gan, VERDE]]);
var h = '<div class="fn-rcf">' + cifrasHtml([['az', 'Liquidado', esc(pesosCorto(tot)), 'el 100 %'], ['#0047e0', 'Costos', esc(pesosCorto(sumaCostos)), pct(sumaCostos) + (completa ? '' : ' · faltan datos')],
[c.neta < 0 ? '#e5484d' : '#0fa968', completa ? 'Ganancia neta' : 'Ganancia (incompleta)', esc(pesosCorto(c.neta)), pct(c.neta) + ' de lo liquidado']]) + '</div>';
h += '<div class="fn-100" role="img" aria-label="Reparto de lo liquidado">' + seg.map(function (x) {
return '<i style="width:' + (tot ? x[1] * 100 / tot : 0) + '%;' + tono(x[2]) + '" title="' + esc(x[0] + ': ' + pesos(x[1]) + ' · ' + pct(x[1])) + '"></i>';
}).join('') + '</div><div class="fn-ley">' + seg.map(function (x) { return '<span style="' + tono(x[2]) + '">' + esc(x[0]) + ' ' + esc(pct(x[1])) + '</span>'; }).join('') + '</div>';
h += '<div class="fn-rec"><div class="f top"><span>Liquidado</span><span></span><b>' + esc(pesosCorto(tot)) + '</b><em>100 %</em></div>';
costos.forEach(function (x) {
if (x[3]) { h += '<div class="f res"><span>' + esc(x[0]) + '</span><span class="falta"><span class="estado" style="--c:#e8a800">Falta el dato</span>' + (conf ? '<button class="sec chico" data-fn-conf>Configurar</button>' : '<small class="gris">Incentivos → Configuración</small>') + '</span></div>'; return; }
h += '<div class="f res" title="' + esc(x[0] + ': ' + pesos(x[1] || 0)) + '"><span>' + esc(x[0]) + '</span><span class="b"><i style="width:' + Math.round((x[1] || 0) * 100 / max) + '%;' + tono(x[2]) + '"></i></span><b>' + esc(pesosCorto(x[1] || 0)) + '</b><em>' + pct(x[1] || 0) + '</em></div>';
});
h += '<div class="f tot' + (c.neta < 0 ? ' neg' : '') + '"><span>' + esc(nombreGan) + (completa ? '' : '<small>Falta restar lo que dice "Falta el dato"</small>') +
'</span><span></span><b>' + esc(pesosCorto(c.neta)) + '</b><em>' + pct(c.neta) + '</em></div></div>';
return h;
}
function tabla(cols, filas, tot) {
return '<div class="fn-sc"><table class="fn-tab"><tr>' + cols.map(function (c) { return '<th' + (c.n ? ' class="n"' : '') + '>' + esc(c.t) + '</th>'; }).join('') + '</tr>' +
filas.map(function (f) { return '<tr>' + cols.map(function (c) { return '<td' + (c.n ? ' class="n"' : '') + '>' + (c.f ? c.f(f) : esc(f[c.k] == null ? '' : f[c.k])) + '</td>'; }).join('') + '</tr>'; }).join('') +
(tot ? '<tr class="tot">' + cols.map(function (c, i) { return '<td' + (c.n ? ' class="n"' : '') + '>' + (i === 0 ? 'Total' : tot[c.k] != null ? esc(c.p ? pesos(tot[c.k]) : tot[c.k]) : '') + '</td>'; }).join('') + '</tr>' : '') + '</table></div>';
}
var $p = function (k) { return function (f) { return esc(pesos(f[k] || 0)); }; };

function general(c) {
var d = F.d, g = d.general, actual = d.mes === d.hoy.slice(0, 7), cum = g.meta ? Math.round(g.liquidado * 100 / g.meta) : null;
var cif = [['az', 'Liquidado', esc(pesosCorto(g.liquidado)), actual ? 'mes en curso' : varHtml(g.liquidado, g.anterior.liquidado, 'vs ' + mesCorto(g.anterior.mes))],
['#12a594', 'Cobrado', esc(pesosCorto(g.cobrado)), 'recaudado + facturado'],
['#f08c2e', 'Servicios', esc(String(g.servicios)), g.liquidadas + ' liquidados'],
['#e5484d', 'Cartera', esc(pesosCorto(g.cartera.valor)), g.cartera.ordenes + ' órdenes · ' + g.carteraClientes + ' clientes']];
var cif2 = [['az', 'Mismo mes año anterior', esc(pesosCorto(g.anioAnterior.liquidado)), g.anioAnterior.liquidado ? varHtml(g.liquidado, g.anioAnterior.liquidado, g.anioAnterior.fuente === 'Ribisoft' ? '(Ribisoft)' : '') : 'sin dato'],
['#12a594', 'Acumulado del año', esc(pesosCorto(g.acumulado)), g.acumuladoAnterior ? varHtml(g.acumulado, g.acumuladoAnterior, 'vs mismo corte') : 'sin año anterior'],
['#e8b100', 'Meta del mes', esc(g.meta ? pesosCorto(g.meta) : 'Sin meta'), cum == null ? (d.puedeMeta ? 'pongala abajo' : '') : cum + ' % cumplido']];
if (d.todo) cif2.push([g.ganancia < 0 ? '#e5484d' : '#0e9f6e', g.sinCostoDia || !g.gastosFijos ? 'Ganancia estimada (incompleta)' : 'Ganancia neta estimada', esc(pesosCorto(g.ganancia)), 'margen ' + num(g.margen) + ' %']);
var s = g.serie;
c.innerHTML = cifrasHtml(cif) + cifrasHtml(cif2) +
(g.meta ? '<div class="tarjeta"><h3>Meta de ' + esc(mesTxt(d.mes)) + '</h3><div class="fn-meta"><i style="width:' + Math.min(100, cum) + '%"></i></div><p>' + esc(pesos(g.liquidado)) + ' de ' + esc(pesos(g.meta)) +
(g.liquidado < g.meta ? ' · faltan ' + esc(pesos(g.meta - g.liquidado)) : ' · meta cumplida') + '</p>' + (d.puedeMeta ? '<button class="sec chico" id="fnMeta">Cambiar meta</button>' : '') + '</div>' :
(d.puedeMeta ? '<div class="tarjeta"><h3>Meta del mes</h3><p class="gris">Sin meta para ' + esc(mesTxt(d.mes)) + '.</p><button class="sec chico" id="fnMeta">Poner meta</button></div>' : '')) +
'<div class="tarjeta"><h3>Liquidado: 12 meses</h3>' + columnas(s.map(function (x) { return mesCorto(x.mes); }),
[{ nombre: 'Año anterior', color: C.gr, valores: s.map(function (x) { return x.anterior; }) }, { nombre: 'Este año', color: C.az, valores: s.map(function (x) { return x.liquidado; }) }],
s.some(function (x) { return x.meta; }) ? [{ nombre: 'Meta', color: C.am, valores: s.map(function (x) { return x.meta; }) }] : null, s.map(function (x) { return x.mes; }).indexOf(d.mes)) + '</div>' +
(d.todo && g.cascada ? '<div class="tarjeta"><h3>De lo liquidado a la ganancia</h3>' + recibo(g.cascada, g) +
'<p class="fn-nota">Gastos fijos: ' + num(g.gastosFijos || 0) + ' % de lo liquidado (dato del contador, en Incentivos → Configuración). Contratistas por la tabla base o el valor real; vinculados por día trabajado. Estimado hasta tener Tesorería.' +
(g.cascada.falta ? ' ' + g.cascada.falta + ' orden(es) sin costo técnico completo.' : '') + '</p>' +
(g.sinCostoDia || !g.gastosFijos ? '<p class="fn-aviso"><b>Ganancia incompleta:</b> falta ' + [g.sinCostoDia ? 'el costo por día de los vinculados (salario y días laborables)' : '', !g.gastosFijos ? 'el % de gastos fijos del contador' : ''].filter(String).join(' y ') + '. Se llena en Incentivos → Configuración.</p>' : '') + '</div>' : '') +
'<div class="tarjeta"><h3>Mes a mes</h3>' + tabla([{ t: 'Mes', f: function (f) { return esc(mesTxt(f.mes)); } }, { t: 'Servicios', k: 'servicios', n: 1 }, { t: 'Mano de obra', n: 1, f: $p('manoObra') },
{ t: 'Materiales', n: 1, f: $p('materiales') }, { t: 'Suministros', n: 1, f: $p('suministros') }, { t: 'Liquidado', n: 1, f: $p('liquidado') }, { t: 'Cobrado', n: 1, f: $p('cobrado') }], g.tabla) + '</div>';
if ($('fnMeta')) $('fnMeta').onclick = ponerMeta;
c.querySelectorAll('[data-fn-conf]').forEach(function (b) { b.onclick = function () { if (typeof ir === 'function') ir('incentivos'); }; });
}
function ponerMeta() {
var d = F.d;
var m = modal('Meta del mes', '<label for="fnMv">Meta de ' + esc(mesTxt(d.mes)) + ' (liquidado sin IVA)</label><input id="fnMv" inputmode="numeric" value="' + (d.general.meta || '') + '" placeholder="Ej. 40000000">' +
'<p class="gris">Vacío o 0 la quita.</p><div class="acciones der"><button id="fnMok">Guardar</button></div>', 420);
m.querySelector('#fnMok').onclick = function () {
var btn = this; btn.disabled = true;
api('adminFinMeta', d.mes, String(m.querySelector('#fnMv').value).replace(/\D/g, '')).then(function (r) { m.remove(); F.d = r; VISTAS_T0('adminFinanzas'); aviso('Meta guardada.', 3000, 'exito'); pintar(); }).catch(function (e) { btn.disabled = false; falla(e); });
};
}

function rentabilidad(c) {
var r = F.d.rentabilidad, tot = r.tipos.reduce(function (a, t) { a.n += t.n; a.liquidado += t.liquidado; a.directos += t.directos; a.fijos += t.fijos; a.neta += t.neta; return a; }, { n: 0, liquidado: 0, directos: 0, fijos: 0, neta: 0 });
var cli = function (l) { return tabla([{ t: 'Cliente', f: function (f) { return '<a href="#cliente/' + encodeURIComponent(f.id) + '">' + esc(f.cliente) + '</a>'; } }, { t: 'Órdenes', k: 'n', n: 1 }, { t: 'Liquidado', n: 1, f: $p('liquidado') }, { t: 'Ganancia', n: 1, f: $p('neta') }, { t: 'Margen', n: 1, f: function (f) { return num(f.margen) + ' %'; } }], l); };
c.innerHTML = cifrasHtml([[r.ganancia < 0 ? '#e5484d' : '#0e9f6e', 'Ganancia neta', esc(pesosCorto(r.ganancia)), 'margen ' + num(r.margen) + ' %'],
['#e5484d', 'Costo de garantías', esc(pesosCorto(r.garantias.costo)), r.garantias.n + ' garantías cerradas'], ['#f08c2e', 'Retornos', esc(String(r.garantias.retornos)), 'órdenes con retorno cerradas'],
['az', 'Sin costo completo', esc(String(r.faltan)), 'órdenes por revisar en Incentivos']]) +
'<div class="tarjeta"><h3>Por tipo de servicio</h3>' + tabla([{ t: 'Tipo', k: 'tipo' }, { t: 'Órdenes', k: 'n', n: 1 }, { t: 'Liquidado', n: 1, f: $p('liquidado'), k: 'liquidado', p: 1 }, { t: 'Costos directos', n: 1, f: $p('directos'), k: 'directos', p: 1 },
{ t: 'Gastos fijos', n: 1, f: $p('fijos'), k: 'fijos', p: 1 }, { t: 'Ganancia', n: 1, f: $p('neta'), k: 'neta', p: 1 }, { t: 'Margen', n: 1, f: function (f) { return num(f.margen) + ' %'; } }], r.tipos, tot) +
'<div style="margin-top:12px">' + hbarras(r.tipos.map(function (t) { return { t: t.tipo, v: t.neta, c: t.neta < 0 ? C.ro : C.ve }; })) + '</div></div>' +
'<div class="fn-g2"><div class="tarjeta"><h3>Clientes que más dejan</h3>' + cli(r.mejores) + '</div><div class="tarjeta"><h3>Clientes que menos dejan</h3>' + cli(r.peores) + '</div></div>';
}

function cartera(c) {
var k = F.d.cartera, b = k.buckets, dc = k.diasCobro.filter(function (x) { return x.dias != null; });
c.innerHTML = cifrasHtml([['#e5484d', 'Cartera', esc(pesosCorto(k.total)), k.ordenes + ' órdenes · ' + k.clientes + ' clientes'], ['#b45309', 'Más de 60 días', esc(pesosCorto(k.mas60)), k.clientes60 + ' clientes'],
['az', 'Por facturar', esc(pesosCorto(k.porFacturar.valor)), k.porFacturar.ordenes + ' órdenes'], ['#12a594', 'Días de cobro', esc(dc.length ? String(dc[dc.length - 1].dias) : '—'), 'promedio del último mes con pagos']]) +
'<div class="fn-g2"><div class="tarjeta"><h3>Edad de la cartera</h3>' + hbarras([{ t: '0 a 30 días', v: b[0], c: C.ag }, { t: '31 a 60 días', v: b[1], c: C.am }, { t: '61 a 90 días', v: b[2], c: C.na }, { t: 'Más de 90 días', v: b[3], c: C.ro }]) +
'<p class="fn-nota">Desde la fecha de liquidación. Es la foto de hoy, no del mes escogido.</p></div>' +
'<div class="tarjeta"><h3>Días promedio de cobro</h3>' + hbarras(k.diasCobro.map(function (x) { return { t: mesTxt(x.mes), v: x.dias || 0, f: x.dias == null ? '—' : x.dias + ' días (' + x.n + ')' }; }), C.az) +
'<p class="fn-nota">De la liquidación al pago, de lo cobrado en cada mes.</p></div></div>' +
'<div class="tarjeta"><h3>Quién debe</h3>' + (k.deudores.length ? tabla([{ t: 'Cliente', f: function (f) { return '<a href="#cliente/' + encodeURIComponent(f.id) + '">' + esc(f.cliente) + '</a>'; } }, { t: 'Órdenes', k: 'ordenes', n: 1 },
{ t: 'Debe', n: 1, f: $p('debe') }, { t: 'Más antigua', n: 1, f: function (f) { return '<span class="' + (f.dias > 60 ? 'fn-neg' : '') + '">' + f.dias + ' días</span>'; } }], k.deudores) +
'<p class="fn-nota"><a href="#cobro">Ir a Cobro</a> para anotar el seguimiento.</p>' : '<p class="gris">Nadie debe. Todo está cobrado.</p>') + '</div>';
}

function clientes(c) {
var k = F.d.clientes;
c.innerHTML = cifrasHtml([['az', 'Recurrente', esc(k.pctRecurrente == null ? '—' : k.pctRecurrente + ' %'), pesosCorto(k.recurrente) + ' de clientes fijos'], ['#12a594', 'Clientes nuevos', esc(String(k.nuevos.n)), pesosCorto(k.nuevos.liquidado)],
['#f08c2e', 'Repiten', esc(String(k.repiten.n)), pesosCorto(k.repiten.liquidado)], ['#e5484d', 'Perdidos', esc(String(k.perdidos.n)), pesosCorto(k.perdidos.valor) + ' que dejaban al año']]) +
'<div class="fn-g2"><div class="tarjeta"><h3>Recurrente frente a puntual</h3>' + hbarras([{ t: 'Clientes fijos', v: k.recurrente, c: C.az }, { t: 'Puntual', v: k.puntual, c: C.na }]) +
'<p class="fn-nota">Clientes fijos: tienen equipos con frecuencia de mantenimiento.</p><h3 style="margin-top:14px">Concentración</h3><p>' + (k.concentracion == null ? 'Sin liquidado en el mes.' :
'Los 5 clientes más grandes son el <b>' + k.concentracion + ' %</b> del mes' + (k.mayor ? '; el mayor, ' + esc(k.mayor.cliente) + ', el ' + k.mayor.pct + ' %.' : '.')) + '</p></div>' +
'<div class="tarjeta"><h3>Por ciudad</h3>' + (k.ciudades.length ? hbarras(k.ciudades.map(function (x) { return { t: x.ciudad, v: x.valor }; }), C.ag) : '<p class="gris">Sin datos.</p>') + '</div></div>' +
'<div class="tarjeta"><h3>Clientes nuevos del mes</h3>' + (k.nuevos.lista.length ? tabla([{ t: 'Cliente', f: function (f) { return '<a href="#cliente/' + encodeURIComponent(f.id) + '">' + esc(f.cliente) + '</a>'; } }, { t: 'Liquidado', n: 1, f: $p('liquidado') }], k.nuevos.lista) : '<p class="gris">Ninguno este mes.</p>') + '</div>' +
'<div class="tarjeta"><h3>Clientes perdidos</h3><p class="gris">Último servicio hace más de 12 meses y menos de 24, con lo que dejaron en su último año. Están para reactivar en Mercadeo.</p>' +
(k.perdidos.lista.length ? tabla([{ t: 'Cliente', f: function (f) { return '<a href="#cliente/' + encodeURIComponent(f.id) + '">' + esc(f.cliente) + '</a>'; } }, { t: 'Último servicio', f: function (f) { return esc(fechaAmable(f.ultimo)); } }, { t: 'Dejaba al año', n: 1, f: $p('valor') }], k.perdidos.lista) : '<p class="gris">Ninguno.</p>') + '</div>';
}

function operacion(c) {
var o = F.d.operacion, tipos = F.d.tiposServicio || Object.keys(o.porTipo || {}), cols = [C.az, C.na, C.ag, C.am, C.mg];
var cot = o.cotizaciones, tc = cot.aprobadas + cot.perdidas;
c.innerHTML = cifrasHtml([['az', 'Ingreso por día-técnico', esc(o.ingresoDiaTec == null ? '—' : pesosCorto(o.ingresoDiaTec)), o.diasTecnico + ' días-técnico'], ['#f08c2e', 'Retornos', esc(num(o.tasaRetornos) + ' %'), o.retornos + ' de ' + o.servicios + ' servicios'],
['#e5484d', 'Anuladas', esc(num(o.tasaAnuladas) + ' %'), o.anuladas + ' de ' + o.creadas + ' creadas'], ['#12a594', 'Cotizaciones', esc(tc ? Math.round(cot.aprobadas * 100 / tc) + ' %' : '—'), cot.aprobadas + ' aprobadas · ' + cot.perdidas + ' perdidas · ' + cot.pendientes + ' abiertas']]) +
'<div class="fn-g2"><div class="tarjeta"><h3>Servicios por tipo</h3>' + hbarras(tipos.map(function (t, i) { return { t: nombreTipoF(t), v: (o.porTipo || {})[t] || 0, f: String((o.porTipo || {})[t] || 0), c: cols[i % cols.length] }; })) +
'<p class="fn-nota">Garantías del mes: ' + o.garantias + '.</p></div>' +
'<div class="tarjeta"><h3>Por técnico</h3>' + (o.tecnicos.length ? tabla([{ t: 'Técnico', k: 'nombre' }, { t: 'Tipo', f: function (f) { return esc(f.tipo === 'JEFE' ? 'Jefe técnico' : f.tipo === 'VINCULADO' ? 'Vinculado' : 'Contratista'); } },
{ t: 'Servicios', k: 'servicios', n: 1 }, { t: 'Días', k: 'dias', n: 1 }, { t: 'Por día', n: 1, f: function (f) { return num(f.porDia); } }, { t: 'Retornos', k: 'retornos', n: 1 }], o.tecnicos) : '<p class="gris">Sin servicios cerrados en el mes.</p>') + '</div></div>';
}
function nombreTipoF(t) { return { MANTENIMIENTO: 'Mantenimiento', REPARACION: 'Reparación', INSTALACION: 'Instalación', VISITA_TECNICA: 'Visita técnica', SUMINISTRO: 'Suministro', DESINSTALACION: 'Desinstalación' }[t] || t; }

function proyeccion(c) {
var p = F.d.proyeccion;
c.innerHTML = cifrasHtml([['az', 'Esperado ' + mesTxt(p.mes), esc(pesosCorto(p.esperado)), p.meta ? (p.falta ? 'faltan ' + pesosCorto(p.falta) + ' para la meta' : 'alcanza la meta') : 'sin meta'],
['az', 'Programado', esc(pesosCorto(p.programadas.valor)), p.programadas.n + ' órdenes confirmadas'], ['#e8b100', 'Por confirmar (70 %)', esc(pesosCorto(p.fijos.valor)), p.fijos.n + ' PC · ' + pesosCorto(p.fijos.bruto) + ' si todas se confirman'],
['#12a594', 'Prospectos', esc(pesosCorto(p.prospectos.valor)), p.prospectos.n + ' negocios, ponderado por etapa']]) +
'<div class="tarjeta"><h3>Por semana</h3>' + columnas(['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
[{ nombre: 'Programado', color: C.az, valores: p.semanas.map(function (s) { return s.programadas; }) }, { nombre: 'Por confirmar', color: C.am, valores: p.semanas.map(function (s) { return s.fijos; }) },
{ nombre: 'Prospectos', color: C.ag, valores: p.semanas.map(function (s) { return s.prospectos; }) }]) +
'<p class="fn-nota">Valor de cada orden: su total liquidado, si no la cotización, si no el ticket promedio del tipo en los últimos 12 meses. Prospectos repartidos en las 4 semanas.</p></div>';
}
function pronto(c) {
var t = F.tab === 'PLA' ? ['Planeación financiera', 'Presupuesto del año por mes, punto de equilibrio y escenarios. Se construye con los gastos fijos reales que dé el contador.'] :
['Tesorería', 'Saldo de bancos, pagos programados y flujo de caja de las próximas semanas. Con esto la ganancia deja de ser estimada.'];
c.innerHTML = '<div class="tarjeta fn-pronto"><b>' + esc(t[0]) + ' · Próximamente</b>' + esc(t[1]) + '</div>';
}

function cierreMes() {
var d = F.d, g = d.general, w = window.open('', '_blank');
if (!w) return aviso('Permita las ventanas emergentes para generar el PDF.', 5000, 'error');
var fila = function (a, b) { return '<tr><td>' + esc(a) + '</td><td class="n">' + b + '</td></tr>'; };
var h = '<h1>Cierre de ' + esc(mesTxt(d.mes)) + '</h1><p class="s">Family Air · valores antes de IVA · generado ' + esc(String(d.actualizado).slice(0, 16)) + '</p><h2>General</h2><table>' +
fila('Liquidado', esc(pesos(g.liquidado))) + fila('Cobrado', esc(pesos(g.cobrado))) + fila('Servicios', g.servicios) + fila('Mes anterior', esc(pesos(g.anterior.liquidado))) +
fila('Mismo mes año anterior', esc(pesos(g.anioAnterior.liquidado))) + fila('Acumulado del año', esc(pesos(g.acumulado))) + (g.meta ? fila('Meta', esc(pesos(g.meta)) + ' (' + Math.round(g.liquidado * 100 / g.meta) + ' %)') : '') +
fila('Cartera', esc(pesos(g.cartera.valor))) + fila('Por facturar', esc(pesos(g.porFacturar.valor))) + '</table>';
if (d.todo && g.cascada) {
var k = g.cascada;
h += '<h2>Ganancia estimada</h2><table>' + fila('Liquidado', esc(pesos(k.total))) + fila('Materiales y suministros', '−' + esc(pesos(k.materiales))) + fila('Transporte', '−' + esc(pesos(k.transporte))) +
fila('Contratistas', '−' + esc(pesos(k.contratistas))) + fila('Vinculados', '−' + esc(pesos(k.vinculados))) + fila('Gastos fijos', '−' + esc(pesos(k.fijos))) + '<tr class="t"><td>Ganancia neta</td><td class="n">' + esc(pesos(k.neta)) + ' (' + num(g.margen) + ' %)</td></tr></table>';
h += '<h2>Por tipo de servicio</h2><table><tr><th>Tipo</th><th class="n">Órdenes</th><th class="n">Liquidado</th><th class="n">Ganancia</th></tr>' + d.rentabilidad.tipos.map(function (t) { return '<tr><td>' + esc(t.tipo) + '</td><td class="n">' + t.n + '</td><td class="n">' + esc(pesos(t.liquidado)) + '</td><td class="n">' + esc(pesos(t.neta)) + '</td></tr>'; }).join('') + '</table>';
}
h += '<h2>Cartera por edad</h2><table>' + ['0 a 30', '31 a 60', '61 a 90', 'Más de 90'].map(function (t, i) { return fila(t + ' días', esc(pesos(d.cartera.buckets[i]))); }).join('') + '</table>';
h += '<h2>Operación</h2><table>' + fila('Ingreso por día-técnico', d.operacion.ingresoDiaTec == null ? '—' : esc(pesos(d.operacion.ingresoDiaTec))) + fila('Retornos', num(d.operacion.tasaRetornos) + ' %') + fila('Anuladas', num(d.operacion.tasaAnuladas) + ' %') + '</table>';
var css = 'body{font:13px/1.45 -apple-system,Segoe UI,Roboto,sans-serif;color:#1f2933;margin:28px}h1{font-size:22px;margin:0}h2{font-size:15px;margin:20px 0 6px;color:#0a6cff}.s{color:#5f6b79;margin:4px 0 0}' +
'table{width:100%;border-collapse:collapse}td,th{padding:5px 6px;border-bottom:1px solid #e3e8ee;text-align:left}.n{text-align:right}tr.t td{font-weight:800;border-top:2px solid #1f2933}';
w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Cierre ' + esc(d.mes) + '<\/title><style>' + css + '<\/style><\/head><body>' + h + '<script>setTimeout(function(){print()},300)<\/script><\/body><\/html>');
w.document.close();
}

window.MOD_finanzas = { vista: vista };
})();
