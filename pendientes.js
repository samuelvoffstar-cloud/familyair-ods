(function () {
var COLS = [['POR_HACER', 'Por hacer'], ['EN_PROCESO', 'En proceso'], ['ESPERANDO', 'Esperando'], ['HECHO', 'Hecho']];
var REPETIR = [['', 'No se repite'], ['DIA', 'Cada día'], ['SEMANA', 'Cada semana'], ['MES', 'Cada mes']];
var AVISOS = [['', 'Sin aviso'], ['0', 'Al vencer'], ['15', '15 minutos antes'], ['60', '1 hora antes'], ['1440', '1 día antes']];
var COLORES = ['#0a6cff', '#e5484d', '#12b886', '#f08c00', '#7048e8', '#5f6b79', '#d6336c', '#1098ad'];
var FILTROS = [['TODAS', 'Todas'], ['URGENTES', 'Urgentes'], ['SEMANA', 'Vencen esta semana'], ['COMPARTIDAS', 'Compartidas']];
var guardado = function (k, d) { try { return localStorage.getItem('fa_pd_' + k) || d; } catch (e) { return d; } };
var guardar = function (k, v) { try { localStorage.setItem('fa_pd_' + k, v); } catch (e) {} };
var P = { datos: null, vista: guardado('vista', 'tablero'), filtro: 'TODAS', etq: '', q: '', mes: '', abierta: '', portadas: {} };

var I = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
var IC = {
mas: I('<path d="M12 5v14M5 12h14"/>'), puntos: I('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),
reloj: I('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'), check: I('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l2.7 2.7L16 9.5"/>'),
coment: I('<path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/>'), clip: I('<path d="M20 11.5l-7.8 7.8a5 5 0 0 1-7-7l8.4-8.4a3.3 3.3 0 0 1 4.7 4.7l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.7-7.7"/>'),
gente: I('<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9.5" r="2.5"/><path d="M15.5 14.2a4.5 4.5 0 0 1 5 4.8"/>'),
etiqueta: I('<path d="M3.5 12.5V5a1.5 1.5 0 0 1 1.5-1.5h7.5l8 8-9 9z"/><circle cx="8" cy="8" r="1.3"/>'), cal: I('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>'),
lista: I('<path d="M9 6.5h11M9 12h11M9 17.5h11"/><path d="M4 6.5l1 1 1.8-2M4 12l1 1 1.8-2M4 17.5l1 1 1.8-2"/>'), texto: I('<path d="M4 6h16M4 10.5h16M4 15h10"/>'),
imagen: I('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5L6 19.5"/>'), enlace: I('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
repetir: I('<path d="M4 11a7 7 0 0 1 12-4.9L18 8"/><path d="M18 4v4h-4"/><path d="M20 13a7 7 0 0 1-12 4.9L6 16"/><path d="M6 20v-4h4"/>'),
mover: I('<path d="M5 12h14M14 7l5 5-5 5"/>'), copiar: I('<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>'),
plantilla: I('<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M4 9.5h16M9.5 9.5V20"/>'), archivo: I('<rect x="3.5" y="4.5" width="17" height="4" rx="1"/><path d="M5 8.5v10a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-10M10 12.5h4"/>'),
restaurar: I('<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>'), basura: I('<path d="M4.5 7h15M9.5 7V5h5v2M6.5 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7"/>'),
buscar: I('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>'), campana: I('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),
alerta: I('<path d="M12 4l9 15.5H3z"/><path d="M12 10v4M12 17v.2"/>'), cerrarX: I('<path d="M6 6l12 12M18 6L6 18"/>'), tablero: I('<rect x="3.5" y="4.5" width="5" height="15" rx="1.5"/><rect x="9.5" y="4.5" width="5" height="10" rx="1.5"/><rect x="15.5" y="4.5" width="5" height="12.5" rx="1.5"/>'),
flecha: I('<path d="M15 6l-6 6 6 6"/>'), flechaD: I('<path d="M9 6l6 6-6 6"/>')
};

var st = document.createElement('style');
st.textContent =
'.pd-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:10px}.pd-bar .tabs2{margin:0}.pd-bar .tabs2 svg{width:16px;height:16px}' +
'.pd-busca{flex:1;min-width:180px;max-width:340px;position:relative}.pd-busca svg{position:absolute;left:12px;top:50%;width:17px;height:17px;transform:translateY(-50%);color:#7a8796}.pd-busca input{padding-left:38px;border-radius:14px;background:var(--vidrio)}' +
'.pd-bar .pd-nueva{margin-left:auto;display:inline-flex;gap:6px;align-items:center}.pd-bar .pd-nueva svg,.pd-ib svg{width:17px;height:17px}' +
'.pd-fil{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:14px}' +
'button.pd-chip{border:1px solid var(--borde-v);background:var(--vidrio);color:#2b3a4b;border-radius:999px;padding:6px 13px;font-size:13px;font-weight:800;box-shadow:none;display:inline-flex;gap:6px;align-items:center}button.pd-chip:hover{background:#eef4fc}' +
'button.pd-chip.on{color:#fff;border-color:transparent;background:linear-gradient(135deg,#1fb6ff,#0a6cff 55%,#0047e0)}button.pd-chip svg{width:15px;height:15px}.pd-fil .der{margin-left:auto;display:flex;gap:6px}' +
'.pd-tab{display:grid;grid-template-columns:repeat(4,minmax(250px,1fr));gap:14px;align-items:start;overflow-x:auto;padding-bottom:10px}' +
'.pd-col{background:rgba(238,244,252,.75);border:1px solid var(--borde-v);border-radius:18px;padding:10px;min-height:120px;display:flex;flex-direction:column}' +
'.pd-col.sobre{background:#e2edfb;border-color:#9cc3f5}.pd-ch{display:flex;align-items:center;gap:8px;padding:2px 4px 10px}.pd-ch b{font-size:14px}.pd-ch .n{font-size:12px;font-weight:800;color:#5f6b79;background:#fff;border-radius:999px;padding:1px 8px}' +
'button.pd-ib{margin-left:auto;background:none;border:none;box-shadow:none;padding:4px 6px;border-radius:9px;color:#5f6b79}button.pd-ib:hover{background:#fff}' +
'.pd-cards{display:flex;flex-direction:column;gap:8px;min-height:24px;flex:1}' +
'.pd-t{background:#fff;border:1px solid var(--borde-v);border-radius:14px;box-shadow:0 6px 16px -14px rgba(7,42,85,.5);cursor:pointer;overflow:hidden;touch-action:manipulation;user-select:none;-webkit-user-select:none}' +
'.pd-t:hover{border-color:#b9d3f3}.pd-t.arr{opacity:.35}.pd-fant{position:fixed;z-index:9999;pointer-events:none;transform:rotate(2.5deg);box-shadow:0 18px 36px -12px rgba(7,42,85,.45)}' +
'.pd-hueco{border:2px dashed #9cc3f5;border-radius:14px;background:rgba(10,108,255,.05)}' +
'.pd-por{height:34px;background-size:cover;background-position:center}.pd-por.img{height:110px}.pd-tc{padding:9px 11px 10px}' +
'.pd-et{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px}.pd-et i{font-style:normal;font-size:11px;font-weight:800;color:#fff;border-radius:6px;padding:1px 7px}' +
'.pd-tt{font-weight:700;font-size:14px;line-height:1.3;word-wrap:break-word}.pd-t.hecha .pd-tt{color:#5f6b79}' +
'.pd-me{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin-top:7px;font-size:12px;color:#5f6b79}.pd-me span{display:inline-flex;gap:4px;align-items:center}.pd-me svg{width:14px;height:14px}' +
'.pd-me .f{border-radius:6px;padding:1px 6px}.pd-me .f.venc{background:#fde8e8;color:#c92a2a}.pd-me .f.hoy{background:#fff1db;color:#a65c00}.pd-me .f.ok{background:#e3f8ee;color:#0b7a4b}.pd-me .urg{color:#e5484d;font-weight:800}' +
'.pd-av{display:flex;margin-left:auto}.pd-av b{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:10.5px;color:#fff;background:#0a6cff;border:2px solid #fff;margin-left:-6px}' +
'button.pd-add{background:none;border:none;box-shadow:none;color:#4a5a6c;font-weight:700;justify-content:flex-start;padding:8px;margin-top:6px;display:flex;gap:6px;align-items:center;border-radius:11px}button.pd-add:hover{background:#fff}button.pd-add svg{width:16px;height:16px}' +
'.pd-rap textarea{width:100%;resize:none;border-radius:12px;font-size:14px;margin-top:6px}.pd-rap .acciones{margin-top:6px}' +
'.pd-bt{display:inline-flex;gap:6px;align-items:center;padding:9px 16px;border-radius:12px;border:1px solid #cfe0f5;background:rgba(255,255,255,.84);color:#0a5bd6;font-weight:800;text-decoration:none;cursor:pointer}.pd-bt svg{width:16px;height:16px}' +
'.pd-vacio{text-align:center;color:#5f6b79;padding:28px 10px}' +
'.pd-ls .pd-g{margin:16px 0 6px;font-size:12.5px;letter-spacing:.04em;text-transform:uppercase;color:#5f6b79;font-weight:800}.pd-fl{display:flex;gap:10px;align-items:center;background:var(--vidrio);border:1px solid var(--borde-v);border-radius:14px;padding:10px 12px;margin-bottom:6px;cursor:pointer}' +
'.pd-fl:hover{border-color:#b9d3f3}.pd-fl .pd-tt{flex:1;min-width:0}.pd-fl .pd-me{margin:0}' +
'.pd-cal{background:var(--vidrio);border:1px solid var(--borde-v);border-radius:18px;padding:12px;box-shadow:var(--sombra-v)}.pd-calc{display:flex;align-items:center;gap:8px;margin-bottom:10px}.pd-calc b{font-size:16px;text-transform:capitalize;flex:1;text-align:center}' +
'.pd-calg{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.pd-calg .dn{font-size:11.5px;font-weight:800;color:#5f6b79;text-align:center;padding:4px 0}' +
'.pd-d{min-height:92px;border-radius:12px;background:#fff;border:1px solid #e6edf5;padding:5px;cursor:pointer;display:flex;flex-direction:column;gap:3px;min-width:0}.pd-d.fuera{opacity:.45}.pd-d.hoy{border-color:#0a6cff;box-shadow:inset 0 0 0 1px #0a6cff}' +
'.pd-d .nd{font-size:12px;font-weight:800;color:#2b3a4b}.pd-d .ev{font-size:11.5px;font-weight:700;border-radius:6px;padding:2px 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff;background:#0a6cff}.pd-d .ev.it{background:#eef4fc;color:#2b3a4b}.pd-d .ev.venc{background:#e5484d}.pd-d .ev.ok{background:#12b886}.pd-d .mas{font-size:11px;color:#5f6b79}' +
'.pd-m{display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:18px}.pd-m h4{margin:16px 0 8px;font-size:13.5px;display:flex;gap:7px;align-items:center}.pd-m h4 svg{width:17px;height:17px;color:#5f6b79}.pd-m h4:first-child{margin-top:0}' +
'.pd-side{display:flex;flex-direction:column;gap:6px}.pd-side .t{font-size:11.5px;font-weight:800;color:#5f6b79;text-transform:uppercase;letter-spacing:.04em;margin:8px 0 2px}.pd-side button{justify-content:flex-start;display:flex;gap:8px;align-items:center;font-size:13.5px;padding:8px 10px}.pd-side button svg{width:16px;height:16px}' +
'.pd-mpor{height:90px;border-radius:14px;margin:-4px 0 12px;background-size:cover;background-position:center}.pd-mpor.img{height:160px}' +
'.pd-tit{font-size:19px;font-weight:800;border:1px solid transparent;border-radius:10px;padding:6px 8px;width:100%;background:transparent}.pd-tit:hover,.pd-tit:focus{border-color:var(--borde-v);background:#fff}' +
'.pd-sub{font-size:13px;color:#5f6b79;margin:2px 0 10px 8px}.pd-sub select{width:auto;padding:3px 28px 3px 8px;font-size:13px;display:inline-block}' +
'.pd-fila{display:flex;flex-wrap:wrap;gap:8px}.pd-fila>label{flex:1;min-width:140px}' +
'.pd-pills{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.pd-pills i{font-style:normal;font-size:12px;font-weight:800;color:#fff;border-radius:7px;padding:3px 9px}.pd-pills .pp{display:inline-flex;gap:6px;align-items:center;background:#eef4fc;border-radius:999px;padding:3px 10px 3px 3px;font-size:13px;font-weight:700}.pd-pills .pp b{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:10.5px;color:#fff;background:#0a6cff}' +
'.pd-lst{background:#f7faff;border:1px solid #e6edf5;border-radius:14px;padding:10px 12px;margin-bottom:10px}.pd-lst .cab{display:flex;align-items:center;gap:8px}.pd-lst .cab input{font-weight:800;border:none;background:transparent;padding:4px;flex:1}' +
'.pd-bp{height:6px;border-radius:6px;background:#e3e9f1;margin:6px 0 8px;overflow:hidden}.pd-bp i{display:block;height:100%;background:#12b886;border-radius:6px}' +
'.pd-it{display:flex;gap:8px;align-items:center;padding:3px 0}.pd-it input[type=checkbox]{width:18px;height:18px;flex:none}.pd-it input[type=text]{flex:1;border:1px solid transparent;background:transparent;padding:4px 6px}.pd-it input[type=text]:focus{border-color:var(--borde-v);background:#fff}.pd-it.si input[type=text]{text-decoration:line-through;color:#7a8796}.pd-it input[type=date]{width:auto;padding:3px 5px;font-size:12px}' +
'.pd-adj{display:flex;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid #eef2f7}.pd-adj .mi{width:54px;height:40px;border-radius:8px;background:#eef4fc center/cover;display:grid;place-items:center;color:#5f6b79;flex:none}.pd-adj .mi svg{width:18px;height:18px}.pd-adj a{font-weight:700;color:#0a6cff;cursor:pointer;word-break:break-all}' +
'.pd-act{display:flex;gap:10px;padding:7px 0}.pd-act b.av{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:11px;color:#fff;background:#0a6cff;flex:none}.pd-act .c{flex:1;min-width:0;font-size:13.5px}.pd-act .c .q{color:#5f6b79;font-size:12px}.pd-act .bur{background:#fff;border:1px solid #e6edf5;border-radius:12px;padding:7px 10px;margin-top:3px;white-space:pre-wrap;word-wrap:break-word}' +
'.pd-cols{display:flex;flex-wrap:wrap;gap:6px}.pd-cols label{display:flex;gap:6px;align-items:center;font-weight:700}' +
'.pd-sw{display:flex;flex-wrap:wrap;gap:6px}.pd-sw button{width:34px;height:26px;border-radius:7px;padding:0;border:2px solid transparent;box-shadow:none}.pd-sw button.on{border-color:#1f2a37}' +
'.pd-ini.contenido{padding-bottom:0;margin-bottom:-6px}.pd-ini .tarjeta{padding:14px 16px}.pd-ini h3{margin:0 0 8px;font-size:15px;display:flex;justify-content:space-between;align-items:center}.pd-ini li{list-style:none;padding:4px 0;font-size:14px}.pd-ini ul{margin:0;padding:0}.pd-ini .urg{color:#e5484d;font-weight:700}' +
'@media(max-width:820px){.pd-m{grid-template-columns:minmax(0,1fr)}.pd-side{flex-direction:row;flex-wrap:wrap}.pd-side .t{width:100%}}' +
'@media(max-width:640px){.pd-tab{grid-template-columns:repeat(4,86vw);scroll-snap-type:x mandatory;gap:10px;margin:0 -4px;padding:0 4px 10px}.pd-col{scroll-snap-align:center}.pd-d{min-height:58px}.pd-d .ev{font-size:0;height:6px;padding:0}.pd-bar .pd-nueva{margin-left:0}.pd-busca{max-width:none}}';
document.head.appendChild(st);

var DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
var MESES_L = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function hoy() { return (P.datos && P.datos.hoy) || hoyISO(); }
function fechaD(f) { var p = f.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
function dia(n) { var d = fechaD(hoy()); d.setDate(d.getDate() + n); return iso(d); }
function fechaTxt(f) {
if (!f) return '';
if (f === hoy()) return 'Hoy'; if (f === dia(1)) return 'Mañana'; if (f === dia(-1)) return 'Ayer';
var d = fechaD(f);
return DIAS[d.getDay()] + ' ' + d.getDate() + ' ' + MESES[d.getMonth()] + (d.getFullYear() !== fechaD(hoy()).getFullYear() ? ' ' + d.getFullYear() : '');
}
function iniciales(n) { return String(n || '?').split(/\s+/).filter(String).slice(0, 2).map(function (x) { return x[0]; }).join('').toUpperCase(); }
function colorDe(u) { var h = 0; String(u).split('').forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) % 997; }); return COLORES[h % COLORES.length]; }
function nombreCliente(id) { var c = (AD.clientes || []).filter(function (x) { return x.id === id; })[0]; return c ? c.nombre : id; }
function tarjeta(id) { return P.datos && P.datos.tarjetas.filter(function (t) { return t.id === id; })[0]; }
function nomCol(c) { return (COLS.filter(function (x) { return x[0] === c; })[0] || ['', c])[1]; }
function cuenta(d) {
var n = (d.vencidas || 0) + (d.deHoy || 0), el = document.querySelector('[data-cuenta="pendientes"]');
if (el) { el.style.display = n ? '' : 'none'; el.textContent = n; }
}
function progreso(t) { var a = 0, b = 0; t.listas.forEach(function (l) { l.items.forEach(function (i) { b++; if (i.hecho) a++; }); }); return { hechos: a, total: b }; }
function estadoFecha(t) {
if (!t.vence) return '';
if (t.col === 'HECHO') return 'ok';
if (t.vence < hoy()) return 'venc';
if (t.vence === hoy()) return 'hoy';
return '';
}
function finSemana() { var d = fechaD(hoy()); d.setDate(d.getDate() + (7 - d.getDay()) % 7); return iso(d); }

function poner(r) {
P.datos = r; cuenta(r);
if ($('pdZona')) pintar();
if (P.abierta && document.querySelector('.pd-modal')) refrescarModal();
return r;
}
function llamarYPoner(fn) {
var args = Array.prototype.slice.call(arguments);
return api.apply(null, args).then(poner).catch(function (e) { aviso(e.message, 0, 'error'); recargar(); throw e; });
}
function recargar() { return api('adminPendientes').then(poner).catch(function () {}); }

function visibles() {
var q = plano(P.q || ''), fs = finSemana();
return P.datos.tarjetas.filter(function (t) {
if (t.arch) return false;
if (P.filtro === 'URGENTES' && !t.urgente) return false;
if (P.filtro === 'SEMANA' && !(t.vence && t.vence <= fs && t.col !== 'HECHO')) return false;
if (P.filtro === 'COMPARTIDAS' && t.participantes.length < 2) return false;
if (P.etq && !t.etiquetas.some(function (e) { return e.id === P.etq; })) return false;
if (q && plano(t.titulo + ' ' + t.desc + ' ' + t.idOds + ' ' + (t.idCliente ? nombreCliente(t.idCliente) : '') + ' ' + t.etiquetas.map(function (e) { return e.nombre; }).join(' ')).indexOf(q) < 0) return false;
return true;
});
}

function vista(cont, partes) {
if (partes && partes[1]) P.abierta = decodeURIComponent(partes[1]);
cont.innerHTML =
'<div class="pd-bar"><div class="tabs2" role="tablist">' +
[['tablero', 'Tablero', IC.tablero], ['lista', 'Lista', IC.lista], ['calendario', 'Calendario', IC.cal]].map(function (v) {
return '<button type="button" role="tab" data-v="' + v[0] + '" class="' + (P.vista === v[0] ? 'on' : '') + '">' + v[2] + v[1] + '</button>';
}).join('') + '</div>' +
'<div class="pd-busca">' + IC.buscar + '<input id="pdQ" type="search" placeholder="Buscar tarjetas" value="' + esc(P.q) + '" aria-label="Buscar tarjetas"></div>' +
'<button class="pd-nueva" id="pdNueva">' + IC.mas + 'Nueva tarjeta</button></div>' +
'<div class="pd-fil" id="pdFil"></div><div id="pdZona">' + cargando('Cargando…') + '</div>';
$$('[data-v]', cont).forEach(function (b) { b.onclick = function () { P.vista = b.getAttribute('data-v'); guardar('vista', P.vista); $$('[data-v]', cont).forEach(function (x) { x.classList.toggle('on', x === b); }); pintar(); }; });
var tq = null;
$('pdQ').oninput = function () { var v = this.value; clearTimeout(tq); tq = setTimeout(function () { P.q = v; pintar(); }, 120); };
$('pdNueva').onclick = function () { menuNueva(this); };
if (P.datos) pintar();
var pd = api('adminPendientes');
(P.datos ? pd : pantallaCarga(pd, ABRIENDO.adminPendientes, 'Trayendo sus tarjetas…', null, true)).then(function (d) {
poner(d);
if (P.abierta && tarjeta(P.abierta) && !document.querySelector('.pd-modal')) abrir(P.abierta);
}).catch(function (e) { if ($('pdZona')) $('pdZona').innerHTML = '<div class="tarjeta"><p class="error">' + esc(e.message) + '</p></div>'; });
}

function pintarFiltros() {
var el = $('pdFil'); if (!el) return;
var etq = P.datos.etiquetas.filter(function (e) { return e.id === P.etq; })[0];
var nArch = P.datos.tarjetas.filter(function (t) { return t.arch; }).length;
el.innerHTML = FILTROS.map(function (f) { return '<button class="pd-chip' + (P.filtro === f[0] ? ' on' : '') + '" data-f="' + f[0] + '">' + f[1] + '</button>'; }).join('') +
'<button class="pd-chip' + (etq ? ' on' : '') + '" id="pdEtqF">' + IC.etiqueta + (etq ? esc(etq.nombre) : 'Etiquetas') + '</button>' +
'<span class="der"><button class="pd-chip" id="pdArch">' + IC.archivo + 'Archivadas' + (nArch ? ' · ' + nArch : '') + '</button></span>';
$$('[data-f]', el).forEach(function (b) { b.onclick = function () { P.filtro = b.getAttribute('data-f'); pintar(); }; });
$('pdEtqF').onclick = function () { filtroEtiquetas(); };
$('pdArch').onclick = archivadas;
}

function pintar() {
var z = $('pdZona'); if (!z || !P.datos) return;
pintarFiltros();
if (P.vista === 'lista') return pintarLista(z);
if (P.vista === 'calendario') return pintarCalendario(z);
pintarTablero(z);
}

function htmlTarjeta(t) {
var por = '';
if (/^#/.test(t.portada)) por = '<div class="pd-por" style="background:' + esc(t.portada) + '"></div>';
else if (/^adj:/.test(t.portada)) {
var src = P.portadas[t.id + t.portada];
por = '<div class="pd-por img" data-por="' + esc(t.portada.slice(4)) + '" style="' + (src ? 'background-image:url(' + src + ')' : 'background:#eef4fc') + '"></div>';
}
var me = [], ef = estadoFecha(t), pr = progreso(t);
if (t.urgente && t.col !== 'HECHO') me.push('<span class="urg">' + IC.alerta + 'Urgente</span>');
if (t.vence) me.push('<span class="f ' + ef + '">' + IC.reloj + esc(fechaTxt(t.vence)) + (t.venceHora ? ' ' + esc(t.venceHora) : '') + '</span>');
if (t.repetir) me.push('<span title="Se repite">' + IC.repetir + '</span>');
if (t.aviso) me.push('<span title="Con aviso">' + IC.campana + '</span>');
if (t.desc) me.push('<span title="Tiene descripción">' + IC.texto + '</span>');
if (pr.total) me.push('<span class="f' + (pr.hechos === pr.total ? ' ok' : '') + '">' + IC.check + pr.hechos + '/' + pr.total + '</span>');
if (t.comentarios.length) me.push('<span>' + IC.coment + t.comentarios.length + '</span>');
if (t.adjuntos.length) me.push('<span>' + IC.clip + t.adjuntos.length + '</span>');
if (t.idOds) me.push('<span>' + IC.enlace + esc(t.idOds) + '</span>');
else if (t.idCliente) me.push('<span>' + IC.enlace + esc(nombreCliente(t.idCliente)).slice(0, 22) + '</span>');
var av = t.participantes.length > 1 ? '<span class="pd-av">' + t.participantes.slice(0, 4).map(function (p) { return '<b style="background:' + colorDe(p.usuario) + '" title="' + esc(p.nombre) + '">' + esc(iniciales(p.nombre)) + '</b>'; }).join('') + '</span>' : '';
return '<div class="pd-t' + (t.col === 'HECHO' ? ' hecha' : '') + '" data-id="' + esc(t.id) + '">' + por + '<div class="pd-tc">' +
(t.etiquetas.length ? '<div class="pd-et">' + t.etiquetas.map(function (e) { return '<i style="background:' + esc(e.color) + '">' + esc(e.nombre) + '</i>'; }).join('') + '</div>' : '') +
'<div class="pd-tt">' + esc(t.titulo) + '</div>' + (me.length || av ? '<div class="pd-me">' + me.join('') + av + '</div>' : '') + '</div></div>';
}

function pintarTablero(z) {
var l = visibles();
z.innerHTML = '<div class="pd-tab" id="pdTab">' + COLS.map(function (c) {
var en = l.filter(function (t) { return t.col === c[0]; }).sort(function (a, b) { return a.orden - b.orden; });
return '<div class="pd-col" data-col="' + c[0] + '"><div class="pd-ch"><b>' + c[1] + '</b><span class="n">' + en.length + '</span>' +
'<button class="pd-ib" data-cm="' + c[0] + '" title="Opciones de la columna" aria-label="Opciones de ' + c[1] + '">' + IC.puntos + '</button></div>' +
'<div class="pd-cards">' + en.map(htmlTarjeta).join('') + '</div>' +
(c[0] === 'HECHO' ? '' : '<div class="pd-rapz"><button class="pd-add" data-add="' + c[0] + '">' + IC.mas + 'Agregar tarjeta</button></div>') + '</div>';
}).join('') + '</div>' +
(P.datos.tarjetas.filter(function (t) { return !t.arch; }).length ? '' : '<div class="pd-vacio"><b>Su tablero está vacío.</b><br>Agregue una tarjeta en Por hacer: lo que tiene pendiente, para cuándo y con quién.</div>');
$$('[data-add]', z).forEach(function (b) { b.onclick = function () { rapida(b); }; });
$$('[data-cm]', z).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); menuColumna(b.getAttribute('data-cm'), b); }; });
$$('.pd-t', z).forEach(function (el) { arrastrable(el); });
cargarPortadas(z);
}

function cargarPortadas(z) {
$$('[data-por]', z).forEach(function (el) {
var t = tarjeta(el.closest('[data-id]').getAttribute('data-id')), k = t.id + t.portada;
if (P.portadas[k]) return;
P.portadas[k] = 'cargando';
api('adminTarjetaArchivo', t.id, el.getAttribute('data-por'), true).then(function (r) {
if (!r.dato) return;
P.portadas[k] = r.dato;
$$('.pd-t[data-id="' + t.id + '"] [data-por]').forEach(function (x) { x.style.background = ''; x.style.backgroundImage = 'url(' + r.dato + ')'; });
}).catch(function () { delete P.portadas[k]; });
});
}

function rapida(b) {
var col = b.getAttribute('data-add'), caja = b.parentNode;
caja.innerHTML = '<div class="pd-rap"><textarea rows="2" maxlength="200" placeholder="Título de la tarjeta"></textarea><div class="acciones"><button data-ok>Agregar</button><button class="sec" data-no>Cancelar</button></div></div>';
var ta = caja.querySelector('textarea'); ta.focus();
var cerrar = function () { if ($('pdZona')) pintar(); };
var ok = function () {
var t = ta.value.replace(/\s+/g, ' ').trim(); if (!t) { ta.focus(); return; }
ta.value = ''; ta.focus();
api('adminTarjetaGuardar', '', { titulo: t, columna: col }).then(function (r) { P.datos = r; cuenta(r); var tab = $('pdTab'); if (!tab) return; var c = tab.querySelector('[data-col="' + col + '"] .pd-cards'), x = tarjeta(r.nueva); if (c && x) { var d = document.createElement('div'); d.innerHTML = htmlTarjeta(x); c.appendChild(d.firstChild); arrastrable(c.lastChild); } vibrar(8); })
.catch(function (e) { aviso(e.message, 0, 'error'); });
};
caja.querySelector('[data-ok]').onclick = ok;
caja.querySelector('[data-no]').onclick = cerrar;
ta.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ok(); } if (e.key === 'Escape') cerrar(); };
}

function arrastrable(el) {
var g = null;
el.addEventListener('pointerdown', function (e) {
if (e.button) return;
var tactil = e.pointerType !== 'mouse';
g = { x: e.clientX, y: e.clientY, id: e.pointerId, activo: false, tactil: tactil, t: tactil ? setTimeout(function () { if (g) iniciar(e); }, 320) : null };
});
el.addEventListener('pointermove', function (e) {
if (!g || e.pointerId !== g.id) return;
var dx = e.clientX - g.x, dy = e.clientY - g.y;
if (!g.activo) {
if (g.tactil) { if (Math.abs(dx) + Math.abs(dy) > 10) { clearTimeout(g.t); g = null; } return; }
if (Math.abs(dx) + Math.abs(dy) > 6) iniciar(e);
return;
}
e.preventDefault(); mover(e);
});
var fin = function (e) {
if (!g || e.pointerId !== g.id) return;
clearTimeout(g.t);
var era = g; g = null;
if (!era.activo) { if (e.type === 'pointerup') abrir(el.getAttribute('data-id')); return; }
soltar(era);
};
el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', fin);
el.addEventListener('contextmenu', function (e) { if (g && g.tactil) e.preventDefault(); });
el.addEventListener('touchmove', function (e) { if (g && g.activo) e.preventDefault(); }, { passive: false });

function iniciar(e) {
var r = el.getBoundingClientRect();
g.activo = true; g.dx = e.clientX - r.left; g.dy = e.clientY - r.top;
try { el.setPointerCapture(g.id); } catch (x) {}
g.fant = el.cloneNode(true); g.fant.classList.add('pd-fant'); g.fant.style.width = r.width + 'px'; g.fant.style.left = r.left + 'px'; g.fant.style.top = r.top + 'px';
document.body.appendChild(g.fant);
g.hueco = document.createElement('div'); g.hueco.className = 'pd-hueco'; g.hueco.style.height = r.height + 'px';
el.parentNode.insertBefore(g.hueco, el); el.classList.add('arr'); el.style.display = 'none';
vibrar(8);
}
function mover(e) {
g.fant.style.left = (e.clientX - g.dx) + 'px'; g.fant.style.top = (e.clientY - g.dy) + 'px';
g.fant.style.display = 'none';
var bajo = document.elementFromPoint(e.clientX, e.clientY);
g.fant.style.display = '';
var col = bajo && bajo.closest('.pd-col');
$$('.pd-col.sobre').forEach(function (c) { if (c !== col) c.classList.remove('sobre'); });
if (!col) return;
col.classList.add('sobre');
var lista = col.querySelector('.pd-cards'), antes = null;
$$('.pd-t:not(.arr)', lista).some(function (c) { var r = c.getBoundingClientRect(); if (e.clientY < r.top + r.height / 2) { antes = c; return true; } return false; });
if (antes) lista.insertBefore(g.hueco, antes); else lista.appendChild(g.hueco);
var tab = $('pdTab'), rt = tab.getBoundingClientRect();
if (e.clientX > rt.right - 40) tab.scrollLeft += 18; else if (e.clientX < rt.left + 40) tab.scrollLeft -= 18;
}
function soltar(era) {
var col = era.hueco.closest('.pd-col'), id = el.getAttribute('data-id');
var sig = era.hueco.nextElementSibling;
while (sig && !sig.classList.contains('pd-t')) sig = sig.nextElementSibling;
era.fant.remove(); $$('.pd-col.sobre').forEach(function (c) { c.classList.remove('sobre'); });
era.hueco.parentNode.insertBefore(el, era.hueco); era.hueco.remove(); el.classList.remove('arr'); el.style.display = '';
if (!col) return;
var destino = col.getAttribute('data-col'), t = tarjeta(id);
if (t && t.col === destino && (!sig || sig.getAttribute('data-id') !== id)) {
var hermanos = $$('.pd-t', col).map(function (x) { return x.getAttribute('data-id'); });
var antes = visibles().filter(function (x) { return x.col === destino; }).sort(function (a, b) { return a.orden - b.orden; }).map(function (x) { return x.id; });
if (hermanos.join() === antes.join()) return;
}
if (t) { t.col = destino; if (destino === 'HECHO') vibrar(12); }
pintarCabeceras();
api('adminTarjetaMover', id, destino, sig ? sig.getAttribute('data-id') : '').then(function (r) {
poner(r);
if (r.repetida) aviso('Se repite: volvió a Por hacer para el ' + fechaTxt(r.repetida).toLowerCase() + '.', 0, 'exito');
}).catch(function (e) { aviso(e.message + ' No quedó guardado.', 0, 'error'); recargar(); });
}
}
function pintarCabeceras() { $$('.pd-col').forEach(function (c) { c.querySelector('.n').textContent = $$('.pd-t', c).length; }); }

function menuNueva(b) {
var pl = P.datos ? P.datos.plantillas : [];
var m = modal('Nueva tarjeta', '<label>Título<input id="pnT" maxlength="200" placeholder="¿Qué tiene pendiente?"></label>' +
'<div class="pd-fila"><label>Columna<select id="pnC">' + COLS.slice(0, 3).map(function (c) { return '<option value="' + c[0] + '">' + c[1] + '</option>'; }).join('') + '</select></label>' +
'<label>Vence (opcional)<input type="date" id="pnV"></label></div>' +
(pl.length ? '<h4 style="margin:14px 0 6px">O desde una plantilla</h4><div class="pd-cols">' + pl.map(function (p) { return '<button class="sec" data-pl="' + esc(p.id) + '">' + IC.plantilla + esc(p.titulo) + '</button>'; }).join('') + '</div>' : '') +
'<div class="acciones der"><button id="pnOk">Crear y abrir</button></div>', 480);
var crear = function () {
var t = $('pnT').value.trim(); if (!t) { marcarError($('pnT'), 'Escriba el título.'); return; }
var bt = $('pnOk'); bt.disabled = true;
api('adminTarjetaGuardar', '', { titulo: t, columna: $('pnC').value, vence: $('pnV').value }).then(function (r) { m.remove(); poner(r); abrir(r.nueva); }).catch(function (e) { bt.disabled = false; aviso(e.message, 0, 'error'); });
};
$('pnOk').onclick = crear;
$('pnT').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); crear(); } };
$$('[data-pl]', m).forEach(function (x) { x.onclick = function () { x.disabled = true; api('adminTarjetaAccion', x.getAttribute('data-pl'), 'usarPlantilla', { columna: $('pnC').value }).then(function (r) { m.remove(); poner(r); abrir(r.nueva); }).catch(function (e) { x.disabled = false; aviso(e.message, 0, 'error'); }); }; });
}

function menuColumna(col) {
var otras = COLS.filter(function (c) { return c[0] !== col; });
var m = modal(nomCol(col), '<div class="pd-side">' +
(col !== 'HECHO' ? '<button class="sec" data-a="nueva">' + IC.mas + 'Agregar tarjeta</button>' : '') +
'<button class="sec" data-a="vence">' + IC.reloj + 'Ordenar por vencimiento</button>' +
'<div class="t">Mover todas a</div>' + otras.map(function (c) { return '<button class="sec" data-mv="' + c[0] + '">' + IC.mover + c[1] + '</button>'; }).join('') +
'<div class="t">Limpiar</div><button class="sec" data-a="archivar">' + IC.archivo + 'Archivar todas las de esta columna</button></div>', 380);
var hecho = function (p) { m.remove(); return p.then(poner).catch(function (e) { aviso(e.message, 0, 'error'); }); };
$$('[data-a]', m).forEach(function (b) {
b.onclick = function () {
var a = b.getAttribute('data-a');
if (a === 'nueva') { m.remove(); var x = document.querySelector('[data-add="' + col + '"]'); if (x) rapida(x); return; }
if (a === 'vence') return hecho(api('adminColumnaAccion', col, 'ordenarVence'));
confirmar('¿Archivar todas las tarjetas de ' + nomCol(col) + '? Las encuentra en Archivadas.', 'Archivar').then(function (si) { if (si) hecho(api('adminColumnaAccion', col, 'archivar')); });
};
});
$$('[data-mv]', m).forEach(function (b) { b.onclick = function () { hecho(api('adminColumnaAccion', col, 'mover', b.getAttribute('data-mv'))); }; });
}

function filtroEtiquetas() {
var m = modal('Filtrar por etiqueta', '<div class="pd-pills" style="margin-bottom:12px"><button class="pd-chip' + (!P.etq ? ' on' : '') + '" data-e="">Todas</button>' +
P.datos.etiquetas.map(function (e) { return '<button class="pd-chip' + (P.etq === e.id ? ' on' : '') + '" data-e="' + esc(e.id) + '"><i style="width:10px;height:10px;border-radius:3px;padding:0;background:' + esc(e.color) + '"></i>' + esc(e.nombre) + '</button>'; }).join('') +
'</div><div class="acciones der"><button class="sec" id="pfEd">' + IC.etiqueta + 'Editar etiquetas</button></div>', 460);
$$('[data-e]', m).forEach(function (b) { b.onclick = function () { P.etq = b.getAttribute('data-e'); m.remove(); pintar(); }; });
$('pfEd').onclick = function () { m.remove(); editarEtiquetas(); };
}

function editarEtiquetas(luego) {
var l = JSON.parse(JSON.stringify(P.datos.etiquetas));
var m = modal('Sus etiquetas', '<div id="peL"></div><button class="sec" id="peMas" style="margin-top:6px">' + IC.mas + 'Nueva etiqueta</button><div class="acciones der"><button id="peOk">Guardar</button></div>', 520);
var dibujar = function () {
$('peL').innerHTML = l.map(function (e, i) {
return '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input data-n="' + i + '" value="' + esc(e.nombre) + '" maxlength="30" style="flex:1">' +
'<div class="pd-sw">' + COLORES.map(function (c) { return '<button type="button" data-c="' + i + '" data-col="' + c + '" class="' + (e.color === c ? 'on' : '') + '" style="background:' + c + '" aria-label="Color"></button>'; }).join('') + '</div>' +
'<button class="pd-ib" data-q="' + i + '" title="Quitar" aria-label="Quitar">' + IC.basura + '</button></div>';
}).join('');
$$('[data-n]', m).forEach(function (x) { x.oninput = function () { l[+x.getAttribute('data-n')].nombre = x.value; }; });
$$('[data-c]', m).forEach(function (x) { x.onclick = function () { l[+x.getAttribute('data-c')].color = x.getAttribute('data-col'); dibujar(); }; });
$$('[data-q]', m).forEach(function (x) { x.onclick = function () { l.splice(+x.getAttribute('data-q'), 1); dibujar(); }; });
};
dibujar();
$('peMas').onclick = function () { l.push({ id: '', nombre: '', color: COLORES[l.length % COLORES.length] }); dibujar(); var u = $$('[data-n]', m).pop(); if (u) u.focus(); };
$('peOk').onclick = function () {
if (l.some(function (e) { return !e.nombre.trim(); })) { aviso('Cada etiqueta lleva nombre.', 0, 'error'); return; }
var b = this; b.disabled = true;
api('adminEtiquetas', l).then(function (r) { m.remove(); poner(r); if (luego) luego(); }).catch(function (e) { b.disabled = false; aviso(e.message, 0, 'error'); });
};
}

function archivadas() {
var l = P.datos.tarjetas.filter(function (t) { return t.arch; }).sort(function (a, b) { return String(b.actualizada).localeCompare(String(a.actualizada)); });
var m = modal('Archivadas', l.length ? '<div class="pd-ls">' + l.map(function (t) {
return '<div class="pd-fl" data-id="' + esc(t.id) + '"><div class="pd-tt">' + esc(t.titulo) + '<div class="pd-me">' + esc(nomCol(t.col)) + (t.vence ? ' · vencía ' + esc(fechaTxt(t.vence).toLowerCase()) : '') + '</div></div>' +
'<button class="sec" data-r>' + 'Restaurar</button>' + (t.esCreador ? '<button class="pd-ib" data-x title="Eliminar" aria-label="Eliminar">' + IC.basura + '</button>' : '') + '</div>';
}).join('') + '</div>' : '<div class="pd-vacio">No tiene tarjetas archivadas.<br>Lo que pasa 14 días en Hecho se archiva solo.</div>', 560);
$$('.pd-fl', m).forEach(function (f) {
var id = f.getAttribute('data-id');
f.querySelector('[data-r]').onclick = function (e) { e.stopPropagation(); this.disabled = true; api('adminTarjetaAccion', id, 'restaurar').then(function (r) { poner(r); f.remove(); aviso('Restaurada.', 0, 'exito'); }).catch(function (x) { aviso(x.message, 0, 'error'); }); };
var x = f.querySelector('[data-x]');
if (x) x.onclick = function (e) { e.stopPropagation(); confirmar('¿Eliminar esta tarjeta para todos? Se borran sus comentarios y adjuntos. No se puede recuperar.', 'Eliminar', true).then(function (si) { if (si) api('adminTarjetaAccion', id, 'eliminar').then(function (r) { poner(r); f.remove(); aviso('Eliminada.', 0, 'exito'); }).catch(function (er) { aviso(er.message, 0, 'error'); }); }); };
f.onclick = function () { m.remove(); abrir(id); };
});
}

function pintarLista(z) {
var l = visibles(), html = '';
COLS.forEach(function (c) {
var en = l.filter(function (t) { return t.col === c[0]; }).sort(function (a, b) { return ((a.vence || '9999') + a.venceHora).localeCompare((b.vence || '9999') + b.venceHora) || a.orden - b.orden; });
if (!en.length) return;
html += '<div class="pd-g">' + c[1] + ' · ' + en.length + '</div>' + en.map(function (t) {
var ef = estadoFecha(t), pr = progreso(t);
return '<div class="pd-fl" data-id="' + esc(t.id) + '"><div class="pd-tt">' + esc(t.titulo) +
(t.etiquetas.length ? ' <span class="pd-et" style="display:inline-flex;margin:0 0 0 6px">' + t.etiquetas.map(function (e) { return '<i style="background:' + esc(e.color) + '">' + esc(e.nombre) + '</i>'; }).join('') + '</span>' : '') + '</div>' +
'<div class="pd-me">' + (t.urgente && t.col !== 'HECHO' ? '<span class="urg">Urgente</span>' : '') + (t.vence ? '<span class="f ' + ef + '">' + IC.reloj + esc(fechaTxt(t.vence)) + '</span>' : '') +
(pr.total ? '<span>' + IC.check + pr.hechos + '/' + pr.total + '</span>' : '') + (t.participantes.length > 1 ? '<span>' + IC.gente + t.participantes.length + '</span>' : '') + '</div></div>';
}).join('');
});
z.innerHTML = '<div class="pd-ls">' + (html || '<div class="pd-vacio">No hay tarjetas con este filtro.</div>') + '</div>';
$$('.pd-fl', z).forEach(function (f) { f.onclick = function () { abrir(f.getAttribute('data-id')); }; });
}

function pintarCalendario(z) {
if (!P.mes) P.mes = hoy().slice(0, 7);
var p = P.mes.split('-').map(Number), primero = new Date(p[0], p[1] - 1, 1);
var ini = new Date(primero); ini.setDate(1 - ((primero.getDay() + 6) % 7)); // la semana empieza el lunes
var l = visibles(), porDia = {};
l.forEach(function (t) {
if (t.vence) (porDia[t.vence] = porDia[t.vence] || []).push({ t: t, txt: t.titulo, cls: estadoFecha(t) });
t.listas.forEach(function (ls) { ls.items.forEach(function (it) { if (it.fecha && !it.hecho) (porDia[it.fecha] = porDia[it.fecha] || []).push({ t: t, txt: it.texto, cls: 'it' }); }); });
});
var celdas = '';
for (var i = 0; i < 42; i++) {
var d = new Date(ini); d.setDate(ini.getDate() + i);
var f = iso(d), ev = porDia[f] || [];
if (i === 35 && d.getMonth() !== p[1] - 1) break;
celdas += '<div class="pd-d' + (d.getMonth() !== p[1] - 1 ? ' fuera' : '') + (f === hoy() ? ' hoy' : '') + '" data-f="' + f + '"><span class="nd">' + d.getDate() + '</span>' +
ev.slice(0, 3).map(function (e) { return '<span class="ev ' + e.cls + '" data-id="' + esc(e.t.id) + '" title="' + esc(e.txt) + '" style="' + (e.cls === '' && e.t.etiquetas[0] ? 'background:' + esc(e.t.etiquetas[0].color) : '') + '">' + esc(e.txt) + '</span>'; }).join('') +
(ev.length > 3 ? '<span class="mas">y ' + (ev.length - 3) + ' más</span>' : '') + '</div>';
}
z.innerHTML = '<div class="pd-cal"><div class="pd-calc"><button class="sec pd-ib" id="pcA" aria-label="Mes anterior">' + IC.flecha + '</button><b>' + MESES_L[p[1] - 1] + ' ' + p[0] + '</b>' +
'<button class="sec" id="pcH">Hoy</button><button class="sec pd-ib" id="pcS" aria-label="Mes siguiente">' + IC.flechaD + '</button></div>' +
'<div class="pd-calg">' + ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map(function (x) { return '<span class="dn">' + x + '</span>'; }).join('') + celdas + '</div></div>';
var mover = function (n) { var d = new Date(p[0], p[1] - 1 + n, 1); P.mes = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); pintar(); };
$('pcA').onclick = function () { mover(-1); }; $('pcS').onclick = function () { mover(1); }; $('pcH').onclick = function () { P.mes = hoy().slice(0, 7); pintar(); };
$$('.pd-d', z).forEach(function (c) {
c.onclick = function (e) {
var ev = e.target.closest('[data-id]');
if (ev) return abrir(ev.getAttribute('data-id'));
diaCalendario(c.getAttribute('data-f'), porDia[c.getAttribute('data-f')] || []);
};
});
}

function diaCalendario(f, ev) {
var m = modal(fechaTxt(f) === 'Hoy' || fechaTxt(f) === 'Mañana' ? fechaTxt(f) : fechaTxt(f).replace(/^\w/, function (x) { return x.toUpperCase(); }),
(ev.length ? '<div class="pd-ls">' + ev.map(function (e) { return '<div class="pd-fl" data-id="' + esc(e.t.id) + '"><div class="pd-tt">' + esc(e.txt) + (e.cls === 'it' ? '<div class="pd-me">Lista de ' + esc(e.t.titulo) + '</div>' : '') + '</div></div>'; }).join('') + '</div>' : '') +
'<label>Nueva tarjeta que vence este día<input id="pdcT" maxlength="200" placeholder="Título"></label><div class="acciones der"><button id="pdcOk">Crear</button></div>', 460);
$$('.pd-fl', m).forEach(function (x) { x.onclick = function () { m.remove(); abrir(x.getAttribute('data-id')); }; });
var crear = function () { var t = $('pdcT').value.trim(); if (!t) return; $('pdcOk').disabled = true; api('adminTarjetaGuardar', '', { titulo: t, vence: f }).then(function (r) { m.remove(); poner(r); }).catch(function (e) { $('pdcOk').disabled = false; aviso(e.message, 0, 'error'); }); };
$('pdcOk').onclick = crear; $('pdcT').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); crear(); } };
}

var MOD = null;
function abrir(id) {
var t = tarjeta(id); if (!t) { aviso('Esa tarjeta ya no está.', 0, 'error'); return; }
P.abierta = id;
if (location.hash !== '#pendientes/' + id) history.replaceState(null, '', '#pendientes/' + encodeURIComponent(id));
MOD = modal(' ', '<div id="pdM"></div>', 900);
MOD.classList.add('pd-modal');
MOD.querySelector('h2').textContent = 'Tarjeta';
var quitar = MOD.remove;
MOD.remove = function (v) { P.abierta = ''; if (/^#pendientes\//.test(location.hash)) history.replaceState(null, '', '#pendientes'); MOD = null; quitar(v); };
pintarModal();
}
function refrescarModal() {
if (!MOD || !tarjeta(P.abierta)) return;
var a = document.activeElement;
if (a && MOD.contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.type !== 'checkbox') return;
pintarModal();
}

function cambiar(cambios) {
var t = tarjeta(P.abierta); if (!t) return Promise.resolve();
Object.keys(cambios).forEach(function (k) { t[k] = cambios[k]; });
if ($('pdZona')) pintar();
return api('adminTarjetaGuardar', t.id, cambios).then(poner).catch(function (e) { aviso(e.message, 0, 'error'); recargar(); });
}

function pintarModal() {
var t = tarjeta(P.abierta), cuerpo = MOD && MOD.querySelector('#pdM'); if (!cuerpo || !t) return;
MOD.querySelector('h2').textContent = t.titulo.slice(0, 60);
var por = /^#/.test(t.portada) ? '<div class="pd-mpor" style="background:' + esc(t.portada) + '"></div>' :
/^adj:/.test(t.portada) ? '<div class="pd-mpor img" style="' + (P.portadas[t.id + t.portada] && P.portadas[t.id + t.portada] !== 'cargando' ? 'background-image:url(' + P.portadas[t.id + t.portada] + ')' : 'background:#eef4fc') + '"></div>' : '';
var pr = progreso(t), ef = estadoFecha(t);
var actividad = t.comentarios.map(function (c) { return { t: c.t, u: c.u, n: c.n, txt: c.txt, com: c }; })
.concat(t.actividad.map(function (a) { return { t: a.t, u: a.u, n: a.n, txt: a.txt }; }))
.sort(function (a, b) { return String(b.t).localeCompare(String(a.t)); });
cuerpo.innerHTML = por +
'<input class="pd-tit" id="pmT" value="' + esc(t.titulo) + '" maxlength="200" aria-label="Título">' +
'<div class="pd-sub">En la columna <select id="pmCol">' + COLS.map(function (c) { return '<option value="' + c[0] + '"' + (c[0] === t.col ? ' selected' : '') + '>' + c[1] + '</option>'; }).join('') + '</select>' +
(t.arch ? ' · <b>archivada</b>' : '') + (t.participantes.length > 1 && !t.esCreador ? ' · la creó ' + esc((t.participantes.filter(function (p) { return p.usuario === t.creador; })[0] || {}).nombre || t.creador) : '') + '</div>' +
'<div class="pd-m"><div>' +
'<div class="pd-fila"><div style="flex:1;min-width:200px"><h4>' + IC.gente + 'Participantes</h4><div class="pd-pills">' +
t.participantes.map(function (p) { return '<span class="pp"><b style="background:' + colorDe(p.usuario) + '">' + esc(iniciales(p.nombre)) + '</b>' + esc(p.nombre) + '</span>'; }).join('') +
(t.esCreador ? '<button class="pd-chip" id="pmGente">' + IC.mas + (t.participantes.length > 1 ? 'Cambiar' : 'Compartir') + '</button>' : '') + '</div></div>' +
'<div style="flex:1;min-width:200px"><h4>' + IC.etiqueta + 'Etiquetas</h4><div class="pd-pills">' + t.etiquetas.map(function (e) { return '<i style="background:' + esc(e.color) + '">' + esc(e.nombre) + '</i>'; }).join('') +
'<button class="pd-chip" id="pmEtq">' + IC.mas + (t.etiquetas.length ? 'Cambiar' : 'Agregar') + '</button></div></div></div>' +
'<h4>' + IC.cal + 'Fechas' + (ef === 'venc' ? ' <span class="estado" style="--c:#e5484d">Vencida</span>' : ef === 'hoy' ? ' <span class="estado" style="--c:#f08c00">Vence hoy</span>' : '') + '</h4>' +
'<div class="pd-fila"><label>Inicio<input type="date" id="pmIni" value="' + esc(t.inicio) + '"></label><label>Vence<input type="date" id="pmVen" value="' + esc(t.vence) + '"></label>' +
'<label>Hora<input type="time" id="pmHora" value="' + esc(t.venceHora) + '"' + (t.vence ? '' : ' disabled') + '></label></div>' +
'<div class="pd-fila"><label>Aviso al celular<select id="pmAv"' + (t.vence ? '' : ' disabled') + '>' + AVISOS.map(function (a) { return '<option value="' + a[0] + '"' + (a[0] === t.aviso ? ' selected' : '') + '>' + a[1] + '</option>'; }).join('') + '</select></label>' +
'<label>Repetir<select id="pmRep"' + (t.vence ? '' : ' disabled') + '>' + REPETIR.map(function (a) { return '<option value="' + a[0] + '"' + (a[0] === t.repetir ? ' selected' : '') + '>' + a[1] + '</option>'; }).join('') + '</select></label>' +
'<label class="chk" style="align-self:end;padding-bottom:10px"><input type="checkbox" id="pmUrg"' + (t.urgente ? ' checked' : '') + '> Urgente</label></div>' +
'<h4>' + IC.texto + 'Descripción</h4><textarea id="pmDesc" rows="' + (t.desc ? 4 : 2) + '" maxlength="5000" placeholder="Agregue detalles: qué hay que hacer, con quién, qué falta…">' + esc(t.desc) + '</textarea>' +
'<h4>' + IC.check + 'Listas de chequeo' + (pr.total ? ' <span class="gris" style="font-weight:700">' + pr.hechos + '/' + pr.total + '</span>' : '') + '</h4><div id="pmLs">' + t.listas.map(htmlLista).join('') + '</div>' +
'<button class="sec" id="pmLsMas">' + IC.mas + 'Nueva lista</button>' +
'<h4>' + IC.clip + 'Adjuntos</h4>' + (t.adjuntos.length ? t.adjuntos.map(function (a) {
var img = /^image\//.test(a.tipo), src = P.portadas[t.id + 'adj:' + a.id];
return '<div class="pd-adj"><span class="mi" data-mi="' + esc(a.id) + '" style="' + (img && src && src !== 'cargando' ? 'background-image:url(' + src + ')' : '') + '">' + (img && src && src !== 'cargando' ? '' : img ? IC.imagen : IC.archivo) + '</span>' +
'<div style="flex:1;min-width:0"><a data-ver="' + esc(a.id) + '">' + esc(a.nombre) + '</a><div class="gris" style="font-size:12px">' + esc(fechaTxt(String(a.t).slice(0, 10))) + (t.portada === 'adj:' + a.id ? ' · portada' : '') + '</div></div>' +
(img && t.portada !== 'adj:' + a.id ? '<button class="sec" data-pp="' + esc(a.id) + '" style="font-size:12.5px;padding:5px 9px">Portada</button>' : '') +
'<button class="pd-ib" data-qa="' + esc(a.id) + '" title="Quitar" aria-label="Quitar adjunto">' + IC.basura + '</button></div>';
}).join('') : '') +
'<button class="sec" id="pmAdj" style="margin-top:8px">' + IC.clip + 'Adjuntar PDF o foto</button><input type="file" id="pmFile" accept="application/pdf,image/jpeg,image/png" hidden>' +
'<h4>' + IC.coment + 'Comentarios y actividad</h4><div style="display:flex;gap:8px;align-items:flex-start"><textarea id="pmCom" rows="2" maxlength="2000" placeholder="Escriba un comentario' + (t.participantes.length > 1 ? ' (les llega aviso a los demás)' : '') + '"></textarea><button id="pmComOk">Enviar</button></div>' +
'<div id="pmAct">' + actividad.slice(0, 60).map(function (a) {
return '<div class="pd-act"><b class="av" style="background:' + colorDe(a.u) + '">' + esc(iniciales(a.n)) + '</b><div class="c">' + (a.com ? '<b>' + esc(a.n) + '</b> <span class="q">' + esc(a.t) + '</span>' +
(a.u === P.datos.yo ? ' <a class="q" data-qc="' + esc(a.com.id) + '" style="cursor:pointer">· borrar</a>' : '') + '<div class="bur">' + esc(a.txt) + '</div>' : '<b>' + esc(a.n) + '</b> ' + esc(a.txt) + ' <div class="q">' + esc(a.t) + '</div>') + '</div></div>';
}).join('') + '</div>' +
'</div><div class="pd-side">' +
'<div class="t">Agregar</div>' +
'<button class="sec" id="psPor">' + IC.imagen + 'Portada</button>' +
'<button class="sec" id="psVin">' + IC.enlace + (t.idOds || t.idCliente ? 'Vínculo: ' + esc(t.idOds || nombreCliente(t.idCliente)).slice(0, 18) : 'Vincular orden o cliente') + '</button>' +
'<div class="t">Acciones</div>' +
'<button class="sec" id="psMov">' + IC.mover + 'Mover</button>' +
'<button class="sec" id="psCop">' + IC.copiar + 'Copiar</button>' +
(t.esCreador ? '<button class="sec" id="psPla">' + IC.plantilla + 'Guardar como plantilla</button>' : '') +
(t.arch ? '<button class="sec" id="psRes">' + IC.restaurar + 'Restaurar</button>' + (t.esCreador ? '<button class="sec peligro" id="psDel">' + IC.basura + 'Eliminar</button>' : '') :
'<button class="sec" id="psArc">' + IC.archivo + 'Archivar</button>') +
(t.idOds ? '<div class="t">Vinculada</div><button class="sec" id="psIrO">' + IC.enlace + 'Abrir ' + esc(t.idOds) + '</button>' : '') +
(t.idCliente ? (t.idOds ? '' : '<div class="t">Vinculada</div>') + '<button class="sec" id="psIrC">' + IC.enlace + 'Abrir cliente</button>' : '') +
'</div></div>';
conectarModal(t);
$$('[data-mi]', cuerpo).forEach(function (el) {
var a = t.adjuntos.filter(function (x) { return x.id === el.getAttribute('data-mi'); })[0], k = t.id + 'adj:' + a.id;
if (!/^image\//.test(a.tipo) || P.portadas[k]) return;
P.portadas[k] = 'cargando';
api('adminTarjetaArchivo', t.id, a.id, true).then(function (r) { P.portadas[k] = r.dato; if (MOD) pintarModal(); if ($('pdZona')) pintar(); }).catch(function () { delete P.portadas[k]; });
});
}

function htmlLista(l, i) {
var a = l.items.filter(function (x) { return x.hecho; }).length, n = l.items.length;
return '<div class="pd-lst" data-l="' + i + '"><div class="cab"><input data-lt value="' + esc(l.titulo) + '" maxlength="80" aria-label="Nombre de la lista"><span class="gris" style="font-size:12.5px">' + a + '/' + n + '</span>' +
'<button class="pd-ib" data-lq title="Quitar lista" aria-label="Quitar lista">' + IC.basura + '</button></div>' +
'<div class="pd-bp"><i style="width:' + (n ? Math.round(a / n * 100) : 0) + '%"></i></div>' +
l.items.map(function (it, j) {
return '<div class="pd-it' + (it.hecho ? ' si' : '') + '" data-i="' + j + '"><input type="checkbox"' + (it.hecho ? ' checked' : '') + ' aria-label="Hecho"><input type="text" value="' + esc(it.texto) + '" maxlength="300" aria-label="Elemento">' +
'<input type="date" value="' + esc(it.fecha) + '" aria-label="Fecha del elemento"><button class="pd-ib" data-iq title="Quitar" aria-label="Quitar elemento">' + IC.cerrarX + '</button></div>';
}).join('') +
'<div class="pd-it"><input type="text" data-in placeholder="Agregar elemento y presionar Enter" maxlength="300" style="border-color:var(--borde-v);background:#fff"></div></div>';
}

function conectarModal(t) {
var c = MOD.querySelector('#pdM'), q = function (s) { return c.querySelector(s); };
var copiaListas = function () { return JSON.parse(JSON.stringify(t.listas)); };
q('#pmT').onchange = function () { var v = this.value.trim(); if (!v) { this.value = t.titulo; return; } cambiar({ titulo: v }); };
q('#pmT').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); this.blur(); } };
q('#pmCol').onchange = function () {
var col = this.value; t.col = col; if ($('pdZona')) pintar();
api('adminTarjetaMover', t.id, col, '').then(function (r) { poner(r); if (r.repetida) aviso('Se repite: volvió a Por hacer para el ' + fechaTxt(r.repetida).toLowerCase() + '.', 0, 'exito'); }).catch(function (e) { aviso(e.message, 0, 'error'); recargar(); });
};
q('#pmIni').onchange = function () { cambiar({ inicio: this.value }); };
q('#pmVen').onchange = function () { var v = this.value; cambiar(v ? { vence: v } : { vence: '', venceHora: '', aviso: '', repetir: '' }).then(function () { if (MOD) pintarModal(); }); };
q('#pmHora').onchange = function () { cambiar({ venceHora: this.value }); };
q('#pmAv').onchange = function () { cambiar({ aviso: this.value }); };
q('#pmRep').onchange = function () { cambiar({ repetir: this.value }); };
q('#pmUrg').onchange = function () { cambiar({ urgente: this.checked }); };
q('#pmDesc').onchange = function () { cambiar({ desc: this.value }); };
var guardarListas = function (ls, repintar) { t.listas = ls; cambiar({ listas: ls }).then(function () { if (repintar && MOD) pintarModal(); }); if (repintar) pintarModal(); };
q('#pmLsMas').onclick = function () { var ls = copiaListas(); ls.push({ id: '', titulo: 'Lista', items: [] }); guardarListas(ls, true); setTimeout(function () { var x = $$('[data-in]', c).pop(); if (x) x.focus(); }, 80); };
$$('.pd-lst', c).forEach(function (el) {
var li = +el.getAttribute('data-l');
el.querySelector('[data-lt]').onchange = function () { var ls = copiaListas(); ls[li].titulo = this.value.trim() || 'Lista'; guardarListas(ls); };
el.querySelector('[data-lq]').onclick = function () { confirmar('¿Quitar la lista "' + t.listas[li].titulo + '"?', 'Quitar', true).then(function (si) { if (!si) return; var ls = copiaListas(); ls.splice(li, 1); guardarListas(ls, true); }); };
$$('[data-i]', el).forEach(function (fi) {
var ii = +fi.getAttribute('data-i'), ins = fi.querySelectorAll('input');
ins[0].onchange = function () { var ls = copiaListas(); ls[li].items[ii].hecho = this.checked; if (this.checked) vibrar(8); guardarListas(ls, true); };
ins[1].onchange = function () { var ls = copiaListas(); var v = this.value.trim(); if (!v) ls[li].items.splice(ii, 1); else ls[li].items[ii].texto = v; guardarListas(ls, !v); };
ins[2].onchange = function () { var ls = copiaListas(); ls[li].items[ii].fecha = this.value; guardarListas(ls); };
fi.querySelector('[data-iq]').onclick = function () { var ls = copiaListas(); ls[li].items.splice(ii, 1); guardarListas(ls, true); };
});
el.querySelector('[data-in]').onkeydown = function (e) {
if (e.key !== 'Enter') return; e.preventDefault();
var v = this.value.trim(); if (!v) return;
var ls = copiaListas(); ls[li].items.push({ id: '', texto: v, hecho: false, fecha: '' }); guardarListas(ls, true);
setTimeout(function () { var x = $$('[data-in]', c)[li]; if (x) x.focus(); }, 60);
};
});
q('#pmAdj').onclick = function () { q('#pmFile').click(); };
q('#pmFile').onchange = function () {
var f = this.files[0]; this.value = ''; if (!f) return;
if (f.size > 8 * 1024 * 1024) { aviso('El archivo pesa más de 8 MB.', 0, 'error'); return; }
var rd = new FileReader();
rd.onload = function () {
aviso('Subiendo ' + f.name + '…', 0);
api('adminTarjetaAdjuntar', t.id, rd.result, f.name).then(function (r) { poner(r); aviso('Adjunto guardado.', 0, 'exito'); }).catch(function (e) { aviso(e.message, 0, 'error'); });
};
rd.readAsDataURL(f);
};
$$('[data-ver]', c).forEach(function (a) {
a.onclick = function () {
var adj = t.adjuntos.filter(function (x) { return x.id === a.getAttribute('data-ver'); })[0];
var w = /^image\//.test(adj.tipo) ? null : window.open('', '_blank');
api('adminTarjetaArchivo', t.id, adj.id, false).then(function (r) {
if (r.dato) { var m = modal(r.nombre, '<img src="' + r.dato + '" alt="' + esc(r.nombre) + '" style="width:100%;border-radius:12px"><div class="acciones der"><a class="pd-bt" href="' + esc(r.url) + '" target="_blank" rel="noopener">Abrir en Drive</a></div>', 820); return m; }
if (w) w.location = r.url; else window.open(r.url, '_blank');
}).catch(function (e) { if (w) w.close(); aviso(e.message, 0, 'error'); });
};
});
$$('[data-pp]', c).forEach(function (b) { b.onclick = function () { cambiar({ portada: 'adj:' + b.getAttribute('data-pp') }).then(function () { if (MOD) pintarModal(); }); }; });
$$('[data-qa]', c).forEach(function (b) {
b.onclick = function () { confirmar('¿Quitar este adjunto? El archivo va a la papelera de Drive.', 'Quitar', true).then(function (si) { if (si) llamarYPoner('adminTarjetaQuitarAdjunto', t.id, b.getAttribute('data-qa')); }); };
});
var comentar = function () {
var v = q('#pmCom').value.trim(); if (!v) return;
q('#pmCom').value = ''; q('#pmCom').blur();
llamarYPoner('adminTarjetaComentar', t.id, v);
};
q('#pmComOk').onclick = comentar;
q('#pmCom').onkeydown = function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); comentar(); } };
$$('[data-qc]', c).forEach(function (a) { a.onclick = function () { llamarYPoner('adminTarjetaQuitarComentario', t.id, a.getAttribute('data-qc')); }; });
if (q('#pmGente')) q('#pmGente').onclick = function () { elegirGente(t); };
q('#pmEtq').onclick = function () { elegirEtiquetas(t); };
q('#psPor').onclick = function () { elegirPortada(t); };
q('#psVin').onclick = function () { vincular(t); };
q('#psMov').onclick = function () { moverA(t); };
q('#psCop').onclick = function () {
var m = modal('Copiar tarjeta', '<label>Título de la copia<input id="pcT" value="' + esc(t.titulo) + '" maxlength="200"></label><p class="gris" style="margin:4px 0 0">Copia la descripción, las fechas, las etiquetas y las listas sin marcar. No copia comentarios, adjuntos ni participantes.</p><div class="acciones der"><button id="pcOk">Copiar</button></div>', 460);
$('pcOk').onclick = function () { this.disabled = true; api('adminTarjetaAccion', t.id, 'copiar', { titulo: $('pcT').value.trim() || t.titulo, columna: 'POR_HACER' }).then(function (r) { m.remove(); MOD.remove(); poner(r); abrir(r.nueva); aviso('Copia creada en Por hacer.', 0, 'exito'); }).catch(function (e) { aviso(e.message, 0, 'error'); }); };
};
if (q('#psPla')) q('#psPla').onclick = function () { llamarYPoner('adminTarjetaAccion', t.id, 'plantilla').then(function () { aviso('Plantilla guardada. La encuentra en Nueva tarjeta.', 0, 'exito'); }); };
if (q('#psArc')) q('#psArc').onclick = function () { llamarYPoner('adminTarjetaAccion', t.id, 'archivar').then(function () { aviso('Archivada. La encuentra en Archivadas.', 0, 'exito'); if (MOD) MOD.remove(); }); };
if (q('#psRes')) q('#psRes').onclick = function () { llamarYPoner('adminTarjetaAccion', t.id, 'restaurar').then(function () { aviso('Restaurada.', 0, 'exito'); }); };
if (q('#psDel')) q('#psDel').onclick = function () {
confirmar('¿Eliminar esta tarjeta para todos? Se borran sus comentarios y adjuntos. No se puede recuperar.', 'Eliminar', true).then(function (si) {
if (si) api('adminTarjetaAccion', t.id, 'eliminar').then(function (r) { if (MOD) MOD.remove(); poner(r); aviso('Eliminada.', 0, 'exito'); }).catch(function (e) { aviso(e.message, 0, 'error'); });
});
};
if (q('#psIrO')) q('#psIrO').onclick = function () { MOD.remove(); ir('orden/' + encodeURIComponent(t.idOds)); };
if (q('#psIrC')) q('#psIrC').onclick = function () { MOD.remove(); ir('cliente/' + encodeURIComponent(t.idCliente)); };
}

function elegirGente(t) {
var sel = t.participantes.map(function (p) { return p.usuario; });
var gente = P.datos.gente;
var m = modal('Compartir tarjeta', (gente.length ? '<p class="gris" style="margin-top:0">El contenido es de todos; cada uno la mueve en su propio tablero. A quien añada le llega un aviso al celular.</p><div class="pd-cols" style="flex-direction:column">' +
gente.map(function (g) { return '<label class="chk"><input type="checkbox" value="' + esc(g.usuario) + '"' + (sel.indexOf(g.usuario) >= 0 ? ' checked' : '') + '> ' + esc(g.nombre) + '</label>'; }).join('') + '</div>' :
'<p style="margin-top:0">Todavía no hay más personas con Mis pendientes. Cuando se abra la sección al equipo, aquí aparecen.</p>') +
'<div class="acciones der"><button id="pgOk"' + (gente.length ? '' : ' disabled') + '>Guardar</button></div>', 440);
$('pgOk').onclick = function () {
var l = $$('input[type=checkbox]', m).filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
this.disabled = true;
api('adminTarjetaParticipantes', t.id, l).then(function (r) { m.remove(); poner(r); aviso('Participantes guardados.', 0, 'exito'); }).catch(function (e) { aviso(e.message, 0, 'error'); });
};
}

function elegirEtiquetas(t) {
var mias = P.datos.etiquetas, puestas = t.etiquetas.map(function (e) { return (e.de || P.datos.yo) + ':' + e.id; });
var ajenas = t.etiquetas.filter(function (e) { return e.de && e.de !== P.datos.yo; });
var m = modal('Etiquetas', '<div class="pd-cols" style="flex-direction:column">' + mias.map(function (e) {
return '<label class="chk"><input type="checkbox" value="' + esc(e.id) + '"' + (puestas.indexOf(P.datos.yo + ':' + e.id) >= 0 ? ' checked' : '') + '> <i style="font-style:normal;background:' + esc(e.color) + ';color:#fff;border-radius:7px;padding:2px 9px;font-size:12.5px;font-weight:800">' + esc(e.nombre) + '</i></label>';
}).join('') + '</div>' + (ajenas.length ? '<p class="gris" style="font-size:12.5px">También tiene etiquetas de otros participantes: ' + ajenas.map(function (e) { return esc(e.nombre); }).join(', ') + '.</p>' : '') +
'<div class="acciones"><button class="sec" id="peEd" style="margin-right:auto">' + IC.etiqueta + 'Editar etiquetas</button><button id="peOk2">Listo</button></div>', 420);
$('peOk2').onclick = function () {
var l = $$('input[type=checkbox]', m).filter(function (x) { return x.checked; }).map(function (x) { var e = mias.filter(function (k) { return k.id === x.value; })[0]; return { id: e.id, nombre: e.nombre, color: e.color, de: P.datos.yo }; }).concat(ajenas);
m.remove(); cambiar({ etiquetas: l }).then(function () { if (MOD) pintarModal(); });
};
$('peEd').onclick = function () { m.remove(); editarEtiquetas(function () { elegirEtiquetas(tarjeta(t.id)); }); };
}

function elegirPortada(t) {
var imgs = t.adjuntos.filter(function (a) { return /^image\//.test(a.tipo); });
var m = modal('Portada', '<h4 style="margin:0 0 8px">Color</h4><div class="pd-sw">' + COLORES.map(function (c) { return '<button type="button" data-c="' + c + '" class="' + (t.portada === c ? 'on' : '') + '" style="background:' + c + ';width:46px;height:32px" aria-label="Color"></button>'; }).join('') + '</div>' +
(imgs.length ? '<h4 style="margin:14px 0 8px">Foto adjunta</h4><div class="pd-cols">' + imgs.map(function (a) { return '<button class="sec" data-a="' + esc(a.id) + '">' + IC.imagen + esc(a.nombre).slice(0, 26) + '</button>'; }).join('') + '</div>' : '<p class="gris">Para usar una foto, adjúntela a la tarjeta.</p>') +
'<div class="acciones der">' + (t.portada ? '<button class="sec" id="ppQ">Quitar portada</button>' : '') + '</div>', 440);
var poner2 = function (v) { m.remove(); cambiar({ portada: v }).then(function () { if (MOD) pintarModal(); }); pintarModal(); };
$$('[data-c]', m).forEach(function (b) { b.onclick = function () { poner2(b.getAttribute('data-c')); }; });
$$('[data-a]', m).forEach(function (b) { b.onclick = function () { poner2('adj:' + b.getAttribute('data-a')); }; });
if ($('ppQ')) $('ppQ').onclick = function () { poner2(''); };
}

function vincular(t) {
var clientes = (AD.clientes || []).slice(0, 3000);
var m = modal('Vincular', '<label>Orden<input id="pvO" value="' + esc(t.idOds) + '" placeholder="ODS-123, GA-4, SC-2"></label>' +
'<label>Cliente<input id="pvC" list="pvCL" value="' + esc(t.idCliente ? nombreCliente(t.idCliente) : '') + '" placeholder="Escriba el nombre"><datalist id="pvCL">' + clientes.map(function (c) { return '<option value="' + esc(c.nombre) + '">'; }).join('') + '</datalist></label>' +
'<div class="acciones der"><button id="pvOk">Guardar</button></div>', 460);
$('pvOk').onclick = function () {
var cli = $('pvC').value.trim(), cc = clientes.filter(function (k) { return k.nombre === cli; })[0];
if (cli && !cc && cli !== nombreCliente(t.idCliente)) { marcarError($('pvC'), 'Escoja el cliente de la lista.'); return; }
var od = $('pvO').value.trim().toUpperCase();
if (od && !/^(ODS|GA|PC|SC)-\d+$/.test(od)) { marcarError($('pvO'), 'Escriba el número así: ODS-123.'); return; }
m.remove(); cambiar({ idOds: od, idCliente: cli ? (cc ? cc.id : t.idCliente) : '' }).then(function () { if (MOD) pintarModal(); });
};
}

function moverA(t) {
var m = modal('Mover', '<div class="pd-side">' + COLS.map(function (c) { return '<button class="' + (c[0] === t.col ? '' : 'sec') + '" data-c="' + c[0] + '">' + IC.mover + c[1] + (c[0] === t.col ? ' (aquí)' : '') + '</button>'; }).join('') +
'<div class="t">Posición</div><button class="sec" data-p="arriba">Arriba de la columna</button><button class="sec" data-p="abajo">Al final de la columna</button></div>', 360);
var mover = function (col, arriba) {
m.remove();
var primera = arriba ? visibles().filter(function (x) { return x.col === col && x.id !== t.id; }).sort(function (a, b) { return a.orden - b.orden; })[0] : null;
t.col = col; if ($('pdZona')) pintar();
api('adminTarjetaMover', t.id, col, primera ? primera.id : '').then(function (r) { poner(r); if (r.repetida) aviso('Se repite: volvió a Por hacer para el ' + fechaTxt(r.repetida).toLowerCase() + '.', 0, 'exito'); else aviso('Movida a ' + nomCol(col) + '.', 0, 'exito'); }).catch(function (e) { aviso(e.message, 0, 'error'); recargar(); });
};
$$('[data-c]', m).forEach(function (b) { b.onclick = function () { mover(b.getAttribute('data-c'), false); }; });
$$('[data-p]', m).forEach(function (b) { b.onclick = function () { mover(t.col, b.getAttribute('data-p') === 'arriba'); }; });
}

function inicio(cont) {
var pon = function (d) {
cuenta(d);
var l = d.tarjetas.filter(function (t) { return !t.arch && t.col !== 'HECHO' && t.vence && t.vence <= d.hoy; })
.sort(function (a, b) { return (a.vence + (a.venceHora || '99')).localeCompare(b.vence + (b.venceHora || '99')); });
var viejo = $('pdIni'); if (viejo) viejo.remove();
if (!l.length || !cont.parentNode) return;
var t = document.createElement('div'); t.id = 'pdIni'; t.className = 'pd-ini contenido';
t.innerHTML = '<div class="tarjeta"><h3>Mis pendientes de hoy <a href="#pendientes" class="enlace-btn">Ver tablero →</a></h3><ul>' + l.slice(0, 5).map(function (x) {
return '<li>' + (x.vence < d.hoy ? '<span class="urg">Vencida</span> · ' : x.urgente ? '<span class="urg">Urgente</span> · ' : '') + esc(x.titulo) + (x.venceHora ? ' <span class="gris">· ' + esc(x.venceHora) + '</span>' : '') + '</li>';
}).join('') + (l.length > 5 ? '<li class="gris">y ' + (l.length - 5) + ' más</li>' : '') + '</ul></div>';
cont.parentNode.insertBefore(t, cont);
t.querySelector('a').onclick = function (e) { e.preventDefault(); ir('pendientes'); };
};
if (P.datos) pon(P.datos);
api('adminPendientes').then(function (d) { P.datos = d; if ((AD.ruta || 'inicio') === 'inicio') pon(d); else cuenta(d); }).catch(function () {});
}

window.MOD_pendientes = { vista: vista, inicio: inicio };
})();
