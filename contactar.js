(function () {
var C = { lista: null, tab: 'LISTA', todos: false };
var PASOS = { PRIMERO: ['Primer mensaje', '#0a6cff'], SEGUNDO: ['Segundo mensaje', '#f59e0b'], LLAMAR: ['Llamar', '#8b5cf6'], SACAR: ['10 días sin respuesta', '#e5484d'] };
var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

var st = document.createElement('style');
st.textContent =
'.ct-av{display:flex;align-items:center;gap:12px;margin:0 0 12px;flex-wrap:wrap}.ct-av b{font-size:15px}.ct-bar{flex:1;min-width:140px;height:10px;border-radius:99px;background:#e6edf5;overflow:hidden}' +
'.ct-bar i{display:block;height:100%;background:linear-gradient(90deg,#20d38a,#12b886);border-radius:99px}' +
'.ct-it{border:1px solid var(--borde,#e3e8ee);border-radius:14px;background:#fff;padding:12px 14px;margin-bottom:10px}' +
'.ct-top{display:flex;gap:10px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap}.ct-top a.n{font-weight:800;color:inherit}' +
'.ct-paso{font-size:12px;font-weight:800;border-radius:99px;padding:2px 9px;color:#fff;white-space:nowrap}' +
'.ct-me{font-size:13px;color:var(--gris,#5f6b79);margin-top:2px}.ct-val{font-size:13px;font-weight:700;color:#0e7553}' +
'.ct-acc{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;align-items:center}.ct-acc .btn-wa,.ct-acc a.tel{font-size:13.5px}' +
'button.ct-r{padding:6px 11px;font-size:13px;font-weight:700;border-radius:10px;background:#fff;color:#1f2a37;border:1px solid #d6dde6;box-shadow:none}button.ct-r:hover{border-color:#0a6cff;color:#0a6cff;background:#fff}' +
'button.ct-r.ok{border-color:#12b886;color:#0e7553}button.ct-r.no{color:#c4343a}' +
'a.tel{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:10px;background:#0a6cff;color:#fff;font-weight:700;text-decoration:none}a.tel svg{width:15px;height:15px}' +
'.ct-emb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:6px}@media(max-width:640px){.ct-emb{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
'.ct-sol{border-left:3px solid #0a6cff}.ct-cot{border-left:3px solid #8b5cf6}.ct-sec{display:flex;align-items:center;gap:8px;margin:4px 0 10px;flex-wrap:wrap}.ct-sec h3{margin:0;font-size:15px;font-weight:900}.ct-sec button{margin-left:auto}' +
'.ct-msg{font-size:13px;background:#f6f9fc;border:1px solid #e3eaf3;border-radius:10px;padding:8px 10px;margin-top:8px;white-space:pre-wrap}' +
'.ct-hist{font-size:13px;color:var(--gris,#5f6b79);margin:2px 0 14px}@media(max-width:640px){.ct-top>div:last-child{text-align:left!important}}';
document.head.appendChild(st);

function nombreMes(k) { var p = String(k).split('-'); return MESES[Number(p[1]) - 1] + (p[0] !== hoyISO().slice(0, 4) ? ' ' + p[0] : ''); }

function vista(c) {
C.c = c;
c.innerHTML = cargando('Calculando…');
embudo();
var pintarYa = function (l) { C.lista = l; if (C.c === c && document.body.contains(c)) pintar(); };
leer('mercadeoContactar', [], pintarYa).catch(function (e) { errorEn(c, e); });
}

function embudo() {
api('mercadeoEmbudo').then(function (meses) {
var el = $('mRes'); if (!el) return;
var mesHoy = hoyISO().slice(0, 7), m = meses.filter(function (x) { return x.mes === mesHoy; })[0] || { contactados: 0, respondieron: 0, agendaron: 0, valor: 0, ordenes: 0 };
var pct = function (a, b) { return b ? Math.round(a * 100 / b) + ' %' : '—'; };
el.innerHTML = '<div class="res ct-emb">' +
'<div class="rk az"><span>Contactados en ' + esc(nombreMes(mesHoy)) + '</span><b>' + m.contactados + '</b><small>clientes distintos</small></div>' +
'<div class="rk" style="--c:#0a6cff"><span>Respondieron</span><b>' + m.respondieron + '</b><small>' + pct(m.respondieron, m.contactados) + ' de los contactados</small></div>' +
'<div class="rk" style="--c:#20d38a"><span>Agendaron</span><b>' + m.agendaron + '</b><small>' + pct(m.agendaron, m.contactados) + ' de los contactados</small></div>' +
'<div class="rk" style="--c:#f59e0b"><span>Facturado de Mercadeo</span><b>' + esc(pesos(m.valor)) + '</b><small>' + m.ordenes + ' órdenes con origen Mercadeo</small></div></div>' +
(meses.filter(function (x) { return x.mes !== mesHoy; }).length ? '<div class="ct-hist">' + meses.filter(function (x) { return x.mes !== mesHoy; }).map(function (x) {
return '<b>' + esc(nombreMes(x.mes)) + '</b>: ' + x.contactados + ' → ' + x.respondieron + ' → ' + x.agendaron + ' · ' + esc(pesos(x.valor));
}).join(' &nbsp;·&nbsp; ') + '</div>' : '');
}).catch(function () {});
}

function pintar() {
var l = C.lista, c = C.c; if (!l || !c) return;
var tb = document.querySelector('.tabs2 [data-t="HOY"]'); var cots = l.cotizaciones || [], sols = l.solicitudes || [];
if (tb) tb.innerHTML = 'Contactar hoy <i>' + (l.items.length + cots.length + sols.length) + '</i>';
var faltan = Math.max(0, l.cuota - l.hechosHoy), ver = C.todos ? l.items : l.items.slice(0, faltan);
var html = '<div class="ct-av"><b>Hoy: ' + Math.min(l.hechosHoy, l.cuota) + ' de ' + l.cuota + '</b><div class="ct-bar"><i style="width:' + Math.min(100, Math.round(l.hechosHoy * 100 / l.cuota)) + '%"></i></div>' +
'<span class="gris">' + (l.hechosHoy >= l.cuota ? 'Cuota del día cumplida ✓' : faltan + ' por contactar') + '</span></div>' +
tabsHtml([['LISTA', 'Para contactar', l.items.length], ['TEL', 'Completar teléfono', l.telefonos.length]], C.tab) + '<div id="ctL"></div>';
c.innerHTML = html;
$$('.tabs2 button', c).forEach(function (b) { b.onclick = function () { C.tab = b.getAttribute('data-t'); pintar(); }; });
var el = $('ctL');
if (C.tab === 'TEL') {
el.innerHTML = l.telefonos.length ? l.telefonos.map(function (x) {
return '<div class="ct-it"><div class="ct-top"><div><a class="n" href="#cliente/' + encodeURIComponent(x.idCliente) + '">' + esc(x.cliente) + '</a><div class="ct-me">' + esc(x.sede || '') + ' · ' + esc(x.motivoTel) + (x.telefono ? ': ' + esc(x.telefono) : '') + '</div></div>' +
(x.valor ? '<span class="ct-val">' + esc(pesos(x.valor)) + '</span>' : '') + '</div><div class="ct-acc"><a class="sec mini-b" href="#cliente/' + encodeURIComponent(x.idCliente) + '">Abrir ficha y poner el celular</a></div></div>';
}).join('') : '<div class="tarjeta"><p class="gris" style="margin:0">Todos los clientes de la lista tienen celular.</p></div>';
return;
}
var htmlSol = sols.length ? '<div class="ct-sec"><h3>Solicitudes de la página web</h3><span class="gris">' + sols.length + ' sin atender</span></div>' + sols.map(filaSol).join('') : '';
var htmlCot = (cots.length || sols.length) && !cots.length ? '<div class="ct-sec" style="margin-top:16px"><h3>Clientes para contactar</h3></div>' : cots.length ? '<div class="ct-sec"' + (sols.length ? ' style="margin-top:16px"' : '') + '><h3>Seguimiento de cotizaciones</h3><span class="gris">' + cots.length + ' para hoy</span>' +
(puede('prospectosTodos') ? '<button class="sec mini-b" id="ctTextos">Editar mensajes</button>' : '') + '</div>' + cots.map(filaCot).join('') +
'<div class="ct-sec" style="margin-top:16px"><h3>Clientes para contactar</h3></div>' : '';
if (!l.items.length) { el.innerHTML = htmlSol + htmlCot + '<div class="tarjeta"><p class="gris" style="margin:0">No hay clientes por contactar hoy.</p></div>'; eventosCot(el); return; }
el.innerHTML = htmlSol + htmlCot + ver.map(fila).join('') + (!C.todos && l.items.length > ver.length ? '<div class="acciones"><button class="sec" id="ctMas">' + (ver.length ? 'Ver ' + (l.items.length - ver.length) + ' más (fuera de la cuota)' : 'Cuota cumplida. Ver la lista de todas formas (' + l.items.length + ')') + '</button></div>' : '');
if ($('ctMas')) $('ctMas').onclick = function () { C.todos = true; pintar(); };
eventosCot(el);
$$('[data-wa]', el).forEach(function (a) { a.addEventListener('click', function () { anotar(a.getAttribute('data-wa'), 'ENVIADO', a); }); });
$$('[data-r]', el).forEach(function (b) {
b.onclick = function () {
var clave = b.getAttribute('data-k'), r = b.getAttribute('data-r');
if (r === 'MAS_ADELANTE') return masAdelante(clave);
if (r === 'AGENDO') return confirmar('¿Crear la orden de mantenimiento por confirmar para este cliente?', 'Crear orden').then(function (si) { if (si) anotar(clave, r, b); });
if (r === 'NO_INTERESA' || r === 'NO_RESPONDIO') return confirmar('Sale de la lista por 6 meses. ¿Seguro?', 'Sacar de la lista', true).then(function (si) { if (si) anotar(clave, r, b); });
anotar(clave, r, b);
};
});
}

function filaCot(x) {
var b = function (r, t, cls) { return '<button class="ct-r ' + (cls || '') + '" data-sc="' + esc(x.id) + '" data-a="' + r + '">' + t + '</button>'; };
var acc = x.paso === 2
? (x.telefono ? '<a class="tel" href="tel:' + esc(telLimpio(x.telefono)) + '">' + ICON.tel + ' Llamar ' + esc(x.telefono) + '</a>' : '') + b('HECHO', 'Llamé', 'ok') + b('NO_CONTESTO', 'No contestó')
: (x.cel ? enlaceWhatsapp(x.cel, x.texto, ICON.wa + (x.paso === 3 ? ' Último mensaje' : ' Enviar recordatorio'), ' class="btn-wa" data-scw="' + esc(x.id) + '"') : '<span class="gris">Sin celular: anote el número en el prospecto.</span>') + b('HECHO', 'Ya lo envié');
acc += b('RESPONDIO', 'Respondió', 'ok') + b('PERDIDO', 'Cerrar: sin respuesta', 'no');
var cuando = x.atraso > 0 ? 'atrasado ' + x.atraso + (x.atraso === 1 ? ' día' : ' días') : 'toca hoy';
return '<div class="ct-it ct-cot"><div class="ct-top"><div><a class="n" href="#prospectos">' + esc(x.nombre) + '</a>' +
'<div class="ct-me">Cotización ' + esc(x.cotizacion) + (x.contacto ? ' · ' + esc(x.contacto) : '') + ' · enviada hace ' + x.dias + ' días · ' + cuando + '</div></div>' +
'<div style="text-align:right"><span class="ct-paso" style="background:#8b5cf6">Seguimiento · paso ' + x.paso + ' de 3</span>' + (x.total ? '<div class="ct-val">' + esc(pesos(x.total)) + '</div>' : '') + '</div></div>' +
'<div class="ct-msg">' + (x.paso === 2 ? '<b>Guía de la llamada:</b> ' : '') + esc(x.texto) + '</div><div class="ct-acc">' + acc + '</div></div>';
}

function filaSol(x) {
var b = function (r, t, cls) { return '<button class="ct-r ' + (cls || '') + '" data-so="' + esc(x.id) + '" data-a="' + r + '">' + t + '</button>'; };
var cuando = x.dias > 0 ? 'hace ' + x.dias + (x.dias === 1 ? ' día' : ' días') : 'hoy';
return '<div class="ct-it ct-sol"><div class="ct-top"><div><b class="n">' + esc(x.nombre) + '</b>' +
'<div class="ct-me">' + esc([x.empresa ? x.contacto : '', x.ciudad].filter(Boolean).join(' · ')) + ' · llegó ' + cuando + '</div></div>' +
'<div style="text-align:right"><span class="ct-paso" style="background:#0a6cff">' + esc(x.necesidad) + '</span>' + (x.equipos ? '<div class="ct-me">' + x.equipos + ' equipos</div>' : '') + '</div></div>' +
(x.mensaje ? '<div class="ct-msg"><b>El cliente escribió:</b> ' + esc(x.mensaje) + '</div>' : '') +
'<div class="ct-acc">' + enlaceWhatsapp(x.cel, x.texto, ICON.wa + ' Escribir por WhatsApp', ' class="btn-wa" data-sow="' + esc(x.id) + '"') +
'<a class="tel" href="tel:' + esc(x.cel) + '">' + ICON.tel + ' Llamar ' + esc(x.cel) + '</a>' + b('CONTACTADO', 'Ya lo contacté', 'ok') + b('DESCARTAR', 'Descartar', 'no') + '</div></div>';
}

function atenderSol(id, accion, el) {
if (el && el.tagName === 'BUTTON') el.disabled = true;
return api('mercadeoSolicitudWeb', id, accion).then(function (r) {
C.lista = r; guardarVista('mercadeoContactar', [], r); pintar();
aviso(accion === 'CONTACTADO' ? 'Solicitud atendida. El prospecto pasó a Contactado.' : 'Solicitud descartada.', 0, 'exito');
}).catch(function (e) { if (el && el.tagName === 'BUTTON') el.disabled = false; aviso(e.message, 0, 'error'); });
}

function eventosCot(el) {
$$('[data-sow]', el).forEach(function (a) { a.addEventListener('click', function () { atenderSol(a.getAttribute('data-sow'), 'CONTACTADO', a); }); });
$$('[data-so]', el).forEach(function (b) {
b.onclick = function () {
var id = b.getAttribute('data-so'), a = b.getAttribute('data-a');
if (a === 'DESCARTAR') return confirmar('La solicitud se descarta y el prospecto pasa a Perdido. ¿Seguro?', 'Descartar', true).then(function (si) { if (si) atenderSol(id, a, b); });
atenderSol(id, a, b);
};
});
if ($('ctTextos')) $('ctTextos').onclick = editarTextos;
$$('[data-scw]', el).forEach(function (a) { a.addEventListener('click', function () { seguimiento(a.getAttribute('data-scw'), 'HECHO', a); }); });
$$('[data-sc]', el).forEach(function (b) {
b.onclick = function () {
var id = b.getAttribute('data-sc'), a = b.getAttribute('data-a');
if (a === 'PERDIDO') return confirmar('El prospecto pasa a Perdido con el motivo "Sin respuesta". ¿Seguro?', 'Cerrar seguimiento', true).then(function (si) { if (si) seguimiento(id, a, b); });
seguimiento(id, a, b);
};
});
}

function seguimiento(id, accion, el) {
if (el && el.tagName === 'BUTTON') el.disabled = true;
return api('mercadeoSeguimientoCot', id, accion).then(function (r) {
C.lista = r; guardarVista('mercadeoContactar', [], r); pintar();
aviso({ HECHO: 'Anotado. El siguiente paso aparece aquí el día que toque.', NO_CONTESTO: 'Anotado como llamada sin contestar.', RESPONDIO: 'El prospecto pasó a Negociación.', PERDIDO: 'El prospecto pasó a Perdido: sin respuesta.' }[accion], 0, 'exito');
}).catch(function (e) { if (el && el.tagName === 'BUTTON') el.disabled = false; aviso(e.message, 0, 'error'); });
}

function editarTextos() {
api('mercadeoTextosSegCot').then(function (r) {
var campo = function (k, t) { return '<label>' + t + '<textarea id="sct' + k + '" rows="4">' + esc(r.textos[k]) + '</textarea></label>'; };
var m = modal('Mensajes del seguimiento de cotizaciones', '<p class="gris" style="margin-top:0">Puede usar {contacto}, {cotizacion} y {nombre}: la app los cambia por los datos del prospecto.</p>' +
campo('p1', 'Paso 1 · día 3 · recordatorio por WhatsApp') + campo('p2', 'Paso 2 · día 7 · guía de la llamada') + campo('p3', 'Paso 3 · día 15 · último mensaje') +
'<div class="acciones der"><button class="sec" id="sctDef">Volver a los de la app</button><button id="sctOk">Guardar</button></div>', 620);
$('sctDef').onclick = function () { ['p1', 'p2', 'p3'].forEach(function (k) { $('sct' + k).value = r.defecto[k]; }); };
$('sctOk').onclick = function () {
var b = $('sctOk'); b.disabled = true;
api('mercadeoTextosSegCot', { p1: $('sctp1').value, p2: $('sctp2').value, p3: $('sctp3').value }).then(function () {
m.remove(); aviso('Mensajes guardados.', 0, 'exito');
api('mercadeoContactar').then(function (l) { C.lista = l; guardarVista('mercadeoContactar', [], l); pintar(); });
}).catch(function (e) { b.disabled = false; aviso(e.message, 0, 'error'); });
};
}).catch(function (e) { aviso(e.message, 0, 'error'); });
}

function fila(x) {
var p = PASOS[x.paso] || ['', '#5f6b79'];
var b = function (r, t, cls) { return '<button class="ct-r ' + (cls || '') + '" data-k="' + esc(x.clave) + '" data-r="' + r + '">' + t + '</button>'; };
var acc;
if (x.paso === 'LLAMAR') acc = (x.telefono ? '<a class="tel" href="tel:' + esc(telLimpio(x.telefono)) + '">' + ICON.tel + ' Llamar ' + esc(x.telefono) + '</a>' : '') +
b('AGENDO', 'Agendó', 'ok') + b('MAS_ADELANTE', 'Más adelante') + b('LLAMADA', 'No contestó') + b('NO_INTERESA', 'No le interesa', 'no') + b('NUMERO_ERRADO', 'Número equivocado');
else if (x.paso === 'SACAR') acc = b('NO_RESPONDIO', 'Sacar de la lista: no respondió', 'no') + b('AGENDO', 'Agendó', 'ok') + b('MAS_ADELANTE', 'Más adelante');
else acc = enlaceWhatsapp(x.cel, x.texto, ICON.wa + (x.paso === 'SEGUNDO' ? ' Segundo mensaje' : ' Escribir por WhatsApp'), ' class="btn-wa" data-wa="' + esc(x.clave) + '"') +
b('AGENDO', 'Agendó', 'ok') + b('MAS_ADELANTE', 'Más adelante') + b('NO_INTERESA', 'No le interesa', 'no') + b('NUMERO_ERRADO', 'Número equivocado');
return '<div class="ct-it" data-clave="' + esc(x.clave) + '"><div class="ct-top"><div><a class="n" href="#cliente/' + encodeURIComponent(x.idCliente) + '">' + esc(x.cliente) + '</a>' +
'<div class="ct-me">' + (x.tipo === 'FIJO' ? 'Cliente fijo' : 'Reactivación') + (x.sede ? ' · ' + esc(x.sede) : '') + ' · ' + esc(x.detalle) + '</div>' +
(x.ultimoContacto ? '<div class="ct-me">Último contacto: ' + esc(x.ultimoContacto) + (x.dias ? ' · ' + x.dias + ' días hábiles' : '') + '</div>' : '') + '</div>' +
'<div style="text-align:right"><span class="ct-paso" style="background:' + p[1] + '">' + p[0] + '</span>' + (x.valor ? '<div class="ct-val">' + esc(pesos(x.valor)) + ' · ' + x.servicios + ' servicios</div>' : '<div class="ct-me">Sin valor registrado</div>') + '</div></div>' +
'<div class="ct-acc">' + acc + '</div></div>';
}

function anotar(clave, resultado, el, extra) {
if (el && el.tagName === 'BUTTON') el.disabled = true;
var d = { clave: clave, resultado: resultado };
var x = (C.lista ? C.lista.items : []).filter(function (i) { return i.clave === clave; })[0], idCli = x && x.idCliente;
if (extra) for (var k in extra) d[k] = extra[k];
return api('mercadeoResultado', d).then(function (r) {
C.lista = r.lista; guardarVista('mercadeoContactar', [], r.lista); pintar(); embudo();
var t = { ENVIADO: 'Anotado. Si no responde en 3 días hábiles, vuelve a la lista con el segundo mensaje.', AGENDO: 'Orden ' + r.idOds + ' creada por confirmar.', MAS_ADELANTE: 'Vuelve a la lista en la fecha escogida.',
NO_INTERESA: 'Fuera de la lista por 6 meses.', NO_RESPONDIO: 'Fuera de la lista por 6 meses.', NUMERO_ERRADO: 'Pasó a Completar teléfono.', LLAMADA: 'Anotado. Si en 4 días hábiles no responde, la app propone sacarlo.' }[resultado];
aviso(t, 0, 'exito', resultado === 'AGENDO' ? function () { ir('orden/' + r.idOds); } : null);
if (resultado === 'NUMERO_ERRADO' && idCli) ir('cliente/' + encodeURIComponent(idCli));
}).catch(function (e) { if (el && el.tagName === 'BUTTON') el.disabled = false; aviso(e.message, 0, 'error'); });
}

function masAdelante(clave) {
var en = function (m) { var p = hoyISO().split('-').map(Number), d = new Date(p[0], p[1] - 1 + m, p[2]); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
var m = modal('¿Cuándo volver a contactarlo?', '<div class="acciones">' + [[1, 'En 1 mes'], [2, 'En 2 meses'], [3, 'En 3 meses'], [6, 'En 6 meses']].map(function (o) { return '<button class="sec" data-m="' + o[0] + '">' + o[1] + '</button>'; }).join('') +
'</div><label>U otra fecha<input type="date" id="ctVolver" min="' + en(0) + '"></label><div class="acciones der"><button id="ctOk">Guardar</button></div>', 440);
var ok = function (f) { if (!f) { aviso('Escoja la fecha.', 0, 'error'); return; } m.remove(); anotar(clave, 'MAS_ADELANTE', null, { volver: f }); };
$$('[data-m]', m).forEach(function (b) { b.onclick = function () { ok(en(Number(b.getAttribute('data-m')))); }; });
$('ctOk').onclick = function () { ok($('ctVolver').value); };
}

window.MOD_contactar = { vista: vista, editarTextos: editarTextos };
})();
