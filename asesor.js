(function () {
var st = document.createElement('style');
st.textContent =
'.as-estado{font-size:14px;margin-bottom:8px}.as-ctx{margin:0 0 8px;font-size:14px}' +
'.as-chat{display:flex;flex-direction:column;gap:10px;max-height:58vh;overflow-y:auto;padding:4px 2px 8px}' +
'.as-msg{border-radius:16px;padding:12px 15px;max-width:82%;font-size:14px;line-height:1.5;overflow-wrap:anywhere}' +
'.as-msg p{margin:0 0 6px}.as-msg ul,.as-msg ol{margin:4px 0 8px 20px;padding:0}.as-msg li{margin:2px 0}.as-msg .as-tit{display:block;margin:8px 0 4px;font-size:14.5px}' +
'.as-msg code{background:rgba(0,0,0,.06);border-radius:4px;padding:0 4px}.as-msg pre{background:#0b1f3a;color:#e6f0ff;border-radius:10px;padding:10px 12px;overflow-x:auto;font-size:12.5px;margin:6px 0}' +
'.as-msg a{color:#0a5bd6;font-weight:700}.as-msg img{max-width:220px;max-height:220px;border-radius:8px;display:block;margin-bottom:6px}.as-msg small{display:block;margin-top:4px;font-size:12px}' +
'.as-tabla{overflow-x:auto;margin:6px 0 8px}.as-tabla table{border-collapse:collapse;font-size:13px;min-width:100%}.as-tabla th,.as-tabla td{border:1px solid #e3eaf3;padding:5px 8px;text-align:left;vertical-align:top}.as-tabla th{background:#f3f7fc;font-weight:800}' +
'.as-msg.yo{align-self:flex-end;background:linear-gradient(135deg,#1fb6ff,#0047e0);color:#fff;border-bottom-right-radius:4px}.as-msg.yo .gris{color:#dff3ff}' +
'.as-msg.asesor{align-self:flex-start;background:#fff;border:1px solid var(--borde);border-bottom-left-radius:4px}' +
'.as-msg.esperando .as-paso{color:#5f6b79;font-weight:700}.as-msg.esperando .as-paso:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#1fb6ff;margin-right:8px;animation:asLatido 1.2s ease-in-out infinite}' +
'.as-msg.as-aviso{background:none;border:0;box-shadow:none;padding:2px 0;font-size:13px;max-width:100%}' +
'.as-foto{display:flex;align-items:center;gap:10px;margin:6px 0;flex-wrap:wrap}' +
'.as-entrada{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.as-entrada textarea{flex:1 1 240px;width:auto;min-height:42px;resize:vertical}' +
'.as-botones{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}.as-botones button,.as-adj{height:42px}' +
'.as-opc{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin-top:8px;font-size:13px;font-weight:700;color:#3b4a5c}.as-opc label{display:inline-flex;align-items:center;gap:6px;margin:0;cursor:pointer}' +
'.sug{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.sug button{font-size:12.5px;font-weight:800;padding:6px 11px;border-radius:20px;background:#eef5ff;color:#0a5bd6;border:1px solid #d4e5fb;box-shadow:none;min-height:0}' +
'.as-grid{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:16px;align-items:start}.as-lado>.tarjeta{margin-bottom:16px}.as-principal{min-height:520px;display:flex;flex-direction:column;margin:0}' +
'.as-principal #asRaiz{flex:1;display:flex;flex-direction:column}.as-principal .as-chat{flex:1;min-height:240px}.as-principal .as-estado{display:none}' +
'.as-usd{font-size:24px;font-weight:900}.medidor{height:10px;border-radius:6px;background:#e7eef7;overflow:hidden;margin:8px 0 4px}.medidor div{height:100%;background:linear-gradient(90deg,#1fb6ff,#0047e0);border-radius:6px}' +
'#asGasto small{font-weight:700}.as-sabe{font-weight:600;font-size:13.5px}.as-links{display:flex;flex-wrap:wrap;gap:6px}' +
'.as-links .btn{font-size:12.5px;font-weight:800;padding:6px 11px;border-radius:20px;background:#eef5ff;color:#0a5bd6;border:1px solid #d4e5fb;box-shadow:none;text-decoration:none;display:inline-flex;align-items:center;gap:5px}' +
'@media (max-width:1000px){.as-grid{grid-template-columns:1fr}.as-principal{min-height:0}}' +
'.as-adj{cursor:pointer;display:inline-flex;align-items:center;border:1px solid #cfe0f5;color:#0a5bd6;background:#fff;border-radius:12px;padding:0 14px;font-weight:800;font-size:14px;margin:0}.as-adj:hover{background:var(--primario-claro)}' +
'.as-conv{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:var(--primario-claro);border-radius:12px;padding:10px 12px;margin:8px 0;font-weight:700;cursor:pointer}.as-conv button{margin-left:auto}' +
'.as-onda{width:14px;height:14px;border-radius:50%;background:#d50000;animation:asLatido 1.2s ease-in-out infinite}' +
'@keyframes asLatido{0%,100%{transform:scale(.7);opacity:.6}50%{transform:scale(1.15);opacity:1}}@media (prefers-reduced-motion:reduce){.as-onda,.as-msg.esperando .as-paso:before{animation:none}}' +
'.as-pie{display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px;margin-top:8px;padding-top:6px;border-top:1px solid #eef1f5}.as-pie .link{font-size:12.5px;display:inline-flex;align-items:center;gap:4px}.as-pie small{margin-left:auto}' +
'.as-pie [data-val]{display:inline-flex;gap:10px}.as-pie .hecho{color:#0e7553;font-weight:800;font-size:12.5px}.as-voz{margin-right:4px}.as-ico.activo{border-color:#d50000;color:#d50000}' +
'.as-convfila{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--borde,#e3e8ee);padding:10px 4px;cursor:pointer;font:inherit;color:inherit;box-shadow:none}' +
'.as-convfila:hover{background:rgba(22,119,214,.06)}.as-convfila b{font-size:13.5px;font-weight:700}#acBuscar{width:100%;margin-top:4px}' +
'.as-miniaturas{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 4px}.as-miniaturas img{width:64px;height:64px;object-fit:cover;border-radius:8px;border:1px solid var(--borde,#e3e8ee)}' +
'.as-pdf{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:10px;background:#fff1f0;color:#b42318;font-weight:800;font-size:12.5px;border:1px solid #fecdca}.as-msg.yo .as-pdf{background:rgba(255,255,255,.18);color:#fff;border-color:rgba(255,255,255,.35)}' +
'.as-mini{position:relative;display:inline-block}.as-mini button{position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:0;background:#c0392b;color:#fff;font-size:14px;line-height:22px;padding:0;cursor:pointer;min-height:0}' +
'.as-caso{border:1px solid var(--borde);border-radius:10px;padding:10px 12px;margin:8px 0}.as-caso small{display:block;margin:2px 0 6px}.as-caso textarea{width:100%}' +
'.as-nombre{font-size:14px;color:#0a5bd6;font-weight:900;margin-right:4px}.as-nombre+p{display:inline}.as-nombre+p+*{margin-top:6px}' +
'.as-dia{border:1px dashed #b9d4f5;border-radius:14px;padding:12px 14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:6px}.as-dia b{flex:1 1 180px}' +
'.as-kpi{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:6px 0 10px}.as-kpi div{background:#f3f7fc;border-radius:12px;padding:8px 10px}.as-kpi b{display:block;font-size:19px;font-weight:900}.as-kpi small{font-size:11.5px;color:#5f6b79;font-weight:700}' +
'.as-dias{display:flex;align-items:flex-end;gap:3px;height:60px;margin:4px 0}.as-dias i{flex:1;min-width:4px;background:linear-gradient(180deg,#1fb6ff,#0047e0);border-radius:3px 3px 0 0}' +
'.as-saldo{background:#fff8e1;border:1px solid #f3d27a;border-radius:10px;padding:8px 10px;font-size:13px;font-weight:700;margin:8px 0}' +
'.as-vz hr{border:0;border-top:1px solid #e9eff6;margin:14px 0 4px}.as-vz .fila{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:13.5px;margin:10px 0 4px}.as-vz .fila b{font:900 15px Nunito,sans-serif}.as-vz .fila b span{font:700 12px Nunito,sans-serif;color:#8592a3}' +
'.as-vz .bar{height:9px;border-radius:9px;background:#e9eff6;overflow:hidden}.as-vz .bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#1fb6ff,#0a6cff)}.as-vz .bar.am i{background:linear-gradient(90deg,#ffb547,#f08c2e)}' +
'.as-vz small{display:block;font-size:12px;color:#5f6b79;margin-top:4px}.as-vz .cab{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}.as-vz .cab>b{font:900 14.5px Nunito,sans-serif}' +
'.as-vz .est{display:inline-flex;align-items:center;gap:6px;font:800 12px Nunito,sans-serif;padding:4px 10px;border-radius:99px}.as-vz .ok{background:#e3f7ee;color:#0b7a50}.as-vz .wa{background:#fff1dc;color:#9a5b00}.as-vz .dot{width:7px;height:7px;border-radius:50%;background:currentColor}' +
'.as-vz .alerta{margin-top:12px;background:#fff8ec;border:1px solid #f6dcae;border-radius:12px;padding:10px 12px;font-size:13px;color:#7a4a00}.as-vznota{margin-top:14px;background:#eef5ff;border:1px solid #cfe0fb;border-radius:12px;padding:10px 12px;font-size:13px;color:#0a4fb8}' +
'.as-man{font-size:13px;margin:6px 0 0;padding-left:18px}.as-pron textarea{width:100%;font-family:ui-monospace,Menlo,monospace;font-size:13px}';
document.head.appendChild(st);

var SVG = {
copiar: '<svg class="i1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 3h9a2 2 0 0 1 2 2v12h-2V5H8zM5 7h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm0 2v10h9V9z"/></svg>',
bien: '<svg class="i1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21h3V9H2zm20-11a2 2 0 0 0-2-2h-6.3l1-4.6V3l-1-1L7 9v12h10a2 2 0 0 0 1.8-1.2l3-7.1c.1-.2.2-.5.2-.7z"/></svg>',
mal: '<svg class="i1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 3h-3v12h3zM2 14a2 2 0 0 0 2 2h6.3l-1 4.6V21l1 1L17 15V3H7a2 2 0 0 0-1.8 1.2l-3 7.1c-.1.2-.2.5-.2.7z"/></svg>',
pdf: '<svg class="i1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V9h5.5z"/></svg>'
};
var Q = function (raiz, sel) { return raiz.querySelector(sel); };
var falla = function (e) { aviso(e.message, 6000, 'error'); };
var hoyTxt = function () { return hoyISO(0); };
var clave = function (k) { return 'fa_airton_' + k + '_' + (SES && SES.usuario); };
var guardado = function (k, v) { try { if (v === undefined) return localStorage.getItem(clave(k)); localStorage.setItem(clave(k), v); } catch (e) { return null; } };

function enLinea(s) {
s = esc(s);
return s.replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<i>$2</i>')
.replace(/\[([^\]\n]{1,200})\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
.replace(/(^|[\s(])(https:\/\/[^\s<)]+[^\s<).,;:])/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
}
function celdas(l) { return l.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map(function (c) { return c.trim(); }); }
function md(t) {
var l = String(t || '').replace(/\r/g, '').split('\n'), out = [], i = 0;
while (i < l.length) {
var x = l[i];
if (/^\s*```/.test(x)) { var code = []; i++; while (i < l.length && !/^\s*```/.test(l[i])) code.push(l[i++]); i++; out.push('<pre>' + esc(code.join('\n')) + '</pre>'); continue; }
if (/^\s*\|.*\|\s*$/.test(x) && i + 1 < l.length && /^\s*\|?\s*:?-{2,}/.test(l[i + 1])) {
var cab = celdas(x), filas = []; i += 2;
while (i < l.length && /^\s*\|.*\|\s*$/.test(l[i])) filas.push(celdas(l[i++]));
out.push('<div class="as-tabla"><table><thead><tr>' + cab.map(function (c) { return '<th>' + enLinea(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
filas.map(function (f) { return '<tr>' + f.map(function (c) { return '<td>' + enLinea(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>');
continue;
}
var ul = /^\s*[-*•]\s+(.*)$/, ol = /^\s*\d+[.)]\s+(.*)$/;
if (ul.test(x) || ol.test(x)) {
var tipo = ul.test(x) ? 'ul' : 'ol', re = tipo === 'ul' ? ul : ol, it = [];
while (i < l.length && re.test(l[i])) it.push('<li>' + enLinea(re.exec(l[i++])[1]) + '</li>');
out.push('<' + tipo + '>' + it.join('') + '</' + tipo + '>'); continue;
}
var h = /^#{1,4}\s*(.+)$/.exec(x);
if (h) out.push('<b class="as-tit">' + enLinea(h[1]) + '</b>'); else if (x.trim()) out.push('<p>' + enLinea(x) + '</p>');
i++;
}
return out.join('');
}
function plano(t) { return String(t || '').replace(/```[\s\S]*?```/g, '').replace(/[#*`_>|]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\n+/g, '. ').replace(/\s+/g, ' ').replace(/\.\s*\./g, '.').trim(); }

var RECONOCER = window.SpeechRecognition || window.webkitSpeechRecognition || null;
var ES_IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
var GRABAR = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext));
var PUEDE_OIR = !!(RECONOCER || GRABAR);
var CTX = null, FUENTES = [], TURNO_VOZ = 0, VOZ_OK = true, VOLUMEN = 2.4, AL_SONAR = null;
function audioListo() {
try { if (!CTX) { var C = window.AudioContext || window.webkitAudioContext; if (C) CTX = new C(); } if (CTX && CTX.state === 'suspended') CTX.resume(); } catch (e) { CTX = null; }
}
function callar() {
TURNO_VOZ++;
FUENTES.forEach(function (f) { try { f.onended = null; f.stop(); } catch (e) {} });
FUENTES = [];
if (window.speechSynthesis) speechSynthesis.cancel();
}
function vozCelular(texto, fin) {
if (!window.speechSynthesis) { if (fin) fin(); return; }
var vs = speechSynthesis.getVoices() || [], v = vs.filter(function (x) { return /^es[-_](CO|MX|US|419)/i.test(x.lang); })[0] || vs.filter(function (x) { return /^es/i.test(x.lang); })[0];
var u = new SpeechSynthesisUtterance(plano(texto)); if (v) u.voice = v; u.lang = v ? v.lang : 'es-CO'; u.rate = 1.02;
u.onstart = function () { if (AL_SONAR) { AL_SONAR(); AL_SONAR = null; } };
u.onend = u.onerror = function () { if (fin) fin(); };
speechSynthesis.speak(u);
}
function decodificar(b64) {
return new Promise(function (ok, mal) {
var bin = atob(b64), buf = new Uint8Array(bin.length);
for (var i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
CTX.decodeAudioData(buf.buffer, ok, function () { mal(new Error('audio')); });
});
}
function bordes(a) {
var d = a.getChannelData(0), n = d.length, u = 0.012, x = 0, y = n - 1;
while (x < n && Math.abs(d[x]) < u) x++;
while (y > x && Math.abs(d[y]) < u) y--;
if (x >= y) return { ini: 0, dur: a.duration };
var ini = Math.max(0, x / a.sampleRate - 0.04), fin = Math.min(a.duration, y / a.sampleRate + 0.06);
return { ini: ini, dur: fin - ini };
}
function tocar(lista, bien, mal) {
lista = (Array.isArray(lista) ? lista : [lista]).filter(Boolean);
if (!CTX || !lista.length) { if (mal) mal(); return; }
Promise.all(lista.map(decodificar)).then(function (audios) {
if (CTX.state === 'suspended') CTX.resume();
var t = CTX.currentTime + 0.05, ultimo = null;
audios.forEach(function (a, k) {
var src = CTX.createBufferSource(), g = CTX.createGain(), comp = CTX.createDynamicsCompressor(), b = bordes(a);
src.buffer = a; g.gain.value = VOLUMEN; src.connect(g); g.connect(comp); comp.connect(CTX.destination);
src.start(t, b.ini, b.dur); t += b.dur + (k < audios.length - 1 ? 0.18 : 0);
FUENTES.push(src); ultimo = src;
});
if (AL_SONAR) { AL_SONAR(); AL_SONAR = null; }
if (ultimo) ultimo.onended = function () { FUENTES = []; if (bien) bien(); };
}).catch(function () { if (mal) mal(); });
}
function trozos(t) {
var f = plano(t).match(/[^.!?]+[.!?]*\s*/g) || [t], n = Math.min(3, f.length), tam = Math.ceil(f.length / n), out = [];
for (var i = 0; i < f.length; i += tam) out.push(f.slice(i, i + tam).join('').trim());
return out.filter(String);
}
function partir(t) { t = plano(t); var m = /^(.{20,160}?[.!?])\s+(.+)$/.exec(t); return m ? [m[1], m[2]] : [t]; }
function hablar(texto, fin, vozInicio) {
callar();
var turno = ++TURNO_VOZ, listo = false, acabar = function () { if (listo) return; listo = true; if (fin) fin(); };
var aCelular = function (t) { if (turno === TURNO_VOZ) vozCelular(t, acabar); };
if (!CTX || !VOZ_OK) return vozCelular(texto, acabar);
if (!vozInicio && MUL && MUL[texto]) return tocar(MUL[texto], acabar, function () { aCelular(texto); });
var sonar = function (l, siFalla) { if (turno === TURNO_VOZ) tocar(l, acabar, function () { aCelular(siFalla); }); };
var error = function (e, t) { if (/VOZ_NO_DISPONIBLE/.test(e.message)) VOZ_OK = false; aCelular(t); };
if (vozInicio && (vozInicio.audioResto || !vozInicio.resto)) return sonar([vozInicio.audio, vozInicio.audioResto], texto);
if (vozInicio) {
var resto = llamar('adminAsesorVoz', [trozos(vozInicio.resto)]); resto.catch(function () {});
return tocar(vozInicio.audio, function () {
if (turno !== TURNO_VOZ) return;
resto.then(function (r) { sonar(r.audios, vozInicio.resto); }).catch(function (e) { error(e, vozInicio.resto); });
}, function () { aCelular(texto); });
}
llamar('adminAsesorVoz', [partir(texto)]).then(function (r) { sonar(r.audios, texto); }).catch(function (e) { error(e, texto); });
}
var MULETILLAS = [[/orden|historial|agenda|cliente/i, 'Déjeme mirar la orden.'], [/manuales/i, 'Reviso el manual del fabricante.'], [/internet/i, 'Lo busco en internet, un momento.'],
[/tabla|carga t/i, 'Hago la cuenta.'], [/cifras|cartera|resumen/i, 'Reviso las cifras.'], [/casos/i, 'Miro si ya nos pasó antes.'], [/pregunta/i, 'Ya le digo.']];
var MUL = null, VOZ_CLAVE = '';
var SALUDO_FRASE = 'Hola. ¿En qué le ayudo?', SALUDO_RE = /^(hola|buenas|buenos d[ií]as|buenas tardes|buenas noches|buen d[ií]a|qu[eé] m[aá]s|hey)( airton)?[\s,.!¡¿?]*$/i;
function prepararMuletillas() {
if (MUL || !CTX || !VOZ_OK) return;
var clave = 'fa_airton_mul_v2_' + VOZ_CLAVE; // con otra voz (voz fija nueva) se vuelven a generar
try { MUL = JSON.parse(localStorage.getItem(clave) || 'null'); } catch (e) { MUL = null; }
if (MUL) return;
MUL = {};
var frases = MULETILLAS.map(function (m) { return m[1]; }).concat([SALUDO_FRASE]);
llamar('adminAsesorVoz', [frases]).then(function (r) {
frases.forEach(function (f, i) { if (r.audios[i]) MUL[f] = r.audios[i]; });
try { localStorage.setItem(clave, JSON.stringify(MUL)); } catch (e) {}
}).catch(function () { MUL = null; });
}
function muletilla(paso, dichas) {
if (!MUL || FUENTES.length) return;
var m = MULETILLAS.filter(function (x) { return x[0].test(paso); })[0];
if (!m || dichas[m[1]] || !MUL[m[1]] || Object.keys(dichas).length >= 2) return;
dichas[m[1]] = true; tocar(MUL[m[1]]);
}

var DICTADO = [[/\berre\s*cuatro\s*diez\s*a\b|\br\s*-?\s*410\s*a?\b/gi, 'R-410A'], [/\berre\s*treinta\s*y\s*dos\b|\br\s*-?\s*32\b/gi, 'R-32'], [/\berre\s*veintid[oó]s\b|\br\s*-?\s*22\b/gi, 'R-22'],
[/\bmini\s*e?split\b/gi, 'mini split'], [/\bcasete\b/gi, 'cassette'], [/\bpe\s*ese\s*i\b/gi, 'psi'], [/\bmidea\b/gi, 'Midea'], [/\bjaisens\b|\bhai\s*sense\b/gi, 'Hisense'],
[/\bo\s*de\s*ese\s*(\d+)/gi, 'ODS-$1'], [/\bsiigo\b|\bsigo\b(?= de| la factura)/gi, 'Siigo'], [/\baire?ton\b|\bayrton\b/gi, 'Airton']];
function corregir(t) { DICTADO.forEach(function (d) { t = t.replace(d[0], d[1]); }); return t; }
var OYENDO = null;
function detenerOido() { if (OYENDO) { try { OYENDO.parar(); } catch (e) {} } }
function escuchar(enVivo, fin) {
callar(); detenerOido();
if (RECONOCER) {
var rec = new RECONOCER(), final = '', prov = '', t = null, error = '';
rec.lang = 'es-CO'; rec.interimResults = true; rec.continuous = true; rec.maxAlternatives = 1;
OYENDO = { parar: function () { try { rec.stop(); } catch (e) {} }, abortar: function () { try { rec.abort(); } catch (e) {} } };
rec.onresult = function (ev) {
prov = '';
for (var i = ev.resultIndex; i < ev.results.length; i++) { if (ev.results[i].isFinal) final += ev.results[i][0].transcript + ' '; else prov += ev.results[i][0].transcript; }
enVivo(corregir((final + prov).trim()));
clearTimeout(t); t = setTimeout(function () { try { rec.stop(); } catch (e) {} }, 1400);
};
rec.onerror = function (ev) { error = ev.error; };
rec.onend = function () { clearTimeout(t); OYENDO = null; fin(corregir((final + prov).trim()), /not-allowed|service-not-allowed|audio-capture/.test(error) ? 'micro' : ''); };
try { rec.start(); } catch (e) { OYENDO = null; fin('', ''); }
return;
}
if (!GRABAR) return fin('', 'micro');
navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (flujo) {
audioListo();
var src = CTX.createMediaStreamSource(flujo), proc = CTX.createScriptProcessor(4096, 1, 1), muestras = [], habla = false, silencio = 0, total = 0, paso = CTX.sampleRate / 16000, listo = false;
var cerrar = function (enviar) {
if (listo) return; listo = true; OYENDO = null;
try { proc.disconnect(); src.disconnect(); } catch (e) {}
flujo.getTracks().forEach(function (x) { x.stop(); });
if (!enviar || !habla) return fin('', '');
var n = muestras.reduce(function (a, b) { return a + b.length; }, 0), pcm = new Int16Array(n), k = 0;
muestras.forEach(function (m) { pcm.set(m, k); k += m.length; });
var bytes = new Uint8Array(pcm.buffer), bin = '';
for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
enVivo('Pasando la voz a texto…');
api('adminAirtonTranscribir', btoa(bin)).then(function (r) { fin(corregir(String(r.texto || '').trim()), ''); }).catch(function (e) { falla(e); fin('', ''); });
};
OYENDO = { parar: function () { cerrar(true); }, abortar: function () { cerrar(false); } };
proc.onaudioprocess = function (ev) {
var d = ev.inputBuffer.getChannelData(0), seg = d.length / CTX.sampleRate, suma = 0, n = Math.floor(d.length / paso), out = new Int16Array(n);
for (var i = 0; i < d.length; i++) suma += d[i] * d[i];
for (var j = 0; j < n; j++) { var v = d[Math.floor(j * paso)]; out[j] = Math.max(-1, Math.min(1, v)) * 0x7fff; }
muestras.push(out); total += seg;
var rms = Math.sqrt(suma / d.length);
if (rms > 0.02) { habla = true; silencio = 0; enVivo('Escuchando…'); } else silencio += seg;
if ((habla && silencio >= 1.4) || total >= 55 || (!habla && total >= 8)) cerrar(true);
};
src.connect(proc); proc.connect(CTX.destination);
}).catch(function () { fin('', 'micro'); });
}
function vigilarEspera(alOir) {
if (!RECONOCER || ES_IOS) return function () {};
var rec = new RECONOCER(), vivo = true;
rec.lang = 'es-CO'; rec.interimResults = true; rec.continuous = true;
rec.onresult = function (ev) {
var t = ev.results[ev.results.length - 1][0].transcript.trim();
if (t.split(/\s+/).length <= 4 && /^(espera|espere|esp[eé]rate|detente|silencio|un momento|airton)\b/i.test(t)) { vivo = false; try { rec.abort(); } catch (e) {} alOir(); }
};
rec.onend = function () { if (vivo) try { rec.start(); } catch (e) {} };
try { rec.start(); } catch (e) {}
return function () { vivo = false; try { rec.abort(); } catch (e) {} };
}

function leerPdf(f) {
return new Promise(function (ok, mal) {
if (f.size > 10 * 1024 * 1024) return mal(new Error('El PDF ' + f.name + ' pesa más de 10 MB.'));
var r = new FileReader();
r.onload = function () { ok({ nombre: f.name.slice(0, 120), data: String(r.result).split(',')[1] || '' }); };
r.onerror = function () { mal(new Error('No se pudo leer ' + f.name + '.')); };
r.readAsDataURL(f);
});
}
function adjuntosHtml(fotos, pdfs) {
return (fotos.length ? '<div class="as-miniaturas">' + fotos.map(function (u, i) { return '<img src="' + u + '" alt="Foto ' + (i + 1) + '">'; }).join('') + '</div>' : '') +
(pdfs.length ? '<div class="as-miniaturas">' + pdfs.map(function (p) { return '<span class="as-pdf">' + SVG.pdf + esc(p.nombre) + '</span>'; }).join('') + '</div>' : '');
}

function guardarCaso(orden, titulo, texto) {
var m = modal('Guardar como caso resuelto', '<p class="gris" style="margin-top:0">Cuente qué pasó y cómo se resolvió. Samuel lo revisa y, si lo aprueba, Airton lo sabrá en todas las consultas.</p>' +
'<label for="acTitulo">Título</label><input id="acTitulo" maxlength="150" value="' + esc(titulo || '') + '" placeholder="Ej.: LG 12.000 R-410A se apaga a los 3 minutos: capacitor del compresor">' +
'<label for="acCaso">Qué pasó y cómo se resolvió</label><textarea id="acCaso" rows="7">' + esc(String(texto || '').slice(0, 2500)) + '</textarea>' +
'<div class="acciones der"><button id="acOk">Guardar caso</button></div>', 620);
Q(m, '#acOk').onclick = function () {
var t = Q(m, '#acTitulo').value.trim(); if (!t) return marcarError(Q(m, '#acTitulo'), 'Escriba un título.');
api('adminAirtonCaso', { titulo: t, caso: Q(m, '#acCaso').value, idOrden: orden ? orden.id : '' }).then(function () { m.remove(); aviso('Caso guardado. Samuel lo revisa para que Airton lo aprenda.', 5000, 'exito'); }).catch(falla);
};
}

function milesTxt(n) { return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
function usdTxt(n) { return 'US$ ' + Number(n || 0).toFixed(2).replace('.', ','); }
function tarjetaVoz(v) {
var gem = v.activa === 'GEMINI', pg = Math.min(100, v.gemini / v.tope * 100), pc = Math.min(100, v.chirp / v.topeChirp * 100);
var resp = Math.round(v.gemini / 400), alerta = '';
if (v.motivo === 'TOPE') alerta = '<div class="alerta"><b>Airton habla con Chirp hasta el 1 del mes siguiente.</b> Llegó al tope de la voz Gemini que usted puso. Para seguir con Gemini este mes, suba el tope.</div>';
else if (v.motivo === 'SALDO') alerta = '<div class="alerta"><b>La voz Gemini está sin saldo</b> en Google AI Studio. Airton usa Chirp y mañana vuelve a probar.</div>';
else if (v.motivo === 'PAUSA') alerta = '<small>La voz Gemini falló hace un momento: Airton usa Chirp unos minutos y vuelve a probar sola.</small>';
else if (v.motivo === 'SIN_LLAVE') alerta = '<small>Sin llave de Google AI Studio: en la hoja, menú Family Air → Voz de Airton (Gemini).</small>';
return '<div class="as-vz"><hr><div class="cab"><b>Voz de Airton</b>' + (gem ? '<span class="est ok"><span class="dot"></span>Gemini · Charon</span>' : '<span class="est wa"><span class="dot"></span>Chirp 3 HD' + (v.motivo === 'MODO' || v.motivo === 'SIN_LLAVE' ? '' : ' · respaldo') + '</span>') + '</div>' +
(v.hayLlave ? '<div class="fila"><span>Gemini este mes</span><b>' + milesTxt(v.gemini) + ' <span>de ' + milesTxt(v.tope) + ' caracteres</span></b></div><div class="bar' + (pg >= 100 ? ' am' : '') + '"><i style="width:' + pg + '%"></i></div>' +
'<small>≈ ' + milesTxt(resp) + ' respuestas habladas · gasto estimado ' + usdTxt(v.usdGemini) + (v.modo === 'CHIRP' ? ' · voz principal: Solo Chirp' : '') + '</small>' : '') +
'<div class="fila"><span>Chirp (gratis)</span><b>' + milesTxt(v.chirp) + ' <span>de ' + milesTxt(v.topeChirp) + '</span></b></div><div class="bar"><i style="width:' + pc + '%"></i></div>' + alerta + '</div>';
}
function configurarVoz(v, listo) {
var est = function (t) { var n = Number(String(t).replace(/\D/g, '')) || 0; return '≈ ' + milesTxt(n / 400) + ' respuestas habladas · ≈ ' + usdTxt(n * v.usdMChar / 1e6) + ' al mes'; };
var m = modal('Configurar la voz de Airton', '<p class="gris" style="margin-top:0">La voz Gemini (Charon con estilo) se cobra en Google AI Studio. La app la usa hasta el tope; después habla con Chirp 3 HD, que es gratis, hasta el día 1 del mes siguiente.</p>' +
'<label>Voz principal</label>' + opciones('vzModo', ['GEMINI', 'CHIRP'], v.modo, false, { GEMINI: 'Gemini · Charon', CHIRP: 'Solo Chirp (gratis)' }) +
'<label for="vzTope">Tope mensual de la voz Gemini (caracteres)</label><input id="vzTope" inputmode="numeric" value="' + milesTxt(v.tope) + '"><small class="gris" id="vzEst">' + est(v.tope) + '</small>' +
'<label>Avisarme al llegar al</label>' + opciones('vzPct', ['50', '80', '100'], String(v.avisoPct), false, { 50: '50 %', 80: '80 %', 100: '100 %' }) +
'<div class="as-vznota">El costo en dólares es un estimado con la tarifa publicada del modelo (US$ ' + v.usdMChar + ' por millón de caracteres). El cobro real lo ve en Google AI Studio. Ponga allá también un límite de gasto.</div>' +
'<div class="acciones der"><button class="sec" id="vzNo">Cancelar</button><button id="vzOk">Guardar</button></div>', 560);
activarOpciones(m);
var tope = Q(m, '#vzTope');
tope.oninput = function () { Q(m, '#vzEst').textContent = est(tope.value); };
tope.onblur = function () { var n = Number(tope.value.replace(/\D/g, '')); if (n) tope.value = milesTxt(n); };
Q(m, '#vzNo').onclick = function () { m.remove(); };
Q(m, '#vzOk').onclick = function () {
var n = Number(tope.value.replace(/\D/g, ''));
if (!(n >= 10000 && n <= 5000000)) return marcarError(tope, 'Escriba un tope entre 10.000 y 5.000.000 caracteres.');
var b = this; b.disabled = true;
api('adminConfigVozAirton', { modo: valorOpcion('vzModo', m), tope: n, avisoPct: Number(valorOpcion('vzPct', m)) }).then(function (r) { m.remove(); aviso('Voz de Airton guardada.', 3000, 'exito'); listo(r); }).catch(function (e) { b.disabled = false; falla(e); });
};
}

function chat(raiz, orden) {
var hist = [], fotos = [], pdfs = [], conversando = false, cerrado = false, silencios = 0, convId = '', medicion = null, pararVigia = function () {};
var MAX_FOTOS = 6, MAX_PDFS = 2, MAX_PREGUNTAS = 20, habla = guardado('habla') === '1';
raiz.innerHTML = '<div class="as-estado gris" id="asEstado">Cargando…</div>' +
(orden ? '<p class="gris as-ctx">Airton ya conoce los equipos, el tipo de servicio y la falla de <b>' + esc(orden.id) + '</b> (sin datos personales del cliente).</p>' : '') +
'<div class="as-chat" id="asChat"><div class="as-vacio"><i>' + ICON.asesor + '</i><b>Pregúntele a Airton</b><p class="gris">Fallas, códigos de error, presiones y sobrecalentamiento, carga térmica, manuales de fabricante, órdenes, agenda y cómo se hace algo en la app. Escriba, hable o adjunte fotos y PDF.</p>' +
(!orden && new Date().getHours() < 12 && guardado('dia') !== hoyTxt() ? '<div class="as-dia"><b>¿Le cuento cómo arranca el día?</b><button class="sec" id="asDia">Resumen del día</button></div>' : '') + '</div></div>' +
'<div class="as-foto" id="asFoto" style="display:none"></div>' +
'<div class="as-conv" id="asConv" style="display:none" title="Toque para interrumpir a Airton"><span class="as-onda"></span><span id="asConvTxt">Escuchando…</span><button class="sec" id="asConvFin">Terminar</button></div>' +
'<div class="sug">' + ['Presión de trabajo del R-410A en Medellín', 'Carga térmica de una oficina de 30 m²', 'Código E1 en Midea', 'Mis servicios de hoy'].map(function (t) { return '<button type="button" data-sug>' + t + '</button>'; }).join('') + '</div>' +
'<div class="as-entrada"><textarea id="asPregunta" rows="1" placeholder="Escriba su pregunta…" title="Enter envía; Mayús+Enter, nueva línea"></textarea>' +
'<div class="as-botones">' +
(PUEDE_OIR ? '<button class="sec as-ico" id="asDictar" title="Dictar la pregunta" aria-label="Dictar la pregunta">' + ico('mic') + '</button><button class="sec as-ico" id="asConversar" title="Conversar con Airton sin usar las manos" aria-label="Conversar con Airton">' + ico('audifonos') + '</button>' : '') +
'<label class="as-adj as-ico" title="Adjuntar fotos (hasta 6) o PDF (hasta 2, 10 MB)" aria-label="Adjuntar fotos o PDF">' + ico('camara') + '<input type="file" id="asArchivo" accept="image/*,application/pdf" multiple hidden></label><button id="asEnviar">Enviar</button></div></div>' +
'<div class="as-opc"><label><input type="checkbox" id="asFondo"> Pensar a fondo</label><label><input type="checkbox" id="asHabla"' + (habla ? ' checked' : '') + '> Airton habla</label>' +
'<button class="link" id="asNueva" style="display:none" title="Empezar de cero (la anterior queda guardada)">＋ Nueva conversación</button>' +
'<button class="link" id="asCaso" style="display:none" title="Guardar lo que se resolvió para que Airton lo sepa siempre">' + ico('pin') + ' Guardar caso</button></div>' +
(PUEDE_OIR ? '' : '<p class="gris" style="margin:6px 0 0;font-size:13px">Este navegador no permite usar el micrófono. Para hablar con Airton use Chrome o Safari.</p>');
var q = function (s) { return Q(raiz, s); };
$$('[data-sug]', raiz).forEach(function (b) { b.onclick = function () { q('#asPregunta').value = b.textContent; q('#asPregunta').focus(); }; });
q('#asHabla').onchange = function () { habla = this.checked; guardado('habla', habla ? '1' : '0'); if (habla) audioListo(); };

var pintarEstado = function (e) {
if (e.vozClave) VOZ_CLAVE = e.vozClave;
var g = document.getElementById('asGasto'), tope = e.quedanHoy == null ? 'sin tope diario' : 'quedan ' + e.quedanHoy + ' de ' + (e.topeDia || 20) + ' consultas hoy';
var saldo = e.saldo && e.saldo.aviso ? '<div class="as-saldo">Se han gastado USD ' + String(e.saldo.gastadoDesdeRecarga).replace('.', ',') + ' desde la última recarga: revise el saldo en console.anthropic.com.</div>' : '';
if (g) {
g.innerHTML = '<h2>Gasto del mes</h2>' + (!e.hayLlave ? '<p class="error">Falta la llave de Claude: en la hoja, menú Family Air → Llave de Claude (Airton).</p>' :
'<b class="as-usd">USD ' + Number(e.gastoMes).toFixed(2).replace('.', ',') + '</b> <span class="gris">de ' + e.tope + '</span><div class="medidor"><div style="width:' + Math.min(100, e.gastoMes / e.tope * 100) + '%"></div></div>' +
'<small class="gris">' + (e.quedanHoy == null ? 'Usted no tiene tope diario' : 'Quedan ' + e.quedanHoy + ' de ' + (e.topeDia || 20) + ' consultas hoy') + '</small>' + (e.aviso ? '<p class="error">Ya se usó más del 80 % del presupuesto del mes.</p>' : '') + saldo +
(e.admin ? '<div class="acciones"><button class="sec" id="asRecarga">Marcar recarga</button>' + (e.saldo && e.saldo.marcada ? '<small class="gris">Última: ' + esc(fechaAmable(e.saldo.marcada) || e.saldo.marcada) + '</small>' : '') + '</div>' : '')) +
(e.voz ? tarjetaVoz(e.voz) + '<div class="acciones"><button class="sec" id="asVozCfg">Configurar voz</button></div>' : '');
if ($('asVozCfg')) $('asVozCfg').onclick = function () { configurarVoz(e.voz, function (v) { e.voz = v; pintarEstado(e); }); };
if ($('asRecarga')) $('asRecarga').onclick = function () {
confirmar('¿Ya recargó créditos en Anthropic? El aviso de saldo vuelve a contar desde hoy.', 'Marcar recarga').then(function (si) { if (si) api('adminAirtonRecarga').then(function () { aviso('Recarga marcada.', 3000, 'exito'); api('adminAsesorEstado').then(pintarEstado); }).catch(falla); });
};
}
q('#asEstado').innerHTML = !e.hayLlave ? '<span class="error">Falta la llave de Claude: en la hoja, menú Family Air → Llave de Claude (Airton).</span>' :
'Este mes: <b>USD ' + Number(e.gastoMes).toFixed(2).replace('.', ',') + '</b> de ' + e.tope + ' · ' + tope + (e.aviso ? ' · <span class="error">ya se usó más del 80 % del presupuesto del mes</span>' : '');
q('#asEnviar').disabled = !e.hayLlave || e.quedanHoy === 0 || e.gastoMes + 0.15 > e.tope;
};
var pe = api('adminAsesorEstado');
if (!window.AS_ABIERTO) { window.AS_ABIERTO = true; if (!orden) pe = pantallaCarga(pe, ABRIENDO.adminAsesorEstado, 'Trayendo la información…', null, true); }
pe.then(pintarEstado).catch(function (e) { q('#asEstado').innerHTML = '<span class="error">' + esc(e.message) + '</span>'; });

var agregar = function (rol, html, clase) {
var v = q('.as-vacio'); if (v) v.remove();
var d = document.createElement('div'); d.className = 'as-msg ' + rol + (clase ? ' ' + clase : ''); d.innerHTML = html;
q('#asChat').appendChild(d); d.scrollIntoView({ block: 'nearest' }); return d;
};
var pintarRespuesta = function (el, r, pregunta) {
var texto = r.respuesta, oir = r.hablado || texto;
el.innerHTML = '<b class="as-nombre">Airton:</b>' + md(texto) + '<div class="as-pie">' +
'<button class="link" data-oir>' + ico('sonido') + ' Repetir</button><button class="link" data-callar>' + ico('detener') + ' Detener</button><button class="link" data-copiar>' + SVG.copiar + ' Copiar</button>' +
(r.idTurno !== undefined ? '<span data-val><button class="link" data-util>' + SVG.bien + ' Útil</button><button class="link" data-noutil>' + SVG.mal + ' No útil</button></span>' : '') +
(r.rapida ? '<small class="gris">Respuesta rápida' + (r.segundos ? ' · ' + String(r.segundos).replace('.', ',') + ' s' : '') + '</small>' :
r.costo != null ? '<small class="gris">' + (r.segundos ? String(r.segundos).replace('.', ',') + ' s · ' : '') + 'USD ' + String(r.costo).replace('.', ',') + '</small>' : '') + '</div>';
Q(el, '[data-oir]').onclick = function () { audioListo(); hablar(oir); };
Q(el, '[data-callar]').onclick = function () { callar(); };
Q(el, '[data-copiar]').onclick = function () {
(navigator.clipboard ? navigator.clipboard.writeText(texto) : Promise.reject()).then(function () { aviso('Respuesta copiada.', 2500, 'exito'); }, function () { aviso('No se pudo copiar: selecciónela y cópiela.', 4000, 'error'); });
};
var val = Q(el, '[data-val]');
if (!val) return;
Q(el, '[data-util]').onclick = function () { api('adminAirtonValorar', { util: true, idOrden: orden ? orden.id : '' }).then(function () { val.innerHTML = '<span class="hecho">Gracias</span>'; }).catch(falla); };
Q(el, '[data-noutil]').onclick = function () {
var m = modal('¿Qué estuvo mal?', '<p class="gris" style="margin-top:0">Queda para que Samuel corrija lo que sabe Airton.</p><textarea id="nuNota" rows="4" maxlength="1000" placeholder="Ej.: el capacitor de ese equipo es de 45 µF, no de 35"></textarea><div class="acciones der"><button id="nuOk">Enviar</button></div>', 520);
Q(m, '#nuOk').onclick = function () {
var n = Q(m, '#nuNota').value.trim(); if (n.length < 5) return marcarError(Q(m, '#nuNota'), 'Cuente en una línea qué estuvo mal.');
api('adminAirtonValorar', { util: false, nota: n, pregunta: pregunta, respuesta: texto, idOrden: orden ? orden.id : '' }).then(function () { m.remove(); val.innerHTML = '<span class="hecho">Anotado</span>'; }).catch(falla);
};
};
};
api('adminAirtonConversacion', { idOrden: orden ? orden.id : '' }).then(function (c) {
if (!c || !c.turnos || !c.turnos.length || hist.length || cerrado) return;
convId = c.id;
agregar('asesor', '<span class="gris">Conversación guardada del ' + esc(String(c.actualizada).slice(0, 10)) + '. Siga donde iba o toque ＋ Nueva conversación.</span>', 'as-aviso');
c.turnos.forEach(function (t) {
if (t.rol === 'yo') agregar('yo', md(t.texto)); else pintarRespuesta(agregar('asesor', ''), { respuesta: t.texto }, '');
hist.push({ rol: t.rol, texto: t.texto });
});
q('#asNueva').style.display = ''; q('#asCaso').style.display = '';
}).catch(function () {});
q('#asNueva').onclick = function () {
hist = []; convId = ''; callar();
q('#asChat').innerHTML = '<div class="as-vacio"><i>' + ICON.asesor + '</i><b>Conversación nueva</b><p class="gris">Pregúntele a Airton lo que necesite.</p></div>';
this.style.display = 'none'; q('#asCaso').style.display = 'none'; q('#asEnviar').disabled = false;
};
var pintarAdjuntos = function () {
var box = q('#asFoto');
if (!fotos.length && !pdfs.length) { box.style.display = 'none'; box.innerHTML = ''; return; }
box.style.display = '';
box.innerHTML = '<div class="as-miniaturas">' + fotos.map(function (u, i) { return '<span class="as-mini"><img src="' + u + '" alt="Foto ' + (i + 1) + '"><button type="button" data-qf="' + i + '" aria-label="Quitar la foto ' + (i + 1) + '">×</button></span>'; }).join('') +
pdfs.map(function (p, i) { return '<span class="as-mini"><span class="as-pdf">' + SVG.pdf + esc(p.nombre) + '</span><button type="button" data-qp="' + i + '" aria-label="Quitar ' + esc(p.nombre) + '">×</button></span>'; }).join('') +
'</div><span class="gris">Se envía con la próxima pregunta' + (conversando ? ' (dígala en voz alta)' : '') + '.</span>';
$$('[data-qf]', box).forEach(function (b) { b.onclick = function () { fotos.splice(+b.getAttribute('data-qf'), 1); pintarAdjuntos(); }; });
$$('[data-qp]', box).forEach(function (b) { b.onclick = function () { pdfs.splice(+b.getAttribute('data-qp'), 1); pintarAdjuntos(); }; });
};
q('#asArchivo').onchange = function () {
var lista = Array.prototype.slice.call(this.files || []); this.value = '';
var imgs = lista.filter(function (f) { return /^image\//.test(f.type); }), docs = lista.filter(function (f) { return f.type === 'application/pdf' || /\.pdf$/i.test(f.name); });
if (fotos.length + imgs.length > MAX_FOTOS) aviso('Máximo ' + MAX_FOTOS + ' fotos por pregunta.', 4000, 'error');
if (pdfs.length + docs.length > MAX_PDFS) aviso('Máximo ' + MAX_PDFS + ' PDF por pregunta.', 4000, 'error');
imgs = imgs.slice(0, Math.max(0, MAX_FOTOS - fotos.length)); docs = docs.slice(0, Math.max(0, MAX_PDFS - pdfs.length));
Promise.all(imgs.map(function (f) { return reducirImagen(f, 1568, 0.8).catch(function () { return null; }); })).then(function (us) {
fotos = fotos.concat(us.filter(Boolean)); if (us.some(function (u) { return !u; })) aviso('No se pudo leer una foto.', 4000, 'error');
return Promise.all(docs.map(function (f) { return leerPdf(f).catch(function (e) { falla(e); return null; }); }));
}).then(function (ps) { pdfs = pdfs.concat((ps || []).filter(Boolean)); pintarAdjuntos(); });
};
var historialEnvio = function () {
var h = hist.slice(-40), yo = 0;
for (var i = h.length - 1; i >= 0; i--) {
var x = { rol: h[i].rol, texto: h[i].texto };
if (h[i].rol === 'yo' && ++yo <= 2) { if (h[i].fotos) x.fotos = h[i].fotos; if (h[i].pdfs) x.pdfs = h[i].pdfs; }
h[i] = x;
}
return h;
};
var enviar = function (pregunta, voz, luego) {
if (!pregunta && !fotos.length && !pdfs.length) { if (!voz) marcarError(q('#asPregunta'), 'Escriba la pregunta.'); return; }
if (/^\s*recuerd[ae] que\b/i.test(pregunta) && !voz) { q('#asPregunta').value = ''; return guardarCaso(orden, '', pregunta.replace(/^\s*recuerd[ae] que\s*/i, '')); }
if (hist.filter(function (h) { return h.rol === 'yo'; }).length >= MAX_PREGUNTAS) {
agregar('asesor', '<span class="gris">Esta conversación ya tiene ' + MAX_PREGUNTAS + ' preguntas. Toque ＋ Nueva conversación para seguir (esta queda guardada).</span>', 'as-aviso');
q('#asNueva').style.display = ''; if (voz) terminar(); return;
}
var conFotos = fotos.slice(), conPdfs = pdfs.slice(), fondo = q('#asFondo').checked, hablar2 = !voz && habla;
agregar('yo', adjuntosHtml(conFotos, conPdfs) + (voz ? '<span class="as-voz">' + ico('mic') + '</span>' : '') + md(pregunta || (conPdfs.length ? '(PDF)' : conFotos.length > 1 ? '(' + conFotos.length + ' fotos)' : '(foto)')));
if (!conFotos.length && !conPdfs.length && SALUDO_RE.test(pregunta)) {
var rs = { respuesta: SALUDO_FRASE, hablado: SALUDO_FRASE, rapida: 'saludo', segundos: 0 };
pintarRespuesta(agregar('asesor', ''), rs, pregunta);
hist.push({ rol: 'yo', texto: pregunta }, { rol: 'asesor', texto: SALUDO_FRASE });
q('#asPregunta').value = '';
if (voz || hablar2) { audioListo(); prepararMuletillas(); hablar(SALUDO_FRASE, function () { if (luego) luego(); }); } else if (luego) luego();
return;
}
var espera = agregar('asesor', '<span class="as-paso">Airton está pensando…</span>', 'esperando');
q('#asPregunta').value = ''; fotos = []; pdfs = []; pintarAdjuntos();
q('#asEnviar').disabled = true;
if (conversando) q('#asConvTxt').textContent = 'Airton está pensando…';
var id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), vivo = true, ultimo = '', dichas = {}, t0 = Date.now();
if (voz || hablar2) { audioListo(); prepararMuletillas(); }
var seguir = function () {
if (!vivo) return;
api('adminAirtonPaso', id).then(function (p) {
if (!vivo || !p || !p.t || p.t === ultimo) return;
ultimo = p.t; Q(espera, '.as-paso').textContent = p.t;
if (conversando) q('#asConvTxt').textContent = p.t;
if (voz) muletilla(p.t, dichas);
}).catch(function () {}).then(function () { if (vivo) setTimeout(seguir, 700); });
};
setTimeout(seguir, 700);
api('adminAsesor', { pregunta: pregunta, idOrden: orden ? orden.id : '', historial: historialEnvio(), fotos: conFotos, pdfs: conPdfs, voz: !!voz, hablar: hablar2, profundo: fondo,
conversacionId: convId, idPeticion: id, medicionAnterior: medicion }).then(function (r) {
vivo = false; medicion = null;
if (cerrado) return;
espera.classList.remove('esperando');
pintarRespuesta(espera, r, pregunta);
if (r.conversacionId) convId = r.conversacionId;
hist.push({ rol: 'yo', texto: pregunta || '(adjunto)', fotos: conFotos.length ? conFotos : undefined, pdfs: conPdfs.length ? conPdfs : undefined }, { rol: 'asesor', texto: r.respuesta });
q('#asNueva').style.display = ''; q('#asCaso').style.display = '';
pintarEstado({ hayLlave: true, gastoMes: r.gastoMes, tope: r.tope, quedanHoy: r.quedanHoy, topeDia: r.topeDia, aviso: r.aviso, saldo: r.saldo, admin: tieneRol('ADMIN') });
if (voz || (hablar2 && r.hablado)) {
AL_SONAR = function () { medicion = { idTurno: r.idTurno, primeraVoz: Math.round((Date.now() - t0) / 100) / 10 }; };
if (conversando) { q('#asConvTxt').textContent = 'Airton está hablando… (toque aquí o diga "espera" para interrumpir)'; pararVigia = vigilarEspera(interrumpir); }
hablar(r.hablado || r.respuesta, function () { pararVigia(); if (luego) luego(); }, r.vozInicio);
} else if (luego) luego();
}).catch(function (e) {
vivo = false;
espera.classList.remove('esperando'); espera.innerHTML = '<span class="error">' + esc(e.message) + '</span>';
if (!voz) { q('#asPregunta').value = pregunta; fotos = conFotos; pdfs = conPdfs; pintarAdjuntos(); }
q('#asEnviar').disabled = false;
if (voz) { hablar(e.message); terminar(); }
});
};
q('#asEnviar').onclick = function () { enviar(q('#asPregunta').value.trim(), false); };
q('#asPregunta').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); q('#asEnviar').click(); } });
q('#asCaso').onclick = function () {
var preguntas = hist.filter(function (h) { return h.rol === 'yo'; }).map(function (h) { return h.texto; }).join(' / ');
var ultima = (hist.filter(function (h) { return h.rol === 'asesor'; }).pop() || {}).texto || '';
guardarCaso(orden, '', 'Equipo y falla: ' + preguntas + '\n\nSolución: ' + plano(ultima));
};
if (q('#asDia')) q('#asDia').onclick = function () { guardado('dia', hoyTxt()); enviar('Dame el resumen del día', false); };

if (!PUEDE_OIR) return;
q('#asDictar').onclick = function () {
var b = this; if (OYENDO) { OYENDO.parar(); return; }
audioListo(); b.classList.add('activo'); b.innerHTML = ico('detener');
escuchar(function (t) { if (!/^(Escuchando|Pasando)/.test(t)) q('#asPregunta').value = t; },
function (t, err) { b.classList.remove('activo'); b.innerHTML = ico('mic'); if (err) aviso('Permita el micrófono para hablar con Airton.', 6000, 'error'); if (t) q('#asPregunta').value = t; q('#asPregunta').focus(); });
};
var terminar = function () {
conversando = false; pararVigia(); if (OYENDO) OYENDO.abortar();
callar(); q('#asConv').style.display = 'none'; q('#asConversar').style.display = '';
};
var interrumpir = function () { if (!conversando) return; pararVigia(); callar(); turno(); };
var turno = function () {
if (!conversando || cerrado) return;
q('#asConvTxt').textContent = 'Escuchando… hable cuando quiera';
escuchar(function (t) { q('#asConvTxt').textContent = t || 'Escuchando…'; }, function (texto, err) {
if (!conversando || cerrado) return;
if (err) { aviso('Permita el micrófono para hablar con Airton.', 6000, 'error'); return terminar(); }
if (!texto && !fotos.length && !pdfs.length) { if (++silencios >= 3) { hablar('No le escuché. Toque Conversar cuando me necesite.'); return terminar(); } return turno(); }
silencios = 0;
if (/^(gracias|listo|chao|adi[oó]s)[\s,.!]*(airton)?[.!]?$/i.test(texto) || /\b(terminar|fin de la) conversaci[oó]n\b/i.test(texto)) { hablar('Con gusto. Aquí estoy cuando me necesite.'); return terminar(); }
if (/^\s*recuerd[ae] que\b/i.test(texto)) { hablar('Listo, revise el caso y guárdelo.'); terminar(); return guardarCaso(orden, '', texto.replace(/^\s*recuerd[ae] que\s*/i, '')); }
enviar(texto, true, turno);
});
};
q('#asConversar').onclick = function () {
audioListo(); prepararMuletillas();
conversando = true; silencios = 0; q('#asConv').style.display = ''; q('#asConversar').style.display = 'none';
if (!hist.length) { q('#asConvTxt').textContent = 'Airton saluda…'; hablar('Hola, soy Airton. Cuénteme qué necesita.', turno); } else turno();
};
q('#asConv').onclick = function (e) { if (e.target.closest('#asConvFin')) return; if (FUENTES.length || (window.speechSynthesis && speechSynthesis.speaking)) interrumpir(); };
q('#asConvFin').onclick = function (e) { e.stopPropagation(); terminar(); };
var vigilar = setInterval(function () { if (!document.body.contains(raiz)) { cerrado = true; terminar(); clearInterval(vigilar); } }, 1000);
}

function vista(cont) {
var tit = document.querySelector('#vista .titulo-pag h1');
if (tit && PUEDE_OIR && !$('asHablar')) tit.insertAdjacentHTML('afterend', '<button class="sec" id="asHablar">' + ico('mic') + ' Hablar</button>');
var admin = tieneRol('ADMIN');
cont.innerHTML = '<div class="as-grid"><div class="tarjeta as-principal"><h2><span class="ic">' + ICON.asesor + '</span>Conversación<em class="h2-der gris">sin datos personales del cliente</em></h2><div id="asRaiz"></div></div><div class="as-lado">' +
'<div class="tarjeta" id="asGasto"><h2>Gasto del mes</h2><p class="gris">Cargando…</p></div>' +
(admin ? '<div class="tarjeta" id="asTablero"><h2>Cómo va Airton</h2><p class="gris">Cargando…</p></div><div class="tarjeta" id="asSaber"><h2>Lo que sabe Airton</h2><p class="gris">Cargando…</p></div>' +
'<div class="tarjeta" id="asConvs"><h2>Conversaciones recientes</h2><input id="acBuscar" type="search" placeholder="Buscar por persona, orden o tema"><div id="acLista"><p class="gris">Cargando…</p></div></div>' : '') + '</div></div>';
chat($('asRaiz'), null);
if ($('asHablar')) $('asHablar').onclick = function () { var b = $('asConversar'); if (b && b.style.display !== 'none') b.click(); };
if (!admin) return;
tablero(); saber(); conversaciones('');
var tb; $('acBuscar').oninput = function () { var v = this.value; clearTimeout(tb); tb = setTimeout(function () { conversaciones(v); }, 350); };
}
function tablero() {
var box = $('asTablero'); if (!box) return;
api('adminAirtonTablero').then(function (t) {
var max = Math.max.apply(null, t.gastoDias.map(function (d) { return d.usd; }).concat([0.01]));
box.innerHTML = '<h2>Cómo va Airton · ' + esc(t.mes) + '</h2><div class="as-kpi"><div><b>' + t.respuestas + '</b><small>respuestas</small></div><div><b>' + (t.tiempoPromedio == null ? '—' : String(t.tiempoPromedio).replace('.', ',') + ' s') + '</b><small>tiempo promedio</small></div>' +
'<div><b>' + (t.pctUtil == null ? '—' : t.pctUtil + ' %') + '</b><small>útiles (' + t.valoradas + ' valoradas)</small></div></div>' +
(t.gastoDias.length ? '<small class="gris">Gasto por día (USD)</small><div class="as-dias">' + t.gastoDias.map(function (d) { return '<i style="height:' + Math.max(4, d.usd / max * 100) + '%" title="Día ' + esc(d.dia) + ': USD ' + String(d.usd).replace('.', ',') + '"></i>'; }).join('') + '</div>' : '') +
'<small class="gris">Voz: ' + (t.vozModelo ? 'Gemini (' + esc(t.vozModelo) + ')' : 'Chirp 3 HD Charon') + '</small>';
}).catch(function (e) { box.innerHTML = '<h2>Cómo va Airton</h2><p class="error">' + esc(e.message) + '</p>'; });
}
function conversaciones(buscar) {
var box = $('acLista'); if (!box) return;
api('adminAirtonConversaciones', { buscar: buscar }).then(function (l) {
if (!$('acLista')) return;
box.innerHTML = l.length ? l.map(function (c) {
return '<button class="as-convfila" data-id="' + esc(c.id) + '"><b>' + esc(fechaAmable(c.actualizada) || c.actualizada) + ' · ' + esc(c.resumen || c.nombre) + '</b><small class="gris">' + esc(c.nombre) + (c.orden ? ' · ' + esc(c.orden) : '') + ' · ' + c.turnos + (c.turnos === 1 ? ' pregunta' : ' preguntas') + '</small></button>';
}).join('') + '<p class="gris as-nota">Lo que se habló de una orden o sede, Airton lo recuerda cuando alguien vuelve a preguntar por ella.</p>' : '<p class="gris">' + (buscar ? 'Nada con esa búsqueda.' : 'Todavía no hay conversaciones guardadas.') + '</p>';
$$('.as-convfila', box).forEach(function (b) {
b.onclick = function () {
api('adminAirtonVerConversacion', b.getAttribute('data-id')).then(function (c) {
modal('Conversación de ' + c.nombre + (c.orden ? ' · ' + c.orden : ''), (c.resumen ? '<p class="gris" style="margin-top:0"><b>Resumen:</b> ' + esc(c.resumen) + '</p>' : '') +
'<div class="as-chat">' + c.turnos.map(function (t) { return '<div class="as-msg ' + (t.rol === 'yo' ? 'yo' : 'asesor') + '">' + (t.rol === 'yo' ? '' : '<b class="as-nombre">Airton:</b>') + md(t.texto) + '<small class="gris" style="display:block">' + esc(t.fecha || '') + '</small></div>'; }).join('') + '</div>', 760);
}).catch(falla);
};
});
}).catch(function (e) { box.innerHTML = '<p class="error">' + esc(e.message) + '</p>'; });
}
function saber() {
var box = $('asSaber'); if (!box) return;
Promise.all([api('adminAirtonSaber'), api('adminAirtonTablero').catch(function () { return { manuales: [] }; })]).then(function (x) {
var r = x[0], man = x[1].manuales || [], hab = r.habilidades || [];
box.innerHTML = '<h2>Lo que sabe Airton</h2><p class="gris as-sabe">Manual de Family Air, quién es quién, tarifas, el historial de cada sede, los casos que resolvieron los técnicos' + (hab.length ? ' y ' + hab.length + ' habilidades' : '') + '.</p>' +
'<div class="as-links"><a class="btn sec" href="' + esc(r.manualUrl) + '" target="_blank" rel="noopener">' + ico('libro') + ' Manual</a>' + hab.map(function (h) { return '<a class="btn sec" href="' + esc(h.url) + '" target="_blank" rel="noopener">' + ico('idea') + ' ' + esc(h.titulo) + '</a>'; }).join('') + '</div>' +
'<p class="gris as-nota">Lo que escriba en el manual o en una habilidad cuenta desde los siguientes 10 minutos, o de una vez con Actualizar.</p>' +
'<div class="acciones"><button class="sec" id="asActualizar">' + ico('actualizar') + ' Actualizar lo que sabe</button><button class="sec" id="asPron">Pronunciación</button></div>' +
'<h3>Manuales de fabricantes (' + man.length + ')</h3>' + (man.length ? '<ul class="as-man">' + man.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '') +
'<p class="gris as-nota">Suba los PDF a la carpeta "Manuales Airton" en FAMILY AIR ODS: se leen solos cada 15 minutos.</p>' +
'<h3>Casos por aprobar (' + r.pendientes.length + ')</h3>' + (r.pendientes.length ? r.pendientes.map(function (c) {
return '<div class="as-caso" data-fila="' + c.fila + '"><b>' + esc(c.titulo) + '</b><small class="gris">' + esc(c.fecha + ' · ' + (c.nombre || c.usuario) + (c.orden ? ' · ' + c.orden : '')) + '</small>' +
'<textarea rows="5" aria-label="Texto del caso">' + esc(c.caso) + '</textarea><div class="acciones der"><button class="link link-peligro" data-no>Descartar</button><button data-si>Aprobar y enseñar a Airton</button></div></div>';
}).join('') : '<p class="gris">No hay casos pendientes.</p>');
$('asActualizar').onclick = function () {
var b = this; b.disabled = true;
pantallaCarga(api('adminAirtonActualizarSaber'), 'Lo que sabe Airton', 'Actualizando el manual y los casos…', null).then(function (s) { b.disabled = false; aviso('Airton actualizado: ' + s.caracteres.toLocaleString('es-CO') + ' caracteres y ' + s.manuales + ' manuales.', 4000, 'exito'); }).catch(function (e) { b.disabled = false; falla(e); });
};
$('asPron').onclick = pronunciacion;
$$('.as-caso', box).forEach(function (el) {
var fila = el.getAttribute('data-fila');
var decidir = function (si) { api('adminAirtonCasoDecidir', fila, si, Q(el, 'textarea').value).then(function () { aviso(si ? 'Caso agregado al manual de Airton.' : 'Caso descartado.', 3500, 'exito'); saber(); }).catch(falla); };
Q(el, '[data-si]').onclick = function () { decidir(true); };
Q(el, '[data-no]').onclick = function () { decidir(false); };
});
}).catch(function (e) { box.innerHTML = '<h2>Lo que sabe Airton</h2><p class="error">' + esc(e.message) + '</p>'; });
}
function pronunciacion() {
api('adminAirtonPronuncia', null).then(function (p) {
var m = modal('Cómo pronuncia Airton', '<div class="as-pron"><p class="gris" style="margin-top:0">Una palabra por línea: <b>palabra = cómo se dice</b>. Las de siempre (' + p.base.length + ', como R-410A, psi y BTU) ya están.</p>' +
'<textarea id="prLista" rows="10" placeholder="Hisense = jaisens">' + esc(p.propias.map(function (x) { return x[0] + ' = ' + x[1]; }).join('\n')) + '</textarea>' +
'<div class="acciones der"><button class="sec" id="prProbar">' + ico('sonido') + ' Probar</button><button id="prOk">Guardar</button></div></div>', 560);
var lista = function () { return Q(m, '#prLista').value.split('\n').map(function (l) { var x = l.split('='); return [String(x[0] || '').trim(), x.slice(1).join('=').trim()]; }).filter(function (x) { return x[0] && x[1]; }); };
Q(m, '#prProbar').onclick = function () { audioListo(); var l = lista(); hablar(l.length ? l.map(function (x) { return x[1]; }).join('. ') : 'Escriba una palabra primero.'); };
Q(m, '#prOk').onclick = function () { api('adminAirtonPronuncia', lista()).then(function (r) { m.remove(); aviso(r.propias.length + ' palabras guardadas.', 3000, 'exito'); }).catch(falla); };
}).catch(falla);
}
function abrir(d) {
var m = modal('Airton · Ingeniero de climatización · ' + d.id, '<div id="asRaizM"></div>', 760);
chat(Q(m, '#asRaizM'), d);
}
window.MOD_asesor = { vista: vista, modal: abrir };
})();
