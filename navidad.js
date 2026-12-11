(function () {
if (!window.SES || document.getElementById('navidad')) return;
var C = { navy: '#0b1640', lima: '#c6ff3d', amar: '#ffd23f', crema: '#fff4df', rojo: '#e5383b', verde: '#0f7a4a', cian: '#22d3ee', rosa: '#ff7ad9' };
var clave = 'fa_navidad_2026_' + SES.usuario;
var nombre = primerNombre(SES.nombre || SES.usuario);

function copo(s, c, op) {
var g = [0, 60, 120].map(function (a) { return '<g transform="rotate(' + a + ')"><line y1="-10" y2="10"/><path d="M-3 -7 L0 -4 L3 -7 M-3 7 L0 4 L3 7"/></g>'; }).join('');
return '<svg width="' + s + '" height="' + s + '" viewBox="-12 -12 24 24" style="opacity:' + (op || 1) + '" aria-hidden="true"><g stroke="' + c + '" stroke-width="1.8" stroke-linecap="round" fill="none">' + g + '</g></svg>';
}
var arbol = '<svg width="150" height="190" viewBox="0 0 150 190" aria-hidden="true">' +
'<polygon points="75,8 82,24 99,24 85,34 90,50 75,40 60,50 65,34 51,24 68,24" fill="' + C.amar + '"/>' +
'<polygon points="75,40 120,95 30,95" fill="' + C.verde + '"/><polygon points="75,70 132,135 18,135" fill="' + C.verde + '"/><polygon points="75,105 145,172 5,172" fill="' + C.verde + '"/>' +
'<path d="M40 92 Q75 108 112 90" stroke="' + C.lima + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
'<path d="M30 132 Q75 150 122 128" stroke="' + C.lima + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
'<circle cx="60" cy="78" r="6" fill="' + C.amar + '"/><circle cx="95" cy="118" r="6" fill="' + C.cian + '"/><circle cx="50" cy="152" r="6" fill="' + C.rosa + '"/><circle cx="105" cy="158" r="6" fill="' + C.amar + '"/><circle cx="72" cy="122" r="5" fill="' + C.crema + '"/>' +
'<rect x="64" y="172" width="22" height="16" rx="3" fill="' + C.navy + '"/></svg>';
var regalo = '<svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><rect x="6" y="22" width="48" height="34" rx="5" fill="' + C.lima + '"/><rect x="2" y="14" width="56" height="12" rx="4" fill="' + C.lima + '"/><rect x="26" y="14" width="8" height="42" fill="' + C.navy + '"/><path d="M30 14 C18 0 8 12 30 14 C52 12 42 0 30 14Z" fill="none" stroke="' + C.navy + '" stroke-width="4"/></svg>';
function fondo(palabra, n, color, tam) {
var t = ''; for (var i = 0; i < n; i++) t += '<div class="nv-hueco" style="-webkit-text-stroke:2px ' + color + ';font-size:' + tam + 'px">' + palabra + '</div>';
return t;
}

var st = document.createElement('style');
st.textContent =
'#navidad{position:fixed;inset:0;z-index:9999;background:rgba(6,12,30,.72);display:flex;align-items:center;justify-content:center;font-family:Nunito,Inter,"Segoe UI",system-ui,sans-serif;animation:nvEntra .35s ease-out}' +
'@keyframes nvEntra{from{opacity:0}to{opacity:1}}' +
'.nv-c{box-sizing:border-box;width:min(100vw,400px);height:min(100%,720px);border-radius:28px;position:relative;overflow:hidden;padding:56px 26px calc(26px + env(safe-area-inset-bottom));display:flex;flex-direction:column;box-shadow:0 20px 44px rgba(0,0,0,.4);cursor:pointer;-webkit-user-select:none;user-select:none}' +
'@media (max-width:480px){.nv-c{border-radius:0;width:100%;height:100%;padding-top:calc(56px + env(safe-area-inset-top))}}' +
'.nv-c>*{position:relative;z-index:2}.nv-c .nv-deco{position:absolute;z-index:1;pointer-events:none}' +
'.nv-barras{position:absolute;top:calc(16px + env(safe-area-inset-top));left:16px;right:16px;display:flex;gap:4px;z-index:3}.nv-barras i{flex:1;height:4px;border-radius:4px;background:currentColor;opacity:.3}.nv-barras i.on{opacity:1}' +
'.nv-top{position:absolute;top:calc(30px + env(safe-area-inset-top));left:26px;right:26px;display:flex;justify-content:space-between;font-size:11px;font-weight:900;letter-spacing:.14em;z-index:3}' +
'.nv-hueco{color:transparent;font-weight:900;line-height:.9;letter-spacing:-.03em;white-space:nowrap}' +
'.nv-k{font-size:17px;font-weight:900}.nv-m{font-size:52px;font-weight:900;line-height:.95;letter-spacing:-.03em;margin-top:6px}' +
'.nv-hl{border-radius:12px;padding:0 8px;display:inline-block;transform:rotate(-2deg)}' +
'.nv-p{font-size:17px;line-height:1.38;font-weight:800;margin-top:12px}.nv-esp{flex:1}' +
'.nv-sello{position:absolute;z-index:4;width:112px;height:112px;border-radius:50%;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:14px;line-height:1.05;text-transform:uppercase;transform:rotate(12deg);box-shadow:0 6px 0 rgba(0,0,0,.18)}' +
'.nv-firma{font-weight:900;font-size:15px;letter-spacing:.12em}' +
'.nv-btn{display:block;width:100%;border:0;text-align:center;border-radius:99px;padding:15px;font:900 17px Nunito,Inter,system-ui,sans-serif;margin-top:14px;box-shadow:0 4px 0 rgba(0,0,0,.18);cursor:pointer}' +
'.nv-x{position:absolute;top:calc(44px + env(safe-area-inset-top));right:14px;z-index:5;width:34px;height:34px;border:0;border-radius:50%;background:rgba(0,0,0,.18);color:inherit;font-size:18px;line-height:34px;cursor:pointer}' +
'.nv-cae{position:absolute;top:-20px;z-index:1;pointer-events:none;animation:nvCae linear infinite}' +
'@keyframes nvCae{to{transform:translateY(780px) rotate(160deg)}}' +
'@media (prefers-reduced-motion:reduce){#navidad,.nv-cae{animation:none}.nv-cae{display:none}}';
document.head.appendChild(st);

function nieve(color) {
var t = '';
[[8, 0, 9], [30, 3, 12], [55, 1.5, 10], [78, 4.5, 13], [92, 2, 11]].forEach(function (x) {
t += '<div class="nv-cae" style="left:' + x[0] + '%;animation-duration:' + x[2] + 's;animation-delay:-' + x[1] * 2 + 's">' + copo(14, color, 0.55) + '</div>';
});
return t;
}

var tarjeta1 =
'<div class="nv-c" style="background:' + C.rojo + ';color:' + C.crema + '">' + nieve(C.crema) +
'<div class="nv-barras"><i class="on"></i><i></i></div><div class="nv-top"><span>✱ FAMILY AIR</span><span>NAVIDAD · 2026</span></div>' +
'<button class="nv-x" data-cerrar aria-label="Cerrar">✕</button>' +
'<div class="nv-deco" style="left:-20px;top:52%">' + fondo('NAVIDAD', 4, 'rgba(255,244,223,.22)', 96) + '</div>' +
'<div class="nv-deco" style="left:50%;margin-left:-75px;top:78px">' + arbol + '</div>' +
'<div class="nv-deco" style="left:30px;top:100px">' + copo(34, C.crema, 0.9) + '</div>' +
'<div class="nv-deco" style="right:34px;top:96px">' + copo(24, C.lima, 0.95) + '</div>' +
'<div class="nv-deco" style="right:22px;top:205px;transform:rotate(-10deg)">' + regalo + '</div>' +
'<div style="height:236px;flex:none"></div>' +
'<div class="nv-k" style="color:' + C.amar + '">Para ti, de parte de todos</div>' +
'<div class="nv-m">¡Feliz<br><span class="nv-hl" style="background:' + C.lima + ';color:' + C.navy + '">Navidad</span>,<br>' + esc(nombre) + '!</div>' +
'<div class="nv-esp"></div>' +
'<div class="nv-p">Gracias por el trabajo de este año: cada servicio, cada llamada y cada cobro hicieron crecer a Family Air.</div>' +
'<div class="nv-p" style="opacity:.85;margin-top:16px">Toque para seguir →</div></div>';

var tarjeta2 =
'<div class="nv-c" style="background:' + C.lima + ';color:' + C.navy + '">' +
'<div class="nv-barras"><i class="on"></i><i class="on"></i></div><div class="nv-top"><span>✱ FAMILY AIR</span><span>NAVIDAD · 2026</span></div>' +
'<div class="nv-deco" style="left:-16px;top:52%">' + fondo('2027', 3, 'rgba(11,22,64,.13)', 150) + '</div>' +
'<div class="nv-sello" style="right:22px;top:calc(66px + env(safe-area-inset-top));background:' + C.rojo + ';color:' + C.crema + '">Se viene<br>2027</div>' +
'<div class="nv-deco" style="right:190px;top:120px">' + copo(26, C.navy, 0.5) + '</div>' +
'<div style="height:104px;flex:none"></div>' +
'<div class="nv-k" style="color:' + C.rojo + '">Lo que viene</div>' +
'<div class="nv-m" style="font-size:56px">2027<br>viene<br><span class="nv-hl" style="background:' + C.rojo + ';color:' + C.crema + '">con toda</span></div>' +
'<div class="nv-p" style="margin-top:22px">Llegan <b style="color:' + C.rojo + '">los incentivos</b> y <b style="color:' + C.rojo + '">muchas cosas nuevas en la empresa</b> para todos.</div>' +
'<div class="nv-p">Seguimos trabajando en ello para empezar el año nuevo con toda.</div>' +
'<div class="nv-esp"></div>' +
'<div class="nv-firma">— FAMILY AIR</div>' +
'<button class="nv-btn" data-cerrar style="background:' + C.navy + ';color:' + C.lima + '">Gracias 🎄</button></div>';

var el = document.createElement('div');
el.id = 'navidad'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Feliz Navidad de Family Air');
var paso = 0;
function pintar() { el.innerHTML = paso === 0 ? tarjeta1 : tarjeta2; }
function cerrar() {
guardarLocal(clave, hoyISO());
el.style.transition = 'opacity .3s'; el.style.opacity = '0';
setTimeout(function () { el.remove(); st.remove(); }, 320);
document.removeEventListener('keydown', tecla);
}
function tecla(e) { if (e.key === 'Escape') cerrar(); else if (e.key === 'ArrowRight' && paso === 0) { paso = 1; pintar(); } else if (e.key === 'ArrowLeft' && paso === 1) { paso = 0; pintar(); } }
el.addEventListener('click', function (e) {
if (e.target.closest('[data-cerrar]')) { cerrar(); return; }
if (!e.target.closest('.nv-c')) return;
var r = e.target.closest('.nv-c').getBoundingClientRect();
if (paso === 1 && e.clientX - r.left < r.width * 0.3) { paso = 0; pintar(); return; }
if (paso === 0) { paso = 1; pintar(); }
});
document.addEventListener('keydown', tecla);
pintar();
document.body.appendChild(el);
})();
