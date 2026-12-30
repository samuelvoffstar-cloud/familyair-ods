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
flecha: I('<path d="M15 6l-6 6 6 6"/>'), flechaD: I('<path d="M9 6l6 6-6 6"/>'),
candado: I('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
historia: I('<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5M12 8v4l3 2"/>'),
portada: I('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17"/>'),
ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.5l4 4L18 8"/></svg>',
arriba: I('<path d="M12 19V5M6 11l6-6 6 6"/>'), abajo: I('<path d="M12 5v14M6 13l6 6 6-6"/>')
};
var COLOR_COL = { POR_HACER: '#0a6cff', EN_PROCESO: '#f08c00', ESPERANDO: '#8b5cf6', HECHO: '#12b886' };

var st = document.createElement('style');
st.textContent =
'.pd-bar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:6px}.pd-bar .tabs2{margin:0}.pd-bar .tabs2 button{padding:9px 16px;font-size:14px}' +
'.pd-bar .tabs2 button.on i{background:rgba(255,255,255,.25);color:#fff}' +
'.pd-busca{flex:1;min-width:200px;max-width:320px;position:relative}.pd-busca svg{position:absolute;left:14px;top:50%;width:16px;height:16px;transform:translateY(-50%);color:#7a8796}.pd-busca input{padding:12px 14px 12px 40px;border-radius:16px;background:var(--vidrio);border:1px solid var(--borde-v);font-weight:600}' +
'.pd-priv{display:flex;align-items:center;gap:10px;margin:4px 0 16px;font-size:13px;color:#5f6b79;font-weight:700}.pd-priv .der{margin-left:auto;display:inline-flex;gap:6px;align-items:center}.pd-priv svg{width:15px;height:15px}' +
'button.pd-lnk{background:none;border:none;box-shadow:none;padding:2px 4px;color:#5f6b79;font-weight:800;font-size:13px;display:inline-flex;gap:6px;align-items:center}button.pd-lnk:hover{color:#0a5bd6}button.pd-lnk svg{width:15px;height:15px}' +
'button.pd-chip{border:1px solid var(--borde-v);background:var(--vidrio);color:#2b3a4b;border-radius:999px;padding:6px 13px;font-size:13px;font-weight:800;box-shadow:none;display:inline-flex;gap:6px;align-items:center}button.pd-chip:hover{background:#eef4fc}' +
'button.pd-chip.on{color:#fff;border-color:transparent;background:linear-gradient(135deg,#1fb6ff,#0a6cff 55%,#0047e0)}button.pd-chip svg{width:15px;height:15px}' +
'.pd-tab{display:grid;grid-template-columns:repeat(var(--n,4),minmax(250px,1fr));gap:20px;align-items:start;overflow-x:auto;padding:2px 2px 14px}' +
'.pd-col{--c:#0a6cff;background:var(--vidrio);border:1px solid var(--borde-v);border-top:4px solid var(--c);border-radius:20px;padding:12px 14px 10px;min-height:120px;display:flex;flex-direction:column;box-shadow:var(--sombra-v)}' +
'.pd-col.sobre{background:#eaf2fd;border-color:#9cc3f5;border-top-color:var(--c)}.pd-ch{display:flex;align-items:center;gap:9px;padding:4px 4px 12px}.pd-ch:before{content:"";width:9px;height:9px;border-radius:50%;background:var(--c);flex:none}' +
'.pd-ch b{font-size:17px;font-weight:900}.pd-ch .n{font-size:12.5px;font-weight:800;color:#2b3a4b;background:#eef2f7;border-radius:999px;min-width:24px;text-align:center;padding:2px 7px}' +
'button.pd-ib{margin-left:auto;background:none;border:none;box-shadow:none;padding:4px 6px;border-radius:9px;color:#7a8796}button.pd-ib:hover{background:#eef4fc}button.pd-ib svg{width:17px;height:17px}' +
'.pd-cards{display:flex;flex-direction:column;gap:12px;min-height:24px;flex:1}' +
'.pd-t{background:#fff;border:1px solid #e6edf5;border-radius:16px;box-shadow:0 8px 18px -16px rgba(7,42,85,.55);cursor:pointer;overflow:hidden;touch-action:manipulation;user-select:none;-webkit-user-select:none}' +
'.pd-t:hover{border-color:#b9d3f3}.pd-t.arr{opacity:.35}body.pd-arrastrando,body.pd-arrastrando *{user-select:none!important;-webkit-user-select:none!important;cursor:grabbing!important}body.pd-arrastrando .pd-tab{scroll-snap-type:none!important}.pd-fant{position:fixed;z-index:9999;pointer-events:none;transform:rotate(2.5deg);box-shadow:0 18px 36px -12px rgba(7,42,85,.45)}' +
'.pd-hueco{border:2px dashed #9cc3f5;border-radius:16px;background:rgba(10,108,255,.05)}' +
'.pd-por{height:40px;background-size:cover;background-position:center}.pd-por.img{height:110px}.pd-tc{padding:13px 16px 14px}' +
'.pd-et{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:9px}.pd-pl{font-style:normal;font-size:12px;font-weight:800;border:1px solid;border-radius:999px;padding:2px 10px;line-height:1.35;display:inline-block}' +
'.pd-tr{display:flex;gap:9px;align-items:flex-start}.pd-tr .pd-tt{flex:1;min-width:0}' +
'button.pd-ok{flex:none;width:21px;height:21px;border-radius:50%;border:2px solid #9aa4b1;background:#fff;padding:0;margin-top:1px;box-shadow:none;display:grid;place-items:center;color:transparent;cursor:pointer;transition:background .15s,border-color .15s}' +
'button.pd-ok svg{width:13px;height:13px}button.pd-ok:hover{border-color:#12b886;color:#12b886}button.pd-ok.si{background:#12b886;border-color:#12b886;color:#fff}' +
'.pd-t.marcada .pd-tt{color:#5f6b79}.pd-sub button.pd-ok{display:inline-grid;vertical-align:-5px;margin:0 6px 0 0}' +
'.pd-ce{display:flex;gap:8px;align-items:center;margin-bottom:9px;flex-wrap:wrap}.pd-ce input{flex:1;min-width:150px}.pd-ce .fl{display:flex;gap:2px}' +
'.pd-colmas{border:2px dashed #cfe0f5;border-radius:20px;min-height:120px;display:flex;align-items:flex-start;justify-content:center;padding-top:18px}.pd-colmas button{background:none;border:none;box-shadow:none;color:#5f6b79;font-weight:800;font-size:15px;display:inline-flex;gap:6px;align-items:center}.pd-colmas button:hover{color:#0a5bd6}' +
'.pd-tt{font-weight:800;font-size:15px;line-height:1.35;word-wrap:break-word;color:#14283d}.pd-t.hecha .pd-tt{color:#9aa4b1;text-decoration:line-through}' +
'.pd-me{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;margin-top:10px;font-size:13px;color:#7a8796;font-weight:700}.pd-me span{display:inline-flex;gap:4px;align-items:center}.pd-me svg{width:14px;height:14px}' +
'.pd-me .f{border-radius:8px;padding:3px 8px;font-weight:800}.pd-me .f.venc{background:#fde8e8;color:#d92d20}.pd-me .f.hoy{background:#fff1db;color:#e8890c}.pd-me .f.prox{background:#eef2f7;color:#4a5a6c}.pd-me .f.ok{color:#0e9f6e;padding:0}' +
'.pd-me .vin{color:#0a6cff;font-weight:800}' +
'.pd-av{display:flex;margin-left:auto}.pd-av b{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:10.5px;color:#fff;background:#0a6cff;border:2px solid #fff;margin-left:-7px}' +
'.pd-comp{display:flex;gap:6px;align-items:center;margin-top:9px;font-size:12.5px;color:#7a8796;font-weight:700}.pd-comp svg{width:14px;height:14px}' +
'button.pd-add{background:none;border:none;box-shadow:none;color:#5f6b79;font-weight:800;font-size:15px;justify-content:flex-start;padding:10px 6px 4px;margin-top:6px;display:flex;gap:6px;align-items:center;border-radius:11px}button.pd-add:hover{color:#0a5bd6}' +
'.pd-rap textarea{width:100%;resize:none;border-radius:12px;font-size:14px;margin-top:6px}.pd-rap .acciones{margin-top:6px;align-items:center}' +
'.pd-bt{display:inline-flex;gap:6px;align-items:center;padding:9px 16px;border-radius:12px;border:1px solid #cfe0f5;background:rgba(255,255,255,.84);color:#0a5bd6;font-weight:800;text-decoration:none;cursor:pointer}.pd-bt svg{width:16px;height:16px}' +
'.pd-vacio{text-align:center;color:#5f6b79;padding:28px 10px}' +
'button.pd-fab{display:none}' +
'.pd-ls .pd-g{margin:16px 0 6px;font-size:12.5px;letter-spacing:.04em;text-transform:uppercase;color:#5f6b79;font-weight:800}.pd-fl{display:flex;gap:10px;align-items:center;background:var(--vidrio);border:1px solid var(--borde-v);border-radius:14px;padding:10px 12px;margin-bottom:6px;cursor:pointer}' +
'.pd-fl:hover{border-color:#b9d3f3}.pd-fl .pd-tt{flex:1;min-width:0}.pd-fl .pd-me{margin:0}' +
'.pd-cal{background:var(--vidrio);border:1px solid var(--borde-v);border-radius:18px;padding:12px;box-shadow:var(--sombra-v)}.pd-calc{display:flex;align-items:center;gap:8px;margin-bottom:10px}.pd-calc b{font-size:16px;text-transform:capitalize;flex:1;text-align:center}' +
'.pd-calg{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.pd-calg .dn{font-size:11.5px;font-weight:800;color:#5f6b79;text-align:center;padding:4px 0}' +
'.pd-d{min-height:92px;border-radius:12px;background:#fff;border:1px solid #e6edf5;padding:5px;cursor:pointer;display:flex;flex-direction:column;gap:3px;min-width:0}.pd-d.fuera{opacity:.45}.pd-d.hoy{border-color:#0a6cff;box-shadow:inset 0 0 0 1px #0a6cff}' +
'.pd-d .nd{font-size:12px;font-weight:800;color:#2b3a4b}.pd-d .ev{font-size:11.5px;font-weight:700;border-radius:6px;padding:2px 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff;background:#0a6cff}.pd-d .ev.it{background:#eef4fc;color:#2b3a4b}.pd-d .ev.venc{background:#e5484d}.pd-d .ev.ok{background:#12b886}.pd-d .mas{font-size:11px;color:#5f6b79}' +
'.pd-modal h2[contenteditable]{cursor:text;border-radius:8px;outline:none}.pd-modal h2[contenteditable]:focus{box-shadow:0 0 0 2px #cfe0f5;background:#fff}' +
'.pd-sub{font-size:14px;color:#5f6b79;margin:-6px 0 6px;font-weight:600}.pd-sub b{color:#14283d;font-weight:800;cursor:pointer}.pd-sub b:hover{color:#0a5bd6}' +
'.pd-m{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:26px}.pd-m h4{margin:20px 0 9px;font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#5f6b79;display:flex;gap:8px;align-items:center}.pd-m h4 svg{width:16px;height:16px}.pd-m>div>h4:first-child{margin-top:8px}' +
'.pd-side{display:flex;flex-direction:column;gap:9px}.pd-side .t{font-size:12.5px;font-weight:800;color:#5f6b79;text-transform:uppercase;letter-spacing:.06em;margin:8px 0 2px}.pd-side .t:first-child{margin-top:8px}' +
'.pd-side button{justify-content:flex-start;display:flex;gap:10px;align-items:center;font-size:14px;font-weight:800;padding:10px 13px;background:#f4f7fb;border:1px solid #e3eaf3;color:#14283d;box-shadow:none;border-radius:12px;text-align:left}.pd-side button:hover{background:#eaf2fd;border-color:#cfe0f5}.pd-side button svg{width:17px;height:17px;color:#7a8796;flex:none}' +
'.pd-side button.peligro{color:#c92a2a}' +
'.pd-mpor{height:70px;border-radius:14px;margin:0 0 12px;background-size:cover;background-position:center}.pd-mpor.img{height:150px}' +
'.pd-fila{display:flex;flex-wrap:wrap;gap:8px}.pd-fila>label{flex:1;min-width:140px}' +
'.pd-pills{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.pd-pills .pp{display:inline-flex;gap:8px;align-items:center;background:#fff;border:1px solid #e3eaf3;border-radius:999px;padding:4px 14px 4px 4px;font-size:14px;font-weight:800}.pd-pills .pp small{color:#9aa4b1;font-weight:700;font-size:12px}' +
'.pd-pills .pp b{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:11px;color:#fff;background:#0a6cff}.pd-pills .pd-pl{font-size:13px;padding:4px 13px}' +
'button.pd-mini{border:1px solid #e3eaf3;background:#fff;color:#14283d;border-radius:999px;padding:6px 14px;font-size:13.5px;font-weight:800;box-shadow:none;display:inline-flex;gap:6px;align-items:center}button.pd-mini:hover{border-color:#cfe0f5;background:#f4f8fe}button.pd-mini.cuad{border-radius:10px;padding:6px 11px}button.pd-mini svg{width:15px;height:15px}' +
'.pd-nota{font-size:12.5px;color:#7a8796;margin:7px 0 0}' +
'button.pd-fch{border:1px solid #e3eaf3;background:#f6f8fb;color:#14283d;border-radius:12px;padding:9px 14px;font-size:14px;font-weight:800;box-shadow:none;display:inline-flex;gap:6px;align-items:center}button.pd-fch:hover{border-color:#cfe0f5}button.pd-fch svg{width:15px;height:15px;color:#7a8796}' +
'button.pd-fch.hoy{color:#e8890c;background:#fff8ee;border-color:#fde2bd}button.pd-fch.venc{color:#d92d20;background:#fff3f2;border-color:#f8cfcb}button.pd-fch.ok{color:#0e9f6e}' +
'textarea.pd-desc{background:#f4f7fb;border:1px solid #e3eaf3;border-radius:14px;padding:12px 16px;font-size:15px;line-height:1.5;min-height:52px;resize:vertical}textarea.pd-desc:focus{background:#fff}' +
'.pd-lst{margin-bottom:6px}.pd-lst .cab{display:flex;align-items:center;gap:8px;margin:4px 0 2px}.pd-lst .cab input{font-weight:800;border:1px solid transparent;background:transparent;padding:4px 6px;flex:1;font-size:14px}.pd-lst .cab input:focus{border-color:var(--borde-v);background:#fff}' +
'.pd-bp{height:7px;border-radius:7px;background:#e8edf3;margin:2px 0 8px;overflow:hidden}.pd-bp i{display:block;height:100%;background:#12b886;border-radius:7px}' +
'.pd-it{display:flex;gap:10px;align-items:center;padding:3px 0}.pd-it input[type=checkbox]{width:22px;height:22px;margin:0;border:2px solid #8a96a3;border-radius:6px}.pd-it input[type=checkbox]:checked{background-color:#12b886;border-color:#12b886;box-shadow:none}' +
'.pd-it input[type=text]{flex:1;border:1px solid transparent;background:transparent;padding:5px 6px;font-size:15px;font-weight:600}.pd-it input[type=text]:focus{border-color:var(--borde-v);background:#fff}.pd-it.si input[type=text]{text-decoration:line-through;color:#9aa4b1}' +
'button.pd-itf{background:none;border:none;box-shadow:none;padding:3px 6px;color:#7a8796;font-size:13px;font-weight:700;display:inline-flex;gap:5px;align-items:center;border-radius:8px;white-space:nowrap}button.pd-itf:hover{background:#eef4fc}button.pd-itf svg{width:14px;height:14px}button.pd-itf.vacia{opacity:0}.pd-it:hover button.pd-itf.vacia,button.pd-itf.vacia:focus{opacity:1}' +
'.pd-it .pd-ib{margin:0;opacity:.0}.pd-it:hover .pd-ib,.pd-it .pd-ib:focus{opacity:1}' +
'button.pd-agr{background:none;border:none;box-shadow:none;color:#5f6b79;font-weight:800;font-size:15px;padding:6px 2px;display:inline-flex;gap:6px}button.pd-agr:hover{color:#0a5bd6}' +
'.pd-adj{display:flex;gap:14px;align-items:center;padding:6px 0}.pd-adj .mi{width:72px;height:50px;border-radius:10px;background:linear-gradient(135deg,#e4eefc,#c9dcf6) center/cover;display:grid;place-items:center;color:#5f7da3;flex:none}.pd-adj .mi svg{width:18px;height:18px}' +
'.pd-adj a{font-weight:800;color:#14283d;cursor:pointer;word-break:break-all;font-size:15px}.pd-adj a:hover{color:#0a5bd6}.pd-adj .gr{font-size:13px;color:#7a8796;font-weight:600}.pd-adj .acc{display:flex;gap:4px;opacity:0}.pd-adj:hover .acc,.pd-adj .acc:focus-within{opacity:1}' +
'.pd-coms textarea{width:100%;border-radius:14px;resize:none;font-size:15px;padding:12px 16px;min-height:0;height:48px}.pd-nuevo[hidden]{display:none}' +
'.pd-modal h2{font-size:21px;font-weight:900}' +
'.pd-act{display:flex;gap:12px;padding:9px 0}.pd-act b.av{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:11px;color:#fff;background:#0a6cff;flex:none}.pd-act i.av{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#eef2f7;color:#7a8796;flex:none}.pd-act i.av svg{width:15px;height:15px}' +
'.pd-act .c{flex:1;min-width:0;font-size:15px;color:#14283d}.pd-act .c .q{color:#9aa4b1;font-size:12.5px;font-weight:700}.pd-act .c .x{white-space:pre-wrap;word-wrap:break-word;margin-top:1px}' +
'.pd-cols{display:flex;flex-wrap:wrap;gap:6px}.pd-cols label{display:flex;gap:6px;align-items:center;font-weight:700}' +
'.pd-sw{display:flex;flex-wrap:wrap;gap:6px}.pd-sw button{width:34px;height:26px;border-radius:7px;padding:0;border:2px solid transparent;box-shadow:none}.pd-sw button.on{border-color:#1f2a37}' +
'.pd-mc{background:#f8fbff;border:1px solid #e3eaf3;border-radius:16px;padding:10px}.pd-mc .cb{display:flex;align-items:center;gap:6px;margin-bottom:6px}.pd-mc .cb b{flex:1;text-align:center;text-transform:capitalize;font-size:15px}' +
'.pd-mc .g{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}.pd-mc .g .dn{font-size:11px;font-weight:800;color:#7a8796;text-align:center;padding:3px 0}' +
'.pd-mc .g button{background:#fff;border:1px solid transparent;box-shadow:none;color:#14283d;font-weight:700;font-size:13.5px;padding:7px 0;border-radius:10px;justify-content:center}.pd-mc .g button:hover{border-color:#cfe0f5}.pd-mc .g button.hy{border-color:#0a6cff;color:#0a5bd6}.pd-mc .g button.on{color:#fff;background:linear-gradient(135deg,#1fb6ff,#0a6cff 55%,#0047e0)}.pd-mc .g span{display:block}' +
'.pd-op{display:flex;flex-wrap:wrap;gap:6px}.pd-fm h5{margin:14px 0 7px;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;color:#5f6b79}' +
'.pd-ini.contenido{padding-bottom:0;margin-bottom:-6px}.pd-ini .tarjeta{padding:14px 16px}.pd-ini h3{margin:0 0 8px;font-size:15px;display:flex;justify-content:space-between;align-items:center}.pd-ini li{list-style:none;padding:4px 0;font-size:14px}.pd-ini ul{margin:0;padding:0}.pd-ini .urg{color:#e5484d;font-weight:700}' +
'@media(max-width:820px){.pd-m{grid-template-columns:minmax(0,1fr)}.pd-side{flex-direction:row;flex-wrap:wrap}.pd-side .t{width:100%}.pd-side button{flex:1 1 45%}}' +
'@media(max-width:640px){.pd-bar{gap:8px}.pd-priv{font-size:12px}.pd-bar .tabs2{flex-wrap:nowrap;overflow-x:auto;max-width:100%}.pd-bar .tabs2 button{white-space:nowrap;padding:8px 12px}.pd-busca{max-width:none;min-width:100%}' +
'.pd-busca{display:none}.pd-priv{flex-direction:column-reverse;align-items:flex-start;gap:4px;margin:6px 0 14px}.pd-priv .der{margin-left:0}.pd-tab{grid-template-columns:repeat(var(--n,4),86vw);scroll-snap-type:x mandatory;gap:12px;margin:0 -4px;padding:0 4px 80px}.pd-col{scroll-snap-align:center}.pd-d{min-height:58px}.pd-d .ev{font-size:0;height:6px;padding:0}' +
'button.pd-fab{display:inline-flex;position:fixed;right:18px;bottom:calc(22px + env(safe-area-inset-bottom));z-index:50;border-radius:16px;padding:13px 18px;font-weight:900;gap:6px;align-items:center;box-shadow:0 10px 22px -8px rgba(10,108,255,.8)}button.pd-fab svg{width:17px;height:17px}}';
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
if (t.col === 'HECHO' || t.hecha) return 'ok';
if (t.vence < hoy()) return 'venc';
if (t.vence === hoy()) return 'hoy';
return '';
}
function finSemana() { var d = fechaD(hoy()); d.setDate(d.getDate() + (7 - d.getDay()) % 7); return iso(d); }
function fechaCorta(f) { var d = fechaD(f); return d.getDate() + ' ' + MESES[d.getMonth()] + (d.getFullYear() !== fechaD(hoy()).getFullYear() ? ' ' + d.getFullYear() : ''); }
function hora12(h) {
var m = /^(\d{1,2}):(\d{2})/.exec(h || ''); if (!m) return '';
var n = +m[1]; return (n % 12 || 12) + ':' + m[2] + (n < 12 ? ' a. m.' : ' p. m.');
}
function rango(t) {
if (!(t.inicio && t.inicio < t.vence)) return '';
var a = fechaD(t.inicio), b = fechaD(t.vence);
return a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear() ? a.getDate() + ' – ' + fechaCorta(t.vence) : fechaCorta(t.inicio) + ' – ' + fechaCorta(t.vence);
}
function rgba(h, a) {
h = String(h || '#5f6b79').replace('#', ''); if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
var n = parseInt(h, 16) || 0; return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
}
function oscuro(h) {
h = String(h || '#5f6b79').replace('#', ''); if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
var n = parseInt(h, 16) || 0, f = function (x) { return Math.round(x * 0.78); };
return 'rgb(' + f(n >> 16 & 255) + ',' + f(n >> 8 & 255) + ',' + f(n & 255) + ')';
}
function pill(nombre, color) { return '<i class="pd-pl" style="color:' + oscuro(color) + ';background:' + rgba(color, 0.1) + ';border-color:' + rgba(color, 0.35) + '">' + esc(nombre) + '</i>'; }
function pillsTarjeta(t) { return (t.urgente && t.col !== 'HECHO' && !t.hecha ? pill('Urgente', '#e5484d') : '') + t.etiquetas.map(function (e) { return pill(e.nombre, e.color); }).join(''); }
function nombreCreador(t) { return (t.participantes.filter(function (p) { return p.usuario === t.creador; })[0] || {}).nombre || t.creador; }
function fechaHora(s) { var m = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})/.exec(s || ''); return m ? fechaCorta(m[1]) + ' · ' + hora12(m[2]) : esc(s); }

var ARRASTRE = null, MOVIENDO = 0, COLA_MOVER = Promise.resolve(), REPINTAR = false;
var SEQ = 0, ULT = {}, PEND = {}, COLA = {}, FALLO = false, SONDEO = null, SONDEANDO = false, PEDIR = [];
function ocupadas() { for (var k in PEND) if (PEND[k] > 0) return true; return false; }
window.pdOcupado = function () { return !!ARRASTRE || MOVIENDO > 0 || ocupadas(); };
var COLS_BASE = COLS.slice();
function ponerColumnas(cs) {
if (!cs || !cs.length) return;
COLS = cs.map(function (c) { return [c.id, c.nombre, c.color]; });
COLOR_COL = {}; cs.forEach(function (c) { COLOR_COL[c.id] = c.color; });
}
function primeraCol() { var c = COLS.filter(function (x) { return x[0] !== 'HECHO'; })[0]; return c ? c[0] : 'HECHO'; }
function recontar() {
if (!P.datos) return;
var h = hoy(), v = 0, d = 0;
P.datos.tarjetas.forEach(function (t) { if (t.arch || t.col === 'HECHO' || t.hecha || !t.vence) return; if (t.vence < h) v++; else if (t.vence === h) d++; });
P.datos.vencidas = v; P.datos.deHoy = d; cuenta(P.datos);
}
function escribiendoRapida() { var a = document.activeElement; return !!(a && a.closest && a.closest('.pd-rap')); }
function poner(r, seq) {
if (!r) return r;
if (r.columnas) ponerColumnas(r.columnas);
if (r.parcial && P.datos) {
var s = seq == null ? SEQ : seq, nueva = function (id) { return (ULT[id] || 0) > s; };
var porId = {}; P.datos.tarjetas.forEach(function (t, i) { porId[t.id] = i; });
r.tarjetas.forEach(function (t) {
if (nueva(t.id)) return;
var i = porId[t.id];
if (i != null) {
var vieja = P.datos.tarjetas[i];
if (MOVIENDO || ARRASTRE) { t.col = vieja.col; t.orden = vieja.orden; t.arch = vieja.arch; }
Object.keys(t).forEach(function (k) { vieja[k] = t[k]; }); // el mismo objeto: la ventana abierta sigue apuntando a él
} else { porId[t.id] = P.datos.tarjetas.length; P.datos.tarjetas.push(t); }
});
var quitar = (r.quitar || []).filter(function (id) { return !nueva(id); });
if (!MOVIENDO && !ARRASTRE) {
P.datos.tarjetas = P.datos.tarjetas.filter(function (t) { return quitar.indexOf(t.id) < 0 && (r.pos[t.id] || nueva(t.id)); });
P.datos.tarjetas.forEach(function (t) { var x = r.pos[t.id]; if (x && !nueva(t.id)) { t.col = x[0]; t.orden = x[1]; t.arch = !!x[2]; } });
} else P.datos.tarjetas = P.datos.tarjetas.filter(function (t) { return quitar.indexOf(t.id) < 0; });
P.datos.plantillas = r.plantillas; P.datos.hoy = r.hoy;
} else {
if (r.parcial) return r; // sin tablero todavía: llega con el siguiente adminPendientes
P.datos = r;
}
if (r.ver) { P.ver = r.ver; P.desde = r.desde; }
recontar();
if (ARRASTRE || MOVIENDO) { REPINTAR = true; return r; }
repintar();
return r;
}
function repintar() {
if ($('pdZona')) { if (escribiendoRapida()) REPINTAR = true; else pintar(); }
if (P.abierta && document.querySelector('.pd-modal')) refrescarModal();
}
function opTarjeta(id, fn, args, otras) {
var seq = ++SEQ;
[id].concat(otras || []).forEach(function (x) { ULT[x] = seq; });
PEND[id] = (PEND[id] || 0) + 1;
var p = (COLA[id] || Promise.resolve()).then(function () { return api.apply(null, [fn].concat(args)); });
COLA[id] = p.then(function () {}, function () {});
return p.then(function (r) { PEND[id]--; poner(r, seq); terminar(); return r; }, function (e) {
PEND[id]--; FALLO = true;
aviso(e.message + ' No quedó guardado.', 0, 'error');
terminar(); return null;
});
}
function terminar() { if (FALLO && !ocupadas() && !MOVIENDO && !ARRASTRE) { FALLO = false; recargar(); } }
function llamarYPoner(fn) {
var args = Array.prototype.slice.call(arguments);
return api.apply(null, args).then(poner).catch(function (e) { aviso(e.message, 0, 'error'); recargar(); throw e; });
}
function recargar() { var s = ++SEQ; return api('adminPendientes').then(function (r) { if (SEQ === s || !ocupadas()) poner(r); }).catch(function () {}); }
function moverServidor(id, col, antesDe, listo) {
MOVIENDO++;
var seq = ++SEQ; ULT[id] = seq;
COLA_MOVER = COLA_MOVER.then(function () { return api('adminTarjetaMover', id, col, antesDe || ''); }).then(function (r) {
MOVIENDO--;
if (!MOVIENDO) { REPINTAR = false; poner(r, seq); } else poner(Object.assign({}, r, { tarjetas: [] }), seq);
if (listo) listo(r);
terminar();
}, function (e) {
MOVIENDO--; FALLO = true;
aviso(e.message + ' No quedó guardado.', 0, 'error');
terminar();
});
}
function despuesDeSoltar() { if (REPINTAR && !MOVIENDO && !ARRASTRE) { REPINTAR = false; repintar(); } }
function sondear() {
if (!$('pdZona')) { clearInterval(SONDEO); SONDEO = null; return; }
if (document.hidden || !P.datos || !P.ver || SONDEANDO || ARRASTRE || MOVIENDO || ocupadas()) return;
var a = document.activeElement;
if (a && $('pdZona').contains(a) && /INPUT|TEXTAREA/.test(a.tagName)) return;
SONDEANDO = true;
var s = SEQ;
api('adminPendientesCambios', P.ver, P.desde, PEDIR.slice(0, 100)).then(function (r) {
SONDEANDO = false;
if (!r || r.igual) return;
if (SEQ !== s || ocupadas() || MOVIENDO || ARRASTRE) return; // hubo una acción mientras tanto: se pregunta en la próxima
poner(r, s);
PEDIR = Object.keys(r.pos || {}).filter(function (id) { return !tarjeta(id); });
}, function () { SONDEANDO = false; });
}
function iniciarSondeo() { if (SONDEO) clearInterval(SONDEO); SONDEO = setInterval(sondear, 20000); }
document.addEventListener('visibilitychange', function () { if (!document.hidden && SONDEO) setTimeout(sondear, 400); });

function idAzar(n) { var a = 'abcdefghijklmnopqrstuvwxyz0123456789', x = ''; for (var i = 0; i < n; i++) x += a[Math.floor(Math.random() * 36)]; return x; }
function ahoraTxt() { var d = new Date(); return iso(d) + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
function yo() { return P.datos.yo; }
function miNombre() {
var n = (typeof SES !== 'undefined' && SES && SES.nombre) || '';
if (!n) P.datos.tarjetas.some(function (t) { return t.participantes.some(function (p) { if (p.usuario === yo()) { n = p.nombre; return true; } return false; }); });
return n || yo();
}
function ordenFinal(col) { var m = 0; P.datos.tarjetas.forEach(function (t) { if (t.col === col && !t.arch && t.orden > m) m = t.orden; }); return m + 1000; }
function tarjetaLocal(id, titulo, col, extra) {
var ya = ahoraTxt();
var t = Object.assign({
id: id, creador: yo(), esCreador: true, plantilla: false, participantes: [{ usuario: yo(), nombre: miNombre() }],
titulo: titulo, desc: '', etiquetas: [], urgente: false, inicio: '', vence: '', venceHora: '', aviso: '', repetir: '',
listas: [], adjuntos: [], portada: '', idCliente: '', idOds: '', comentarios: [], actividad: [{ t: ya, u: yo(), n: miNombre(), txt: 'creó la tarjeta' }],
hecha: false, col: col, orden: ordenFinal(col), arch: false, hechoEn: '', creada: ya, actualizada: ya
}, extra || {});
P.datos.tarjetas.push(t);
return t;
}
function crearTarjeta(titulo, col, extra) {
var id = 'T-' + idAzar(10), t = tarjetaLocal(id, titulo, col, extra);
opTarjeta(id, 'adminTarjetaGuardar', ['', Object.assign({ idNuevo: id, titulo: titulo, columna: col }, extra || {})]);
recontar();
return t;
}
function marcarHecha(t) {
t.hecha = !t.hecha;
if (t.hecha) vibrar(10);
recontar();
$$('.pd-t[data-id="' + t.id + '"], .pd-fl[data-id="' + t.id + '"]').forEach(function (el) { el.classList.toggle('marcada', t.hecha); var b = el.querySelector('.pd-ok'); if (b) b.classList.toggle('si', t.hecha); var f = el.querySelector('.pd-me'); if (f && t.vence) { var x = document.createElement('div'); x.innerHTML = chipFecha(t); var vieja = f.querySelector('.f'); if (vieja && x.firstChild) f.replaceChild(x.firstChild, vieja); } });
if (MOD && P.abierta === t.id) pintarModal();
opTarjeta(t.id, 'adminTarjetaGuardar', [t.id, { hecha: t.hecha }]).then(function (r) {
if (r && r.repetida) aviso('Se repite: queda para el ' + fechaTxt(r.repetida).toLowerCase() + '.', 0, 'exito');
});
}
function botonHecha(t) { return '<button type="button" class="pd-ok' + (t.hecha ? ' si' : '') + '" data-hecha title="' + (t.hecha ? 'Desmarcar' : 'Marcar como hecha') + '" aria-label="' + (t.hecha ? 'Desmarcar como hecha' : 'Marcar como hecha') + '">' + IC.ok + '</button>'; }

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
[['tablero', 'Tablero'], ['lista', 'Lista'], ['calendario', 'Calendario']].map(function (v) {
return '<button type="button" role="tab" data-v="' + v[0] + '" class="' + (P.vista === v[0] ? 'on' : '') + '">' + v[1] + '</button>';
}).join('') + '</div>' +
'<div class="tabs2" id="pdFil"></div>' +
'<div class="pd-busca">' + IC.buscar + '<input id="pdQ" type="search" placeholder="Buscar en mis tarjetas" value="' + esc(P.q) + '" aria-label="Buscar en mis tarjetas"></div></div>' +
'<div class="pd-priv"><span id="pdArchZ"></span><span class="der">' + IC.candado + 'Privado · las tarjetas compartidas las ven sus participantes</span></div>' +
'<div id="pdZona">' + cargando('Cargando…') + '</div>' +
'<button class="pd-fab" id="pdNueva">' + IC.mas + 'Nueva</button>';
$$('[data-v]', cont).forEach(function (b) { b.onclick = function () { P.vista = b.getAttribute('data-v'); guardar('vista', P.vista); $$('[data-v]', cont).forEach(function (x) { x.classList.toggle('on', x === b); }); pintar(); }; });
var tq = null;
$('pdQ').oninput = function () { var v = this.value; clearTimeout(tq); tq = setTimeout(function () { P.q = v; pintar(); }, 120); };
$('pdNueva').onclick = function () { menuNueva(this); };
if (P.datos) pintar();
iniciarSondeo();
var pd = api('adminPendientes');
(P.datos ? pd : pantallaCarga(pd, ABRIENDO.adminPendientes, 'Trayendo sus tarjetas…', null, true)).then(function (d) {
if (!P.datos || (!ocupadas() && !MOVIENDO && !ARRASTRE)) poner(d);
if (P.abierta && tarjeta(P.abierta) && !document.querySelector('.pd-modal')) abrir(P.abierta);
}).catch(function (e) { if ($('pdZona')) $('pdZona').innerHTML = '<div class="tarjeta"><p class="error">' + esc(e.message) + '</p></div>'; });
}

function cuantasCon(f) {
var g = [P.filtro, P.q, P.etq]; P.filtro = f; P.q = ''; P.etq = '';
var n = visibles().length; P.filtro = g[0]; P.q = g[1]; P.etq = g[2]; return n;
}

function pintarFiltros() {
var el = $('pdFil'); if (!el) return;
var etq = P.datos.etiquetas.filter(function (e) { return e.id === P.etq; })[0];
var nArch = P.datos.tarjetas.filter(function (t) { return t.arch; }).length;
el.innerHTML = FILTROS.map(function (f) {
var n = f[0] === 'TODAS' ? 0 : cuantasCon(f[0]);
return '<button type="button" class="' + (P.filtro === f[0] && !etq ? 'on' : '') + '" data-f="' + f[0] + '">' + f[1] + (n ? ' <i>' + n + '</i>' : '') + '</button>';
}).join('') + '<button type="button" class="' + (etq ? 'on' : '') + '" id="pdEtqF">' + (etq ? esc(etq.nombre) : 'Etiquetas') + '</button>';
$$('[data-f]', el).forEach(function (b) { b.onclick = function () { P.filtro = b.getAttribute('data-f'); P.etq = ''; pintar(); }; });
$('pdEtqF').onclick = function () { filtroEtiquetas(); };
var za = $('pdArchZ');
if (za) { za.innerHTML = '<button class="pd-lnk" id="pdArch">' + IC.archivo + 'Archivadas' + (nArch ? ' · ' + nArch : '') + '</button>'; $('pdArch').onclick = archivadas; }
}

function pintar() {
var z = $('pdZona'); if (!z || !P.datos) return;
pintarFiltros();
if (P.vista === 'lista') return pintarLista(z);
if (P.vista === 'calendario') return pintarCalendario(z);
pintarTablero(z);
}

function chipFecha(t) {
if (!t.vence) return '';
if (t.col === 'HECHO' || t.hecha) return '<span class="f ok">' + IC.check + esc(rango(t) || fechaCorta(t.vence)) + '</span>';
var r = rango(t), ef = estadoFecha(t);
var txt = r || (t.vence === hoy() ? 'Hoy' : t.vence === dia(1) ? 'Mañana' : fechaCorta(t.vence)) + (t.venceHora && !r ? ' ' + hora12(t.venceHora) : '');
return '<span class="f ' + (ef || 'prox') + '">' + IC.reloj + esc(txt) + '</span>';
}

function htmlTarjeta(t) {
var por = '';
if (/^#/.test(t.portada)) por = '<div class="pd-por" style="background:linear-gradient(135deg,' + rgba(t.portada, 0.7) + ',' + esc(t.portada) + ')"></div>';
else if (/^adj:/.test(t.portada)) {
var src = P.portadas[t.id + t.portada];
por = '<div class="pd-por img" data-por="' + esc(t.portada.slice(4)) + '" style="' + (src && src !== 'cargando' ? 'background-image:url(' + src + ')' : 'background:#eef4fc') + '"></div>';
}
var me = [], pr = progreso(t);
if (t.vence) me.push(chipFecha(t));
if (t.idOds) me.push('<span class="vin">' + IC.enlace + esc(t.idOds) + '</span>');
else if (t.idCliente) me.push('<span class="vin">' + IC.enlace + esc(nombreCliente(t.idCliente).slice(0, 22)) + '</span>');
if (pr.total) me.push('<span>' + IC.check + pr.hechos + '/' + pr.total + '</span>');
if (t.adjuntos.length) me.push('<span>' + IC.clip + t.adjuntos.length + '</span>');
if (t.comentarios.length) me.push('<span>' + IC.coment + t.comentarios.length + '</span>');
if (t.aviso && t.col !== 'HECHO' && !t.hecha) me.push('<span title="Con aviso">' + IC.campana + '</span>');
if (t.repetir) me.push('<span title="Se repite">' + IC.repetir + '</span>');
if (t.desc && !me.length) me.push('<span title="Tiene descripción">' + IC.texto + '</span>');
var av = t.participantes.length > 1 ? '<span class="pd-av">' + t.participantes.slice(0, 4).map(function (p) { return '<b style="background:' + colorDe(p.usuario) + '" title="' + esc(p.nombre) + '">' + esc(iniciales(p.nombre)) + '</b>'; }).join('') + '</span>' : '';
var pl = pillsTarjeta(t);
return '<div class="pd-t' + (t.col === 'HECHO' ? ' hecha' : '') + (t.hecha ? ' marcada' : '') + '" data-id="' + esc(t.id) + '">' + por + '<div class="pd-tc">' +
(pl ? '<div class="pd-et">' + pl + '</div>' : '') +
'<div class="pd-tr">' + (t.col === 'HECHO' ? '' : botonHecha(t)) + '<div class="pd-tt">' + esc(t.titulo) + '</div></div>' + (me.length || av ? '<div class="pd-me">' + me.join('') + av + '</div>' : '') +
(!t.esCreador && t.participantes.length > 1 ? '<div class="pd-comp">' + IC.gente + 'Compartida por ' + esc(String(nombreCreador(t)).split(' ')[0]) + '</div>' : '') + '</div></div>';
}

function pintarTablero(z) {
var l = visibles();
z.innerHTML = '<div class="pd-tab" id="pdTab" style="--n:' + (COLS.length + 1) + '">' + COLS.map(function (c) {
var en = l.filter(function (t) { return t.col === c[0]; }).sort(function (a, b) { return a.orden - b.orden; });
return '<div class="pd-col" data-col="' + esc(c[0]) + '" style="--c:' + esc(COLOR_COL[c[0]] || '#0a6cff') + '"><div class="pd-ch"><b>' + esc(c[1]) + '</b><span class="n">' + en.length + '</span>' +
'<button class="pd-ib" data-cm="' + esc(c[0]) + '" title="Opciones de la columna" aria-label="Opciones de ' + esc(c[1]) + '">' + IC.puntos + '</button></div>' +
'<div class="pd-cards">' + en.map(htmlTarjeta).join('') + '</div>' +
(c[0] === 'HECHO' ? '' : '<div class="pd-rapz"><button class="pd-add" data-add="' + esc(c[0]) + '">+ Añadir tarjeta</button></div>') + '</div>';
}).join('') + (COLS.length < 10 ? '<div class="pd-colmas"><button id="pdColMas">' + IC.mas + 'Añadir columna</button></div>' : '') + '</div>' +
(P.datos.tarjetas.filter(function (t) { return !t.arch; }).length ? '' : '<div class="pd-vacio"><b>Su tablero está vacío.</b><br>Agregue una tarjeta en ' + esc(nomCol(primeraCol())) + ': lo que tiene pendiente, para cuándo y con quién.</div>');
$$('[data-add]', z).forEach(function (b) { b.onclick = function () { rapida(b); }; });
$$('[data-cm]', z).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); menuColumna(b.getAttribute('data-cm'), b); }; });
$$('.pd-t', z).forEach(function (el) { conectarTarjeta(el); });
if ($('pdColMas')) $('pdColMas').onclick = function () { editarColumnas('', true); };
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
caja.innerHTML = '<div class="pd-rap"><textarea rows="2" maxlength="200" placeholder="Título de la tarjeta"></textarea><div class="acciones"><button data-ok>Agregar</button><button class="sec" data-no>Cancelar</button>' +
(P.datos.plantillas.length ? '<button class="pd-lnk" data-pl style="margin-left:auto">' + IC.plantilla + 'Plantilla</button>' : '') + '</div></div>';
if (caja.querySelector('[data-pl]')) caja.querySelector('[data-pl]').onclick = function () { menuNueva(this, col); };
var ta = caja.querySelector('textarea'); ta.focus();
var cerrar = function () { REPINTAR = false; if ($('pdZona')) pintar(); };
var ok = function () {
var t = ta.value.replace(/\s+/g, ' ').trim(); if (!t) { ta.focus(); return; }
ta.value = ''; ta.focus();
var x = crearTarjeta(t, col), tab = $('pdTab');
var c = tab && tab.querySelector('[data-col="' + col + '"] .pd-cards');
if (c) { var d = document.createElement('div'); d.innerHTML = htmlTarjeta(x); c.appendChild(d.firstChild); conectarTarjeta(c.lastChild); pintarCabeceras(); }
vibrar(8);
};
caja.querySelector('[data-ok]').onclick = ok;
caja.querySelector('[data-no]').onclick = cerrar;
ta.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ok(); } if (e.key === 'Escape') cerrar(); };
ta.onblur = function () { setTimeout(function () { if (REPINTAR && !escribiendoRapida() && !ARRASTRE && !MOVIENDO) { REPINTAR = false; if ($('pdZona') && !ta.value.trim()) pintar(); } }, 200); };
}
function conectarTarjeta(el) {
arrastrable(el);
var b = el.querySelector('[data-hecha]');
if (b) b.onclick = function (e) { e.stopPropagation(); var t = tarjeta(el.getAttribute('data-id')); if (t) marcarHecha(t); };
}

function arrastrable(el) {
var g = null;
el.addEventListener('pointerdown', function (e) {
if (e.button || (e.target.closest && e.target.closest('[data-hecha]'))) return;
var tactil = e.pointerType !== 'mouse';
if (!tactil) e.preventDefault(); // con el mouse no se selecciona el texto de la página al arrastrar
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
el.addEventListener('lostpointercapture', function (e) { if (g && g.activo) fin({ pointerId: g.id, type: 'pointercancel' }); });
el.addEventListener('contextmenu', function (e) { if (g && g.tactil) e.preventDefault(); });
el.addEventListener('touchmove', function (e) { if (g && g.activo) e.preventDefault(); }, { passive: false });

function iniciar(e) {
var r = el.getBoundingClientRect();
g.activo = true; g.dx = e.clientX - r.left; g.dy = e.clientY - r.top; ARRASTRE = g;
document.body.classList.add('pd-arrastrando');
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
ARRASTRE = null; document.body.classList.remove('pd-arrastrando');
if (era.fant) era.fant.remove(); $$('.pd-fant').forEach(function (x) { x.remove(); });
if (!era.hueco || !document.body.contains(era.hueco) || !document.body.contains(el)) {
$$('.pd-col.sobre').forEach(function (c) { c.classList.remove('sobre'); });
if (era.hueco) era.hueco.remove();
if ($('pdZona')) pintar(); despuesDeSoltar(); return;
}
var col = era.hueco.closest('.pd-col'), id = el.getAttribute('data-id');
var sig = era.hueco.nextElementSibling;
while (sig && !sig.classList.contains('pd-t')) sig = sig.nextElementSibling;
$$('.pd-col.sobre').forEach(function (c) { c.classList.remove('sobre'); });
era.hueco.parentNode.insertBefore(el, era.hueco); era.hueco.remove(); el.classList.remove('arr'); el.style.display = '';
if (!col) { despuesDeSoltar(); return; }
var destino = col.getAttribute('data-col'), t = tarjeta(id);
if (t && t.col === destino && (!sig || sig.getAttribute('data-id') !== id)) {
var hermanos = $$('.pd-t', col).map(function (x) { return x.getAttribute('data-id'); });
var antes = visibles().filter(function (x) { return x.col === destino; }).sort(function (a, b) { return a.orden - b.orden; }).map(function (x) { return x.id; });
if (hermanos.join() === antes.join()) { despuesDeSoltar(); return; }
}
if (t) { t.col = destino; if (destino === 'HECHO') vibrar(12); recontar(); }
pintarCabeceras();
$$('.pd-t', col).forEach(function (x, k) { var y = tarjeta(x.getAttribute('data-id')); if (y) y.orden = k; });
moverServidor(id, destino, sig ? sig.getAttribute('data-id') : '', function (r) {
if (r.repetida) aviso('Se repite: volvió a ' + nomCol(primeraCol()) + ' para el ' + fechaTxt(r.repetida).toLowerCase() + '.', 0, 'exito');
});
}
}
function pintarCabeceras() { $$('.pd-col').forEach(function (c) { c.querySelector('.n').textContent = $$('.pd-t', c).length; }); }

function menuNueva(b, colIni) {
var pl = P.datos ? P.datos.plantillas : [], col = colIni || primeraCol();
var m = modal('Nueva tarjeta', '<label>Título<input id="pnT" maxlength="200" placeholder="¿Qué tiene pendiente?"></label>' +
'<div class="pd-fm"><h5>Columna</h5><div class="pd-op" id="pnC">' + COLS.filter(function (c) { return c[0] !== 'HECHO'; }).map(function (c) { return '<button type="button" class="pd-chip' + (c[0] === col ? ' on' : '') + '" data-c="' + esc(c[0]) + '">' + esc(c[1]) + '</button>'; }).join('') + '</div>' +
(pl.length ? '<h5>O desde una plantilla</h5><div class="pd-op">' + pl.map(function (p) { return '<button type="button" class="pd-mini" data-pl="' + esc(p.id) + '">' + IC.plantilla + esc(p.titulo) + '</button>'; }).join('') + '</div>' : '') + '</div>' +
'<p class="pd-nota">Fechas, etiquetas y participantes se ponen al abrir la tarjeta.</p>' +
'<div class="acciones der"><button id="pnOk">Crear y abrir</button></div>', 480);
$$('[data-c]', m).forEach(function (x) { x.onclick = function () { col = x.getAttribute('data-c'); $$('[data-c]', m).forEach(function (y) { y.classList.toggle('on', y === x); }); }; });
var crear = function () {
var t = $('pnT').value.trim(); if (!t) { marcarError($('pnT'), 'Escriba el título.'); return; }
var x = crearTarjeta(t, col);
m.remove(); if ($('pdZona')) pintar(); abrir(x.id);
};
$('pnOk').onclick = crear;
$('pnT').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); crear(); } };
$$('[data-pl]', m).forEach(function (x) {
x.onclick = function () {
var pid = x.getAttribute('data-pl'), tit = (pl.filter(function (k) { return k.id === pid; })[0] || {}).titulo || 'Tarjeta';
var id = 'T-' + idAzar(10); tarjetaLocal(id, tit, col);
opTarjeta(id, 'adminTarjetaAccion', [pid, 'usarPlantilla', { columna: col, idNuevo: id }]);
m.remove(); recontar(); if ($('pdZona')) pintar(); abrir(id);
};
});
setTimeout(function () { if ($('pnT')) $('pnT').focus(); }, 60);
}

function menuColumna(col) {
var otras = COLS.filter(function (c) { return c[0] !== col; });
var m = modal(nomCol(col), '<div class="pd-side">' +
(col !== 'HECHO' ? '<button class="sec" data-a="nueva">' + IC.mas + 'Agregar tarjeta</button>' : '') +
'<button class="sec" data-a="vence">' + IC.reloj + 'Ordenar por vencimiento</button>' +
'<div class="t">Mover todas a</div>' + otras.map(function (c) { return '<button class="sec" data-mv="' + esc(c[0]) + '">' + IC.mover + esc(c[1]) + '</button>'; }).join('') +
'<div class="t">Columna</div><button class="sec" data-a="editar">' + IC.texto + 'Cambiar nombre y color</button>' +
(COLS.length < 10 ? '<button class="sec" data-a="otra">' + IC.mas + 'Añadir columna</button>' : '') +
'<div class="t">Limpiar</div><button class="sec" data-a="archivar">' + IC.archivo + 'Archivar todas las de esta columna</button></div>', 380);
var enCol = function () { return P.datos.tarjetas.filter(function (t) { return !t.arch && t.col === col; }).sort(function (a, b) { return a.orden - b.orden; }); };
var hecho = function (args, cambiadas) {
m.remove(); recontar(); if ($('pdZona')) pintar();
opTarjeta('__col', 'adminColumnaAccion', args, cambiadas.map(function (t) { return t.id; }));
};
$$('[data-a]', m).forEach(function (b) {
b.onclick = function () {
var a = b.getAttribute('data-a');
if (a === 'nueva') { m.remove(); var x = document.querySelector('[data-add="' + col + '"]'); if (x) rapida(x); return; }
if (a === 'editar') { m.remove(); editarColumnas(col); return; }
if (a === 'otra') { m.remove(); editarColumnas('', true); return; }
if (a === 'vence') {
var l = enCol().sort(function (x, y) { return ((x.vence || '9999') + (x.venceHora || '99')).localeCompare((y.vence || '9999') + (y.venceHora || '99')) || x.orden - y.orden; });
l.forEach(function (t, i) { t.orden = (i + 1) * 1000; });
return hecho([col, 'ordenarVence'], l);
}
confirmar('¿Archivar todas las tarjetas de ' + nomCol(col) + '? Las encuentra en Archivadas.', 'Archivar').then(function (si) {
if (!si) return; var l = enCol(); l.forEach(function (t) { t.arch = true; }); hecho([col, 'archivar'], l);
});
};
});
$$('[data-mv]', m).forEach(function (b) {
b.onclick = function () {
var d = b.getAttribute('data-mv'), base = ordenFinal(d), l = enCol();
l.forEach(function (t) { t.col = d; t.orden = base; base += 1000; });
hecho([col, 'mover', d], l);
};
});
}

function editarColumnas(foco, nueva) {
var l = COLS.map(function (c) { return { id: c[0], nombre: c[1], color: c[2] || COLOR_COL[c[0]] || '#0a6cff' }; });
var COLS_C = ['#0a6cff', '#f08c00', '#8b5cf6', '#12b886', '#e5484d', '#1098ad', '#d6336c', '#5f6b79'];
if (nueva) l.splice(Math.max(0, l.length - 1), 0, { id: '', nombre: '', color: COLS_C[l.length % COLS_C.length] });
var m = modal('Sus columnas', '<p class="gris" style="margin-top:0">Son de su tablero: a los demás no les cambian. La última es la de terminadas: se puede renombrar, no eliminar.</p><div id="ecL"></div>' +
'<button class="sec" id="ecMas" style="margin-top:4px">' + IC.mas + 'Nueva columna</button><div class="acciones der"><button id="ecOk">Guardar</button></div>', 560);
var dibujar = function () {
$('ecL').innerHTML = l.map(function (c, i) {
var hecho = c.id === 'HECHO', n = P.datos.tarjetas.filter(function (t) { return !t.arch && t.col === c.id && c.id; }).length;
return '<div class="pd-ce"><input data-n="' + i + '" value="' + esc(c.nombre) + '" maxlength="30" placeholder="' + (hecho ? 'Terminadas' : 'Nombre de la columna') + '" aria-label="Nombre de la columna">' +
'<div class="pd-sw">' + COLS_C.map(function (x) { return '<button type="button" data-c="' + i + '" data-col="' + x + '" class="' + (c.color === x ? 'on' : '') + '" style="background:' + x + '" aria-label="Color"></button>'; }).join('') + '</div>' +
'<span class="fl">' + (hecho ? '' : '<button class="pd-ib" data-up="' + i + '" title="Subir" aria-label="Mover antes"' + (i === 0 ? ' disabled' : '') + '>' + IC.arriba + '</button><button class="pd-ib" data-dn="' + i + '" title="Bajar" aria-label="Mover después"' + (i >= l.length - 2 ? ' disabled' : '') + '>' + IC.abajo + '</button>' +
'<button class="pd-ib" data-q="' + i + '" title="Eliminar' + (n ? ' (sus ' + n + ' tarjetas pasan a la primera columna)' : '') + '" aria-label="Eliminar columna">' + IC.basura + '</button>') + '</span></div>';
}).join('');
$$('[data-n]', m).forEach(function (x) { x.oninput = function () { l[+x.getAttribute('data-n')].nombre = x.value; }; });
$$('[data-c]', m).forEach(function (x) { x.onclick = function () { l[+x.getAttribute('data-c')].color = x.getAttribute('data-col'); dibujar(); }; });
$$('[data-up]', m).forEach(function (x) { x.onclick = function () { var i = +x.getAttribute('data-up'); l.splice(i - 1, 0, l.splice(i, 1)[0]); dibujar(); }; });
$$('[data-dn]', m).forEach(function (x) { x.onclick = function () { var i = +x.getAttribute('data-dn'); l.splice(i + 1, 0, l.splice(i, 1)[0]); dibujar(); }; });
$$('[data-q]', m).forEach(function (x) {
x.onclick = function () {
var i = +x.getAttribute('data-q'), c = l[i], n = P.datos.tarjetas.filter(function (t) { return !t.arch && t.col === c.id && c.id; }).length;
if (l.filter(function (k) { return k.id !== 'HECHO'; }).length < 2) { aviso('Deje al menos una columna además de la de terminadas.', 0, 'error'); return; }
var quitar = function () { l.splice(i, 1); dibujar(); };
if (!n) return quitar();
confirmar('¿Eliminar "' + (c.nombre || 'esta columna') + '"? Sus ' + n + ' tarjetas pasan a la primera columna.', 'Eliminar', true).then(function (si) { if (si) quitar(); });
};
});
$('ecMas').style.display = l.length >= 10 ? 'none' : '';
};
dibujar();
var enfocar = function () {
var i = nueva ? l.length - 2 : l.map(function (c) { return c.id; }).indexOf(foco);
var x = $$('[data-n]', m)[i]; if (x) { x.focus(); x.select(); }
};
setTimeout(enfocar, 60);
$('ecMas').onclick = function () { l.splice(l.length - 1, 0, { id: '', nombre: '', color: COLS_C[l.length % COLS_C.length] }); dibujar(); nueva = true; enfocar(); };
$('ecOk').onclick = function () {
if (l.some(function (c) { return !c.nombre.trim(); })) { aviso('Cada columna lleva nombre.', 0, 'error'); return; }
var b = this; b.disabled = true; b.textContent = 'Guardando…';
api('adminPendColumnas', l).then(function (r) { m.remove(); poner(r); aviso('Columnas guardadas.', 0, 'exito'); }).catch(function (e) { b.disabled = false; b.textContent = 'Guardar'; aviso(e.message, 0, 'error'); });
};
}

function filtroEtiquetas() {
var m = modal('Filtrar por etiqueta', '<div class="pd-pills" style="margin-bottom:12px"><button class="pd-chip' + (!P.etq ? ' on' : '') + '" data-e="">Todas</button>' +
P.datos.etiquetas.map(function (e) { return '<button class="pd-chip' + (P.etq === e.id ? ' on' : '') + '" data-e="' + esc(e.id) + '"><i style="width:10px;height:10px;border-radius:50%;padding:0;background:' + esc(e.color) + '"></i>' + esc(e.nombre) + '</button>'; }).join('') +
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
'<button class="sec" data-r>' + 'Restaurar</button>' + '<button class="pd-ib" data-x title="Eliminar" aria-label="Eliminar">' + IC.basura + '</button>' + '</div>';
}).join('') + '</div>' : '<div class="pd-vacio">No tiene tarjetas archivadas.<br>Lo que pasa 14 días en ' + esc(nomCol('HECHO')) + ' se archiva solo.</div>', 560);
$$('.pd-fl', m).forEach(function (f) {
var id = f.getAttribute('data-id');
f.querySelector('[data-r]').onclick = function (e) { e.stopPropagation(); restaurar(tarjeta(id)); f.remove(); };
var x = f.querySelector('[data-x]');
if (x) x.onclick = function (e) { e.stopPropagation(); confirmar(textoEliminar(tarjeta(id)), 'Eliminar', true).then(function (si) { if (si) { eliminar(tarjeta(id)); f.remove(); } }); };
f.onclick = function () { m.remove(); abrir(id); };
});
}

function archivar(t) { if (!t) return; t.arch = true; recontar(); if ($('pdZona')) pintar(); opTarjeta(t.id, 'adminTarjetaAccion', [t.id, 'archivar']); aviso('Archivada. La encuentra en Archivadas.', 0, 'exito'); }
function restaurar(t) {
if (!t) return;
t.arch = false; if (t.col === 'HECHO' && t.hechoEn) { t.col = primeraCol(); t.hechoEn = ''; } t.orden = ordenFinal(t.col);
recontar(); if ($('pdZona')) pintar(); if (MOD && P.abierta === t.id) pintarModal();
opTarjeta(t.id, 'adminTarjetaAccion', [t.id, 'restaurar']); aviso('Restaurada.', 0, 'exito');
}
function textoEliminar(t) {
if (!t || t.participantes.length < 2) return '¿Eliminar esta tarjeta? Se borran sus comentarios y adjuntos. No se puede recuperar.';
if (t.esCreador) return '¿Eliminar esta tarjeta para todos? Se borran sus comentarios y adjuntos. No se puede recuperar.';
return '¿Quitar esta tarjeta de su tablero? A los demás les sigue apareciendo.';
}
function eliminar(t) {
if (!t) return;
P.datos.tarjetas = P.datos.tarjetas.filter(function (x) { return x !== t; });
recontar(); if ($('pdZona')) pintar();
opTarjeta(t.id, 'adminTarjetaAccion', [t.id, 'eliminar']); aviso('Eliminada.', 0, 'exito');
}

function pintarLista(z) {
var l = visibles(), html = '';
COLS.forEach(function (c) {
var en = l.filter(function (t) { return t.col === c[0]; }).sort(function (a, b) { return ((a.vence || '9999') + a.venceHora).localeCompare((b.vence || '9999') + b.venceHora) || a.orden - b.orden; });
if (!en.length) return;
html += '<div class="pd-g">' + esc(c[1]) + ' · ' + en.length + '</div>' + en.map(function (t) {
var ef = estadoFecha(t), pr = progreso(t);
return '<div class="pd-fl' + (t.hecha ? ' marcada' : '') + '" data-id="' + esc(t.id) + '">' + (t.col === 'HECHO' ? '' : botonHecha(t)) + '<div class="pd-tt">' + esc(t.titulo) +
(t.etiquetas.length ? ' <span class="pd-et" style="display:inline-flex;margin:0 0 0 6px">' + t.etiquetas.map(function (e) { return pill(e.nombre, e.color); }).join('') + '</span>' : '') + '</div>' +
'<div class="pd-me">' + (t.urgente && t.col !== 'HECHO' && !t.hecha ? pill('Urgente', '#e5484d') : '') + chipFecha(t) +
(pr.total ? '<span>' + IC.check + pr.hechos + '/' + pr.total + '</span>' : '') + (t.participantes.length > 1 ? '<span>' + IC.gente + t.participantes.length + '</span>' : '') + '</div></div>';
}).join('');
});
z.innerHTML = '<div class="pd-ls">' + (html || '<div class="pd-vacio">No hay tarjetas con este filtro.</div>') + '</div>';
$$('.pd-fl', z).forEach(function (f) {
f.onclick = function () { abrir(f.getAttribute('data-id')); };
var b = f.querySelector('[data-hecha]');
if (b) b.onclick = function (e) { e.stopPropagation(); var t = tarjeta(f.getAttribute('data-id')); if (t) marcarHecha(t); };
});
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
var crear = function () { var t = $('pdcT').value.trim(); if (!t) return; crearTarjeta(t, primeraCol(), { vence: f }); m.remove(); if ($('pdZona')) pintar(); };
$('pdcOk').onclick = crear; $('pdcT').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); crear(); } };
}

var MOD = null;
function abrir(id) {
var t = tarjeta(id); if (!t) { aviso('Esa tarjeta ya no está.', 0, 'error'); return; }
P.abierta = id;
if (location.hash !== '#pendientes/' + id) history.replaceState(null, '', '#pendientes/' + encodeURIComponent(id));
MOD = modal(' ', '<div id="pdM"></div>', 900);
MOD.classList.add('pd-modal');
var h2 = MOD.querySelector('h2');
h2.setAttribute('contenteditable', 'true'); h2.setAttribute('spellcheck', 'true'); h2.title = 'Toque para cambiar el título';
h2.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); h2.blur(); } if (e.key === 'Escape') { e.stopPropagation(); h2.textContent = (tarjeta(P.abierta) || {}).titulo || ''; h2.blur(); } };
h2.onblur = function () { var x = tarjeta(P.abierta); if (!x) return; var v = h2.textContent.replace(/\s+/g, ' ').trim().slice(0, 200); if (!v) { h2.textContent = x.titulo; return; } if (v !== x.titulo) cambiar({ titulo: v }); };
var quitar = MOD.remove;
MOD.remove = function (v) { P.abierta = ''; if (/^#pendientes\//.test(location.hash)) history.replaceState(null, '', '#pendientes'); MOD = null; quitar(v); };
pintarModal();
}
function refrescarModal() {
if (!MOD || !tarjeta(P.abierta)) return;
var a = document.activeElement;
if (a && MOD.contains(a) && (/INPUT|TEXTAREA|SELECT/.test(a.tagName) || a.isContentEditable) && a.type !== 'checkbox' && !(a.id === 'pmCom' && !a.value.trim())) return;
var foco = a && a.id === 'pmCom';
pintarModal();
if (foco && MOD) { var c = MOD.querySelector('#pmCom'); if (c) c.focus(); }
}

function cambiar(cambios) {
var t = tarjeta(P.abierta); if (!t) return Promise.resolve();
Object.keys(cambios).forEach(function (k) { t[k] = cambios[k]; });
recontar();
if ($('pdZona') && !escribiendoRapida()) pintar();
return opTarjeta(t.id, 'adminTarjetaGuardar', [t.id, cambios]);
}

function chipsFechas(t) {
var ef = estadoFecha(t), h = [];
if (t.inicio) h.push('<button class="pd-fch" data-fe="inicio">Inicio ' + esc(fechaCorta(t.inicio)) + '</button>');
if (t.vence) h.push('<button class="pd-fch ' + ef + '" data-fe="vence">' + (t.col === 'HECHO' || t.hecha ? IC.check : '') + 'Vence ' + esc(t.vence === hoy() ? 'hoy' : t.vence === dia(1) ? 'mañana' : fechaCorta(t.vence)) + (t.venceHora ? ' ' + esc(hora12(t.venceHora)) : '') + '</button>');
if (t.vence && t.aviso) h.push('<button class="pd-fch" data-fe="vence">' + IC.campana + 'Aviso ' + esc((AVISOS.filter(function (a) { return a[0] === t.aviso; })[0] || ['', ''])[1].toLowerCase()) + '</button>');
if (t.vence && t.repetir) h.push('<button class="pd-fch" data-fe="vence">' + IC.repetir + esc((REPETIR.filter(function (a) { return a[0] === t.repetir; })[0] || ['', ''])[1]) + '</button>');
if (!h.length) h.push('<button class="pd-mini" data-fe="vence">+ Agregar fechas</button>');
return h.join('');
}

function pintarModal() {
var t = tarjeta(P.abierta), cuerpo = MOD && MOD.querySelector('#pdM'); if (!cuerpo || !t) return;
var h2 = MOD.querySelector('h2'); if (document.activeElement !== h2) h2.textContent = t.titulo;
var por = /^#/.test(t.portada) ? '<div class="pd-mpor" style="background:linear-gradient(135deg,' + rgba(t.portada, 0.7) + ',' + esc(t.portada) + ')"></div>' :
/^adj:/.test(t.portada) ? '<div class="pd-mpor img" style="' + (P.portadas[t.id + t.portada] && P.portadas[t.id + t.portada] !== 'cargando' ? 'background-image:url(' + P.portadas[t.id + t.portada] + ')' : 'background:#eef4fc') + '"></div>' : '';
var pr = progreso(t);
var actividad = t.comentarios.map(function (c) { return { t: c.t, u: c.u, n: c.n, txt: c.txt, com: c }; })
.concat(t.actividad.map(function (a) { return { t: a.t, u: a.u, n: a.n, txt: a.txt }; }))
.sort(function (a, b) { return String(b.t).localeCompare(String(a.t)); });
var icAct = function (txt) { return /mov|pas[oó]/i.test(txt) ? IC.mover : /añad|compart|particip/i.test(txt) ? IC.gente : /adjunt/i.test(txt) ? IC.clip : IC.historia; };
var varios = t.participantes.length > 1;
cuerpo.innerHTML =
'<div class="pd-sub">' + (t.col === 'HECHO' || t.arch ? '' : botonHecha(t).replace('data-hecha', 'id="pmHecha"')) + (t.hecha ? '<b style="color:#0e9f6e;cursor:default">Hecha</b> · ' : '') + 'en la columna <b id="pmCol" title="Mover">' + esc(nomCol(t.col)) + '</b>' +
(t.arch ? ' · <b>archivada</b>' : '') + (varios && !t.esCreador ? ' · la creó ' + esc(nombreCreador(t)) : '') + '</div>' +
'<div class="pd-m"><div>' + por +
'<h4>' + IC.gente + 'Participantes</h4><div class="pd-pills">' +
t.participantes.map(function (p) { return '<span class="pp"><b style="background:' + colorDe(p.usuario) + '">' + esc(iniciales(p.nombre)) + '</b>' + esc(String(p.nombre).split(' ')[0]) + (p.usuario === t.creador && varios ? ' <small>creador</small>' : '') + '</span>'; }).join('') +
(t.esCreador ? '<button class="pd-mini" id="pmGente">+ Añadir</button>' : '') + '</div>' +
(varios ? '<p class="pd-nota">' + (t.participantes.length === 2 ? 'Los dos ven' : 'Todos ven') + ' y editan esta tarjeta. Cada uno la ubica en la columna de su propio tablero.</p>' : '') +
'<h4>' + IC.etiqueta + 'Etiquetas</h4><div class="pd-pills">' + pillsTarjeta(t) +
'<button class="pd-mini cuad" id="pmEtq" title="Etiquetas" aria-label="Cambiar etiquetas">' + (t.etiquetas.length || t.urgente ? '+' : '+ Agregar') + '</button></div>' +
'<h4>' + IC.reloj + 'Fechas</h4><div class="pd-pills" id="pmFe">' + chipsFechas(t) + '</div>' +
'<h4>' + IC.texto + 'Descripción</h4><textarea class="pd-desc" id="pmDesc" rows="' + (t.desc ? Math.min(8, 2 + Math.floor(t.desc.length / 70)) : 2) + '" maxlength="5000" placeholder="Agregue detalles: qué hay que hacer, con quién, qué falta…">' + esc(t.desc) + '</textarea>' +
(t.listas.length ? '<h4>' + IC.check + 'Lista de chequeo' + (pr.total ? ' · ' + pr.hechos + '/' + pr.total : '') + '</h4><div id="pmLs">' + t.listas.map(function (l, i) { return htmlLista(l, i, t.listas.length); }).join('') + '</div>' : '') +
(t.adjuntos.length ? '<h4>' + IC.clip + 'Adjuntos</h4>' + t.adjuntos.map(function (a) {
var img = /^image\//.test(a.tipo), src = P.portadas[t.id + 'adj:' + a.id], ok = img && src && src !== 'cargando';
return '<div class="pd-adj"><span class="mi" data-mi="' + esc(a.id) + '" style="' + (ok ? 'background-image:url(' + src + ')' : '') + '">' + (ok ? '' : img ? IC.imagen : IC.archivo) + '</span>' +
'<div style="flex:1;min-width:0"><a data-ver="' + esc(a.id) + '">' + esc(a.nombre) + '</a><div class="gr">' + esc(fechaCorta(String(a.t).slice(0, 10))) + ' · ' + (t.portada === 'adj:' + a.id ? 'usada como portada' : img ? 'foto' : 'PDF') + '</div></div>' +
'<span class="acc">' + (img && t.portada !== 'adj:' + a.id ? '<button class="pd-mini" data-pp="' + esc(a.id) + '">Portada</button>' : '') +
'<button class="pd-ib" data-qa="' + esc(a.id) + '" title="Quitar" aria-label="Quitar adjunto">' + IC.basura + '</button></span></div>';
}).join('') : '') +
'<input type="file" id="pmFile" accept="application/pdf,image/jpeg,image/png" hidden>' +
'<h4>' + IC.historia + 'Comentarios y actividad</h4><div class="pd-coms"><textarea id="pmCom" rows="1" maxlength="2000" placeholder="Escriba un comentario…' + (varios ? ' (les llega aviso a los demás)' : '') + '" aria-label="Comentario"></textarea></div>' +
'<div id="pmAct">' + actividad.slice(0, 60).map(function (a) {
var yo = a.com && a.u === P.datos.yo;
return '<div class="pd-act">' + (a.com ? '<b class="av" style="background:' + colorDe(a.u) + '">' + esc(iniciales(a.n)) + '</b>' : '<i class="av">' + icAct(a.txt) + '</i>') +
'<div class="c"><div class="q">' + (a.com ? esc(String(a.n).split(' ')[0]) + ' · ' : '') + fechaHora(a.t) + (yo ? ' · <a data-qc="' + esc(a.com.id) + '" style="cursor:pointer">borrar</a>' : '') + '</div>' +
'<div class="x">' + (a.com ? esc(a.txt) : esc(String(a.n).split(' ')[0]) + ' ' + esc(a.txt)) + '</div></div></div>';
}).join('') + '</div>' +
'</div><div class="pd-side">' +
'<div class="t">Agregar a la tarjeta</div>' +
(t.esCreador ? '<button id="psGen">' + IC.gente + 'Participantes</button>' : '') +
'<button id="psEtq">' + IC.etiqueta + 'Etiquetas</button>' +
'<button id="psFec">' + IC.reloj + 'Fechas y aviso</button>' +
'<button id="psLis">' + IC.check + 'Lista de chequeo</button>' +
'<button id="psAdj">' + IC.clip + 'Adjunto</button>' +
'<button id="psPor">' + IC.portada + 'Portada</button>' +
'<button id="psVin">' + IC.enlace + (t.idOds || t.idCliente ? 'Vínculo: ' + esc(t.idOds || nombreCliente(t.idCliente)).slice(0, 18) : 'Vincular orden o cliente') + '</button>' +
'<button id="psRep">' + IC.repetir + 'Repetir</button>' +
'<div class="t">Acciones</div>' +
'<button id="psMov">' + IC.mover + 'Mover</button>' +
'<button id="psCop">' + IC.copiar + 'Copiar</button>' +
(t.esCreador ? '<button id="psPla">' + IC.plantilla + 'Guardar como plantilla</button>' : '') +
(t.arch ? '<button id="psRes">' + IC.restaurar + 'Restaurar</button>' + '<button class="peligro" id="psDel">' + IC.basura + 'Eliminar</button>' :
'<button id="psArc">' + IC.archivo + 'Archivar</button>') +
(t.idOds ? '<button id="psIrO">' + IC.enlace + 'Abrir ' + esc(t.idOds) + '</button>' : '') +
(t.idCliente ? '<button id="psIrC">' + IC.enlace + 'Abrir cliente</button>' : '') +
'</div></div>';
conectarModal(t);
$$('[data-mi]', cuerpo).forEach(function (el) {
var a = t.adjuntos.filter(function (x) { return x.id === el.getAttribute('data-mi'); })[0], k = t.id + 'adj:' + a.id;
if (!/^image\//.test(a.tipo) || P.portadas[k]) return;
P.portadas[k] = 'cargando';
api('adminTarjetaArchivo', t.id, a.id, true).then(function (r) {
if (!r.dato) { delete P.portadas[k]; return; }
P.portadas[k] = r.dato;
$$('[data-mi="' + a.id + '"]').forEach(function (x) { x.innerHTML = ''; x.style.backgroundImage = 'url(' + r.dato + ')'; });
var tt = tarjeta(t.id);
if (tt && tt.portada === 'adj:' + a.id) {
$$('.pd-mpor.img').forEach(function (x) { x.style.background = ''; x.style.backgroundImage = 'url(' + r.dato + ')'; });
$$('.pd-t[data-id="' + t.id + '"] [data-por]').forEach(function (x) { x.style.background = ''; x.style.backgroundImage = 'url(' + r.dato + ')'; });
}
}).catch(function () { delete P.portadas[k]; });
});
}

function htmlLista(l, i, cuantas) {
var a = l.items.filter(function (x) { return x.hecho; }).length, n = l.items.length;
return '<div class="pd-lst" data-l="' + i + '">' +
(cuantas > 1 || l.titulo !== 'Lista' ? '<div class="cab"><input data-lt value="' + esc(l.titulo) + '" maxlength="80" aria-label="Nombre de la lista"><span class="gris" style="font-size:12.5px;font-weight:800">' + a + '/' + n + '</span>' +
'<button class="pd-ib" data-lq title="Quitar lista" aria-label="Quitar lista">' + IC.basura + '</button></div>' : '<input data-lt type="hidden" value="Lista">') +
'<div class="pd-bp"><i style="width:' + (n ? Math.round(a / n * 100) : 0) + '%"></i></div>' +
l.items.map(function (it, j) {
return '<div class="pd-it' + (it.hecho ? ' si' : '') + '" data-i="' + j + '"><input type="checkbox"' + (it.hecho ? ' checked' : '') + ' aria-label="Hecho"><input type="text" value="' + esc(it.texto) + '" maxlength="300" aria-label="Elemento">' +
'<button class="pd-itf' + (it.fecha ? '' : ' vacia') + '" data-if title="Fecha del elemento">' + IC.reloj + esc(it.fecha ? (it.fecha === hoy() ? 'Hoy' : it.fecha === dia(1) ? 'Mañana' : fechaCorta(it.fecha)) : 'Fecha') + '</button>' +
'<button class="pd-ib" data-iq title="Quitar" aria-label="Quitar elemento">' + IC.cerrarX + '</button></div>';
}).join('') +
'<div class="pd-it pd-nuevo" hidden><input type="text" data-in placeholder="Escriba y presione Enter" maxlength="300" style="border-color:var(--borde-v);background:#fff"></div>' +
'<button class="pd-agr" data-ag>+ Agregar elemento</button></div>';
}

function conectarModal(t) {
var c = MOD.querySelector('#pdM'), q = function (s) { return c.querySelector(s); };
var copiaListas = function () { return JSON.parse(JSON.stringify(t.listas)); };
q('#pmCol').onclick = function () { moverA(t); };
if (q('#pmHecha')) q('#pmHecha').onclick = function () { marcarHecha(t); };
$$('[data-fe]', c).forEach(function (b) { b.onclick = function () { ventanaFechas(t, b.getAttribute('data-fe')); }; });
q('#pmDesc').onchange = function () { cambiar({ desc: this.value }); };
var guardarListas = function (ls, repintar) { t.listas = ls; cambiar({ listas: ls }); if (repintar) pintarModal(); };
var nuevaLista = function () {
var ls = copiaListas(); ls.push({ id: idAzar(8), titulo: ls.length ? 'Lista ' + (ls.length + 1) : 'Lista', items: [] }); guardarListas(ls, true);
setTimeout(function () { var u = $$('.pd-lst', MOD).pop(); if (u) u.querySelector('[data-ag]').click(); }, 80);
};
$$('.pd-lst', c).forEach(function (el) {
var li = +el.getAttribute('data-l');
el.querySelector('[data-lt]').onchange = function () { var ls = copiaListas(); ls[li].titulo = this.value.trim() || 'Lista'; guardarListas(ls); };
if (el.querySelector('[data-lq]')) el.querySelector('[data-lq]').onclick = function () { confirmar('¿Quitar la lista "' + t.listas[li].titulo + '"?', 'Quitar', true).then(function (si) { if (!si) return; var ls = copiaListas(); ls.splice(li, 1); guardarListas(ls, true); }); };
$$('[data-i]', el).forEach(function (fi) {
var ii = +fi.getAttribute('data-i'), ins = fi.querySelectorAll('input');
ins[0].onchange = function () { var ls = copiaListas(); ls[li].items[ii].hecho = this.checked; if (this.checked) vibrar(8); guardarListas(ls, true); };
ins[1].onchange = function () { var ls = copiaListas(); var v = this.value.trim(); if (!v) ls[li].items.splice(ii, 1); else ls[li].items[ii].texto = v; guardarListas(ls, !v); };
fi.querySelector('[data-if]').onclick = function () {
elegirFecha('Fecha del elemento', t.listas[li].items[ii].fecha).then(function (f) { if (f === null) return; var ls = copiaListas(); ls[li].items[ii].fecha = f; guardarListas(ls, true); });
};
fi.querySelector('[data-iq]').onclick = function () { var ls = copiaListas(); ls[li].items.splice(ii, 1); guardarListas(ls, true); };
});
var nv = el.querySelector('.pd-nuevo'), inp = el.querySelector('[data-in]');
el.querySelector('[data-ag]').onclick = function () { nv.hidden = false; this.hidden = true; inp.focus(); };
inp.onkeydown = function (e) {
if (e.key === 'Escape') { e.stopPropagation(); nv.hidden = true; el.querySelector('[data-ag]').hidden = false; return; }
if (e.key !== 'Enter') return; e.preventDefault();
var v = this.value.trim(); if (!v) return;
var ls = copiaListas(); ls[li].items.push({ id: idAzar(8), texto: v, hecho: false, fecha: '' }); guardarListas(ls, true);
setTimeout(function () { var x = $$('.pd-lst', MOD)[li]; if (x) x.querySelector('[data-ag]').click(); }, 60);
};
});
q('#pmFile').onchange = function () {
var f = this.files[0]; this.value = ''; if (!f) return;
if (f.size > 8 * 1024 * 1024) { aviso('El archivo pesa más de 8 MB.', 0, 'error'); return; }
var rd = new FileReader();
rd.onload = function () {
aviso('Subiendo ' + f.name + '…', 0);
opTarjeta(t.id, 'adminTarjetaAdjuntar', [t.id, rd.result, f.name]).then(function (r) { if (r) aviso('Adjunto guardado.', 0, 'exito'); });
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
$$('[data-pp]', c).forEach(function (b) { b.onclick = function () { cambiar({ portada: 'adj:' + b.getAttribute('data-pp') }); pintarModal(); }; });
$$('[data-qa]', c).forEach(function (b) {
b.onclick = function () {
confirmar('¿Quitar este adjunto? El archivo va a la papelera de Drive.', 'Quitar', true).then(function (si) {
if (!si) return; var ida = b.getAttribute('data-qa');
t.adjuntos = t.adjuntos.filter(function (x) { return x.id !== ida; }); if (t.portada === 'adj:' + ida) t.portada = '';
pintarModal(); if ($('pdZona')) pintar();
opTarjeta(t.id, 'adminTarjetaQuitarAdjunto', [t.id, ida]);
});
};
});
var com = q('#pmCom');
com.oninput = function () { this.style.height = 'auto'; this.style.height = Math.min(160, this.scrollHeight + 2) + 'px'; };
com.onkeydown = function (e) {
if (e.key !== 'Enter' || e.shiftKey) return; e.preventDefault();
var v = com.value.trim(); if (!v) return;
com.value = '';
var idc = idAzar(10);
t.comentarios.push({ id: idc, t: ahoraTxt(), u: yo(), n: miNombre(), txt: v });
pintarModal(); if ($('pdZona')) pintar();
var nc = MOD && MOD.querySelector('#pmCom'); if (nc) nc.focus();
opTarjeta(t.id, 'adminTarjetaComentar', [t.id, v, idc]);
};
$$('[data-qc]', c).forEach(function (a) {
a.onclick = function () {
var idc = a.getAttribute('data-qc');
t.comentarios = t.comentarios.filter(function (x) { return x.id !== idc; });
pintarModal(); if ($('pdZona')) pintar();
opTarjeta(t.id, 'adminTarjetaQuitarComentario', [t.id, idc]);
};
});
if (q('#pmGente')) q('#pmGente').onclick = function () { elegirGente(t); };
if (q('#psGen')) q('#psGen').onclick = function () { elegirGente(t); };
q('#pmEtq').onclick = q('#psEtq').onclick = function () { elegirEtiquetas(t); };
q('#psFec').onclick = function () { ventanaFechas(t, 'vence'); };
q('#psRep').onclick = function () { ventanaFechas(t, 'vence', true); };
q('#psLis').onclick = nuevaLista;
q('#psAdj').onclick = function () { q('#pmFile').click(); };
q('#psPor').onclick = function () { elegirPortada(t); };
q('#psVin').onclick = function () { vincular(t); };
q('#psMov').onclick = function () { moverA(t); };
q('#psCop').onclick = function () {
var m = modal('Copiar tarjeta', '<label>Título de la copia<input id="pcT" value="' + esc(t.titulo) + '" maxlength="200"></label><p class="gris" style="margin:4px 0 0">Copia la descripción, las fechas, las etiquetas y las listas sin marcar. No copia comentarios, adjuntos ni participantes.</p><div class="acciones der"><button id="pcOk">Copiar</button></div>', 460);
$('pcOk').onclick = function () {
var tit = $('pcT').value.trim() || t.titulo, col = primeraCol(), id = 'T-' + idAzar(10);
var ls = JSON.parse(JSON.stringify(t.listas)); ls.forEach(function (l) { l.items.forEach(function (i) { i.hecho = false; }); });
tarjetaLocal(id, tit, col, { desc: t.desc, inicio: t.inicio, vence: t.vence, venceHora: t.venceHora, aviso: t.aviso, repetir: t.repetir, urgente: t.urgente,
listas: ls, etiquetas: t.etiquetas.filter(function (e) { return !e.de || e.de === yo(); }), portada: /^#/.test(t.portada) ? t.portada : '', idCliente: t.idCliente, idOds: t.idOds,
actividad: [{ t: ahoraTxt(), u: yo(), n: miNombre(), txt: 'la copió de otra tarjeta' }] });
opTarjeta(id, 'adminTarjetaAccion', [t.id, 'copiar', { titulo: tit, columna: col, idNuevo: id }]);
m.remove(); MOD.remove(); recontar(); if ($('pdZona')) pintar(); abrir(id); aviso('Copia creada en ' + nomCol(col) + '.', 0, 'exito');
};
};
if (q('#psPla')) q('#psPla').onclick = function () { opTarjeta('__pla', 'adminTarjetaAccion', [t.id, 'plantilla']); aviso('Plantilla guardada. La encuentra en Nueva tarjeta.', 0, 'exito'); };
if (q('#psArc')) q('#psArc').onclick = function () { if (MOD) MOD.remove(); archivar(t); };
if (q('#psRes')) q('#psRes').onclick = function () { restaurar(t); };
if (q('#psDel')) q('#psDel').onclick = function () {
confirmar(textoEliminar(t), 'Eliminar', true).then(function (si) { if (si) { if (MOD) MOD.remove(); eliminar(t); } });
};
if (q('#psIrO')) q('#psIrO').onclick = function () { MOD.remove(); ir('orden/' + encodeURIComponent(t.idOds)); };
if (q('#psIrC')) q('#psIrC').onclick = function () { MOD.remove(); ir('cliente/' + encodeURIComponent(t.idCliente)); };
}

function miniCal(el, sel, alElegir) {
var base = fechaD(sel || hoy()), mes = new Date(base.getFullYear(), base.getMonth(), 1);
var dibujar = function () {
var ini = new Date(mes); ini.setDate(1 - ((mes.getDay() + 6) % 7));
var h = '<div class="cb"><button type="button" class="pd-ib" data-m="-1" aria-label="Mes anterior">' + IC.flecha + '</button><b>' + MESES_L[mes.getMonth()] + ' ' + mes.getFullYear() + '</b><button type="button" class="pd-ib" data-m="1" aria-label="Mes siguiente">' + IC.flechaD + '</button></div><div class="g">' +
['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do'].map(function (d) { return '<span class="dn">' + d + '</span>'; }).join('');
for (var i = 0; i < 42; i++) {
var d = new Date(ini); d.setDate(ini.getDate() + i); var f = iso(d);
if (i === 35 && d.getMonth() !== mes.getMonth()) break;
h += d.getMonth() !== mes.getMonth() ? '<span></span>' : '<button type="button" data-d="' + f + '" class="' + (f === sel ? 'on' : f === hoy() ? 'hy' : '') + '">' + d.getDate() + '</button>';
}
el.innerHTML = h + '</div>';
$$('[data-m]', el).forEach(function (b) { b.onclick = function () { mes.setMonth(mes.getMonth() + +b.getAttribute('data-m')); dibujar(); }; });
$$('[data-d]', el).forEach(function (b) { b.onclick = function () { sel = b.getAttribute('data-d'); dibujar(); alElegir(sel); }; });
};
el.classList.add('pd-mc'); dibujar();
}

function elegirFecha(titulo, actual) {
return new Promise(function (res) {
var listo = false, m = modal(titulo, '<div id="pfCal"></div><div class="pd-op" style="margin-top:10px"><button type="button" class="pd-mini" data-r="0">Hoy</button><button type="button" class="pd-mini" data-r="1">Mañana</button>' +
(actual ? '<button type="button" class="pd-mini" data-q style="margin-left:auto">Quitar fecha</button>' : '') + '</div>', 360);
var fin = function (v) { listo = true; m.remove(); res(v); };
var quitar = m.remove; m.remove = function (v) { quitar(v); if (!listo) { listo = true; res(null); } };
miniCal($('pfCal'), actual, fin);
$$('[data-r]', m).forEach(function (b) { b.onclick = function () { fin(dia(+b.getAttribute('data-r'))); }; });
if (m.querySelector('[data-q]')) m.querySelector('[data-q]').onclick = function () { fin(''); };
});
}

function leerHora(v) {
v = String(v || '').toLowerCase().replace(/\s|\./g, ''); if (!v) return '';
var m = /^(\d{1,2})(?::?(\d{2}))?(am|pm|a|p)?$/.exec(v); if (!m) return null;
var h = +m[1], mi = +(m[2] || 0); if (m[3] && m[3][0] === 'p' && h < 12) h += 12; if (m[3] && m[3][0] === 'a' && h === 12) h = 0;
return h > 23 || mi > 59 ? null : ('0' + h).slice(-2) + ':' + ('0' + mi).slice(-2);
}

function ventanaFechas(t, campo, alRepetir) {
var v = { inicio: t.inicio || '', vence: t.vence || '', venceHora: t.venceHora || '', aviso: t.aviso || '', repetir: t.repetir || '', urgente: !!t.urgente };
var cual = campo === 'inicio' ? 'inicio' : 'vence';
var HORAS = ['08:00', '10:00', '12:00', '15:00', '17:00'];
var op = function (k, l) { return l.map(function (a) { return '<button type="button" class="pd-chip' + (v[k] === a[0] ? ' on' : '') + '" data-k="' + k + '" data-v="' + a[0] + '">' + a[1] + '</button>'; }).join(''); };
var m = modal('Fechas y aviso', '<div class="pd-fm"><div class="tabs2" id="pfT"></div><div id="pfCal"></div>' +
'<div class="pd-op" style="margin-top:8px"><button type="button" class="pd-mini" data-r="0">Hoy</button><button type="button" class="pd-mini" data-r="1">Mañana</button><button type="button" class="pd-mini" data-r="7">En una semana</button><button type="button" class="pd-mini" data-q style="margin-left:auto">Quitar</button></div>' +
'<div id="pfVen"><h5>Hora</h5><div class="pd-op" id="pfH"></div>' +
'<h5>Aviso al celular</h5><div class="pd-op" id="pfA"></div><h5 id="pfRt">Repetir</h5><div class="pd-op" id="pfR"></div></div>' +
'<h5>Prioridad</h5><div class="pd-op"><button type="button" class="pd-chip" id="pfU">Urgente</button></div></div>' +
'<div class="acciones der"><button id="pfOk">Guardar</button></div>', 470);
var pintarF = function () {
$('pfT').innerHTML = [['inicio', 'Inicio'], ['vence', 'Vence']].map(function (x) { return '<button type="button" data-t="' + x[0] + '" class="' + (cual === x[0] ? 'on' : '') + '">' + x[1] + ' · ' + (v[x[0]] ? fechaCorta(v[x[0]]) : 'sin fecha') + '</button>'; }).join('');
$$('[data-t]', m).forEach(function (b) { b.onclick = function () { cual = b.getAttribute('data-t'); pintarF(); }; });
miniCal($('pfCal'), v[cual], function (f) { v[cual] = f; if (v.inicio && v.vence && v.inicio > v.vence) { if (cual === 'inicio') v.vence = f; else v.inicio = f; } pintarF(); });
$('pfVen').style.opacity = v.vence ? '' : '.45'; $('pfVen').style.pointerEvents = v.vence ? '' : 'none';
$('pfH').innerHTML = '<button type="button" class="pd-chip' + (!v.venceHora ? ' on' : '') + '" data-h="">Sin hora</button>' + HORAS.map(function (h) { return '<button type="button" class="pd-chip' + (v.venceHora === h ? ' on' : '') + '" data-h="' + h + '">' + hora12(h) + '</button>'; }).join('') +
'<input id="pfHx" placeholder="Otra: 4:30 p. m." value="' + esc(v.venceHora && HORAS.indexOf(v.venceHora) < 0 ? hora12(v.venceHora) : '') + '" style="width:150px;padding:6px 12px;border-radius:999px;font-size:13px">';
$('pfA').innerHTML = op('aviso', AVISOS); $('pfR').innerHTML = op('repetir', REPETIR);
$('pfU').classList.toggle('on', v.urgente);
$$('[data-h]', m).forEach(function (b) { b.onclick = function () { v.venceHora = b.getAttribute('data-h'); pintarF(); }; });
$('pfHx').onchange = function () { var h = leerHora(this.value); if (h === null) { marcarError(this, 'Escriba la hora así: 4:30 p. m.'); return; } v.venceHora = h; pintarF(); };
$$('[data-k]', m).forEach(function (b) { b.onclick = function () { v[b.getAttribute('data-k')] = b.getAttribute('data-v'); pintarF(); }; });
};
pintarF();
$$('[data-r]', m).forEach(function (b) { b.onclick = function () { v[cual] = dia(+b.getAttribute('data-r')); if (v.inicio && v.vence && v.inicio > v.vence) v.inicio = v.vence; pintarF(); }; });
m.querySelector('[data-q]').onclick = function () { v[cual] = ''; pintarF(); };
$('pfU').onclick = function () { v.urgente = !v.urgente; pintarF(); };
if (alRepetir) setTimeout(function () { var r = $('pfRt'); if (r) r.scrollIntoView({ block: 'center' }); }, 80);
$('pfOk').onclick = function () {
if ($('pfHx').value && leerHora($('pfHx').value) === null) { marcarError($('pfHx'), 'Escriba la hora así: 4:30 p. m.'); return; }
if (!v.vence) { v.venceHora = ''; v.aviso = ''; v.repetir = ''; }
m.remove(); cambiar(v); if (MOD) pintarModal();
};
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
t.participantes = [{ usuario: yo(), nombre: miNombre() }].concat(gente.filter(function (g) { return l.indexOf(g.usuario) >= 0; }));
m.remove(); if (MOD) pintarModal(); if ($('pdZona')) pintar();
opTarjeta(t.id, 'adminTarjetaParticipantes', [t.id, l]);
aviso('Participantes guardados.', 0, 'exito');
};
}

function elegirEtiquetas(t) {
var mias = P.datos.etiquetas, puestas = t.etiquetas.map(function (e) { return (e.de || P.datos.yo) + ':' + e.id; });
var ajenas = t.etiquetas.filter(function (e) { return e.de && e.de !== P.datos.yo; });
var m = modal('Etiquetas', '<div class="pd-cols" style="flex-direction:column">' + mias.map(function (e) {
return '<label class="chk"><input type="checkbox" value="' + esc(e.id) + '"' + (puestas.indexOf(P.datos.yo + ':' + e.id) >= 0 ? ' checked' : '') + '> ' + pill(e.nombre, e.color) + '</label>';
}).join('') + '</div>' + (ajenas.length ? '<p class="gris" style="font-size:12.5px">También tiene etiquetas de otros participantes: ' + ajenas.map(function (e) { return esc(e.nombre); }).join(', ') + '.</p>' : '') +
'<div class="acciones"><button class="sec" id="peEd" style="margin-right:auto">' + IC.etiqueta + 'Editar etiquetas</button><button id="peOk2">Listo</button></div>', 420);
$('peOk2').onclick = function () {
var l = $$('input[type=checkbox]', m).filter(function (x) { return x.checked; }).map(function (x) { var e = mias.filter(function (k) { return k.id === x.value; })[0]; return { id: e.id, nombre: e.nombre, color: e.color, de: P.datos.yo }; }).concat(ajenas);
m.remove(); cambiar({ etiquetas: l }); if (MOD) pintarModal();
};
$('peEd').onclick = function () { m.remove(); editarEtiquetas(function () { elegirEtiquetas(tarjeta(t.id)); }); };
}

function elegirPortada(t) {
var imgs = t.adjuntos.filter(function (a) { return /^image\//.test(a.tipo); });
var m = modal('Portada', '<h4 style="margin:0 0 8px">Color</h4><div class="pd-sw">' + COLORES.map(function (c) { return '<button type="button" data-c="' + c + '" class="' + (t.portada === c ? 'on' : '') + '" style="background:' + c + ';width:46px;height:32px" aria-label="Color"></button>'; }).join('') + '</div>' +
(imgs.length ? '<h4 style="margin:14px 0 8px">Foto adjunta</h4><div class="pd-cols">' + imgs.map(function (a) { return '<button class="sec" data-a="' + esc(a.id) + '">' + IC.imagen + esc(a.nombre).slice(0, 26) + '</button>'; }).join('') + '</div>' : '<p class="gris">Para usar una foto, adjúntela a la tarjeta.</p>') +
'<div class="acciones der">' + (t.portada ? '<button class="sec" id="ppQ">Quitar portada</button>' : '') + '</div>', 440);
var poner2 = function (v) { m.remove(); cambiar({ portada: v }); pintarModal(); };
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
m.remove(); cambiar({ idOds: od, idCliente: cli ? (cc ? cc.id : t.idCliente) : '' }); if (MOD) pintarModal();
};
}

function moverA(t) {
var m = modal('Mover', '<div class="pd-side">' + COLS.map(function (c) { return '<button class="' + (c[0] === t.col ? '' : 'sec') + '" data-c="' + esc(c[0]) + '">' + IC.mover + esc(c[1]) + (c[0] === t.col ? ' (aquí)' : '') + '</button>'; }).join('') +
'<div class="t">Posición</div><button class="sec" data-p="arriba">Arriba de la columna</button><button class="sec" data-p="abajo">Al final de la columna</button></div>', 360);
var mover = function (col, arriba) {
m.remove();
var primera = arriba ? visibles().filter(function (x) { return x.col === col && x.id !== t.id; }).sort(function (a, b) { return a.orden - b.orden; })[0] : null;
t.col = col; t.orden = arriba ? -1 : 1e9; if ($('pdZona')) pintar();
moverServidor(t.id, col, primera ? primera.id : '', function (r) { if (r.repetida) aviso('Se repite: volvió a ' + nomCol(primeraCol()) + ' para el ' + fechaTxt(r.repetida).toLowerCase() + '.', 0, 'exito'); else aviso('Movida a ' + nomCol(col) + '.', 0, 'exito'); });
};
$$('[data-c]', m).forEach(function (b) { b.onclick = function () { mover(b.getAttribute('data-c'), false); }; });
$$('[data-p]', m).forEach(function (b) { b.onclick = function () { mover(t.col, b.getAttribute('data-p') === 'arriba'); }; });
}

function inicio() {
var viejo = $('pdIni'); if (viejo) viejo.remove();
if (P.datos) cuenta(P.datos);
api('adminPendientes').then(function (d) { if (!ocupadas() && !MOVIENDO) { P.datos = d; ponerColumnas(d.columnas); if (d.ver) { P.ver = d.ver; P.desde = d.desde; } } cuenta(d); }).catch(function () {});
}

window.MOD_pendientes = { vista: vista, inicio: inicio };
})();
