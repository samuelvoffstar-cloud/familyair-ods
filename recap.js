(function () {
var C = { navy: '#0b1640', azul: '#0a6cff', cian: '#22d3ee', lima: '#c6ff3d', coral: '#ff5a5f', crema: '#fff4df', morado: '#7c3aed', rosa: '#ff7ad9', amar: '#ffd23f' };
var PAL = [[C.navy, '#fff', C.lima], [C.azul, '#fff', C.amar], [C.morado, '#fff', C.rosa], [C.coral, '#fff', C.lima], [C.cian, C.navy, C.navy], [C.lima, C.navy, C.navy]];
var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
var R = { lista: null, vistas: {}, tec: false };

var CSS =
'.rc *{box-sizing:border-box}.rc-c{width:360px;height:640px;position:relative;overflow:hidden;padding:56px 26px 26px;display:flex;flex-direction:column;font-family:Nunito,system-ui,sans-serif;text-align:left}' +
'.rc-c>*{position:relative;z-index:2}.rc-c .deco{position:absolute;z-index:1;pointer-events:none}' +
'.rc-c .k{font-size:16px;font-weight:900;margin-top:22px}.rc-c .n{font-size:110px;font-weight:900;line-height:.85;letter-spacing:-.04em}' +
'.rc-c .m{font-size:58px;font-weight:900;line-height:.95;letter-spacing:-.03em}.rc-c .l{font-size:24px;font-weight:900;line-height:1.1}' +
'.rc-c .p{font-size:16px;line-height:1.35;font-weight:700;margin:0}.rc-c .esp{flex:1}' +
'.rc-c .sticker{position:absolute;z-index:4;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:13px;line-height:1.05;text-transform:uppercase}' +
'.rc-c.rc-apr .m{font-size:40px!important}.rc-c.rc-apr p.p{font-size:15px!important;margin-top:10px!important}.rc-c.rc-apr .tag{padding:5px 11px;font-size:13px}.rc-c.rc-apr2{padding-top:50px}.rc-c.rc-apr2 .m{font-size:36px!important}.rc-c.rc-apr2 p.p{font-size:14px!important}.rc-c.rc-apr2 .acc{margin-top:8px}' +
'.rc-c .tag{display:inline-block;padding:7px 13px;border-radius:99px;font-weight:900;font-size:14px;margin:6px 6px 0 0;box-shadow:0 3px 0 rgba(0,0,0,.15)}' +
'.rc-c .rank{display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:2px dashed rgba(11,22,64,.2)}.rc-c .rank b{font-size:30px;font-weight:900;width:46px}' +
'.rc-c .rank span{font-size:16px;font-weight:800;line-height:1.15;flex:1}.rc-c .rank em{font-style:normal;font-weight:900;font-size:15px}' +
'.rc-c .dia{flex:1;text-align:center;border-radius:18px;padding:10px 4px;font-weight:900;font-size:13px}' +
'.rc-c .top{position:absolute;top:30px;left:26px;right:26px;display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;z-index:3}' +
'.rc-c .logo{display:inline-flex;align-items:center;gap:6px}' +
'.rc-c .rc-bar{position:absolute;top:16px;left:16px;right:16px;display:flex;gap:4px;z-index:3}.rc-c .rc-bar i{flex:1;height:4px;border-radius:4px;overflow:hidden;position:relative}' +
'.rc-c .rc-bar i:before{content:"";position:absolute;inset:0;background:currentColor;opacity:.3}.rc-c .rc-bar i.on:before{opacity:1}' +
'.rc-c .rc-bar b{position:absolute;inset:0;width:0;background:currentColor;animation:rcBar 11s linear forwards}.rc-c .rc-bar b.lleno{animation:none;width:100%}' +
'.rc-pausa .rc-c .rc-bar b{animation-play-state:paused!important}' +
'@keyframes rcBar{to{width:100%}}' +
'.rc-c .acc{display:flex;gap:8px;margin-top:10px}.rc-c .acc button{flex:1;border:0;border-radius:99px;padding:12px 6px;font:900 14px Nunito,system-ui,sans-serif;box-shadow:0 4px 0 rgba(0,0,0,.2);cursor:pointer}' +
'.rc-c .btn{display:block;width:100%;border:0;text-align:center;border-radius:99px;padding:14px;font:900 16px Nunito,system-ui,sans-serif;margin-top:10px;cursor:pointer}' +
'.rc-ov{position:fixed;inset:0;z-index:9000;background:#05091c;display:flex;align-items:center;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none}' +
'.rc-st{width:360px;height:640px;transform-origin:center;border-radius:22px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5)}' +
'.rc-x,.rc-mu{position:absolute;top:calc(env(safe-area-inset-top) + 40px);z-index:9001;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.28);color:#fff;font:900 18px system-ui;display:grid;place-items:center;cursor:pointer}' +
'.rc-mu[hidden]{display:none!important}.rc-x{right:12px}.rc-mu{right:58px}.rc-mu.off{text-decoration:line-through;opacity:.7}' +
'@media (max-width:700px){.rc-x,.rc-mu{top:calc(env(safe-area-inset-top) + 62px);width:34px;height:34px;font-size:15px}.rc-mu{right:52px}}' +
'.rc-in .n,.rc-in .m{animation:rcSube .5s cubic-bezier(.2,.9,.3,1.2) both}.rc-in .tag{animation:rcSube .45s .15s both}' +
'@keyframes rcSube{from{opacity:0;transform:translateY(18px)}}' +
'@media (prefers-reduced-motion:reduce){.rc-in .n,.rc-in .m,.rc-in .tag{animation:none}}' +
'@media (prefers-reduced-motion:reduce){.rc-c .rc-bar b:not(.lleno){animation-duration:var(--rcd,11s)!important;animation-iteration-count:1!important}}' +
'.rc-sec{display:grid;gap:14px}.rc-sec .tarjeta{margin:0}.rc-fila{display:flex;gap:10px 14px;align-items:center;flex-wrap:wrap}.rc-fila .tx{flex:1;min-width:200px}' +
'.rc-g{color:var(--gris);font-size:13px;font-weight:700}.rc-chip{display:inline-block;font-size:11px;letter-spacing:1.4px;font-weight:900;border-radius:8px;padding:3px 8px;line-height:1.4;text-transform:uppercase;background:#e3efff;color:var(--az-osc,#0a5bd6)}' +
'.rc-chip.amb{background:var(--ambar-claro);color:var(--ambar)}.rc-chip.lima{background:#c6ff3d;color:#0b1640}' +
'.rc-azul{position:relative;overflow:hidden;color:#fff;background:linear-gradient(135deg,#0a7dff 0%,#0057f0 55%,#0036c9 100%)}' +
'.rc-azul:after{content:"";position:absolute;inset:0;opacity:.18;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px);background-size:28px 28px}' +
'.rc-azul>*{position:relative;z-index:1}' +
'.rc-mini{width:58px;height:74px;border-radius:14px;flex:none;display:grid;place-items:center;font:900 18px Nunito,system-ui;text-transform:capitalize}' +
'.rc-meses{display:flex;gap:18px;flex-wrap:wrap;align-items:stretch}@media (max-width:600px){.rc-meses{justify-content:center}}.rc-mes{width:270px;max-width:100%;padding:14px;display:flex;flex-direction:column;gap:10px;margin:0}' +
'.rc-mes .marco{position:relative;width:100%;height:330px;overflow:hidden;border-radius:14px;background:#e9f0fa}.rc-mes .marco>.rc-c{transform:scale(.6778);transform-origin:0 0;pointer-events:none}' +
'.rc-mes .marco .rc-chip{position:absolute;top:10px;left:10px;z-index:5}.rc-mes b.m{font-size:16px;color:var(--texto)}.rc-mes .rc-g{display:block}' +
'.rc-mes button{width:100%;margin:0}.rc-mes .rc-wa{background:#e8f8ee;color:#0b7a3e;border:1px solid #bfe9cf;box-shadow:none}.rc-mes .mas{display:flex;flex-wrap:wrap;gap:6px}.rc-mes .mas button{width:auto;flex:1 1 45%;font-size:12.5px;padding:7px 8px}' +
'.pk2{position:relative;margin:0 auto;width:218px;height:330px;overflow:hidden;cursor:pointer;background:radial-gradient(70% 45% at 100% 0%,rgba(56,214,255,.45),rgba(56,214,255,0) 70%),radial-gradient(80% 45% at 0% 100%,rgba(42,92,255,.55),rgba(42,92,255,0) 70%),radial-gradient(60% 40% at 50% 36%,#13205a,rgba(19,32,90,0) 75%),linear-gradient(170deg,#0a1440,#060b26 55%,#030616);filter:drop-shadow(0 14px 20px rgba(0,40,140,.35))}' +
'.pk2-grid{position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px) 0 0/16px 16px,linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px) 0 0/16px 16px}' +
'.pk2-sheen{position:absolute;inset:0;background:linear-gradient(118deg,rgba(255,255,255,0) 26%,rgba(160,230,255,.16) 36%,rgba(255,170,230,.10) 42%,rgba(255,255,255,0) 52%)}' +
'.pk2-crimp{position:absolute;left:0;right:0;height:6.5%;background:repeating-linear-gradient(90deg,rgba(255,255,255,.16) 0 1.5px,rgba(255,255,255,0) 1.5px 4px);z-index:3}' +
'.pk2-hole{position:absolute;top:2.4%;left:50%;transform:translateX(-50%);width:13%;height:3%;border-radius:99px;background:#f2f5f8;box-shadow:inset 0 2px 3px rgba(0,0,0,.45);z-index:4}' +
'.pk2-chip{position:absolute;top:10%;right:7%;z-index:2;display:flex;flex-direction:column;align-items:center;padding:6px 9px 5px;border-radius:12px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.4);backdrop-filter:blur(4px);color:#fff;line-height:1;box-shadow:0 6px 14px rgba(0,0,0,.3)}' +
'.pk2-chip span{font-size:8px;font-weight:800;letter-spacing:.14em;opacity:.85}.pk2-chip b{font-size:25px;font-weight:900;color:#c6ff3d;margin:3px 0 2px;text-shadow:0 0 12px rgba(198,255,61,.55)}' +
'.pk2-copo{position:absolute;color:#9fe3ff;opacity:.75;text-shadow:0 0 8px #00b2ff;z-index:1}' +
'.pk2-cuerpo{position:absolute;left:0;right:0;top:14%;bottom:11%;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:1}' +
'.pk2-logo{width:135px;filter:drop-shadow(0 0 6px rgba(0,178,255,.95)) drop-shadow(0 0 16px rgba(0,178,255,.55)) drop-shadow(0 0 24px rgba(232,0,128,.4))}' +
'.pk2-titulo{margin-top:6%;font-size:40px;font-weight:900;letter-spacing:.06em;line-height:1;color:#fff;text-shadow:0 0 14px rgba(56,214,255,.75),0 0 30px rgba(0,87,240,.6)}' +
'.pk2-mes{margin-top:6%;padding:5px 12px;border-radius:99px;border:1.5px solid #c6ff3d;color:#c6ff3d;font-size:11px;font-weight:900;letter-spacing:.16em;text-transform:uppercase;box-shadow:0 0 12px rgba(198,255,61,.25) inset}' +
'.pk2-sub{margin-top:6%;font-size:9px;color:rgba(255,255,255,.72);font-weight:700;text-align:center;line-height:1.35}' +
'.pk2-pie{position:absolute;left:0;right:0;bottom:8.5%;text-align:center;font-size:8px;font-weight:900;letter-spacing:.22em;color:rgba(255,255,255,.55);z-index:2}' +
'.pk2-tapa{position:absolute;left:0;right:0;top:0;height:7%;z-index:5}' +
'.rc-tira{display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:12px;cursor:pointer;background:repeating-linear-gradient(90deg,#f4f7fc 0 8px,#eaf0fa 8px 16px);border:1.5px dashed #9db3d3;color:#3d5a80;font-weight:800;font-size:13.5px}' +
'.rc-tira .tij{font-size:17px;transform:rotate(-90deg)}.rc-tira .tij+.tx+.tij{transform:rotate(90deg)}.rc-tira .tx{flex:1;text-align:center}' +
'.rc-mes.tiembla .pk2{animation:rcTiembla .4s}@keyframes rcTiembla{25%{transform:rotate(-1.5deg)}75%{transform:rotate(1.5deg)}}' +
'.rc-mes.abre .pk2-tapa,.rc-mes.abre .pk2-crimp:first-of-type{animation:rcRasga .5s ease-in forwards}@keyframes rcRasga{to{transform:translate(40px,-60px) rotate(8deg);opacity:0}}' +
'.rc-ini{margin-bottom:14px}.rc-av{border-radius:18px;padding:18px 18px 16px;box-shadow:0 12px 30px rgba(0,87,240,.28)}' +
'.rc-av h3{margin:8px 0 2px;font-size:20px;font-weight:900;letter-spacing:-.3px;color:#fff}.rc-av p{margin:0;color:#dff3ff;font-weight:700}' +
'.rc-av .b{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.rc-av button{border-radius:12px;font-weight:900;border:1.5px solid #fff;box-shadow:none}' +
'.rc-av button.v{background:#fff;color:#0036c9}.rc-av button.d{background:transparent;color:#fff}.rc-av button.d:hover{background:rgba(255,255,255,.12)}' +
'.rc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}.rc-grid .cel{display:flex;flex-direction:column;gap:8px;align-items:center}' +
'.rc-grid .marco{width:180px;height:320px;overflow:hidden;border-radius:14px;box-shadow:var(--sombra-v)}.rc-grid .marco>.rc-c{transform:scale(.5);transform-origin:0 0}' +
'.rc-ed .sub{margin:18px 0 4px;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--gris)}.rc-ed textarea{min-height:66px}' +
'@media (prefers-reduced-motion:reduce){.rc-mes.tiembla .pk2,.rc-mes.abre .pk2-tapa,.rc-mes.abre .pk2-crimp{animation:none}}';
var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

function e(t) { return esc(t == null ? '' : String(t)); }
function nombreMes(mes) { return MESES[Number(mes.slice(5, 7)) - 1]; }
function mesMas(mes, n) { var a = Number(mes.slice(0, 4)), m = Number(mes.slice(5, 7)) - 1 + n; a += Math.floor(m / 12); m = ((m % 12) + 12) % 12; return a + '-' + ('0' + (m + 1)).slice(-2); }
function cap(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
function M(v) {
v = Number(v) || 0;
if (Math.abs(v) >= 1e6) return '$' + (v / 1e6).toFixed(1).replace('.', ',').replace(',0', '') + ' M';
if (Math.abs(v) >= 1e3) return '$' + Math.round(v / 1e3) + ' mil';
return '$' + Math.round(v);
}
function pl(w) { if (w === 'orden') return 'órdenes'; return /ón$/.test(w) ? w.replace(/ón$/, 'ones') : /[aeiouáéíóú]$/i.test(w) ? w + 's' : w + 'es'; }
function cuenta(n, nombre) { var t = String(nombre || '').toLowerCase(); return n + ' ' + (n === 1 ? t : t.split(' ').map(pl).join(' ')); }
function diaCorto(f) { return f ? Number(f.slice(8, 10)) + ' ' + nombreMes(f).slice(0, 3) : ''; }
function iniciales(n) { return String(n || '?').trim().split(/\s+/).slice(0, 2).map(function (x) { return x.charAt(0).toUpperCase(); }).join(''); }
function hash(t) { var h = 0; String(t).split('').forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return h; }
function paleta(p) { return p.gerencia ? [C.navy, '#fff', C.amar] : PAL[hash(p.usuario) % PAL.length]; }
function esIOS() { return /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function fn(n) { return (R.tec ? 'tec' : 'admin') + n; }
function fondo(f) { return 'background:' + f; }
function contar(n, f) { return '<span data-n="' + (Number(n) || 0) + '" data-f="' + (f || '') + '">' + (f === 'm' ? M(n) : (Number(n) || 0)) + '</span>'; }

function copo(s, c, op) { return '<svg width="' + s + '" height="' + s + '" viewBox="-12 -12 24 24" style="opacity:' + (op == null ? 1 : op) + '"><g stroke="' + c + '" stroke-width="1.8" stroke-linecap="round" fill="none">' + [0, 60, 120].map(function (a) { return '<g transform="rotate(' + a + ')"><line y1="-10" y2="10"/><path d="M-3 -7 L0 -4 L3 -7 M-3 7 L0 4 L3 7"/></g>'; }).join('') + '</g></svg>'; }
function ondas(w, c, n, op) { var s = ''; for (var i = 0; i < n; i++) { var d = 'M0 ' + (11 + i * 22); for (var k = 0; k < Math.ceil(w / 40); k++) d += ' q 10 -12 20 0 t 20 0'; s += '<path d="' + d + '" stroke="' + c + '" stroke-width="5" fill="none" stroke-linecap="round"/>'; } return '<svg width="' + w + '" height="' + n * 22 + '" viewBox="0 0 ' + w + ' ' + n * 22 + '" style="opacity:' + op + '">' + s + '</svg>'; }
function aire(w, c1, c2) { return '<svg width="' + w + '" height="' + w * 0.62 + '" viewBox="0 0 200 124"><rect x="10" y="8" width="180" height="52" rx="18" fill="' + c1 + '"/><rect x="26" y="40" width="148" height="7" rx="3.5" fill="' + c2 + '" opacity=".55"/><circle cx="168" cy="24" r="4" fill="' + c2 + '"/>' + [0, 1, 2].map(function (i) { return '<path d="M' + (50 + i * 50) + ' 70 q -10 14 0 26 t 0 26" stroke="' + c1 + '" stroke-width="6" fill="none" stroke-linecap="round" opacity="' + (0.9 - i * 0.15) + '"/>'; }).join('') + '</svg>'; }
function sol(s, c) { var r = ''; for (var i = 0; i < 8; i++) r += '<line y1="-12" y2="-17" stroke="' + c + '" stroke-width="3" stroke-linecap="round" transform="rotate(' + i * 45 + ')"/>'; return '<svg width="' + s + '" height="' + s + '" viewBox="-20 -20 40 40"><circle r="8" fill="' + c + '"/>' + r + '</svg>'; }
function nube(s, c, s2) { return '<svg width="' + s + '" height="' + s * 0.8 + '" viewBox="0 0 50 40">' + (s2 ? '<circle cx="32" cy="14" r="8" fill="' + s2 + '"/>' : '') + '<path d="M12 32 h26 a8 8 0 0 0 0-16 a11 11 0 0 0-21-2 a8 8 0 0 0-5 18z" fill="' + c + '"/></svg>'; }
function reloj(s, c, f) { var r = ''; for (var i = 0; i < 12; i++) r += '<line y1="-36" y2="-30" stroke="' + c + '" stroke-width="' + (i % 3 ? 2.5 : 5) + '" stroke-linecap="round" transform="rotate(' + i * 30 + ')"/>'; return '<svg width="' + s + '" height="' + s + '" viewBox="-50 -50 100 100"><circle r="44" fill="' + f + '" stroke="' + c + '" stroke-width="7"/>' + r + '<line y1="0" y2="-22" stroke="' + c + '" stroke-width="6" stroke-linecap="round" transform="rotate(20)"/><line y1="0" y2="-32" stroke="' + C.coral + '" stroke-width="4" stroke-linecap="round" transform="rotate(130)"/><circle r="5" fill="' + c + '"/></svg>'; }
function estrella(s, c, t, tc, rot, pos) {
var d = ''; for (var i = 0; i < 24; i++) { var r = i % 2 ? 40 : 49, a = i * Math.PI / 12; d += (i ? 'L' : 'M') + (r * Math.sin(a)).toFixed(1) + ' ' + (-r * Math.cos(a)).toFixed(1) + ' '; }
return '<div class="sticker" style="' + pos + 'width:' + s + 'px;height:' + s + 'px;transform:rotate(' + rot + 'deg)"><svg width="' + s + '" height="' + s + '" viewBox="-50 -50 100 100" style="position:absolute;inset:0;filter:drop-shadow(0 5px 0 rgba(0,0,0,.2))"><path d="' + d + 'Z" fill="' + c + '"/></svg><span style="position:relative;color:' + tc + ';padding:0 14px">' + t + '</span></div>';
}
function logo(c) { return '<span class="logo"><svg width="16" height="16" viewBox="-12 -12 24 24"><g stroke="' + c + '" stroke-width="2.4" stroke-linecap="round">' + [0, 60, 120].map(function (a) { return '<line y1="-9" y2="9" transform="rotate(' + a + ')"/>'; }).join('') + '</g></svg>Family Air</span>'; }
function cuadros(n, total, cols) { var s = ''; n = Math.min(n, 140); for (var i = 0; i < n; i++) s += '<i style="height:12px;border-radius:3px;background:' + cols(i) + '"></i>'; return n ? '<div style="display:grid;grid-template-columns:repeat(14,1fr);gap:4px;margin-top:22px">' + s + '</div>' : ''; }
function tags(l) { var cs = [[C.navy, C.lima, -4], [C.coral, '#fff', 3], ['#fff', C.navy, -2], [C.amar, C.navy, 2]]; return '<div>' + l.filter(Boolean).map(function (t, i) { var c = cs[i % 4]; return '<span class="tag" style="background:' + c[0] + ';color:' + c[1] + ';transform:rotate(' + c[2] + 'deg)">' + e(t) + '</span>'; }).join('') + '</div>'; }

function apertura(v, lado) {
var a = v.apertura || {}, tarde = v.mes === '2026-11';
var tit = e(a.titulo || ''), txt = e(a.texto || '').replace(new RegExp('(' + v.mesNombre + ')', 'i'), '<span style="background:' + C.navy + ';color:' + C.amar + ';padding:0 8px;border-radius:8px">$1</span>');
if (tarde) {
var m = /^(\S+…)\s*(.*)$/.exec(a.titulo || '');
var grande = m ? e(m[2]).replace(/tarde/i, '<span style="color:' + C.coral + '">tarde</span>') : tit;
return { f: C.amar, c: C.navy, mus: 1, h:
'<div class="deco" style="left:-30px;top:96px;transform:rotate(-14deg);font-size:96px;font-weight:900;line-height:.85;letter-spacing:-.04em;color:transparent;-webkit-text-stroke:2px rgba(11,22,64,.18)">TARDE<br>TARDE<br>TARDE<br>TARDE<br>TARDE</div>' +
'<div class="deco" style="right:18px;top:86px;transform:rotate(12deg)">' + reloj(150, C.navy, '#fff') + '</div><div class="deco" style="left:150px;top:250px">' + copo(30, C.azul) + '</div>' +
'<div class="esp"></div>' + (m ? '<div class="k" style="font-size:18px">' + e(m[1]) + '</div>' : '') +
'<div class="m" style="font-size:52px;margin-top:4px">' + grande + '</div>' +
'<div class="l" style="margin-top:14px;font-size:28px">' + txt + '</div><p class="p" style="margin-top:12px;opacity:.8">' + e(a.sub || '') + '</p>' +
(a.sello ? estrella(96, C.coral, a.sello, '#fff', 12, 'left:18px;top:150px;') : '') };
}
return { f: C.azul, c: '#fff', mus: 1, h:
'<div class="deco" style="right:-40px;top:70px">' + copo(220, C.lima, 0.18) + '</div><div class="deco" style="left:-20px;bottom:40px">' + ondas(420, '#fff', 3, 0.15) + '</div>' +
'<div class="esp"></div><div class="k" style="color:' + C.lima + '">Recap · ' + cap(v.mesNombre) + ' ' + v.anio + '</div>' +
'<div class="m" style="font-size:52px;margin-top:6px">' + tit + '</div><div class="l" style="margin-top:14px">' + e(a.texto || '') + '</div>' +
'<p class="p" style="margin-top:12px;opacity:.85">' + e(a.sub || '') + '</p><div class="esp"></div>' };
}
function tarjetaServicios(v, gerencia) {
var q = v.equipo, g = v.gerencia || {}, mun = q.municipios || [];
var colEq = function (i) { return i < q.equipos * 0.63 ? C.navy : i < q.equipos * 0.88 ? C.azul : C.coral; };
var desc = gerencia ? (q.equipos ? 'Cada cuadrito es un equipo: <b>' + q.equipos + '</b> atendidos. ' : '') + [g.ods ? cuenta(g.ods, 'orden') : '', g.garantias ? cuenta(g.garantias, 'garantía') : '', g.sinCobro ? g.sinCobro + ' sin cobro' : ''].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' y $1') + '.'
: q.equipos ? '<b>' + cuenta(q.equipos, 'equipo') + '</b> atendidos, uno por cuadrito.' : '';
var t = gerencia ? [mun[0] && q.servicios ? mun[0].k + ' ' + Math.round(mun[0].n / q.servicios * 100) + ' %' : '', mun.length ? cuenta(mun.length, 'municipio') : '', cuenta(q.clientes, 'cliente')]
: (q.tipos || []).slice(0, 3).map(function (x) { return cuenta(x.n, x.nombre); });
return { f: C.lima, c: C.navy, mus: 0, h:
'<div class="deco" style="right:-40px;bottom:60px">' + ondas(300, C.navy, 4, 0.12) + '</div>' +
'<div class="k">' + (gerencia ? 'En ' + v.mesNombre + ' cerramos' : 'Entre todos cerramos') + '</div>' +
'<div class="n" style="font-size:150px;margin-top:6px;text-shadow:6px 6px 0 ' + C.cian + ',12px 12px 0 ' + C.azul + '">' + contar(q.servicios) + '</div>' +
'<div class="l" style="font-size:30px">' + (q.servicios === 1 ? 'servicio' : 'servicios') + '</div>' + cuadros(q.equipos, q.equipos, colEq) +
'<p class="p" style="margin-top:8px">' + desc + '</p><div class="esp"></div>' + tags(t) };
}
function liqTotal(g) { return g.liquidadoTotal != null ? g.liquidadoTotal : g.liquidado; }
function tarjetaLiquidado(v) {
var g = v.gerencia, ant = nombreMes(mesMas(v.mes, -1)), my = g.mayor, tot = liqTotal(g), nTot = g.ordenesTotal || g.ordenesLiq, parte = my && tot ? my.valor / tot : 0;
var caja = parte >= 0.25 ? '<div style="margin-top:22px;background:rgba(255,255,255,.16);border-radius:20px;padding:14px"><div style="display:flex;height:34px;border-radius:12px;overflow:hidden;border:3px solid #fff"><i style="width:' + Math.round(parte * 100) + '%;background:' + C.coral + '"></i><i style="flex:1;background:' + C.lima + '"></i></div>' +
'<div style="display:flex;justify-content:space-between;font-weight:900;font-size:14px;margin-top:8px"><span>' + e(cuenta(1, my.tipo || 'servicio')) + '<br><span style="font-size:22px">' + M(my.valor) + '</span></span><span style="text-align:right">Las otras ' + (nTot - 1) + '<br><span style="font-size:22px">' + M(tot - my.valor) + '</span></span></div></div>' : '';
var sello = v.mes === '2026-11' ? 'Primer mes<br>completo<br>en la app' : g.meta ? Math.round(tot / g.meta * 100) + ' %<br>de la meta' : g.anterior ? (tot >= g.anterior ? '+' : '') + Math.round((tot / g.anterior - 1) * 100) + ' %<br>vs ' + ant : '';
return { f: C.azul, c: '#fff', mus: 2, h:
'<div class="deco" style="right:-60px;top:60px;width:240px;height:240px;border-radius:50%;background:' + C.cian + ';opacity:.35"></div>' +
'<div class="k" style="color:' + C.lima + '">Liquidamos</div><div class="m" style="font-size:72px;margin-top:4px">' + contar(tot, 'm') + '</div>' +
'<p class="p" style="margin-top:8px">en ' + cuenta(nTot, 'orden') + ', sin IVA.' + (g.garantiasN && g.liquidadoTotal ? ' Incluye <b>' + M(g.garantiasValor) + '</b> de ' + cuenta(g.garantiasN, 'garantía') + '.' : g.garantiasN ? ' Más <b>' + M(g.garantiasValor) + '</b> en ' + cuenta(g.garantiasN, 'garantía') + '.' : '') + '</p>' + caja +
'<div class="esp"></div>' + (g.anterior ? '<p class="p" style="max-width:210px">' + cap(ant) + ' había cerrado en <b>' + M(g.anterior) + '</b>.</p>' : '') +
(sello ? estrella(116, C.amar, sello, C.navy, 10, 'right:10px;bottom:52px;') : '') };
}
function tarjetaCaja(v) {
var g = v.gerencia;
return { f: C.coral, c: '#fff', mus: 0, h:
'<div class="deco" style="left:-20px;bottom:-10px">' + ondas(420, '#fff', 3, 0.18) + '</div>' +
'<div class="l" style="font-size:22px">Cobramos <b>' + M(g.caja + g.facturasValor) + '</b>, como en Finanzas.</div><div class="k" style="margin-top:14px">Entró a la caja</div><div class="m" style="font-size:66px">' + contar(g.caja, 'm') + '</div><p class="p" style="margin-top:6px">en <b>' + cuenta(g.pagos, 'pago') + '</b> registrados</p>' +
'<div style="margin-top:22px;background:#fff;color:' + C.navy + ';border-radius:22px;padding:16px;transform:rotate(-2deg);box-shadow:6px 6px 0 rgba(0,0,0,.18)"><div style="font-size:13px;font-weight:900;letter-spacing:.08em">FACTURAS TERMINADAS</div>' +
'<div style="font-size:54px;font-weight:900;line-height:1">' + contar(g.facturas) + '</div><div class="p">por <b>' + M(g.facturasValor) + '</b></div></div>' +
'<div class="esp"></div><p class="p">La factura ya salió; el pago de esas llega en las próximas semanas.</p>' };
}
function tarjetaTop(v) {
var t = v.gerencia.top || [], my = v.gerencia.mayor, uno = t[0];
if (!uno) return null;
return { f: C.crema, c: C.navy, mus: 1, h:
'<div class="deco" style="right:-40px;top:70px">' + copo(150, C.azul, 0.1) + '</div><div class="k">Sus clientes top</div>' +
'<div style="display:flex;gap:14px;align-items:center;margin-top:12px"><div style="flex:none;width:96px;height:96px;border-radius:22px;background:' + C.azul + ';color:#fff;display:flex;align-items:center;justify-content:center;font-size:50px;font-weight:900;transform:rotate(-6deg);box-shadow:6px 6px 0 ' + C.coral + '">#1</div>' +
'<div><div class="l">' + e(uno.cliente) + '</div><div class="p" style="opacity:.75">' + M(uno.valor) + (my && my.cliente === uno.cliente && my.tipo ? ' · ' + e(my.tipo.toLowerCase()) : '') + '</div></div></div>' +
'<div style="margin-top:18px">' + t.slice(1).map(function (x, i) { return '<div class="rank"><b>#' + (i + 2) + '</b><span>' + e(x.cliente) + '</span><em>' + M(x.valor) + '</em></div>'; }).join('') + '</div>' +
'<div class="esp"></div><p class="p">Atendimos <b>' + cuenta(v.equipo.clientes, 'cliente') + '</b> distintos en el mes.</p>' };
}
function tarjetaRecords(v) {
var g = v.gerencia, dm = g.diaMasMovido || {}, cd = g.creadasDia || {}, tp = (g.tipos || [])[0], l = [];
if (dm.n) l.push([dm.dias && dm.dias.length > 1 ? 'Días más movidos' : 'Día más movido', dm.dias && dm.dias.length > 1 ? dm.dias.slice(0, 3).map(function (d) { return Number(d.slice(8, 10)); }).join(' y ') + ' ' + v.mesNombre.slice(0, 3) + ' · ' + dm.n + ' cada uno' : diaCorto(dm.dia) + ' · ' + cuenta(dm.n, 'servicio'), C.lima]);
if (g.mayor) l.push(['Servicio más grande', g.mayor.id + ' · ' + M(g.mayor.valor), C.cian]);
if (cd.n) l.push(['Órdenes en un día', cd.n + ' · el ' + diaCorto(cd.dia), C.amar]);
if (tp) l.push(['Lo más pedido', cuenta(tp.n, tp.nombre), C.rosa]);
if (!l.length) return null;
var pos = [['left:0;top:10px', -6], ['right:0;top:110px', 5], ['left:10px;top:212px', -3], ['right:6px;top:310px', 4]];
return { f: C.morado, c: '#fff', mus: 2, h:
'<div class="k" style="color:' + C.lima + '">Récords del mes</div><div class="m" style="font-size:46px;margin-top:4px">Lo que nadie<br>se esperaba</div>' +
'<div style="position:relative;flex:1;margin-top:10px">' + l.map(function (x, i) { return '<div style="position:absolute;' + pos[i][0] + ';max-width:290px;transform:rotate(' + pos[i][1] + 'deg);background:' + x[2] + ';color:' + C.navy + ';border-radius:18px;padding:12px 16px;box-shadow:5px 5px 0 rgba(0,0,0,.2)"><div style="font-size:12px;font-weight:900;text-transform:uppercase">' + x[0] + '</div><div style="font-size:24px;font-weight:900;line-height:1.1">' + e(x[1]) + '</div></div>'; }).join('') + '</div>' };
}
function tarjetaSiguiente(v) {
var s = v.siguiente; if (!s) return null;
var hoy = new Date(), mesHoy = hoy.getFullYear() + '-' + ('0' + (hoy.getMonth() + 1)).slice(-2);
var cuando = mesHoy === s.mes ? 'al ' + hoy.getDate() + ' de ' + s.nombre : 'en ' + s.nombre;
var d = [['Cerrados', sol(40, C.amar), s.cerrados], ['Abiertos', nube(44, '#fff', C.amar), s.abiertos], ['<span style="white-space:nowrap;font-size:11px">Por confirmar</span>', nube(44, '#e0ecff'), s.porConfirmar]];
return { f: 'linear-gradient(180deg,#38bdf8 0%,#0a6cff 100%)', c: '#fff', mus: 0, h:
'<div class="deco" style="right:30px;bottom:150px">' + sol(120, C.amar) + '</div><div class="k">Así va ' + s.nombre + '</div>' +
'<div class="m" style="font-size:72px;margin-top:4px">' + contar(s.liquidado, 'm') + '</div><p class="p" style="margin-top:6px">liquidados ' + cuando + '</p>' +
'<div style="display:flex;gap:8px;margin-top:22px">' + d.map(function (x) { return '<div class="dia" style="background:rgba(255,255,255,.18)">' + x[0] + '<div style="height:46px;display:flex;align-items:center;justify-content:center">' + x[1] + '</div><span style="font-size:22px">' + x[2] + '</span></div>'; }).join('') + '</div>' +
'<div class="esp"></div><p class="p">El recap de ' + s.nombre + ' sale el 1 de ' + nombreMes(mesMas(s.mes, 1)) + '.</p>' };
}
function tarjetaCierre(v) {
var g = v.gerencia, q = v.equipo, cs = [[30, 70, C.lima, 28], [280, 90, C.rosa, 22], [110, 110, C.cian, 18], [210, 130, C.amar, 30], [160, 70, '#fff', 14], [310, 60, C.cian, 16], [250, 40, C.coral, 18]];
return { f: C.navy, c: '#fff', mus: 2, fin: 1, h: cs.map(function (x) { return '<div class="deco" style="left:' + x[0] + 'px;top:' + x[1] + 'px">' + copo(x[3], x[2]) + '</div>'; }).join('') +
'<div class="esp"></div><div class="k" style="color:' + C.cian + '">' + cap(v.mesNombre) + ' ' + v.anio + '</div><div class="m" style="font-size:66px;margin-top:4px">Buen mes,<br><span style="color:' + C.lima + '">equipo.</span></div>' +
'<div style="margin-top:14px">' + [[C.azul, '#fff', cuenta(q.servicios, 'servicio')], [C.coral, '#fff', M(liqTotal(g))], [C.lima, C.navy, cuenta(q.retornos, 'retorno')], [C.amar, C.navy, cuenta(g.facturas, 'factura')]].map(function (x) { return '<span class="tag" style="background:' + x[0] + ';color:' + x[1] + '">' + e(x[2]) + '</span>'; }).join('') + '</div>' +
'<div class="esp"></div><button class="btn" data-acc="pdf" style="background:' + C.lima + ';color:' + C.navy + '">Descargar PDF</button><button class="btn" data-acc="equipo" style="background:rgba(255,255,255,.14);color:#fff">Ver versión del equipo</button>' };
}
function tarjetaBienHecho(v) {
var q = v.equipo; if (!q.servicios) return null;
var pct = Math.floor((1 - q.retornos / q.servicios) * 100);
return { f: C.morado, c: '#fff', mus: 1, h:
'<div class="deco" style="right:-30px;top:90px">' + copo(220, C.lima, 0.18) + '</div><div class="k" style="color:' + C.lima + '">Trabajo bien hecho</div>' +
'<div class="n" style="font-size:190px">' + contar(q.retornos) + '</div><div class="l" style="font-size:28px">' + (q.retornos === 1 ? 'solo retorno' : 'retornos') + ' en<br>' + cuenta(q.servicios, 'servicio') + '</div>' +
'<div style="margin-top:26px;background:' + C.lima + ';color:' + C.navy + ';border-radius:20px;padding:16px;transform:rotate(-3deg);box-shadow:6px 6px 0 rgba(0,0,0,.2)"><div style="font-size:44px;font-weight:900;line-height:1">' + pct + ' %</div><div class="p">quedó bien a la primera</div></div>' +
'<div class="esp"></div><p class="p">Gracias por el cuidado en cada equipo.</p>' };
}
function tarjetaMunicipios(v) {
var l = (v.equipo.municipios || []).slice(0, 8); if (!l.length) return null;
var max = l[0].n || 1;
return { f: C.amar, c: C.navy, mus: 0, h:
'<div class="deco" style="right:-10px;bottom:90px">' + aire(170, C.navy, C.amar) + '</div><div class="k">Hasta dónde llegamos</div>' +
'<div class="m" style="font-size:60px">' + v.equipo.municipios.length + '<br>' + (v.equipo.municipios.length === 1 ? 'municipio' : 'municipios') + '</div>' +
'<div style="margin-top:20px">' + l.map(function (x) { return '<div style="display:flex;align-items:center;gap:8px;margin:5px 0;font-weight:900"><span style="width:92px;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + e(x.k) + '</span><i style="height:16px;border-radius:8px;background:' + C.navy + ';width:' + Math.max(10, Math.round(x.n / max * 170)) + 'px"></i><span style="font-size:14px">' + x.n + '</span></div>'; }).join('') + '</div>' +
'<div class="esp"></div><p class="p" style="font-size:18px"><b>Gracias por llegar hasta allá.</b></p>' };
}
function tarjetaPersona(p, v, conAcciones) {
var c = paleta(p), primer = p.primer || String(p.nombre).split(' ')[0];
var avC = c[0].charAt(0) === '#' ? c[0] : C.navy;
return { f: c[0], c: c[1], mus: 1, fin: 1, persona: p, h:
'<div class="deco" style="right:-50px;top:40px">' + copo(230, c[2], 0.16) + '</div>' +
'<div style="display:flex;align-items:center;gap:12px;margin-top:' + (conAcciones ? 6 : 20) + 'px"><div style="flex:none;width:64px;height:64px;border-radius:50%;background:' + c[2] + ';color:' + avC + ';display:flex;align-items:center;justify-content:center;font-weight:900;font-size:24px;transform:rotate(-8deg);box-shadow:4px 4px 0 rgba(0,0,0,.2)">' + e(iniciales(p.nombre)) + '</div><div class="p" style="opacity:.85">' + e(p.rol) + '</div></div>' +
'<div class="m" style="font-size:' + (primer.length > 8 ? 44 : 54) + 'px;margin-top:14px">Gracias,<br><span style="color:' + c[2] + '">' + e(primer) + '.</span></div>' +
'<div style="margin-top:12px">' + (p.datos || []).map(function (d, i) { return '<span class="tag" style="background:' + (i % 2 ? '#fff' : c[2]) + ';color:' + (!(i % 2) && c[2] === C.navy ? '#fff' : C.navy) + ';transform:rotate(' + (i % 2 ? 2 : -3) + 'deg)">' + e(d) + '</span>'; }).join('') + '</div>' +
'<p class="p" style="margin-top:16px;font-size:17px">' + e(p.gracias) + '</p><div class="esp"></div>' +
'<div style="background:rgba(255,255,255,.14);border-left:6px solid ' + c[2] + ';border-radius:14px;padding:12px 14px;font-weight:900;font-size:19px;line-height:1.25">' + e(p.motiva) + '</div>' +
'<p class="p" style="margin-top:12px;font-size:13px;opacity:.75">' + e(p.firma) + '</p>' +
(conAcciones ? '<div class="acc"><button data-acc="compartir" style="background:#25d366;color:#08331a">Compartir en mi estado</button><button data-acc="descargar" style="background:#fff;color:#0b1640">↓ Descargar</button></div>' : '') };
}
function tarjetas(v, modo) {
var l = [apertura(v)];
if (modo === 'gerencia' && v.gerencia) l = l.concat([tarjetaServicios(v, true), tarjetaLiquidado(v), tarjetaCaja(v), tarjetaTop(v), tarjetaRecords(v), tarjetaSiguiente(v), tarjetaCierre(v)]);
else l = l.concat([tarjetaServicios(v, false), tarjetaBienHecho(v), tarjetaMunicipios(v)]);
if (v.personal && modo !== 'gerencia') l.push(tarjetaPersona(v.personal, v, true));
if (v.personal && modo === 'gerencia') l.splice(l.length - 1, 0, tarjetaPersona(v.personal, v, true));
return l.filter(Boolean);
}
function ajustar(c) {
if (!c) return;
var dec = c.querySelectorAll('.deco');
dec.forEach(function (d) { d.style.display = 'none'; });
['rc-apr', 'rc-apr2'].forEach(function (k) { if (c.scrollHeight > c.clientHeight + 1) c.classList.add(k); });
dec.forEach(function (d) { d.style.display = ''; });
}
function segundos(t) {
var n = String(t.h || '').replace(/<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(function (w) { return /[0-9A-Za-zÁÉÍÓÚÑáéíóúñ]/.test(w); }).length;
return Math.max(10, Math.min(30, Math.round(4 + n / 3)));
}
function htmlTarjeta(t, v, i, tot, conBarras) {
var b = '';
if (conBarras) { b = '<div class="rc-bar">'; for (var k = 0; k < tot; k++) b += '<i class="' + (k < i ? 'on' : '') + '">' + (k === i ? '<b class="' + (t.fin || k === tot - 1 ? 'lleno' : '') + '" style="--rcd:' + segundos(t) + 's;animation-duration:' + segundos(t) + 's"></b>' : '') + '</i>'; b += '</div>'; }
return '<div class="rc-c" style="' + fondo(t.f) + ';color:' + t.c + '">' + b + '<div class="top">' + logo(t.c) + '<span>Recap · ' + cap(v.mesNombre) + ' ' + v.anio + '</span></div>' + t.h + '</div>';
}

var AU = { ctx: null, g: null, t: null, paso: 0, mood: 1 };
var ANIMOS = [[[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]], [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 60], [55, 59, 62, 65]], [[53, 57, 60, 65], [55, 59, 62, 67], [52, 55, 59, 64], [57, 60, 64, 69]]];
function mudo() { try { return localStorage.getItem('fa_recap_mute') === '1'; } catch (x) { return false; } }
function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
function nota(f, t, dur, vol, tipo) { var o = AU.ctx.createOscillator(), g = AU.ctx.createGain(); o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(AU.g); o.start(t); o.stop(t + dur + 0.05); }
function tic() {
if (!AU.ctx || AU.ctx.state !== 'running') return;
var acordes = ANIMOS[AU.mood] || ANIMOS[0], ac = acordes[Math.floor(AU.paso / 8) % acordes.length], pat = [0, 1, 2, 3, 2, 1, 2, 3], t = AU.ctx.currentTime + 0.05;
nota(hz(ac[pat[AU.paso % 8]] + 12), t, 0.45, AU.mood === 2 ? 0.5 : 0.38, 'triangle');
if (AU.paso % 8 === 0) nota(hz(ac[0] - 12), t, 1.9, 0.55, 'sine');
if (AU.mood === 2 && AU.paso % 2 === 0) nota(2400, t, 0.04, 0.08, 'square');
AU.paso++;
}
function musica() {
return; // Samuel, 15/12/2026: el recap va sin música. El botón ♪ queda oculto.
if (AU.ctx) { if (AU.ctx.state === 'suspended') AU.ctx.resume(); return; }
var Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
try { AU.ctx = new Ctx(); AU.g = AU.ctx.createGain(); AU.g.gain.value = mudo() ? 0 : 0.07; AU.g.connect(AU.ctx.destination); AU.paso = 0; AU.t = setInterval(tic, AU.mood === 2 ? 190 : 230); } catch (x) { AU.ctx = null; }
}
function pararMusica() { clearInterval(AU.t); if (AU.ctx) { try { AU.ctx.close(); } catch (x) {} } AU.ctx = null; }

function visor(v, modo, op) {
op = op || {};
var l = tarjetas(v, modo), i = op.desde || 0, ov = document.createElement('div'), png = null;
ov.className = 'rc rc-ov';
ov.innerHTML = '<div class="rc-st"></div><button class="rc-mu" hidden aria-label="Música">♪</button><button class="rc-x" aria-label="Cerrar">✕</button>';
document.body.appendChild(ov);
var stg = ov.firstChild, quieto = false, toque = 0;
function escala() { var s = Math.min(window.innerWidth / 360, window.innerHeight / 640); if (window.innerWidth > 700) s = Math.min(s * 0.94, 1.25); stg.style.transform = 'scale(' + s + ')'; stg.style.borderRadius = window.innerWidth > 700 ? '22px' : '0'; }
function pintar() {
var t = l[i];
stg.innerHTML = htmlTarjeta(t, v, i, l.length, true);
ajustar(stg.querySelector('.rc-c'));
stg.firstChild.classList.add('rc-in');
ov.querySelector('.rc-mu').style.color = ov.querySelector('.rc-x').style.color = '#fff';
AU.mood = t.mus || 0;
if (AU.ctx) { clearInterval(AU.t); AU.t = setInterval(tic, AU.mood === 2 ? 190 : 230); }
stg.querySelectorAll('[data-n]').forEach(function (el) {
var n = Number(el.getAttribute('data-n')), f = el.getAttribute('data-f'), t0 = performance.now();
if (!n || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
(function paso(ahora) { var k = Math.min(1, (ahora - t0) / 900), x = n * (1 - Math.pow(1 - k, 3)); el.textContent = f === 'm' ? M(x) : Math.round(x); if (k < 1 && el.isConnected) requestAnimationFrame(paso); })(t0);
});
var b = stg.querySelector('.rc-bar b:not(.lleno)'); if (b) b.addEventListener('animationend', function () { if (!quieto) ir(1); });
if (t.persona && !png) png = tarjetaPng(t.persona, v).catch(function () { return null; });
}
function ir(d) { var j = i + d; if (j < 0) j = 0; if (j >= l.length) { cerrar(); return; } if (j !== i) { i = j; pintar(); } }
function cerrar() { pararMusica(); window.removeEventListener('resize', escala); document.removeEventListener('keydown', tecla); ov.remove(); if (op.alCerrar) op.alCerrar(); }
function tecla(ev) { if (ev.key === 'Escape') cerrar(); else if (ev.key === 'ArrowRight' || ev.key === ' ') ir(1); else if (ev.key === 'ArrowLeft') ir(-1); }
ov.querySelector('.rc-x').onclick = function (ev) { ev.stopPropagation(); cerrar(); };
ov.querySelector('.rc-mu').onclick = function (ev) {
ev.stopPropagation(); var m = !mudo(); try { localStorage.setItem('fa_recap_mute', m ? '1' : '0'); } catch (x) {}
this.classList.toggle('off', m); musica(); if (AU.g) AU.g.gain.value = m ? 0 : 0.07;
};
ov.addEventListener('pointerdown', function (ev) {
if (ev.target.closest('button')) return;
toque = Date.now(); quieto = true; ov.classList.add('rc-pausa');
});
ov.addEventListener('pointerup', function (ev) {
ov.classList.remove('rc-pausa'); quieto = false;
var btn = ev.target.closest('button[data-acc]');
musica();
if (btn) { accion(btn.getAttribute('data-acc')); return; }
if (ev.target.closest('button') || !toque) return;
var largo = Date.now() - toque; toque = 0;
if (largo > 350) return;
var r = stg.getBoundingClientRect();
ir(ev.clientX < r.left + r.width * 0.3 ? -1 : 1);
});
function accion(a) {
if (a === 'pdf') imprimir(v, 'gerencia');
else if (a === 'equipo') { l = tarjetas(v, 'equipo'); i = 0; pintar(); }
else if (a === 'compartir' || a === 'descargar') {
var p = l[i].persona;
(png || tarjetaPng(p, v)).then(function (blob) { blob = blob || null; return a === 'compartir' ? compartir(p, v, blob) : descargar(p, v, blob); });
}
}
window.addEventListener('resize', escala); document.addEventListener('keydown', tecla);
escala(); pintar();
return { cerrar: cerrar };
}

function tarjetaPng(p, v) {
var fuentes = document.fonts && document.fonts.load ? Promise.all(['900 54px Nunito', '700 17px Nunito', '800 16px Nunito'].map(function (f) { return document.fonts.load(f); })).catch(function () {}) : Promise.resolve();
return fuentes.then(function () {
var c = paleta(p), cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
var x = cv.getContext('2d'), F = function (w, s) { return w + ' ' + s + 'px Nunito, system-ui, sans-serif'; }, primer = p.primer || String(p.nombre).split(' ')[0];
x.scale(3, 3); x.fillStyle = c[0]; x.fillRect(0, 0, 360, 640);
function letras(n) { if ('letterSpacing' in x) x.letterSpacing = n + 'px'; }
function lineas(t, w) { var o = [], a = ''; String(t || '').split(/\s+/).forEach(function (pal) { var b = a ? a + ' ' + pal : pal; if (x.measureText(b).width > w && a) { o.push(a); a = pal; } else a = b; }); if (a) o.push(a); return o; }
function copoC(cx, cy, r, col, al, w) { x.save(); x.globalAlpha = al; x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.translate(cx, cy); for (var k = 0; k < 3; k++) { x.save(); x.rotate(k * Math.PI / 3); x.beginPath(); x.moveTo(0, -r); x.lineTo(0, r); var a = r * 0.3; [-1, 1].forEach(function (s) { x.moveTo(-a, s * r * 0.7); x.lineTo(0, s * r * 0.4); x.lineTo(a, s * r * 0.7); }); x.stroke(); x.restore(); } x.restore(); }
function caja(px, py, w, h, r) { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); }
copoC(295, 155, 96, c[2], 0.16, 17);
x.fillStyle = c[1]; x.font = F(900, 11); letras(1.5); x.textBaseline = 'middle';
copoC(34, 62, 7, c[1], 1, 2);
x.fillText('FAMILY AIR', 46, 62); x.textAlign = 'right'; x.fillText(('Recap · ' + v.mesNombre + ' ' + v.anio).toUpperCase(), 334, 62); x.textAlign = 'left'; letras(0);
x.save(); x.translate(58, 130); x.rotate(-8 * Math.PI / 180); x.fillStyle = 'rgba(0,0,0,.2)'; x.beginPath(); x.arc(4, 4, 32, 0, 7); x.fill(); x.fillStyle = c[2]; x.beginPath(); x.arc(0, 0, 32, 0, 7); x.fill();
x.fillStyle = c[0].charAt(0) === '#' ? c[0] : C.navy; x.font = F(900, 24); x.textAlign = 'center'; x.fillText(iniciales(p.nombre), 0, 1); x.restore(); x.textAlign = 'left';
x.globalAlpha = 0.85; x.fillStyle = c[1];
var rol = String(p.rol || ''), rs = 16; x.font = F(700, rs); while (rs > 12 && x.measureText(rol).width > 232) { rs--; x.font = F(700, rs); }
if (x.measureText(rol).width > 232) { while (rol.length > 1 && x.measureText(rol + '…').width > 232) rol = rol.slice(0, -1); rol = rol.replace(/[\s·]+$/, '') + '…'; }
x.fillText(rol, 102, 130); x.globalAlpha = 1;
var fs = primer.length > 8 ? 44 : 54; x.font = F(900, fs); while (fs > 30 && x.measureText(primer + '.').width > 308) { fs -= 2; x.font = F(900, fs); }
x.textBaseline = 'alphabetic'; var y = 176 + fs * 0.8;
x.fillText('Gracias,', 26, y); y += fs * 0.95; x.fillStyle = c[2]; x.fillText(primer + '.', 26, y);
y += 20; x.font = F(900, 14); var tx = 26;
(p.datos || []).forEach(function (d, i) {
var w = x.measureText(d).width + 26; if (tx + w > 334) { tx = 26; y += 37; }
x.save(); x.translate(tx + w / 2, y + 15.5); x.rotate((i % 2 ? 2 : -3) * Math.PI / 180);
x.fillStyle = 'rgba(0,0,0,.15)'; caja(-w / 2, -15.5 + 3, w, 31, 15.5); x.fill();
x.fillStyle = i % 2 ? '#fff' : c[2]; caja(-w / 2, -15.5, w, 31, 15.5); x.fill();
x.fillStyle = !(i % 2) && c[2] === C.navy ? '#fff' : C.navy; x.textBaseline = 'middle'; x.fillText(d, -w / 2 + 13, 1); x.restore();
tx += w + 6;
});
var y0 = y + 31 + 26, planes = [[17, 19, 544], [17, 19, 584], [16, 18, 584], [15, 17, 584], [14, 16, 584]], pl;
for (var q = 0; q < planes.length; q++) {
var gf = planes[q][0], qf = planes[q][1], bs = planes[q][2];
x.font = F(700, gf); var lg = lineas(p.gracias, 308), glh = Math.round(gf * 1.35);
x.font = F(900, qf); var lq = lineas(p.motiva, 280), qlh = Math.round(qf * 1.26), qh = lq.length * qlh + 22;
pl = { gf: gf, qf: qf, base: bs, lg: lg, glh: glh, lq: lq, qlh: qlh, qh: qh, by: bs - 44 - qh };
if (pl.by >= y0 + (lg.length - 1) * glh + 6 + 16) break;
}
x.fillStyle = c[1]; x.textBaseline = 'alphabetic'; x.font = F(700, pl.gf);
pl.lg.forEach(function (t, k) { x.fillText(t, 26, y0 + k * pl.glh); });
var base = pl.base;
x.globalAlpha = 0.6; x.font = F(900, 11); letras(1.5); x.fillText('FAMILY AIR · MEDELLÍN', 26, base); letras(0);
x.globalAlpha = 0.75; x.font = F(700, 13); x.fillText(p.firma || '', 26, base - 22); x.globalAlpha = 1;
var by = pl.by, h = pl.qh; x.font = F(900, pl.qf);
x.fillStyle = 'rgba(255,255,255,.14)'; caja(26, by, 308, h, 14); x.fill(); x.fillStyle = c[2]; caja(26, by, 6, h, 3); x.fill();
x.fillStyle = c[1]; pl.lq.forEach(function (t, k) { x.fillText(t, 46, by + 11 + pl.qf + k * pl.qlh); });
return new Promise(function (ok) { cv.toBlob(ok, 'image/png'); });
});
}
function archivo(p, v) { return 'recap-' + v.mes + '-' + String(p.primer || p.usuario).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '') + '.png'; }
function marcar(v, a, p) { if (p && p.usuario !== SES.usuario) return; llamar(fn('RecapMarca'), [v.mes, a], false).catch(function () {}); }
function descargar(p, v, blob) {
if (!blob) { aviso('No se pudo armar la imagen.', 4000, 'error'); return; }
var url = URL.createObjectURL(blob);
if (esIOS()) {
var m = modal('Tarjeta de ' + (p.primer || p.nombre), '<p>Mantenga presionada la imagen y toque <b>Guardar en Fotos</b>.</p><img src="' + url + '" alt="Tarjeta del recap" style="width:100%;border-radius:12px;display:block">', 420);
m.style.zIndex = 9100;
} else { var a = document.createElement('a'); a.href = url; a.download = archivo(p, v); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 4000); }
marcar(v, 'DESCARGO', p);
}
function compartir(p, v, blob) {
if (!blob) { aviso('No se pudo armar la imagen.', 4000, 'error'); return; }
var f = new File([blob], archivo(p, v), { type: 'image/png' });
if (navigator.canShare && navigator.canShare({ files: [f] })) {
navigator.share({ files: [f] }).then(function () { marcar(v, 'COMPARTIO', p); }).catch(function (x) { if (x && x.name !== 'AbortError') descargar(p, v, blob); });
} else { aviso('Este equipo no comparte imágenes: se descarga y la sube desde WhatsApp.', 5000); descargar(p, v, blob); }
}

function imprimir(v, modo, solo) {
var l = solo || tarjetas(v, modo).map(function (t) { return t.persona ? tarjetaPersona(t.persona, v, false) : t; });
var w = window.open('', '_blank'); if (!w) { aviso('Permita ventanas emergentes para descargar el PDF.', 5000, 'error'); return; }
w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Recap ' + e(v.mesNombre) + ' ' + v.anio + '</title><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap" rel="stylesheet"><style>' + CSS +
'@page{size:360px 640px;margin:0}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.rc-c{page-break-after:always;break-after:page}.rc-c button{display:none}<\/style><\/head><body class="rc">' +
l.map(function (t, i) { return htmlTarjeta(t, v, i, l.length, false); }).join('') + '<\/body></html>');
w.document.close(); setTimeout(function () { try { w.focus(); w.print(); } catch (x) {} }, 900);
}

function traer(mes) { return R.vistas[mes] ? Promise.resolve(R.vistas[mes]) : llamar(fn('Recap'), [mes], false).then(function (v) { R.vistas[mes] = v; return v; }); }
function abrir(mes, op) {
op = op || {};
return traer(mes).then(function (v) {
var modo = op.modo || (v.gerencia ? 'gerencia' : 'equipo');
if (v.estado === 'PUBLICADO') {
llamar(fn('RecapMarca'), [mes, 'VISTO'], false).then(function () {
(R.lista && R.lista.lista || []).forEach(function (x) { if (x.mes === mes) x.visto = true; }); cuentaMenu(); if (op.despues) op.despues();
}).catch(function () {});
}
return visor(v, modo, { alCerrar: op.alCerrar });
}).catch(function (x) { aviso(x.message, 5000, 'error'); });
}
function cuentaMenu(n) {
if (n === undefined) n = (R.lista && R.lista.lista || []).filter(function (x) { return x.estado === 'PUBLICADO' && !x.visto; }).length;
document.querySelectorAll('[data-cuenta="recap"]').forEach(function (el) { el.style.display = n ? '' : 'none'; el.textContent = n; });
var tb = document.getElementById('tRecapN'); if (tb) { tb.style.display = n ? '' : 'none'; tb.textContent = n; }
}

function zig(w, d) { var n = Math.round(w / 6), t = [], b = [], k; for (k = 0; k <= n; k++) t.push((k / n * 100).toFixed(2) + '% ' + (k % 2 ? d : 0) + 'px'); for (k = n; k >= 0; k--) b.push((k / n * 100).toFixed(2) + '% calc(100% - ' + (k % 2 ? d : 0) + 'px)'); return 'polygon(' + t.concat(b).join(',') + ')'; }
function paquete(mes, anio, chip) {
var lg = typeof LOGO !== 'undefined' ? LOGO : '';
return '<div class="pk2" style="clip-path:' + zig(218, 5) + '"><div class="pk2-grid"></div><div class="pk2-sheen"></div><div class="pk2-tapa"></div><div class="pk2-crimp" style="top:0"></div><div class="pk2-crimp" style="bottom:0"></div><div class="pk2-hole"></div>' + chip +
'<span class="pk2-copo" style="left:11%;top:17%;font-size:16px">❄</span><span class="pk2-copo" style="left:16%;top:60%;font-size:12px">❄</span>' +
'<div class="pk2-cuerpo">' + (lg ? '<img class="pk2-logo" src="' + lg + '" alt="Family Air">' : '') + '<div class="pk2-titulo">RECAP</div><div class="pk2-mes">' + e(mes) + ' · ' + e(anio) + '</div><div class="pk2-sub">Edición del equipo<br>incluye tu tarjeta</div></div><div class="pk2-pie">FAMILY AIR · WORKSPACE</div></div>';
}
function tira(t) { return '<div class="rc-tira"><span class="tij">✂</span><span class="tx">' + t + '</span><span class="tij">✂</span></div>'; }
function sobre(s, listo, r) {
if (listo) return '<div class="tarjeta rc-mes" data-abrir="' + r.mes + '">' + paquete(r.nombre, r.anio, '<div class="pk2-chip"><span>YA</span><b>¡SÍ!</b><span>LLEGÓ</span></div>') +
'<div><b class="m">' + e(cap(r.nombre)) + ' ' + r.anio + '</b><span class="rc-g">Llegó tu sobre. Tócalo para abrirlo.</span></div>' + tira('Rasga aquí') + '</div>';
return '<div class="tarjeta rc-mes" data-sellado>' + paquete(s.nombre, s.mes.slice(0, 4), '<div class="pk2-chip"><span>ABRE EN</span><b>' + s.dias + '</b><span>' + (s.dias === 1 ? 'DÍA' : 'DÍAS') + '</span></div>') +
'<div><b class="m">' + e(cap(s.nombre)) + ' ' + s.mes.slice(0, 4) + '</b><span class="rc-g">Sobre sellado hasta fin de mes</span></div>' + tira('Rasga aquí el 1 de ' + e(s.abreNombre)) + '</div>';
}
function pintarSeccion(cont, d) {
R.lista = d; cuentaMenu();
var h = '<div class="rc rc-sec">';
if (d.puedePreparar) h += '<div class="tarjeta"><span class="rc-chip">Gerencia</span><h3 style="margin:8px 0 4px">Recap de ' + e(d.puedePreparar.nombre) + '</h3><p>Todavía no está preparado. Al prepararlo se calculan los números y Claude escribe las tarjetas; nadie lo ve hasta que usted lo publique.</p><button data-preparar="' + d.puedePreparar.mes + '">Preparar recap de ' + e(d.puedePreparar.nombre) + '</button></div>';
d.lista.filter(function (r) { return r.estado === 'POR_REVISAR'; }).forEach(function (r) {
h += '<div class="tarjeta"><div class="rc-fila"><div class="tx"><span class="rc-chip amb">Por revisar</span><br><b>Recap de ' + e(r.nombre) + ' ' + r.anio + '</b><br><span class="rc-g">' + r.servicios + ' servicios · preparado ' + e(fechaAmable(String(r.preparado || '').slice(0, 10))) + ' · nadie más lo ve todavía</span></div>' +
'<button data-editar="' + r.mes + '">Revisar y publicar</button><button class="sec" data-ver="' + r.mes + '" data-modo="gerencia">Ver gerencia</button><button class="sec" data-ver="' + r.mes + '" data-modo="equipo">Ver equipo</button><button class="sec" data-preparar="' + r.mes + '" data-otra="1">Preparar de nuevo</button></div></div>';
});
h += '<div class="rc-meses">';
d.lista.filter(function (r) { return r.estado === 'PUBLICADO'; }).forEach(function (r) {
if (!r.visto) { h += sobre(d.sobre, true, r); return; }
h += '<div class="tarjeta rc-mes"><div class="marco" data-portada="' + r.mes + '"></div><div><b class="m">' + e(cap(r.nombre)) + ' ' + r.anio + '</b><span class="rc-g">' + (r.tarjeta ? 'Equipo y tu tarjeta personal' : r.servicios + ' servicios') + (d.todo ? ' · en el Inicio hasta el ' + e(fechaAmable(r.hasta)) : '') + '</span></div>' +
'<button data-ver="' + r.mes + '">▶ Ver recap</button>' + (r.tarjeta ? '<button class="sec" data-tarjeta="' + r.mes + '" data-a="descargar">↓ Descargar mi tarjeta</button><button class="rc-wa" data-tarjeta="' + r.mes + '" data-a="compartir">Compartir en mi estado</button>' : '') +
(d.todo ? '<div class="mas"><button class="sec" data-ver="' + r.mes + '" data-modo="equipo">Ver equipo</button><button class="sec" data-todas="' + r.mes + '">Tarjetas</button><button class="sec" data-pdf="' + r.mes + '">PDF</button><button class="sec" data-marcas="' + r.mes + '">Quién lo vio</button></div>' : '') + '</div>';
});
h += sobre(d.sobre) + '</div>';
if (!d.lista.some(function (r) { return r.estado === 'PUBLICADO'; }) && !d.todo) h += '<p class="rc-g" style="text-align:center">Aquí quedan los recaps de cada mes, el primero llega con el de noviembre.</p>';
cont.innerHTML = h + '</div>';
[].forEach.call(cont.querySelectorAll('[data-portada]'), function (m) { traer(m.getAttribute('data-portada')).then(function (v) { m.innerHTML = htmlTarjeta(apertura(v), v, 0, 1, false); }).catch(function () {}); });
cont.onclick = function (ev) {
var b = ev.target.closest('[data-ver],[data-tarjeta],[data-todas],[data-pdf],[data-marcas],[data-editar],[data-preparar],[data-abrir],[data-sellado]'); if (!b) return;
var mes = b.getAttribute('data-ver') || b.getAttribute('data-tarjeta') || b.getAttribute('data-todas') || b.getAttribute('data-pdf') || b.getAttribute('data-marcas') || b.getAttribute('data-editar') || b.getAttribute('data-preparar') || b.getAttribute('data-abrir');
if (b.hasAttribute('data-sellado')) { b.classList.remove('tiembla'); void b.offsetWidth; b.classList.add('tiembla'); aviso('Se abre el 1 de ' + d.sobre.abreNombre + '.', 2500); return; }
if (b.hasAttribute('data-abrir')) { b.classList.add('abre'); setTimeout(function () { abrir(mes, { alCerrar: function () { vista(cont); } }); }, 520); return; }
if (b.hasAttribute('data-ver')) { abrir(mes, { modo: b.getAttribute('data-modo') }); return; }
if (b.hasAttribute('data-tarjeta')) { traer(mes).then(function (v) { return tarjetaPng(v.personal, v).then(function (bl) { return b.getAttribute('data-a') === 'compartir' ? compartir(v.personal, v, bl) : descargar(v.personal, v, bl); }); }).catch(function (x) { aviso(x.message, 4000, 'error'); }); return; }
if (b.hasAttribute('data-pdf')) { traer(mes).then(function (v) { imprimir(v, 'gerencia'); }); return; }
if (b.hasAttribute('data-todas')) { traer(mes).then(todas); return; }
if (b.hasAttribute('data-marcas')) { delete R.vistas[mes]; traer(mes).then(marcas); return; }
if (b.hasAttribute('data-editar')) { delete R.vistas[mes]; traer(mes).then(function (v) { editor(v, cont); }); return; }
if (b.hasAttribute('data-preparar')) {
var hacer = function () { pantallaCarga(api('adminRecapPreparar', mes), 'Recap del mes', 'Preparando el recap…', null).then(function (v) { R.vistas[mes] = v; aviso('Recap preparado. Revíselo antes de publicar.', 4000, 'exito'); vista(cont); editor(v, cont); }).catch(function (x) { aviso(x.message, 6000, 'error'); }); };
if (b.hasAttribute('data-otra')) confirmar('Se vuelven a calcular los números y los textos. Lo que usted editó se pierde. ¿Seguimos?', 'Preparar de nuevo').then(function (si) { if (si) hacer(); }); else hacer();
}
};
}
function vista(cont) {
cont.innerHTML = cargando('Abriendo los recaps…');
llamar(fn('Recaps'), [], false).then(function (d) { pintarSeccion(cont, d); }).catch(function (x) { cont.innerHTML = '<div class="tarjeta"><p class="error">' + e(x.message) + '</p></div>'; });
}
function todas(v) {
var l = (v.personas || []).filter(Boolean);
var m = modal('Tarjetas personales · ' + v.mesNombre, '<div class="rc rc-grid">' + l.map(function (p, k) { return '<div class="cel"><div class="marco">' + htmlTarjeta(tarjetaPersona(p, v, false), v, 0, 1, false) + '</div><button class="sec" data-k="' + k + '">↓ ' + e(p.primer || p.nombre) + '</button></div>'; }).join('') + '</div>' +
'<p style="margin-top:14px"><button data-todo>Descargar PDF con todas</button></p>', 960);
m.onclick = function (ev) {
var b = ev.target.closest('[data-k]'); if (b) { var p = l[Number(b.getAttribute('data-k'))]; tarjetaPng(p, v).then(function (bl) { descargar(p, v, bl); }); return; }
if (ev.target.closest('[data-todo]')) imprimir(v, 'gerencia', l.map(function (p) { return tarjetaPersona(p, v, false); }));
};
}
function marcas(v) {
var mk = v.marcas || {}, f = function (t) { return t ? '✓ ' + e(String(t).slice(5, 10).split('-').reverse().join('/')) : '—'; };
var filas = (v.personas || []).map(function (p) { var x = mk[p.usuario] || {}; return '<tr><td>' + e(p.nombre) + '</td><td>' + f(x.v) + '</td><td>' + f(x.d) + '</td><td>' + f(x.c) + '</td></tr>'; }).join('');
modal('Quién vio el recap de ' + v.mesNombre, '<div style="overflow-x:auto"><table style="width:100%"><thead><tr><th>Persona</th><th>Lo vio</th><th>Descargó</th><th>Compartió</th></tr></thead><tbody>' + filas + '</tbody></table></div>', 560);
}
function editor(v, cont) {
var a = v.apertura || {}, ps = (v.personas || []).filter(Boolean);
var h = '<div class="rc-ed"><p class="rc-g">Así queda lo que ve cada persona. Fuente de los textos: ' + (v.fuente === 'claude' ? 'Claude' : 'plantilla') + '. Nadie lo ve hasta que lo publique.</p>' +
'<p class="sub">Apertura</p><label>Título<input id="rcT" maxlength="160" value="' + e(a.titulo) + '"></label><label>Texto<input id="rcX" maxlength="160" value="' + e(a.texto) + '"></label><label>Debajo<input id="rcS" maxlength="160" value="' + e(a.sub) + '"></label>' +
ps.map(function (p) { return '<p class="sub">' + e(String(p.rol).indexOf(p.nombre) >= 0 ? p.rol : p.nombre + ' · ' + p.rol) + '</p><p class="rc-g" style="margin:0 0 6px">' + e((p.datos || []).join(' · ')) + '</p><label>Gracias<textarea data-g="' + e(p.usuario) + '" maxlength="300">' + e(p.gracias) + '</textarea></label><label>Frase<input data-m="' + e(p.usuario) + '" maxlength="140" value="' + e(p.motiva) + '"></label>'; }).join('') +
'<p class="sub">Publicación</p><label>Sale en el Inicio hasta el<input type="date" id="rcH" value="' + e(v.hasta || '') + '"></label>' +
'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="sec" data-g1>Guardar</button><button class="sec" data-ve>Guardar y ver</button><button data-pub>Publicar para todos</button></div></div>';
var m = modal('Recap de ' + v.mesNombre + ' ' + v.anio, h, 720);
function datos() {
var c = { apertura: { titulo: m.querySelector('#rcT').value, texto: m.querySelector('#rcX').value, sub: m.querySelector('#rcS').value }, personas: {} };
m.querySelectorAll('[data-g]').forEach(function (t) { (c.personas[t.getAttribute('data-g')] = c.personas[t.getAttribute('data-g')] || {}).gracias = t.value; });
m.querySelectorAll('[data-m]').forEach(function (t) { (c.personas[t.getAttribute('data-m')] = c.personas[t.getAttribute('data-m')] || {}).motiva = t.value; });
return c;
}
function guardar() { return api('adminRecapGuardar', v.mes, datos()).then(function (nv) { R.vistas[v.mes] = nv; return nv; }); }
m.onclick = function (ev) {
if (ev.target.closest('[data-g1]')) guardar().then(function () { aviso('Guardado.', 2500, 'exito'); }).catch(function (x) { aviso(x.message, 5000, 'error'); });
else if (ev.target.closest('[data-ve]')) guardar().then(function (nv) { visor(nv, 'gerencia'); }).catch(function (x) { aviso(x.message, 5000, 'error'); });
else if (ev.target.closest('[data-pub]')) {
var hasta = m.querySelector('#rcH').value;
confirmar('Al publicar, todo el equipo lo ve y le sale en el Inicio hasta el ' + fechaAmable(hasta || v.hasta) + '. Después no se puede editar. ¿Publicamos?', 'Publicar').then(function (si) {
if (!si) return;
pantallaCarga(guardar().then(function () { return api('adminRecapPublicar', v.mes, hasta); }), 'Recap del mes', 'Publicando…', null).then(function (d) { delete R.vistas[v.mes]; m.remove(); aviso('Recap publicado.', 4000, 'exito'); if (cont) pintarSeccion(cont, d); }).catch(function (x) { aviso(x.message, 6000, 'error'); });
});
}
};
}

function avisoHtml(info) {
return '<div class="rc-av rc-azul"><div style="position:absolute;right:-30px;top:-30px;opacity:.25;pointer-events:none">' + copo(150, C.lima) + '</div><span class="t rc-chip ' + (info.visto ? '' : 'lima') + '">' + (info.visto ? 'Recap' : 'Nuevo') + '</span>' +
'<h3>Tu recap de ' + e(info.nombre) + ' ya salió</h3><p>Así nos fue el mes pasado, en un minuto' + (info.tarjeta ? ', con una tarjeta para ti al final.' : '.') + '</p>' +
'<div class="b"><button class="v" data-r="ver">Ver recap</button>' + (info.tarjeta ? '<button class="d" data-r="bajar">Descargar</button>' : '') + '</div></div>';
}
function avisoEn(t, info) {
t.innerHTML = avisoHtml(info);
t.onclick = function (ev) {
var b = ev.target.closest('[data-r]'); if (!b) return;
if (b.getAttribute('data-r') === 'ver') abrir(info.mes, { despues: function () { info.visto = true; var c = t.querySelector('.t'); c.textContent = 'Recap'; c.classList.remove('lima'); } });
else traer(info.mes).then(function (v) { return tarjetaPng(v.personal, v).then(function (bl) { descargar(v.personal, v, bl); }); }).catch(function (x) { aviso(x.message, 4000, 'error'); });
};
}
function inicio(cont, info) {
var viejo = document.getElementById('rcIni'); if (viejo) viejo.remove();
if (!info || !info.aviso || !cont.parentNode) return;
R.tec = false;
var t = document.createElement('div'); t.id = 'rcIni'; t.className = 'contenido rc-ini';
var pd = document.getElementById('pdIni'); cont.parentNode.insertBefore(t, pd && pd.parentNode === cont.parentNode ? pd : cont); avisoEn(t, info);
if (!info.visto) cuentaMenu(1);
}
function auto(info, tec) {
if (!info || !info.aviso || document.querySelector('.rc-ov')) return;
var k = 'fa_recap_auto_' + info.mes; try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (x) {}
R.tec = !!tec; abrir(info.mes, { despues: function () { info.visto = true; var a = document.querySelector('#rcIni .t,#tRecapAv .t'); if (a) { a.textContent = 'Recap'; a.classList.remove('lima'); } } });
}
function tecAviso(cont, info) {
R.tec = true; cont.innerHTML = ''; cont.style.display = info && info.aviso ? '' : 'none';
if (info && info.aviso) avisoEn(cont, info);
cuentaMenu(info && info.aviso && !info.visto ? 1 : 0);
}
function tecVista(cont, volver) {
R.tec = true;
cont.innerHTML = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px"><button class="sec" data-volver>‹ Volver</button><h2 style="margin:0">Mis recaps</h2></div><div id="rcTecL"></div>';
cont.querySelector('[data-volver]').onclick = volver;
vista(cont.querySelector('#rcTecL'));
}

window.MOD_recap = { vista: function (cont) { R.tec = false; vista(cont); }, inicio: inicio, auto: auto, abrir: abrir, tecAviso: tecAviso, tecVista: tecVista, cuentaMenu: cuentaMenu };
})();
