(function () {
var FB = 'https://www.gstatic.com/firebasejs/10.12.2/';
var A = window.AVISOS = {};
var esIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
var instalada = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
var soporta = 'PushManager' in window && 'Notification' in window && 'serviceWorker' in navigator;
var CONF = null;

var st = document.createElement('style');
st.textContent = '.av-tipo{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--borde,#e3e8ee);cursor:pointer}' +
'.av-tipo input{margin-top:3px;width:18px;height:18px;flex:none}.av-tipo small{display:block;color:var(--gris,#5f6b79);font-size:13px}' +
'.av-estado{padding:12px 14px;border-radius:12px;background:#eef5ff;margin-bottom:12px}.av-estado.on{background:#e7f6ef}' +
'.av-h{margin:18px 0 4px;font-size:15px}';
document.head.appendChild(st);

function clave() { return 'fa_push_' + SES.usuario; }
function local() { return leerLocal(clave()); }
function nombreDispositivo() {
var u = navigator.userAgent;
var equipo = /iPhone/.test(u) ? 'iPhone' : esIOS ? 'iPad' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : 'Computador';
var nav = /Edg\//.test(u) ? 'Edge' : /Chrome\//.test(u) ? 'Chrome' : /Firefox\//.test(u) ? 'Firefox' : /Safari\//.test(u) ? 'Safari' : 'navegador';
return equipo + ' · ' + (instalada ? 'app instalada' : nav);
}
function bloqueado() {
return esIOS ? 'Para permitirlos: Ajustes del iPhone → Notificaciones → Family Air → Permitir notificaciones.'
: instalada ? 'Para permitirlos: mantenga presionado el ícono de Family Air → Información de la app → Notificaciones → Permitir.'
: 'Para permitirlos: toque el candado junto a la dirección de la página → Permisos → Notificaciones → Permitir.';
}
function config(nueva) {
if (CONF && !nueva) return Promise.resolve(CONF);
return api('avisosConfig').then(function (c) { CONF = c; return c; });
}
function ficha(c) {
return Promise.all([import(FB + 'firebase-app.js'), import(FB + 'firebase-messaging.js')]).then(function (m) {
var app = m[0].getApps().length ? m[0].getApp() : m[0].initializeApp(c.web);
return navigator.serviceWorker.ready.then(function (reg) {
return m[1].getToken(m[1].getMessaging(app), { vapidKey: c.vapid, serviceWorkerRegistration: reg });
});
}).then(function (t) { if (!t) throw new Error('El navegador no entregó la ficha de avisos. Intente de nuevo.'); return t; });
}
function registrar(c) {
return ficha(c).then(function (t) {
return api('avisosRegistrar', t, nombreDispositivo()).then(function () { guardarLocal(clave(), { t: t, f: Date.now() }); return t; });
});
}
function activar() {
var p = Notification.permission === 'granted' ? 'granted' : Notification.requestPermission();
return Promise.resolve(p).then(function (r) {
if (r !== 'granted') throw new Error(r === 'denied' ? 'Los avisos quedaron bloqueados. ' + bloqueado() : 'No se dio el permiso de avisos.');
return config();
}).then(function (c) {
if (!c.listo) throw new Error('Los avisos todavía no están configurados.');
return registrar(c);
});
}

A.ventana = function () {
var m = modal('Avisos en este dispositivo', '<div data-av-cuerpo>' + cargando('Cargando…') + '</div>', 480);
config(true).then(function (c) { pintar(m, c); })
.catch(function (e) { var x = m.querySelector('[data-av-cuerpo]'); if (x) x.innerHTML = '<p class="error">' + esc(e.message) + '</p>'; });
};

function pintar(m, c) {
var cuerpo = m.querySelector('[data-av-cuerpo]');
if (!cuerpo) return;
var l = local(), activo = !!(l && l.t) && soporta && Notification.permission === 'granted';
var h = '';
if (!c.listo) h = '<p>Los avisos todavía no están configurados. El administrador los activa desde la hoja (Family Air → Avisos al celular).</p>';
else if (esIOS && !instalada) h = '<div class="av-estado">En iPhone los avisos solo llegan a la app instalada. En Safari toque <b>Compartir → Agregar a inicio</b>, abra Family Air desde ese ícono, ingrese y vuelva aquí. Necesita iOS 16.4 o más nuevo.</div>';
else if (!soporta) h = '<div class="av-estado">Este navegador no recibe avisos. Use Chrome en Android o en el computador, o la app instalada en iPhone.</div>';
else if (Notification.permission === 'denied') h = '<div class="av-estado"><b>Los avisos están bloqueados en este dispositivo.</b><br>' + esc(bloqueado()) + '</div>';
else {
h = '<div class="av-estado' + (activo ? ' on' : '') + '">' + (activo ? '<b>Activos en este dispositivo.</b> Le llegan aunque la app esté cerrada.' : 'Desactivados en este dispositivo.') + '</div>' +
'<div class="acciones">' + (activo ? '<button class="sec" data-av="probar">Enviar aviso de prueba</button><button class="sec" data-av="apagar">Desactivar aquí</button>' : '<button data-av="prender">Activar avisos</button>') + '</div>';
}
if (c.tipos.length) {
h += '<h3 class="av-h">Qué avisos recibe</h3>' + c.tipos.map(function (t) {
return '<label class="av-tipo"><input type="checkbox" data-av-tipo="' + esc(t.clave) + '"' + (t.on ? ' checked' : '') + '><span><b>' + esc(t.titulo) + '</b><small>' + esc(t.desc) + '</small></span></label>';
}).join('') + '<p class="gris">Lo que escoja aplica a todos sus dispositivos' + (c.dispositivos.length ? ' (tiene ' + c.dispositivos.length + ' con avisos activos)' : '') + '.</p>';
}
cuerpo.innerHTML = h;
var b = function (k) { return cuerpo.querySelector('[data-av="' + k + '"]'); };
var repintar = function () { config(true).then(function (c2) { pintar(m, c2); }).catch(function () {}); };
if (b('prender')) b('prender').onclick = function () {
var btn = this; btn.disabled = true;
activar().then(function () { aviso('Avisos activados en este dispositivo.', 4000, 'exito'); repintar(); })
.catch(function (e) { btn.disabled = false; aviso(e.message, 8000, 'error'); repintar(); });
};
if (b('probar')) b('probar').onclick = function () {
api('avisosProbar').then(function () { aviso('Aviso enviado: debe llegar en unos segundos.', 4000, 'exito'); })
.catch(function (e) { aviso(e.message, 7000, 'error'); });
};
if (b('apagar')) b('apagar').onclick = function () {
api('avisosQuitar', l.t).then(function () { borrarLocal(clave()); aviso('Este dispositivo ya no recibe avisos.', 4000); repintar(); })
.catch(function (e) { aviso(e.message, 6000, 'error'); });
};
Array.prototype.forEach.call(cuerpo.querySelectorAll('[data-av-tipo]'), function (x) {
x.onchange = function () {
var p = {}; p[x.getAttribute('data-av-tipo')] = x.checked;
api('avisosPreferencias', p).catch(function (e) { x.checked = !x.checked; aviso(e.message, 6000, 'error'); });
};
});
}

A.alEntrar = function () {
if (!SES || !soporta) return;
var l = local(), semana = 7 * 864e5;
if (l && l.t && Notification.permission === 'granted') {
if (Date.now() - (l.f || 0) > semana) {
config().then(function (c) {
if (c.listo) return registrar(c).then(function (t) { if (t !== l.t) api('avisosQuitar', l.t).catch(function () {}); });
}).catch(function () {});
}
return;
}
if (l && l.t) { borrarLocal(clave()); api('avisosQuitar', l.t).catch(function () {}); }
if (Notification.permission === 'denied') return;
var k = 'fa_push_no_' + SES.usuario, no = leerLocal(k);
if (no && Date.now() - no < semana) return;
config().then(function (c) {
if (!c.listo) return;
guardarLocal(k, Date.now());
aviso('Active los avisos en este dispositivo: le llegan aunque la app esté cerrada. Toque aquí.', 12000, '', function () { A.ventana(); });
}).catch(function () {});
};
})();
