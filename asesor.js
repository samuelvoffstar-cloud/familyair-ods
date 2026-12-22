(function () {
var st = document.createElement('style');
st.textContent =
'.as-estado{font-size:14px;margin-bottom:8px}.as-ctx{margin:0 0 8px;font-size:14px}' +
'.as-ver{display:flex;flex-direction:column;gap:10px;max-height:58vh;overflow-y:auto;padding:4px 2px 8px}' +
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
'.as-man{font-size:13px;margin:6px 0 0;padding-left:18px}.as-pron textarea{width:100%;font-family:ui-monospace,Menlo,monospace;font-size:13px}' +
'.ai-tabs{margin-bottom:12px}.ai-caja textarea::placeholder{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
'.ai-card{background:var(--vidrio);border:1px solid var(--borde-v);border-radius:18px;box-shadow:var(--sombra-v);display:flex;flex-direction:column;height:calc(100vh - 250px);min-height:460px;overflow:hidden;position:relative}' +
'.ai-modal .ai-card{height:min(72vh,720px);border:0;box-shadow:none;background:none}' +
'.ai-cab{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid #edf2f8}.ai-cab b{flex:1;min-width:0;font:900 15px Nunito,sans-serif;color:#0b1f3a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
'.ai-cab .ai-cab-sub{display:block;font:700 12px Nunito,sans-serif;color:#7b8796}' +
'.ai-ib{width:38px;height:38px;min-height:0;padding:0;border-radius:12px;display:inline-grid;place-items:center;background:#fff;border:1px solid #dbe6f3;color:#0a5bd6;box-shadow:none;cursor:pointer;flex:0 0 auto}' +
'.ai-ib:hover{background:#eef5ff}.ai-ib svg{width:18px;height:18px}.ai-ib.on{background:linear-gradient(135deg,#ff6b6b,#d50000);border-color:transparent;color:#fff}' +
'.ai-pill{display:inline-flex;align-items:center;gap:6px;height:36px;min-height:0;padding:0 13px;border-radius:12px;font:800 13px Nunito,sans-serif;background:#fff;border:1px solid #dbe6f3;color:#0a5bd6;box-shadow:none;cursor:pointer}.ai-pill:hover{background:#eef5ff}.ai-pill svg{width:16px;height:16px}' +
'.ai-msgs{flex:1;overflow-y:auto;padding:18px 18px 8px;display:flex;flex-direction:column;gap:16px;scroll-behavior:smooth}' +
'.ai-av{width:34px;height:34px;border-radius:12px;flex:0 0 34px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#1fb6ff,#0a6cff 55%,#0047e0);box-shadow:0 8px 16px -8px rgba(0,71,224,.7)}.ai-av svg{width:18px;height:18px}' +
'.ai-fila{display:flex;gap:10px;align-items:flex-start;max-width:100%}.ai-fila.yo{justify-content:flex-end}' +
'.as-msg{border-radius:18px;padding:12px 15px;max-width:min(760px,86%);font-size:14.5px;line-height:1.55;overflow-wrap:anywhere}' +
'.as-msg p{margin:0 0 7px}.as-msg p:last-child{margin-bottom:0}.as-msg ul,.as-msg ol{margin:4px 0 8px 20px;padding:0}.as-msg li{margin:3px 0}.as-msg .as-tit{display:block;margin:10px 0 4px;font:900 15px Nunito,sans-serif;color:#0b1f3a}' +
'.as-msg code{background:rgba(0,0,0,.06);border-radius:4px;padding:0 4px}.as-msg pre{background:#0b1f3a;color:#e6f0ff;border-radius:10px;padding:10px 12px;overflow-x:auto;font-size:12.5px;margin:6px 0}' +
'.as-msg a{color:#0a5bd6;font-weight:700}.as-msg img{max-width:220px;max-height:220px;border-radius:10px;display:block;margin-bottom:6px}' +
'.as-tabla{overflow-x:auto;margin:6px 0 8px}.as-tabla table{border-collapse:collapse;font-size:13px;min-width:100%}.as-tabla th,.as-tabla td{border:1px solid #e3eaf3;padding:5px 8px;text-align:left;vertical-align:top}.as-tabla th{background:#f3f7fc;font-weight:800}' +
'.as-msg.yo{background:linear-gradient(135deg,#1fb6ff,#0a6cff 55%,#0047e0);color:#fff;border-bottom-right-radius:6px;box-shadow:0 10px 22px -14px rgba(0,71,224,.8)}.as-msg.yo a{color:#fff}' +
'.as-msg.asesor{background:#fff;border:1px solid #e3ebf5;border-top-left-radius:6px;box-shadow:0 8px 20px -18px rgba(7,42,85,.45);flex:1;min-width:0}' +
'.ai-yo-wrap{display:flex;flex-direction:column;align-items:flex-end;gap:4px;max-width:86%}.ai-yo-wrap .as-msg{max-width:100%}' +
'.ai-yo-acc{display:flex;gap:4px;margin-top:-2px}.ai-yo-acc .ai-ib{width:28px;height:28px;border-radius:9px}.ai-yo-acc .ai-ib svg{width:14px;height:14px}.ai-yo-acc{opacity:0;transition:opacity .15s}.ai-fila.yo:hover .ai-yo-acc,.ai-fila.yo:focus-within .ai-yo-acc{opacity:1}@media (hover:none){.ai-yo-acc{opacity:1}}' +
'.ai-acc{display:flex;flex-wrap:wrap;align-items:center;gap:2px;margin-top:10px;padding-top:8px;border-top:1px solid #eef2f7}' +
'.ai-acc button{background:none;border:0;box-shadow:none;min-height:0;height:30px;padding:0 8px;border-radius:9px;color:#5f6b79;font:800 12px Nunito,sans-serif;display:inline-flex;align-items:center;gap:5px;cursor:pointer}' +
'.ai-acc button:hover{background:#eef5ff;color:#0a5bd6}.ai-acc button svg{width:15px;height:15px}.ai-acc .hecho{color:#0e7553;font:800 12px Nunito,sans-serif;padding:0 8px}.ai-acc small{margin-left:auto;color:#8592a3;font:700 11.5px Nunito,sans-serif}' +
'.ai-sig{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 0 44px}.ai-sig button{font:800 12.5px Nunito,sans-serif;padding:7px 12px;border-radius:20px;background:#eef5ff;color:#0a5bd6;border:1px solid #d4e5fb;box-shadow:none;min-height:0;cursor:pointer;text-align:left;justify-content:flex-start!important}.ai-sig button:hover{background:#e0eeff}' +
'.ai-aviso{align-self:center;font:700 12.5px Nunito,sans-serif;color:#5f6b79;background:#f3f7fc;border-radius:20px;padding:6px 12px;text-align:center}' +
'.ai-pensando{display:flex;align-items:center;gap:10px;color:#3b4a5c;font:700 13.5px Nunito,sans-serif}.ai-puntos{display:inline-flex;gap:4px}.ai-puntos i{width:7px;height:7px;border-radius:50%;background:#1fb6ff;animation:aiP 1.2s infinite ease-in-out}.ai-puntos i:nth-child(2){animation-delay:.15s;background:#0a6cff}.ai-puntos i:nth-child(3){animation-delay:.3s;background:#0047e0}' +
'@keyframes aiP{0%,80%,100%{transform:scale(.6);opacity:.5}40%{transform:scale(1);opacity:1}}' +
'.ai-pensando button{margin-left:auto;background:none;border:0;box-shadow:none;min-height:0;color:#b42318;font:800 12.5px Nunito,sans-serif;cursor:pointer;display:inline-flex;align-items:center;gap:4px}.ai-pensando button svg{width:14px;height:14px}' +
'.ai-vacio{margin:auto;max-width:640px;width:100%;text-align:center;display:grid;justify-items:center;gap:8px;padding:10px 4px}' +
'.ai-vacio .ai-av{width:64px;height:64px;border-radius:22px;flex-basis:64px}.ai-vacio .ai-av svg{width:30px;height:30px}.ai-vacio h3{margin:6px 0 0;font:900 22px Nunito,sans-serif;color:#0b1f3a}.ai-vacio p{margin:0;color:#5f6b79;font-size:14px}' +
'.ai-ideas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;margin-top:14px}' +
'.ai-idea{display:flex;gap:10px;align-items:flex-start;text-align:left;padding:12px 14px;border-radius:16px;background:#fff;border:1px solid #e3ebf5;box-shadow:0 8px 18px -16px rgba(7,42,85,.45);cursor:pointer;min-height:0;font:inherit;color:inherit;justify-content:flex-start!important;text-align:left}' +
'.ai-idea:hover{border-color:#b9d4f5;background:#f7fbff}.ai-idea i{width:30px;height:30px;border-radius:10px;flex:0 0 30px;display:grid;place-items:center;background:#eef5ff;color:#0a5bd6}.ai-idea i svg{width:16px;height:16px}' +
'.ai-idea b{display:block;font:800 13.5px Nunito,sans-serif;color:#0b1f3a}.ai-idea small{display:block;font-size:12px;color:#7b8796;margin-top:2px}' +
'.ai-pie{padding:10px 14px 14px;border-top:1px solid #edf2f8;background:linear-gradient(180deg,rgba(255,255,255,0),#fff 30%)}' +
'.ai-caja{display:flex;align-items:flex-end;gap:6px;background:#fff;border:1.5px solid #d4e2f3;border-radius:18px;padding:6px;box-shadow:0 10px 24px -20px rgba(7,42,85,.5);transition:border-color .15s,box-shadow .15s}' +
'.ai-caja:focus-within{border-color:#1fb6ff;box-shadow:0 0 0 4px rgba(31,182,255,.15)}' +
'.ai-caja textarea{flex:1;border:0;outline:0;resize:none;min-height:38px;max-height:180px;padding:9px 6px;font:600 15px Nunito,sans-serif;background:none;box-shadow:none;line-height:1.4}' +
'.ai-caja .ai-ib{border:0;background:none;color:#5f6b79}.ai-caja .ai-ib:hover{background:#eef5ff;color:#0a5bd6}.ai-caja .ai-ib.on{background:linear-gradient(135deg,#ff6b6b,#d50000);color:#fff}' +
'.ai-env{width:40px;height:40px;min-height:0;padding:0;border-radius:13px;flex:0 0 40px;display:grid;place-items:center;border:0;color:#fff;background:linear-gradient(135deg,#1fb6ff,#0a6cff 55%,#0047e0);box-shadow:0 8px 18px -8px rgba(0,110,255,.8);cursor:pointer}' +
'.ai-env:disabled{opacity:.45;box-shadow:none;cursor:default}.ai-env svg{width:19px;height:19px}' +
'.ai-adj{display:flex;flex-wrap:wrap;gap:8px;padding:2px 4px 8px}.ai-adj img{width:58px;height:58px;object-fit:cover;border-radius:10px;border:1px solid #e3ebf5}' +
'.as-mini{position:relative;display:inline-block}.as-mini button{position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:0;background:#c0392b;color:#fff;font-size:14px;line-height:22px;padding:0;cursor:pointer;min-height:0}' +
'.as-miniaturas{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px}.as-miniaturas img{width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid rgba(255,255,255,.4)}' +
'.as-pdf{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:10px;background:#fff1f0;color:#b42318;font-weight:800;font-size:12.5px;border:1px solid #fecdca}.as-msg.yo .as-pdf{background:rgba(255,255,255,.18);color:#fff;border-color:rgba(255,255,255,.35)}' +
'.ai-nota{font:700 11.5px Nunito,sans-serif;color:#8592a3;margin:6px 4px 0;display:flex;gap:10px;flex-wrap:wrap}.ai-nota .on{color:#0a5bd6}' +
'.ai-menu{position:absolute;z-index:30;min-width:230px;background:var(--vidrio);border:1px solid var(--borde-v);border-radius:14px;box-shadow:0 18px 40px -18px rgba(7,42,85,.45);padding:6px}' +
'.ai-menu button{display:flex;width:100%;align-items:center;gap:9px;background:none;border:0;box-shadow:none;min-height:0;padding:9px 10px;border-radius:10px;font:800 13px Nunito,sans-serif;color:#24364b;cursor:pointer;text-align:left}' +
'.ai-menu button:hover{background:#eef5ff;color:#0a5bd6}.ai-menu button svg{width:16px;height:16px;flex:0 0 16px}.ai-menu .sw{margin-left:auto;width:32px;height:18px;border-radius:12px;background:#d5deea;position:relative;transition:background .15s}' +
'.ai-menu .sw:after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:transform .15s}.ai-menu .sw.on{background:linear-gradient(90deg,#1fb6ff,#0a6cff)}.ai-menu .sw.on:after{transform:translateX(14px)}' +
'.ai-menu hr{border:0;border-top:1px solid #edf2f8;margin:4px 0}' +
'.ai-soltar{position:absolute;inset:0;z-index:20;display:none;place-items:center;background:rgba(238,245,255,.92);border:2px dashed #1fb6ff;border-radius:18px;font:900 16px Nunito,sans-serif;color:#0a5bd6}.ai-card.arrastrando .ai-soltar{display:grid}' +
'.ai-conv{position:fixed;inset:0;z-index:9000;pointer-events:none;background:linear-gradient(180deg,rgba(6,22,60,.42),rgba(6,22,60,.10) 40%,rgba(6,22,60,0))}' +
'.ai-gota{position:fixed;top:78px;left:50%;width:230px;height:176px;margin-left:-115px;z-index:9001;pointer-events:auto;cursor:pointer;border-radius:46% 46% 50% 50%/38% 38% 62% 62%;overflow:hidden;' +
'-webkit-backdrop-filter:blur(.8px) saturate(1.9) brightness(1.02) contrast(1.1);backdrop-filter:blur(.8px) saturate(1.9) brightness(1.02) contrast(1.1);' +
'background:radial-gradient(ellipse 62% 26% at 50% 47%,rgba(2,14,52,.88),rgba(2,14,52,.35) 70%,rgba(2,14,52,0) 100%),radial-gradient(ellipse 90% 80% at 50% 40%,rgba(160,215,255,.10),rgba(31,120,255,.16) 80%,rgba(10,80,230,.30) 100%);' +
'box-shadow:inset 0 0 0 1.2px rgba(255,255,255,.75),inset 0 -14px 22px -10px rgba(255,255,255,.9),inset 0 10px 22px -12px rgba(255,255,255,.55),inset 0 0 30px rgba(31,182,255,.25),0 26px 50px -20px rgba(0,40,140,.55),0 0 60px -10px rgba(31,140,255,.45);' +
'transform-origin:50% 0;transition:transform .5s cubic-bezier(.2,1.1,.3,1),opacity .3s;animation:aiGotaBaja .55s cubic-bezier(.2,1.1,.3,1),aiFlota 4.2s ease-in-out .55s infinite alternate}' +
'.ai-gota canvas{position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:screen}' +
'.ai-gota:after{content:"";position:absolute;left:16%;right:16%;top:7%;height:16%;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.45),rgba(255,255,255,0))}' +
'@keyframes aiGotaBaja{from{transform:scale(.3,.15);opacity:0}}@keyframes aiFlota{from{transform:translateY(-4px)}to{transform:translateY(4px)}}' +
'.ai-conv[data-e=piensa] .ai-gota,.ai-conv[data-largo] .ai-gota{animation:none;transform:scale(.3,.15);opacity:0;pointer-events:none}' +
'.ai-giro{position:fixed;top:14px;left:50%;margin-left:-19px;width:38px;height:38px;border-radius:50%;background:var(--vidrio);box-shadow:0 8px 20px -8px rgba(0,71,224,.5),inset 0 0 0 1px rgba(255,255,255,.9);z-index:9003;opacity:0;transition:opacity .25s}' +
'.ai-conv[data-e=piensa] .ai-giro{opacity:1;animation:aiGira 1.1s linear infinite}' +
'.ai-giro i{position:absolute;left:17px;top:5px;width:4px;height:4px;border-radius:50%;background:#0a6cff;transform-origin:2px 14px}' +
'@keyframes aiGira{to{transform:rotate(360deg)}}' +
'.ai-dice{position:fixed;top:270px;left:50%;transform:translateX(-50%);z-index:9002;box-sizing:border-box;width:max-content;max-width:min(560px,calc(100vw - 32px));padding:9px 16px;border-radius:16px;background:var(--vidrio);border:1px solid var(--borde-v);box-shadow:var(--sombra-v);' +
'-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);font:800 15px/1.35 Nunito,sans-serif;color:#0b1f3a;text-align:center;transition:top .35s cubic-bezier(.2,1,.3,1)}' +
'.ai-dice small{display:block;font:900 11px Nunito,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#0a6cff;margin-bottom:2px}.ai-dice span:empty{display:none}' +
'.ai-conv[data-e=habla] .ai-dice small{color:#0a6cff}.ai-conv[data-e=piensa] .ai-dice{top:64px}.ai-conv[data-largo] .ai-dice{display:none}' +
'.ai-resp{position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:9002;box-sizing:border-box;width:min(560px,calc(100vw - 24px));max-height:calc(100vh - 130px);overflow:auto;pointer-events:auto;display:none;padding:16px 18px;border-radius:24px;' +
'background:var(--vidrio);border:1px solid var(--borde-v);box-shadow:var(--sombra-v);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px)}' +
'.ai-conv[data-largo] .ai-resp{display:block}.ai-resp small{display:block;font:900 11px Nunito,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#0a6cff;margin-bottom:4px}.ai-resp p{margin:0;font:800 16px/1.4 Nunito,sans-serif;color:#0b1f3a}' +
'.ai-conv[data-fija] .ai-resp{display:block}.ai-conv[data-fija] .ai-gota{animation:none;transform:scale(.3,.15);opacity:0;pointer-events:none}.ai-conv[data-fija] .ai-dice{display:block;top:auto;bottom:86px}.ai-conv[data-fija][data-e=piensa] .ai-dice{top:auto}' +
'.ai-conv-bot{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:9002;pointer-events:auto;display:flex;gap:8px;padding:6px;border-radius:22px;background:var(--vidrio);border:1px solid var(--borde-v);box-shadow:var(--sombra-v);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}' +
'body:has(.ai-conv) #aviso{bottom:86px}' +
'.ai-conv-bot button{height:40px;padding:0 16px;border-radius:16px;font:900 14px Nunito,sans-serif;white-space:nowrap}' +
'@media (prefers-reduced-motion:reduce){.ai-gota,.ai-dice{animation:none!important;transition:none!important}.ai-conv[data-e=piensa] .ai-giro,.ai-puntos i{animation:none!important}}' +
'.ai-ing{display:flex;align-items:center;gap:12px;cursor:pointer;font:800 14px Nunito,sans-serif;color:#0b1f3a}.ai-ing .sw{flex:0 0 40px;width:40px;height:22px;border-radius:14px;background:#d5deea;position:relative;transition:background .15s}' +
'.ai-ing .sw:after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:transform .15s}.ai-ing .sw.on{background:linear-gradient(90deg,#1fb6ff,#0a6cff)}.ai-ing .sw.on:after{transform:translateX(18px)}' +
'.ai-hist{display:grid;gap:12px}.ai-hist-lista{display:grid;gap:8px}' +
'.ai-hist-it{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;background:var(--vidrio);border:1px solid var(--borde-v);box-shadow:var(--sombra-v);cursor:pointer}' +
'.ai-hist-it:hover{border-color:#b9d4f5}.ai-hist-it .ai-av{width:34px;height:34px}.ai-hist-it div{flex:1;min-width:0}.ai-hist-it b{display:block;font:800 14px Nunito,sans-serif;color:#0b1f3a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
'.ai-hist-it small{font:700 12px Nunito,sans-serif;color:#7b8796}.ai-ajustes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}.ai-ajustes>div>.tarjeta{margin-bottom:16px}' +
'@media (max-width:1000px){.ai-ajustes{grid-template-columns:1fr}}' +
'@media (max-width:700px){.ai-card{height:calc(100dvh - 330px);min-height:430px;border-radius:16px}.ai-msgs{padding:14px 10px 6px}.ai-ideas{grid-template-columns:1fr}.ai-idea:nth-child(n+4){display:none}' +
'.as-msg{max-width:100%;font-size:15px}.ai-fila .ai-av{display:none}.ai-sig{margin-left:0}.ai-pie{padding:8px 8px 10px}.ai-vacio h3{font-size:19px}.ai-cab{padding:10px 12px}}';
document.head.appendChild(st);

var SVG = {
copiar: '<svg class="i1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 3h9a2 2 0 0 1 2 2v12h-2V5H8zM5 7h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm0 2v10h9V9z"/></svg>',
bien: '<svg class="i1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21h3V9H2zm20-11a2 2 0 0 0-2-2h-6.3l1-4.6V3l-1-1L7 9v12h10a2 2 0 0 0 1.8-1.2l3-7.1c.1-.2.2-.5.2-.7z"/></svg>',
mal: '<svg class="i1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 3h-3v12h3zM2 14a2 2 0 0 0 2 2h6.3l-1 4.6V21l1 1L17 15V3H7a2 2 0 0 0-1.8 1.2l-3 7.1c-.1.2-.2.5-.2.7z"/></svg>',
pdf: '<svg class="i1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V9h5.5z"/></svg>',
puntos: '<svg class="i1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
enviar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
reloj: '<svg class="i1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
ajustes: '<svg class="i1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
archivar: '<svg class="i1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10h14V9M10 13h4"/></svg>'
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
var CTX = null, FUENTES = [], TURNO_VOZ = 0, VOLUMEN = 2.4, AL_SONAR = null, ANALIZA = null, ANA_CTX = null;
function audioListo() {
try { if (!CTX) { var C = window.AudioContext || window.webkitAudioContext; if (C) CTX = new C(); } if (CTX && CTX.state !== 'running' && CTX.state !== 'closed') CTX.resume(); } catch (e) { CTX = null; }
}
var CTX_MALO = false;
function sonidoNuevo(motivo) {
traza('ctx.nuevo:' + motivo);
var viejo = CTX; CTX = null; ANALIZA = null; ANA_CTX = null; CTX_MALO = false;
try { if (viejo && viejo.state !== 'closed') viejo.close(); } catch (e) {}
audioListo();
return CTX;
}
function callar() {
TURNO_VOZ++; MUL_SONANDO = null;
FUENTES.forEach(function (f) { try { f.onended = null; f.stop(); } catch (e) {} });
FUENTES = [];
}
function analizador() {
if (ANALIZA && ANA_CTX === CTX) return ANALIZA;
try { ANALIZA = CTX.createAnalyser(); ANALIZA.fftSize = 256; ANALIZA.connect(CTX.destination); ANA_CTX = CTX; return ANALIZA; } catch (e) { return CTX.destination; }
}
function nivelVoz() {
if (!ANALIZA || ANA_CTX !== CTX || !FUENTES.length) return 0;
var d = new Uint8Array(ANALIZA.fftSize), s = 0; ANALIZA.getByteTimeDomainData(d);
for (var i = 0; i < d.length; i++) { var v = (d[i] - 128) / 128; s += v * v; }
return Math.min(1, Math.sqrt(s / d.length) * 4);
}
function gotaAirton(cv) {
var x = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), est = 'habla', niv = 0, amp = 0.3, t0 = performance.now(), vivo = true;
var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var LUCES = [['0,190,255', 0, 1.0], ['40,90,255', 1.3, 0.9], ['0,71,224', 2.6, 0.8], ['120,215,255', 3.9, 0.65], ['255,255,255', 5.1, 0.8]]; // v70: solo azules (agua eléctrica)
function borron(cx, cy, rx, ry, rot, col, a) {
x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(Math.max(rx, 1), Math.max(ry, 1));
var g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(0.45, 'rgba(' + col + ',' + a * 0.45 + ')'); g.addColorStop(1, 'rgba(' + col + ',0)');
x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, Math.PI * 2); x.fill(); x.restore();
}
function cuadro(ahora) {
if (!vivo) return;
var W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
if (!W || !H) { requestAnimationFrame(cuadro); return; }
if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
if (est === 'habla') niv = Math.max(niv * 0.85, nivelVoz()); else niv *= 0.94;
var t = quieto ? 0 : (ahora - t0) / 1000, meta = est === 'habla' ? 0.35 + niv * 0.65 : 0.25 + niv * 0.75;
amp += (meta - amp) * 0.15;
x.clearRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
var cx = W / 2, cy = H * 0.46;
LUCES.forEach(function (l, i) {
var f = t * (0.9 + i * 0.17) + l[1];
var dx = Math.sin(f) * W * 0.12, dy = Math.sin(f * 1.3) * H * 0.05 * amp;
var rx = W * (0.3 + 0.08 * Math.sin(f * 0.7)) * (0.8 + amp * 0.4), ry = H * (0.05 + 0.08 * amp) * (i === 4 ? 0.55 : 1);
borron(cx + dx, cy + dy, rx, ry, Math.sin(f * 0.8) * 0.18 * (0.4 + amp), l[0], l[2]);
});
borron(cx + Math.sin(t * 1.7) * W * 0.05, cy, W * 0.14 * (0.8 + amp * 0.5), H * 0.022, 0, '255,255,255', 0.95);
requestAnimationFrame(cuadro);
}
requestAnimationFrame(cuadro);
return { estado: function (e) { est = e; }, empuje: function (n) { niv = Math.max(niv, Math.min(1, n)); }, parar: function () { vivo = false; } };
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
var PAUSA_DESDE = 0.2, PAUSA_MAX = 0.15;
function apretar(a) {
try {
var sr = a.sampleRate, d = a.getChannelData(0), n = d.length, fr = Math.max(1, Math.round(sr * 0.01)), nf = Math.floor(n / fr), sil = new Uint8Array(nf), f, i;
var rms = new Float32Array(nf);
for (f = 0; f < nf; f++) { var s2 = 0; for (i = f * fr; i < (f + 1) * fr; i++) s2 += d[i] * d[i]; rms[f] = Math.sqrt(s2 / fr); }
var ord = Array.prototype.slice.call(rms).sort(function (x, y) { return x - y; }), alto = ord[Math.floor(nf * 0.9)] || 0, umbral = Math.min(0.03, Math.max(0.01, alto * 0.08));
for (f = 0; f < nf; f++) sil[f] = rms[f] < umbral ? 1 : 0;
var cortes = [], f0 = -1, deja = Math.round(PAUSA_MAX / 2 * sr);
for (f = 0; f <= nf; f++) {
if (f < nf && sil[f]) { if (f0 < 0) f0 = f; continue; }
if (f0 > 0 && f < nf && (f - f0) * fr > PAUSA_DESDE * sr) cortes.push([f0 * fr + deja, f * fr - deja]);
f0 = -1;
}
if (!cortes.length) return a;
var quita = cortes.reduce(function (x, c) { return x + c[1] - c[0]; }, 0), out = CTX.createBuffer(a.numberOfChannels, n - quita, sr);
for (var ch = 0; ch < a.numberOfChannels; ch++) {
var src = a.getChannelData(ch), dst = out.getChannelData(ch), k = 0, pos = 0;
cortes.forEach(function (c) { dst.set(src.subarray(pos, c[0]), k); k += c[0] - pos; pos = c[1]; });
dst.set(src.subarray(pos), k);
}
return out;
} catch (e) { return a; }
}
function tocar(lista, bien, mal, turno, mul, yaRevisado, nuevo) {
lista = (Array.isArray(lista) ? lista : [lista]).filter(Boolean);
if (!CTX || !lista.length) { if (mal) mal(); return; }
if (!yaRevisado && ES_IOS && AL_TRABADO && CTX.state === 'suspended') {
try { CTX.resume(); } catch (e) {}
return setTimeout(function () {
if (CTX && CTX.state === 'running') return tocar(lista, bien, mal, turno, mul, true, nuevo);
traza('voz.sinToque'); avisarSonido('sonido sin toque (suspended) · pide toque');
if (AL_TRABADO) AL_TRABADO();
if (bien) bien();
}, 400);
}
Promise.all(lista.map(decodificar)).then(function (audios) {
audios = audios.map(apretar);
var sonar = function (intento) {
sonidoListo(function () {
if (turno != null && (turno !== TURNO_VOZ || FUENTES.length || (mul && mul.cortada))) { if (mal) mal(); return; }
if (!CTX) { if (mal) mal(); return; }
var t = CTX.currentTime + 0.05, ultimo = null, c0 = CTX.currentTime, ctx0 = CTX, terminado = false;
audios.forEach(function (a, k) {
var src = CTX.createBufferSource(), g = CTX.createGain(), comp = CTX.createDynamicsCompressor(), b = bordes(a);
src.buffer = a; g.gain.value = VOLUMEN; src.connect(g); g.connect(comp); comp.connect(analizador()); src._g = g;
src.start(t, b.ini, b.dur); t += b.dur + (k < audios.length - 1 ? 0.18 : 0);
FUENTES.push(src); ultimo = src;
});
if (mul) mul.fin = t; // v80: cuándo termina la frase de espera
if (AL_SONAR) { AL_SONAR(); AL_SONAR = null; }
traza('voz+' + (intento ? 'R' : ''));
if (ultimo) ultimo.onended = function () { terminado = true; FUENTES = []; traza('voz='); if (bien) bien(); };
if (ultimo) setTimeout(function () {
if (terminado || CTX !== ctx0 || FUENTES.indexOf(ultimo) < 0 || CTX.currentTime - c0 > 0.25) return;
var estado = String(CTX.state); traza('voz.trabada');
FUENTES.forEach(function (f) { try { f.onended = null; f.stop(); } catch (e) {} });
FUENTES = [];
if (estado === 'running') CTX_MALO = true;
if (!intento && !nuevo && estado === 'running' && sonidoNuevo('voz')) { avisarSonido('sonido trabado (running) · sonido nuevo'); return tocar(lista, bien, mal, turno, mul, false, true); }
if (!intento) return reanudarPaciente(3000, function () { avisarSonido('sonido trabado (' + estado + ') · se reanudó'); sonar(1); }, function () {
avisarSonido('sonido trabado (' + estado + ') · pide toque');
if (AL_TRABADO) AL_TRABADO();
if (bien) bien();
});
avisarSonido('sonido trabado (' + estado + ') · siguió sin voz');
if (AL_TRABADO) AL_TRABADO();
if (bien) bien();
}, 1500);
});
};
sonar(0);
}).catch(function () { if (mal) mal(); });
}
var AL_TRABADO = null;
function reanudarPaciente(ms, ok, no) {
var ini = Date.now();
(function otra() {
if (!CTX) return no();
if (CTX.state === 'running') return ok();
try { CTX.resume(); } catch (e) {}
if (Date.now() - ini >= ms) return no();
setTimeout(otra, 500);
})();
}
function desbloquearSonido() {
if (CTX_MALO && CTX) sonidoNuevo('toque'); // v93: dentro del toque, el sonido nuevo sí arranca
audioListo();
try { var b = CTX.createBuffer(1, 1, 22050), s = CTX.createBufferSource(); s.buffer = b; s.connect(CTX.destination); s.start(0); } catch (e) {}
}
var SONIDO_AVISOS = {};
function avisarSonido(txt) {
var k = txt.replace(/\(.*?\)/, ''); if (SONIDO_AVISOS[k]) return; SONIDO_AVISOS[k] = true;
try { api('adminAirtonOido', { error: 'voz', equipo: equipoIng(), como: comoIng(), gesto: true, nota: txt }).catch(function () {}); } catch (e) {}
}
var MIC_IOS_MS = 1000; // v87: 1 s, para que el saludo salga después del sonido del iPhone al cerrar el dictado
function sonidoListo(luego) {
var hecho = false, ir = function () { if (!hecho) { hecho = true; luego(); } };
var falta = ES_IOS ? MIC_IOS_MS - (Date.now() - ULTIMO_CORTE) : 0;
setTimeout(function () {
if (!CTX || CTX.state === 'running') return ir();
try { var pr = CTX.resume(); if (pr && pr.then) { pr.then(ir, ir); setTimeout(ir, 600); } else ir(); } catch (e) { ir(); }
}, Math.max(0, falta));
}
function apagarMuletilla(luego) {
var m = MUL_SONANDO, queda = m && m.fin && CTX && FUENTES.length ? m.fin - CTX.currentTime : -1;
if (queda > 0 && queda < 0.8) { m.cortada = true; MUL_SONANDO = null; setTimeout(function () { FUENTES = []; luego(); }, Math.round(queda * 1000) + 40); return; }
if (MUL_SONANDO) MUL_SONANDO.cortada = true; // si aún está cargando, ya no suena
MUL_SONANDO = null;
var ahora = CTX ? CTX.currentTime : 0;
FUENTES.forEach(function (f) {
try { f.onended = null; if (f._g) { f._g.gain.setValueAtTime(f._g.gain.value, ahora); f._g.gain.linearRampToValueAtTime(0, ahora + 0.18); } f.stop(ahora + 0.2); } catch (e) { try { f.stop(); } catch (e2) {} }
});
FUENTES = [];
setTimeout(luego, 200);
}
var AVISO_SIN_VOZ = 0, VOZ_CAIDA_HASTA = 0, AL_SIN_VOZ = null;
function vozCaida() { return Date.now() < VOZ_CAIDA_HASTA; }
function sinVoz(fin, e) {
VOZ_CAIDA_HASTA = Date.now() + 60000;
if (AL_SIN_VOZ) { var a = AL_SIN_VOZ; AL_SIN_VOZ = null; a(); }
else if (Date.now() - AVISO_SIN_VOZ > 300000) { AVISO_SIN_VOZ = Date.now(); aviso('La voz de Airton no respondió. La respuesta queda en pantalla.' + (e && e.message && tieneRol('ADMIN') ? ' (' + e.message + ')' : ''), 6000, 'error'); }
if (fin) fin();
}
function pedirVoz(textos) {
return api('adminAsesorVoz', textos).then(function (r) { VOZ_CAIDA_HASTA = 0; return r; }, function (e) {
if (/VOZ_NO_DISPONIBLE/.test(e && e.message)) throw e;
return api('adminAsesorVoz', textos);
});
}
function hablar(texto, fin, vozInicio, conMuletilla) {
if (MUL_SONANDO) { apagarMuletilla(function () { hablar(texto, fin, vozInicio, conMuletilla); }); return; }
callar();
var turno = ++TURNO_VOZ, listo = false, calla = function () {}, acabar = function () { calla(); if (listo) return; listo = true; if (fin) fin(); };
var sonar = function (l) {
calla(); if (turno !== TURNO_VOZ) return;
if (MUL_SONANDO) { apagarMuletilla(function () { if (turno === TURNO_VOZ) sonar(l); }); return; }
tocar(l, function () { VOZ_CAIDA_HASTA = 0; acabar(); }, function () { sinVoz(acabar); });
};
var pedir = function () {
traza('voz.pide'); if (conMuletilla) calla = muletillasPensando();
pedirVoz([plano(texto)]).then(function (r) { sonar(r.audios); }).catch(function (e) { if (turno === TURNO_VOZ) sinVoz(acabar, e); });
};
if (!CTX) audioListo();
if (!CTX) return sinVoz(acabar);
if (vozInicio === false) return sinVoz(acabar, new Error('VOZ_NO_DISPONIBLE'));
if (!vozInicio && MUL && MUL[texto]) { traza('voz.grabada'); return tocar(MUL[texto], acabar, pedir); }
if (vozInicio && (vozInicio.audioResto || !vozInicio.resto)) return tocar([vozInicio.audio, vozInicio.audioResto], acabar, function () { pedir(); });
if (vozInicio) {
var resto = pedirVoz([plano(vozInicio.resto)]); resto.catch(function () {});
return tocar(vozInicio.audio, function () {
if (turno !== TURNO_VOZ) return;
resto.then(function (r) { sonar(r.audios); }).catch(function (e) { sinVoz(acabar, e); });
}, function () { pedir(); });
}
pedir();
}
var FRASES = {
saludo: [['Buenas, {nombre}. ¿En qué le ayudo?'], ['Aquí estoy, {nombre}. Cuénteme.'], ['Dígame, {nombre}, lo escucho.'], ['Con gusto, ¿qué revisamos?'], ['Hola, {nombre}. ¿Qué necesita?'],
['Aquí estoy. ¿En qué le puedo colaborar?'], ['Cuénteme, ¿qué tenemos pendiente?'], ['Buenos días, {nombre}. ¿Por dónde empezamos?', 'm'], ['Buenas tardes, {nombre}. ¿En qué le ayudo?', 't'], ['Buenas noches, {nombre}. ¿Qué necesita?', 'n']],
espera1: [['Claro, ya lo reviso.'], ['Con gusto, déjeme consultarlo.'], ['Un momento, por favor.'], ['Permítame un segundo.'], ['Ya lo consulto.'], ['Listo, lo reviso de inmediato.'], ['Déjeme verificar.'], ['Enseguida le digo.'],
['Ya mismo lo miro.'], ['Perfecto, lo consulto.'], ['Un segundo, ya lo busco.'], ['Voy a revisarlo.']],
espera2: [['Ya casi lo tengo.'], ['Un momento más, por favor.'], ['Estoy terminando de revisar.'], ['Ya le confirmo.'], ['Estoy organizando la información.'], ['Ya estoy terminando.'], ['Me falta poco.'], ['Enseguida le cuento.']],
tema: [['Estoy revisando la cartera.', '', 'cartera'], ['Estoy revisando la orden.', '', 'orden'], ['Estoy consultando la agenda.', '', 'agenda'], ['Estoy revisando cómo van los técnicos.', '', 'tecnicos']],
cierre: [['Con gusto, {nombre}. Quedo atento.'], ['Listo, cualquier cosa me avisa.'], ['A la orden, {nombre}.'], ['Con mucho gusto.'], ['Perfecto, aquí estoy si necesita algo más.'],
['Quedo pendiente, {nombre}.'], ['Con gusto. Que le vaya muy bien.'], ['Que tenga buen día, {nombre}.', 'm'], ['Que tenga buena tarde, {nombre}.', 't'], ['Que tenga buena noche, {nombre}.', 'n']],
otra: [['¿Le puedo ayudar con algo más?'], ['Listo. ¿Le ayudo con algo más?'], ['Perfecto. ¿Algo más en lo que le pueda colaborar?'], ['Con gusto. ¿Necesita algo más?']]
};
var ORDEN_GRABAR = ['saludo', 'cierre', 'otra', 'espera1', 'espera2', 'tema'];
function primerNombre() { return String((SES && SES.nombre) || '').trim().split(/\s+/)[0] || ''; }
function textoFrase(f) {
var n = primerNombre();
return n ? f.replace(/\{nombre\}/g, n) : f.replace(/,?\s*\{nombre\}/g, '').replace(/\s+([?.,!])/g, '$1');
}
function momentoDia() { var h = new Date().getHours(); return h < 12 ? 'm' : h < 19 ? 't' : 'n'; }
function frasesDe(grupo, todas) {
var m = momentoDia();
return FRASES[grupo].filter(function (x) { return todas || !x[1] || x[1] === m; }).map(function (x) { return textoFrase(x[0]); });
}
function todasFrases() {
var g = ORDEN_GRABAR.map(function (k) { return frasesDe(k, true); }), l = [], max = Math.max.apply(null, g.map(function (x) { return x.length; }));
for (var i = 0; i < max; i++) g.forEach(function (x) { if (x[i]) l.push(x[i]); });
return l;
}
var ROTA = null;
function rotacion() { if (!ROTA) { try { ROTA = JSON.parse(localStorage.getItem('fa_airton_rota') || '{}') || {}; } catch (e) { ROTA = {}; } } return ROTA; }
function marcarDicha(grupo, t) {
var r = rotacion(), l = (r[grupo] || []).filter(function (x) { return x !== t; });
l.push(t); r[grupo] = l.slice(-4);
try { localStorage.setItem('fa_airton_rota', JSON.stringify(r)); } catch (e) {}
}
function elegirFrase(grupo, soloGrabadas) {
var lista = frasesDe(grupo), rec = rotacion()[grupo] || [], ultima = rec[rec.length - 1];
var grab = function (t) { return MUL && MUL[t]; }, nueva = function (t) { return rec.indexOf(t) < 0; };
var c = lista.filter(function (t) { return grab(t) && nueva(t); });
if (!c.length) c = lista.filter(function (t) { return grab(t) && t !== ultima; });
if (!c.length && !soloGrabadas) c = lista.filter(nueva);
if (!c.length && !soloGrabadas) c = lista;
if (!c.length) return '';
var t = c[Math.floor(Math.random() * c.length)];
marcarDicha(grupo, t);
return t;
}
var PASO_ACTUAL = '';
function fraseTema() {
var p = PASO_ACTUAL, k = /cartera/i.test(p) ? 'cartera' : /^Abriendo la /i.test(p) ? 'orden' : /agenda/i.test(p) ? 'agenda' : /t[eé]cnicos/i.test(p) ? 'tecnicos' : '';
var x = k && FRASES.tema.filter(function (f) { return f[2] === k; })[0], t = x ? textoFrase(x[0]) : '';
return t && MUL && MUL[t] ? t : '';
}
var BD_FRASES = null;
function bdFrases() {
if (BD_FRASES) return BD_FRASES;
BD_FRASES = new Promise(function (ok, mal) {
try {
var rq = indexedDB.open('fa_airton', 1);
rq.onupgradeneeded = function () { rq.result.createObjectStore('frases', { keyPath: 'k' }); };
rq.onsuccess = function () { ok(rq.result); }; rq.onerror = function () { mal(rq.error); };
} catch (e) { mal(e); }
});
BD_FRASES.catch(function () { BD_FRASES = null; });
return BD_FRASES;
}
function cargarFrases(pref) {
return bdFrases().then(function (db) {
return new Promise(function (ok) {
var m = {}, rq = db.transaction('frases').objectStore('frases').getAll();
rq.onsuccess = function () { (rq.result || []).forEach(function (x) { if (x.k.indexOf(pref) === 0) m[x.k.slice(pref.length)] = x.a; }); ok(m); };
rq.onerror = function () { ok(m); };
});
}).catch(function () { return {}; });
}
function guardarFrase(pref, t, a) {
bdFrases().then(function (db) {
var st = db.transaction('frases', 'readwrite').objectStore('frases');
st.put({ k: pref + t, a: a });
}).catch(function () {});
}
function limpiarFrasesViejas(pref) {
try { Object.keys(localStorage).forEach(function (k) { if (/^fa_airton_mul_v\d+_/.test(k)) localStorage.removeItem(k); }); } catch (e) {}
bdFrases().then(function (db) {
var st = db.transaction('frases', 'readwrite').objectStore('frases'), rq = st.getAllKeys();
rq.onsuccess = function () { (rq.result || []).forEach(function (k) { if (String(k).indexOf(pref) !== 0) st.delete(k); }); };
}).catch(function () {});
}
var MUL = null, VOZ_CLAVE = '', MUL_PIDIENDO = false, CONV_ACTIVA = false;
var SALUDO_RE = /^(hola|buenas|buenos d[ií]as|buenas tardes|buenas noches|buen d[ií]a|qu[eé] m[aá]s|hey)( airton)?[\s,.!¡¿?]*$/i;
var MUL_LISTO = false, MUL_REINTENTO = 0, MUL_SONANDO = null;
function ponerVozClave(k) { if (!k || k === 'charonestilo' || k === VOZ_CLAVE) return; VOZ_CLAVE = k; MUL = null; MUL_LISTO = false; prepararMuletillas(); }
function prepararMuletillas() {
if (MUL_LISTO || MUL_PIDIENDO || !CTX || !VOZ_CLAVE || Date.now() < MUL_REINTENTO) return;
var pref = 'v8_' + VOZ_CLAVE + '_' + ((SES && SES.usuario) || '') + '|';
MUL_PIDIENDO = true;
cargarFrases(pref).then(function (m) {
MUL = MUL || {};
Object.keys(m).forEach(function (t) { MUL[t] = m[t]; });
limpiarFrasesViejas(pref);
var faltan = todasFrases().filter(function (f) { return !MUL[f]; });
(function siguiente() {
if (CONV_ACTIVA) return setTimeout(siguiente, 15000);
if (!faltan.length) { MUL_PIDIENDO = false; MUL_LISTO = true; return; }
var lote = faltan.slice(0, 6);
api('adminAirtonFrases', lote, true).then(function (r) {
Object.keys(r.audios || {}).forEach(function (f) { if (r.principal || !r.grabadas) { MUL[f] = r.audios[f]; guardarFrase(pref, f, r.audios[f]); } });
faltan = faltan.filter(function (f) { return !MUL[f]; });
if (r.error || (r.grabadas && !r.principal)) {
MUL_PIDIENDO = false; MUL_REINTENTO = Date.now() + (/cupo/.test(r.error || '') ? 600000 : 120000); return;
}
setTimeout(siguiente, r.grabadas ? 15000 : 300);
}).catch(function (e) {
MUL_PIDIENDO = false; MUL_REINTENTO = Date.now() + (/cupo/.test(e && e.message) ? 600000 : 120000);
});
})();
});
}
function hablarCorto(frase, fin) {
var ya = false, seguir = function () { if (ya) return; ya = true; if (fin) fin(); };
if (!(MUL && MUL[frase]) && vozCaida()) { setTimeout(seguir, 1200); return; }
var guarda = setTimeout(function () { if (!FUENTES.length) { callar(); seguir(); } }, 6000);
hablar(frase, function () { clearTimeout(guarda); seguir(); });
}
function muletillasPensando(retraso) {
var timers = [[2000 + (retraso || 0), 'espera1'], [9000 + (retraso || 0), 'espera2']].map(function (x) {
return setTimeout(function () {
if (!MUL || FUENTES.length) return;
var f = (x[1] === 'espera2' && fraseTema()) || elegirFrase(x[1], true), yo = {};
if (!f) return;
MUL_SONANDO = yo;
var listo = function () { if (MUL_SONANDO !== yo) return; MUL_SONANDO = null; if (yo.luego) yo.luego(); };
tocar(MUL[f], listo, listo, TURNO_VOZ, yo);
}, x[0]);
});
return function (solo) { timers.forEach(function (t, i) { if (!solo || (solo === 'espera2' && i === 1)) clearTimeout(t); }); };
}

var DICTADO = [[/\berre\s*cuatro\s*diez\s*a\b|\br\s*-?\s*410\s*a?\b/gi, 'R-410A'], [/\berre\s*treinta\s*y\s*dos\b|\br\s*-?\s*32\b/gi, 'R-32'], [/\berre\s*veintid[oó]s\b|\br\s*-?\s*22\b/gi, 'R-22'],
[/\bmini\s*e?split\b/gi, 'mini split'], [/\bcasete\b/gi, 'cassette'], [/\bpe\s*ese\s*i\b/gi, 'psi'], [/\bmidea\b/gi, 'Midea'], [/\bjaisens\b|\bhai\s*sense\b/gi, 'Hisense'],
[/\bo\s*de\s*ese\s*(\d+)/gi, 'ODS-$1'], [/\bsiigo\b|\bsigo\b(?= de| la factura)/gi, 'Siigo'], [/\baire?ton\b|\bayrton\b/gi, 'Airton']];
function corregir(t) { DICTADO.forEach(function (d) { t = t.replace(d[0], d[1]); }); return t; }
var OYENDO = null;
var ING = null, ING_NEGADO = false;
var ING_GESTO = false, ING_NEG_TOQUE = 0, ING_PAUSA = 0, ING_AVISADO = false, ING_TOQUE = 0;
function equipoIng() {
var u = navigator.userAgent || '';
var so = /iPhone|iPad|iPod/.test(u) ? 'iPhone' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : 'otro';
var nav = /CriOS|Chrome/.test(u) ? 'Chrome' : /FxiOS|Firefox/.test(u) ? 'Firefox' : /Safari/.test(u) ? 'Safari' : 'otro';
return so + ' · ' + nav;
}
function comoIng() { try { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone ? 'app instalada' : 'navegador'; } catch (e) { return ''; } }
function avisarOido(error, gesto, nota) {
if (ING_AVISADO) return;
ING_AVISADO = true;
try { api('adminAirtonOido', { error: error, equipo: equipoIng(), como: comoIng(), gesto: !!gesto, nota: nota || '' }).catch(function () {}); } catch (e) {}
}
var NOMBRE_AIRTON = '(?:airton|ayrton|airtón|aírton|hairton|aitor|air ton|ayr ton|hilton|elton|arton|airto)';
var SALUDO_ANTES = '(?:oye|oiga|hola|ey|hey|buenas|buenos d[ií]as|buen d[ií]a|buenas tardes|buenas noches|qu[eé] m[aá]s|qu[eé] hubo|quiubo)';
var PALABRA_RE = new RegExp('^\\s*(?:' + SALUDO_ANTES + '[\\s,.!¡]+)?(?:ingeniero(?:[\\s,.]+' + NOMBRE_AIRTON + ')?|' + NOMBRE_AIRTON + ')(?![a-záéíóúñ])[\\s,.:;!¡¿?]*([\\s\\S]*)$', 'i');
var NOMBRE_MEDIO_RE = new RegExp('(^|[\\s,.¿¡!?]+)(?:(\\S+)[\\s,]+)?' + NOMBRE_AIRTON + '(?![a-záéíóúñ])', 'i');
var NO_ANTES = /^(a|al|de|del|con|le|el|la|los|las|en|para|por|sin|que|un|una|mi|su|tu|hotel|se[nñ]or|don)$/i;
var ATENCION_RE = /^(ay[uú]da(me)?|ay[uú]deme|una pregunta|tengo una pregunta|te pregunto|le pregunto|est[aá]s? ah[ií]|me escuchas?|me oyes?|me oye|necesito (ayuda|algo|un favor)|un favor|por favor|oye|oiga|ven|venga|despierta)[\s,.!?¿¡]*$/i;
function llamado(texto) {
texto = String(texto || '');
var m = PALABRA_RE.exec(texto), resto = null;
if (m) resto = m[1];
else {
var k = NOMBRE_MEDIO_RE.exec(texto);
if (k && !(k[2] && NO_ANTES.test(k[2].replace(/[^a-záéíóúñ]/gi, '')))) {
var antes = texto.slice(0, k.index + k[1].length + (k[2] ? k[2].length : 0)).trim(), despues = texto.slice(k.index + k[0].length).replace(/^[\s,.:;!¡¿?]+/, '').trim();
resto = despues.split(/\s+/).length >= 2 ? despues : (antes + ' ' + despues).trim();
}
}
if (resto === null) return null;
resto = corregir(resto.trim());
return ATENCION_RE.test(resto) ? '' : resto;
}
function pararIngeniero() { if (ING) { traza('ing.off'); var r = ING; ING = null; ULTIMO_CORTE = Date.now(); r.parar(); } }
var ING_ESPERA_MS = 600;
function oirIngeniero(alOir, puede) {
if (ING || ING_NEGADO || ING_GESTO || Date.now() < ING_PAUSA || !RECONOCER || OYENDO || document.hidden || !puede()) return;
var rec = new RECONOCER(), vivo = true, espera = null, conToque = Date.now() - ING_TOQUE < 1000;
rec.lang = 'es-CO'; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 3;
var disparar = function (resto) {
if (!vivo) return;
clearTimeout(espera); vivo = false; ING = null; ULTIMO_CORTE = Date.now(); try { rec.abort(); } catch (e) {}
setTimeout(function () { alOir(resto); }, 60);
};
rec.onresult = function (ev) {
clearTimeout(espera); espera = null;
for (var i = ev.resultIndex; i < ev.results.length; i++) {
var resto = null;
for (var a = 0; a < ev.results[i].length && resto === null; a++) resto = llamado(ev.results[i][a].transcript);
if (resto === null) continue;
if (ev.results[i].isFinal) return disparar(resto);
if (!resto) espera = setTimeout(function () { disparar(''); }, ING_ESPERA_MS);
return;
}
};
rec.onerror = function (ev) {
var err = String(ev.error || '');
if (/not-allowed|service-not-allowed/.test(err)) {
vivo = false;
if (conToque) { if (++ING_NEG_TOQUE >= 3) ING_NEGADO = true; } else ING_GESTO = true;
avisarOido(err, conToque);
} else if (err === 'audio-capture') { vivo = false; ING_PAUSA = Date.now() + 3000; avisarOido(err, conToque); }
};
rec.onstart = function () { ING_NEG_TOQUE = 0; };
rec.onend = function () { clearTimeout(espera); if (ING && ING.rec === rec) ING = null; if (vivo) setTimeout(function () { oirIngeniero(alOir, puede); }, 100); };
ING = { rec: rec, parar: function () { vivo = false; clearTimeout(espera); try { rec.abort(); } catch (e) {} } };
try { rec.start(); } catch (e) { ING = null; if (!conToque) ING_GESTO = true; avisarOido('start: ' + (e && e.name || 'error'), conToque, e && e.message); }
}
var INST = { seccion: null, fondo: null }, OIDO_INI = false;
function ingEncendido() { try { return !!SES && localStorage.getItem('fa_airton_ingeniero_' + SES.usuario) === '1'; } catch (e) { return false; } }
function hayConversando() { return [INST.seccion, INST.fondo].some(function (x) { return x && x.vivo() && x.ocupado(); }); }
function puedeOir() { return !!(SES && tieneRol('ADMIN') && ingEncendido() && !OYENDO && !document.hidden && !hayConversando()); }
function destinoPalabra() {
if (INST.seccion && INST.seccion.vivo()) return INST.seccion;
if (!INST.fondo || !INST.fondo.vivo()) {
var d = document.createElement('div'); d.className = 'ai-fondo'; d.hidden = true; document.body.appendChild(d);
chat(d, null, null, { fondo: true });
}
return INST.fondo;
}
function escucharGlobal() {
if (!RECONOCER || !puedeOir()) return;
oirIngeniero(function (resto) { if (!puedeOir()) return; var x = destinoPalabra(); if (x) x.despertar(resto); }, puedeOir);
}
function oido() {
if (OIDO_INI || !RECONOCER) return;
OIDO_INI = true;
var sonidoAlToque = function () { if (ingEncendido() && (!CTX || CTX.state !== 'running' || CTX_MALO)) desbloquearSonido(); };
['pointerdown', 'touchend', 'click'].forEach(function (ev) { document.addEventListener(ev, sonidoAlToque, true); });
document.addEventListener('visibilitychange', function () { if (document.hidden) pararIngeniero(); else setTimeout(escucharGlobal, 300); });
document.addEventListener('fa-ingeniero', function () { ING_NEGADO = false; ING_GESTO = false; ING_NEG_TOQUE = 0; ING_TOQUE = Date.now(); if (ingEncendido()) escucharGlobal(); else pararIngeniero(); });
document.addEventListener('pointerdown', function (e) {
if (!ingEncendido() || ING || ING_NEGADO) return;
var ctl = e && e.target && e.target.closest ? e.target.closest('button,[role=switch],label') : null;
if (ctl && ctl.closest('[class^="ai-"],[class*=" ai-"]')) return;
ING_TOQUE = Date.now(); ING_GESTO = false; ING_PAUSA = 0;
escucharGlobal();
}, true);
document.addEventListener('pointerdown', function () { audioListo(); if (ingEncendido()) setTimeout(prepararMuletillas, 1500); }, { once: true });
if (!VOZ_CLAVE) api('adminAsesorEstado').then(function (e) { if (e && !VOZ_CLAVE) ponerVozClave(e.vozClave); }).catch(function () {});
setInterval(function () { if (!ING) escucharGlobal(); }, 1500);
setTimeout(escucharGlobal, 800);
}
var ULTIMAS_ALT = [];
var CIERRE_FUERTE = ['muchisimas gracias', 'muchas gracias', 'mil gracias', 'gracias', 'chao', 'chau', 'adios', 'hasta luego', 'hasta manana', 'hasta pronto', 'nos vemos',
'eso es todo', 'eso era todo', 'eso era', 'era todo', 'nada mas', 'ya no mas', 'no mas', 'listo', 'ya esta', 'terminar conversacion', 'terminar', 'termina', 'terminemos', 'fin de la conversacion', 'cerrar', 'apagate'];
var CIERRE_SUAVE = ['ok', 'okay', 'vale', 'bueno', 'perfecto', 'super', 'excelente', 'genial', 'muy bien', 'bien', 'dale', 'y', 'por ahora', 'por hoy', 'airton', 'ingeniero', 'que estes bien', 'que este bien', 'feliz dia', 'feliz tarde', 'feliz noche', 'con gusto',
'que', 'si', 'ya', 'pues', 'entonces', 'hermano', 'hombre', 'parce', 'mucho', 'muchas', 'de verdad', 'en serio', 'a usted', 'a ti', 'tambien', 'igual', 'todo bien',
'buenas noches', 'buenas tardes', 'buenos dias', 'buen dia', 'eso', 'oye', 'hola', 'ah', 'eh', 'mm', 'aja', 'claro', 'de una', 'okey', 'okei', 'no'];
function planoVoz(texto) { return String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim(); }
function rapidaCorta(texto) {
var t = planoVoz(texto).replace(/^(hola|buenas|buenos dias|buenas tardes|buenas noches|oye|ey|hey)( airton)? /, '').replace(/^airton /, '');
return /^(hola|buenas|buenos dias|buenas tardes|buenas noches|buen dia|que mas|hey|ey)( airton)?( como (estas|esta|vas|va))?$/.test(t) ||
/^(que hora es|me dices la hora|me dice la hora|que horas son)$/.test(t) || /^(que dia es hoy|que fecha es hoy|en que fecha estamos|a como estamos hoy|que dia es)$/.test(t);
}
var SOLO_NO = /^(no|no no|no senor|no senora|no por ahora|no nada|nada|no hermano|no pues|no gracias no|no todavia no|no ya)$/;
function esSoloNo(texto) { return SOLO_NO.test(planoVoz(texto)); }
function esCierre(texto) {
var t = String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim(), fuerte = false;
if (!t || t.split(' ').length > 9) return false;
var frases = CIERRE_FUERTE.map(function (f) { return [f, true]; }).concat(CIERRE_SUAVE.map(function (f) { return [f, false]; })).sort(function (a, b) { return b[0].length - a[0].length; });
while (t) {
var f = frases.filter(function (x) { return t === x[0] || t.indexOf(x[0] + ' ') === 0; })[0];
if (!f) return false;
if (f[1]) fuerte = true;
t = t.slice(f[0].length).trim();
}
return fuerte;
}
function detenerOido() { if (OYENDO) { try { OYENDO.parar(); } catch (e) {} } }
var ULTIMO_CORTE = 0; // cuándo se apagó el último reconocedor (Chrome deja uno a la vez)
var STT_MAL = false, STT_AVISADO = false, UN_VIAJE_MAL = false; // v92: UN_VIAJE_MAL si el servidor aún no recibe el audio con la pregunta
function sttFallo(msg) {
traza('sttFallo:' + String(msg || '').slice(0, 25));
STT_MAL = true;
if (STT_AVISADO) return; STT_AVISADO = true;
try { api('adminAirtonOido', { error: 'stt: ' + String(msg || 'error').slice(0, 160), equipo: equipoIng(), como: comoIng(), gesto: true, nota: 'conversación en iPhone: vuelve al dictado' }).catch(function () {}); } catch (e) {}
}
var PASO_OIDO = '', OIDO_AVISOS = {};
function avisarEscucha(nota) {
traza('aviso:' + nota.slice(0, 30));
var k = nota.replace(/\(.*?\)|: sonido \w+/g, ''); if (OIDO_AVISOS[k]) return; OIDO_AVISOS[k] = true;
try { api('adminAirtonOido', { error: 'escucha', equipo: equipoIng(), como: comoIng(), gesto: true, nota: nota }).catch(function () {}); } catch (e) {}
}
var TRAZA = null, TRAZA_INI = 0, TRAZA_ENVIOS = 0;
function trazaIniciar(origen) { TRAZA = []; TRAZA_INI = Date.now(); traza('conv:' + origen + ':corte' + (Date.now() - ULTIMO_CORTE) + 'ms'); }
function traza(ev) {
if (!TRAZA || TRAZA.length >= 120) return;
var est = !CTX ? '-' : String(CTX.state || '?').charAt(0);
TRAZA.push(((Date.now() - TRAZA_INI) / 1000).toFixed(1) + ' ' + ev + '/' + est);
}
function trazaEnviar(motivo) {
if (!TRAZA || !TRAZA.length || TRAZA_ENVIOS >= 3) { TRAZA = null; return; }
TRAZA_ENVIOS++;
var txt = motivo + ' · ' + TRAZA.join(' | '), partes = [];
TRAZA = null;
for (var i = 0; i < txt.length && partes.length < 12; i += 110) partes.push(txt.slice(i, i + 110));
partes.forEach(function (p, k) {
setTimeout(function () {
try { api('adminAirtonOido', { error: 'traza ' + (k + 1) + '/' + partes.length, equipo: equipoIng(), como: comoIng(), gesto: true, nota: p }).catch(function () {}); } catch (e) {}
}, k * 250);
});
}
var REINTENTO_DIC = 0;
function escuchar(enVivo, fin, intento) {
callar(); detenerOido();
if (ING) { pararIngeniero(); ULTIMO_CORTE = Date.now(); }
ULTIMAS_ALT = [];
var falta = (ES_IOS && CONV_ACTIVA ? 1000 : 300) - (Date.now() - ULTIMO_CORTE);
var sinDictado = ES_IOS && CONV_ACTIVA && GRABAR && !STT_MAL;
if (sinDictado && RECONOCER && !(CTX && CTX.state === 'running')) { avisarEscucha('grabación omitida: sonido ' + (CTX ? CTX.state : 'sin crear') + ' · dictado'); sinDictado = false; }
PASO_OIDO = 'esperando micrófono';
traza('esc' + (intento ? intento : '') + (falta > 0 ? ':esp' + falta : '') + (sinDictado ? ':grab' : ':dic'));
if ((RECONOCER || GRABAR) && falta > 0) { OYENDO = { parar: function () { if (OYENDO === yo0) { OYENDO = null; fin('', ''); } }, abortar: function () { if (OYENDO === yo0) OYENDO = null; } }; var yo0 = OYENDO;
return setTimeout(function () { if (OYENDO === yo0) { OYENDO = null; escuchar(enVivo, fin, intento); } }, falta); }
if (RECONOCER && !sinDictado) {
PASO_OIDO = 'dictado';
var rec = new RECONOCER(), final = '', prov = '', t = null, error = '', alt = [[], []], ini = Date.now(), oyo = false;
rec.lang = 'es-CO'; rec.interimResults = true; rec.continuous = true; rec.maxAlternatives = 3;
var yoDic = OYENDO = { parar: function () { try { rec.stop(); } catch (e) {} }, abortar: function () { descartado = true; clearTimeout(t); clearTimeout(relojDic); if (OYENDO === yoDic) OYENDO = null; ULTIMO_CORTE = Date.now(); try { rec.abort(); } catch (e) {} } };
var arranco = false, descartado = false;
rec.onstart = function () { arranco = true; REINTENTO_DIC = 0; traza('dic.ini'); };
rec.onaudiostart = function () { arranco = true; REINTENTO_DIC = 0; traza('dic.aud'); };
rec.onsoundstart = function () { traza('dic.son'); };
rec.onspeechstart = function () { traza('dic.voz'); };
var relojDic = (ES_IOS && CONV_ACTIVA) ? setTimeout(function () {
if (arranco || OYENDO !== yoDic) return;
traza('dic.mudo' + REINTENTO_DIC);
if (REINTENTO_DIC >= 2) return; // la salida de 12 s de la burbuja se encarga
REINTENTO_DIC++; descartado = true; OYENDO = null; clearTimeout(t);
try { rec.abort(); } catch (e) {}
ULTIMO_CORTE = Date.now();
setTimeout(function () { escuchar(enVivo, fin, intento); }, 1000);
}, 3000) : null;
rec.onresult = function (ev) {
if (descartado) return;
if (!oyo) traza('dic.txt');
prov = '';
for (var i = ev.resultIndex; i < ev.results.length; i++) {
if (ev.results[i].isFinal) {
final += ev.results[i][0].transcript + ' ';
for (var a = 1; a < 3; a++) alt[a - 1].push(ev.results[i][a] ? ev.results[i][a].transcript : ev.results[i][0].transcript);
} else prov += ev.results[i][0].transcript;
}
oyo = true; enVivo(corregir((final + prov).trim()));
clearTimeout(t); t = setTimeout(function () { try { rec.stop(); } catch (e) {} }, prov.trim() ? 1400 : 800);
};
t = setTimeout(function () { try { rec.stop(); } catch (e) {} }, 8000);
rec.onerror = function (ev) { error = ev.error; traza('dic.err:' + ev.error); };
rec.onend = function () {
clearTimeout(relojDic); traza('dic.fin' + (descartado ? ':desc' : ''));
if (descartado) return;
clearTimeout(t); if (OYENDO === yoDic) OYENDO = null; ULTIMO_CORTE = Date.now();
if (!oyo && !intento && ((error === 'aborted' && Date.now() - ini < 1500) || Date.now() - ini < 600) && !/not-allowed|service-not-allowed|audio-capture/.test(error)) return setTimeout(function () { escuchar(enVivo, fin, 1); }, 350);
ULTIMAS_ALT = alt.map(function (l) { return corregir((l.join(' ') + ' ' + prov).trim()); }).filter(Boolean);
fin(corregir((final + prov).trim()), /not-allowed|service-not-allowed|audio-capture/.test(error) ? 'micro' : '');
};
traza('dic.start');
try { rec.start(); } catch (e) { traza('dic.startErr:' + (e && e.name)); clearTimeout(t); clearTimeout(relojDic); if (OYENDO === yoDic) OYENDO = null; if (!intento) return setTimeout(function () { escuchar(enVivo, fin, 1); }, 350); fin('', ''); }
return;
}
if (!GRABAR) return fin('', 'micro');
PASO_OIDO = 'pidiendo micrófono'; traza('mic?');
var micVencido = false, esperaMic = { parar: function () { if (OYENDO === esperaMic) { OYENDO = null; micVencido = true; fin('', ''); } }, abortar: function () { if (OYENDO === esperaMic) { OYENDO = null; micVencido = true; } } };
OYENDO = esperaMic;
var relojMic = setTimeout(function () {
if (OYENDO !== esperaMic) return;
OYENDO = null; micVencido = true; ULTIMO_CORTE = Date.now();
if (sinDictado && RECONOCER) { sttFallo('micrófono no respondió en 3 s'); return escuchar(enVivo, fin, intento); }
fin('', 'micro');
}, 3000);
navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (flujo) {
clearTimeout(relojMic);
if (micVencido || OYENDO !== esperaMic) { flujo.getTracks().forEach(function (x) { x.stop(); }); return; }
OYENDO = null; PASO_OIDO = 'grabando'; traza('mic+');
audioListo();
var src = CTX.createMediaStreamSource(flujo), proc = CTX.createScriptProcessor(4096, 1, 1), muestras = [], habla = false, silencio = 0, total = 0, paso = CTX.sampleRate / 16000, listo = false;
var cerrar = function (enviar) {
if (listo) return; listo = true; if (OYENDO === yoGrab) OYENDO = null;
try { proc.disconnect(); src.disconnect(); } catch (e) {}
flujo.getTracks().forEach(function (x) { x.stop(); }); ULTIMO_CORTE = Date.now();
if (!enviar || !habla) return fin('', '');
var n = muestras.reduce(function (a, b) { return a + b.length; }, 0), pcm = new Int16Array(n), k = 0;
muestras.forEach(function (m) { pcm.set(m, k); k += m.length; });
var bytes = new Uint8Array(pcm.buffer), bin = '';
for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
enVivo('Pasando la voz a texto…'); PASO_OIDO = 'pasando a texto'; traza('stt');
if (fin.directo && !UN_VIAJE_MAL) return fin('', '', btoa(bin));
api('adminAirtonTranscribir', btoa(bin)).then(function (r) { fin(corregir(String(r.texto || '').trim()), ''); }).catch(function (e) {
if (sinDictado && RECONOCER) { sttFallo(e && e.message); enVivo('Repítamelo, por favor…'); return escuchar(enVivo, fin, intento); }
falla(e); fin('', '');
});
};
var yoGrab = OYENDO = { parar: function () { cerrar(true); }, abortar: function () { cerrar(false); } };
var muestrasVistas = 0;
setTimeout(function () {
if (listo || muestrasVistas) return;
listo = true; if (OYENDO === yoGrab) OYENDO = null;
try { proc.disconnect(); src.disconnect(); } catch (e) {}
flujo.getTracks().forEach(function (x) { x.stop(); }); ULTIMO_CORTE = Date.now();
var estG = CTX && CTX.state;
if (estG === 'running') {
CTX_MALO = true;
if (!fin.rehecho) {
fin.rehecho = true; sonidoNuevo('grab');
return reanudarPaciente(600, function () { escuchar(enVivo, fin, intento); }, function () {
if (sinDictado && RECONOCER) { sttFallo('grabación sin audio (running) · sonido nuevo ' + (CTX ? CTX.state : 'sin crear')); return escuchar(enVivo, fin, intento); }
fin('', 'micro');
});
}
}
if (sinDictado && RECONOCER) { sttFallo('grabación sin audio (' + estG + ')'); return escuchar(enVivo, fin, intento); }
fin('', 'micro');
}, 2500);
setTimeout(function () { if (!listo) cerrar(true); }, 60000);
proc.onaudioprocess = function (ev) {
muestrasVistas++;
var d = ev.inputBuffer.getChannelData(0), seg = d.length / CTX.sampleRate, suma = 0, n = Math.floor(d.length / paso), out = new Int16Array(n);
for (var i = 0; i < d.length; i++) suma += d[i] * d[i];
for (var j = 0; j < n; j++) { var v = d[Math.floor(j * paso)]; out[j] = Math.max(-1, Math.min(1, v)) * 0x7fff; }
muestras.push(out); total += seg;
var rms = Math.sqrt(suma / d.length);
if (rms > 0.02) { habla = true; silencio = 0; enVivo('Escuchando…'); } else silencio += seg;
if ((habla && silencio >= 1.0) || total >= 55 || (!habla && total >= 8)) cerrar(true);
};
src.connect(proc); proc.connect(CTX.destination);
}).catch(function (e) { clearTimeout(relojMic); if (micVencido || OYENDO !== esperaMic) return; OYENDO = null; if (sinDictado && RECONOCER) { sttFallo('micrófono: ' + (e && e.name || 'error')); return escuchar(enVivo, fin, intento); } fin('', 'micro'); });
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
return function () { if (!vivo) return; vivo = false; ULTIMO_CORTE = Date.now(); try { rec.abort(); } catch (e) {} };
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


function saludoHora() { var h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'; }
function ideasDe(orden) {
var I = function (i, t, d, p) { return { i: i, t: t, d: d, p: p || t }; };
if (orden) return [I('herramienta', '¿Qué reviso primero?', 'Causas probables de la falla de esta orden', '¿Qué reviso primero en la falla de esta orden?'),
I('libro', 'Historial de los equipos', 'Fallas repetidas y último mantenimiento', 'Muéstreme el historial de los equipos de esta sede y si hay fallas repetidas.'),
I('idea', '¿Qué repuestos llevo?', 'Con la especificación de cada uno', '¿Qué repuestos y materiales debería llevar para esta orden?'),
I('lapiz', 'Redacte el informe', 'Trabajo realizado, claro y profesional', 'Redacte el trabajo realizado de esta orden para el cliente, claro y profesional.')];
var r = (SES && SES.roles) || [SES && SES.rol], tiene = function (x) { return r.indexOf(x) >= 0; }, lista = [];
if (tiene('ADMIN')) lista.push(I('inicio', '¿Cómo arranca el día?', 'Servicios, pendientes y prospectos', 'Dame el resumen del día'), I('cobro', '¿Cuánto nos deben?', 'Cartera por tramos de días', '¿Cuánto nos deben?'));
if (tiene('AUXILIAR')) lista.push(I('calendario', 'Servicios de hoy', 'Con técnico, hora y barrio', '¿Qué servicios hay hoy?'), I('wa', 'Mensaje para confirmar', 'Un mantenimiento, listo para WhatsApp', 'Redacte un mensaje de WhatsApp para confirmar la fecha de un mantenimiento preventivo.'));
if (tiene('LIQUIDACION')) lista.push(I('calendario', 'Agenda de mañana', 'Para asignar técnicos', '¿Qué servicios hay mañana?'), I('liquidacion', '¿Cómo liquido una garantía?', 'Paso a paso en la app'));
if (tiene('COBRO')) lista.push(I('wa', 'Mensaje de cobro', 'Amable y claro, listo para enviar', 'Redacte un mensaje de cobro amable para un cliente con una factura vencida de 30 días.'), I('cobro', '¿Cómo vinculo una factura?', 'Facturar desde la cotización en Siigo', '¿Cómo vinculo una factura de Siigo a la orden?'));
lista.push(I('alerta', 'Código de error', 'Qué significa y cómo verificarlo', '¿Qué significa el código E1 en un Midea y cómo lo verifico?'),
I('herramienta', 'Presión del R-410A', 'Succión y descarga en Medellín', '¿Qué presión de trabajo debe tener un mini split con R-410A en Medellín?'),
I('idea', 'Carga térmica', 'Qué equipo necesita un espacio', 'Carga térmica de una oficina de 30 m²'));
var vistas = {};
return lista.filter(function (x) { if (vistas[x.t]) return false; vistas[x.t] = true; return true; }).slice(0, 4);
}
function paraWhatsApp(t) {
return String(t || '').replace(/\r/g, '').split('\n').map(function (l) {
if (/^\s*\|?\s*:?-{2,}/.test(l)) return null;
if (/^\s*\|.*\|\s*$/.test(l)) return celdas(l).join(' · ');
var h = /^#{1,4}\s*(.+)$/.exec(l); if (h) return '*' + h[1].replace(/\*\*/g, '') + '*';
return l.replace(/^\s*[-*•]\s+/, '• ').replace(/\*\*([^*\n]+)\*\*/g, '*$1*').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\((https:[^)]+)\)/g, '$1 $2');
}).filter(function (l) { return l !== null; }).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
function copiar(t, msj) {
(navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { aviso(msj, 2500, 'exito'); }, function () { aviso('No se pudo copiar: selecciónelo y cópielo.', 4000, 'error'); });
}

function chat(raiz, orden, alHistorial, opc) {
var enFondo = !!(opc && opc.fondo);
var hist = [], fotos = [], pdfs = [], conversando = false, cerrado = false, silencios = 0, dijoOtra = false, convId = '', medicion = null, pararVigia = function () {}, actual = null;
var MAX_FOTOS = 6, MAX_PDFS = 2, habla = guardado('habla') === '1', fondo = false, estado = null, admin = tieneRol('ADMIN'), capa = null;
raiz.innerHTML = '<div class="ai-card as-chat">' +
'<div class="ai-cab"><span class="ai-av">' + ICON.asesor + '</span><b><span data-tit>Airton</span><span class="ai-cab-sub">' + (orden ? 'Sobre la ' + esc(orden.id) + ' · sin datos personales del cliente' : 'Ingeniero de climatización de Family Air') + '</span></b>' +
'<button class="ai-pill" data-nueva title="Empezar de cero (la anterior queda en el historial)">' + ico('mas') + ' Nueva</button>' +
'<button class="ai-ib" data-mas aria-label="Más opciones" title="Más opciones">' + SVG.puntos + '</button></div>' +
'<div class="ai-msgs" data-msgs aria-live="polite"></div>' +
'<div class="ai-pie"><div class="ai-adj" data-adj hidden></div>' +
'<div class="ai-caja"><label class="ai-ib" title="Adjuntar fotos (hasta 6) o PDF (hasta 2, 10 MB)" aria-label="Adjuntar fotos o PDF">' + ico('mas') + '<input type="file" data-archivo accept="image/*,application/pdf" multiple hidden></label>' +
'<textarea data-pregunta rows="1" placeholder="Pregúntele a Airton…" aria-label="Pregunta para Airton"></textarea>' +
(PUEDE_OIR ? '<button class="ai-ib" data-dictar title="Dictar la pregunta" aria-label="Dictar la pregunta">' + ico('mic') + '</button>' +
'<button class="ai-ib" data-conversar title="Conversar por voz, sin usar las manos" aria-label="Conversar por voz">' + ico('audifonos') + '</button>' : '') +
'<button class="ai-env" data-enviar aria-label="Enviar" title="Enviar">' + SVG.enviar + '</button></div>' +
'<div class="ai-nota" data-nota></div></div>' +
'<div class="ai-soltar">Suelte aquí las fotos o el PDF</div></div>';
var q = function (s) { return Q(raiz, s); }, card = q('.ai-card'), msgs = q('[data-msgs]'), caja = q('[data-pregunta]'), btnEnv = q('[data-enviar]');
var abajo = function () { msgs.scrollTop = msgs.scrollHeight; };
var crecer = function () { caja.style.height = 'auto'; caja.style.height = Math.min(180, caja.scrollHeight) + 'px'; };
caja.addEventListener('input', crecer);

var vacio = function () {
var n = String((SES && SES.nombre) || '').split(' ')[0];
msgs.innerHTML = '<div class="ai-vacio"><span class="ai-av">' + ICON.asesor + '</span><h3>' + saludoHora() + (n ? ', ' + esc(n) : '') + '</h3><p>' +
(orden ? 'Pregúnteme por la ' + esc(orden.id) + ': ya conozco sus equipos, la falla y lo que se ha hecho.' : 'Soy Airton. Pregúnteme por fallas, presiones, códigos de error, la agenda o cómo se hace algo en la app. Puede escribir, hablar o mandarme fotos.') +
'</p><div class="ai-ideas">' + ideasDe(orden).map(function (x, i) { return '<button type="button" class="ai-idea" data-idea="' + i + '"><i>' + ico(x.i) + '</i><span><b>' + esc(x.t) + '</b><small>' + esc(x.d) + '</small></span></button>'; }).join('') + '</div></div>';
var ideas = ideasDe(orden);
$$('[data-idea]', msgs).forEach(function (b) { b.onclick = function () { enviar(ideas[+b.getAttribute('data-idea')].p, false); }; });
q('[data-tit]').textContent = 'Airton';
};
var quitarVacio = function () { var v = Q(msgs, '.ai-vacio'); if (v) v.remove(); };
var avisoEnChat = function (t) { quitarVacio(); var d = document.createElement('div'); d.className = 'ai-aviso'; d.textContent = t; msgs.appendChild(d); abajo(); return d; };
var filaYo = function (html) {
quitarVacio();
var f = document.createElement('div'); f.className = 'ai-fila yo';
f.innerHTML = '<div class="ai-yo-wrap"><div class="as-msg yo">' + html + '</div><div class="ai-yo-acc"><button class="ai-ib" data-editar title="Editar y volver a preguntar" aria-label="Editar y volver a preguntar">' + ico('lapiz') + '</button></div></div>';
msgs.appendChild(f); abajo(); return f;
};
var filaAirton = function (html) {
quitarVacio();
var f = document.createElement('div'); f.className = 'ai-fila';
f.innerHTML = '<span class="ai-av">' + ICON.asesor + '</span><div class="as-msg asesor">' + (html || '') + '</div>';
msgs.appendChild(f); abajo(); return f;
};
var quitarSiguientes = function () { $$('.ai-sig', msgs).forEach(function (x) { x.remove(); }); $$('[data-otra]', msgs).forEach(function (x) { x.remove(); }); };
var pintarRespuesta = function (fila, r, pregunta, ultima) {
var el = Q(fila, '.as-msg'), texto = r.respuesta, oir = r.hablado || texto, meta = '';
if (admin && (r.segundos || r.costo != null)) meta = (r.rapida ? 'Rápida · ' : '') + (r.segundos ? String(r.segundos).replace('.', ',') + ' s' : '') + (r.costo ? ' · USD ' + String(r.costo).replace('.', ',') : '');
el.innerHTML = md(texto) + '<div class="ai-acc">' +
'<button data-copiar title="Copiar la respuesta">' + SVG.copiar + ' Copiar</button>' +
'<button data-wa title="Copiar con el formato de WhatsApp">' + ico('wa') + ' WhatsApp</button>' +
'<button data-oir title="Escuchar o detener">' + ico('sonido') + ' Escuchar</button>' +
(ultima && r.idTurno !== undefined && !r.rapida && r.rapida !== 'saludo' ? '<button data-otra title="Volver a responder la misma pregunta">' + ico('actualizar') + ' Otra respuesta</button>' : '') +
(r.idTurno !== undefined ? '<span data-val><button data-util title="Útil" aria-label="Respuesta útil">' + SVG.bien + '</button><button data-noutil title="No útil" aria-label="Respuesta no útil">' + SVG.mal + '</button></span>' : '') +
(meta ? '<small>' + esc(meta) + '</small>' : '') + '</div>';
Q(el, '[data-oir]').onclick = function () { if (FUENTES.length) return callar(); audioListo(); hablar(oir); };
Q(el, '[data-copiar]').onclick = function () { copiar(texto, 'Respuesta copiada.'); };
Q(el, '[data-wa]').onclick = function () { copiar(paraWhatsApp(texto), 'Copiada con formato de WhatsApp: péguela en el chat.'); };
if (Q(el, '[data-otra]')) Q(el, '[data-otra]').onclick = otraRespuesta;
var val = Q(el, '[data-val]');
if (val) {
Q(el, '[data-util]').onclick = function () { api('adminAirtonValorar', { util: true, idOrden: orden ? orden.id : '' }).then(function () { val.innerHTML = '<span class="hecho">Gracias</span>'; }).catch(falla); };
Q(el, '[data-noutil]').onclick = function () {
var m = modal('¿Qué estuvo mal?', '<p class="gris" style="margin-top:0">Queda para que Samuel corrija lo que sabe Airton.</p><textarea id="nuNota" rows="4" maxlength="1000" placeholder="Ej.: el capacitor de ese equipo es de 45 µF, no de 35"></textarea><div class="acciones der"><button id="nuOk">Enviar</button></div>', 460);
Q(m, '#nuOk').onclick = function () {
var n = Q(m, '#nuNota').value.trim(); if (n.length < 5) return marcarError(Q(m, '#nuNota'), 'Cuente en una línea qué estuvo mal.');
api('adminAirtonValorar', { util: false, nota: n, pregunta: pregunta, respuesta: texto, idOrden: orden ? orden.id : '' }).then(function () { m.remove(); val.innerHTML = '<span class="hecho">Anotado</span>'; }).catch(falla);
};
};
}
if (ultima && r.siguientes && r.siguientes.length) {
var sg = document.createElement('div'); sg.className = 'ai-sig';
sg.innerHTML = r.siguientes.map(function (x, i) { return '<button type="button" data-s="' + i + '">' + esc(x) + '</button>'; }).join('');
fila.after(sg);
$$('[data-s]', sg).forEach(function (b) { b.onclick = function () { enviar(r.siguientes[+b.getAttribute('data-s')], false); }; });
}
abajo();
};
var pintarYo = function (h, conVoz) {
var f = filaYo(adjuntosHtml(h.fotos || [], h.pdfs || []) + (conVoz ? '<span class="as-voz">' + ico('mic') + ' </span>' : '') + md(h.texto || (h.pdfs && h.pdfs.length ? '(PDF)' : '(foto)')));
Q(f, '[data-editar]').onclick = function () { editar(h); };
return f;
};
var pintarNota = function () {
var n = [];
if (estado && !estado.hayLlave) n.push('<span class="error">Falta la llave de Claude: en la hoja, menú Family Air → Llave de Claude (Airton).</span>');
if (fondo) n.push('<span class="on">Pensar a fondo</span>');
if (habla) n.push('<span class="on">Airton habla</span>');
if (estado && estado.quedanHoy != null && estado.quedanHoy < 5) n.push(estado.quedanHoy ? 'Le quedan ' + estado.quedanHoy + ' consultas hoy' : 'Ya usó las consultas de hoy');
if (estado && estado.aviso && admin) n.push('<span class="error">Ya se usó más del 80 % del presupuesto del mes</span>');
q('[data-nota]').innerHTML = n.join('');
btnEnv.disabled = !!(estado && (!estado.hayLlave || estado.quedanHoy === 0 || estado.gastoMes + 0.15 > estado.tope)) || !!actual;
};
var pintarEstado = function (e) {
estado = Object.assign(estado || {}, e);
ponerVozClave(e.vozClave);
pintarNota();
if (document.getElementById('asGasto')) pintarGasto(estado);
};
var pe = api('adminAsesorEstado');
if (!window.AS_ABIERTO) { window.AS_ABIERTO = true; if (!orden && !enFondo) pe = pantallaCarga(pe, ABRIENDO.adminAsesorEstado, 'Trayendo la información…', null, true); }
pe.then(function (e) {
pintarEstado(e);
var k = 'fa_airton_prep';
try { if (e.hayLlave && Date.now() - Number(localStorage.getItem(k) || 0) > 50 * 60000) { localStorage.setItem(k, String(Date.now())); api('adminAirtonPreparar').catch(function () {}); } } catch (x) {}
}).catch(function (e) { q('[data-nota]').innerHTML = '<span class="error">' + esc(e.message) + '</span>'; });

var mostrarConversacion = function (c, aviso1) {
hist = []; convId = c.id; msgs.innerHTML = '';
if (aviso1) avisoEnChat(aviso1);
c.turnos.forEach(function (t, i) {
var h = { rol: t.rol, texto: t.texto };
if (t.rol === 'yo') h.fila = pintarYo(h); else { h.fila = filaAirton(); pintarRespuesta(h.fila, { respuesta: t.texto }, '', false); }
hist.push(h);
});
q('[data-tit]').textContent = c.titulo || 'Airton';
if (!hist.length) vacio();
abajo();
};
vacio();
api('adminAirtonConversacion', { idOrden: orden ? orden.id : '' }).then(function (c) {
if (!c || !c.turnos || !c.turnos.length || hist.length || cerrado || actual) return;
mostrarConversacion(c, 'Conversación del ' + (fechaAmable(c.actualizada) || String(c.actualizada).slice(0, 10)) + '. Siga donde iba o toque Nueva.');
}).catch(function () {});
var nueva = function () {
if (actual) actual.detener();
hist = []; convId = ''; callar(); quitarAdjuntos(); vacio(); caja.focus();
};
q('[data-nueva]').onclick = nueva;

var pintarAdjuntos = function () {
var box = q('[data-adj]');
if (!fotos.length && !pdfs.length) { box.hidden = true; box.innerHTML = ''; return; }
box.hidden = false;
box.innerHTML = fotos.map(function (u, i) { return '<span class="as-mini"><img src="' + u + '" alt="Foto ' + (i + 1) + '"><button type="button" data-qf="' + i + '" aria-label="Quitar la foto ' + (i + 1) + '">×</button></span>'; }).join('') +
pdfs.map(function (p, i) { return '<span class="as-mini"><span class="as-pdf">' + SVG.pdf + esc(p.nombre) + '</span><button type="button" data-qp="' + i + '" aria-label="Quitar ' + esc(p.nombre) + '">×</button></span>'; }).join('');
$$('[data-qf]', box).forEach(function (b) { b.onclick = function () { fotos.splice(+b.getAttribute('data-qf'), 1); pintarAdjuntos(); }; });
$$('[data-qp]', box).forEach(function (b) { b.onclick = function () { pdfs.splice(+b.getAttribute('data-qp'), 1); pintarAdjuntos(); }; });
};
var quitarAdjuntos = function () { fotos = []; pdfs = []; pintarAdjuntos(); };
var agregarArchivos = function (lista) {
var imgs = lista.filter(function (f) { return /^image\//.test(f.type); }), docs = lista.filter(function (f) { return f.type === 'application/pdf' || /\.pdf$/i.test(f.name); });
if (!imgs.length && !docs.length) return aviso('Solo fotos o PDF.', 3500, 'error');
if (fotos.length + imgs.length > MAX_FOTOS) aviso('Máximo ' + MAX_FOTOS + ' fotos por pregunta.', 4000, 'error');
if (pdfs.length + docs.length > MAX_PDFS) aviso('Máximo ' + MAX_PDFS + ' PDF por pregunta.', 4000, 'error');
imgs = imgs.slice(0, Math.max(0, MAX_FOTOS - fotos.length)); docs = docs.slice(0, Math.max(0, MAX_PDFS - pdfs.length));
Promise.all(imgs.map(function (f) { return reducirImagen(f, 1568, 0.8).catch(function () { return null; }); })).then(function (us) {
fotos = fotos.concat(us.filter(Boolean)); if (us.some(function (u) { return !u; })) aviso('No se pudo leer una foto.', 4000, 'error');
return Promise.all(docs.map(function (f) { return leerPdf(f).catch(function (e) { falla(e); return null; }); }));
}).then(function (ps) { pdfs = pdfs.concat((ps || []).filter(Boolean)); pintarAdjuntos(); caja.focus(); });
};
q('[data-archivo]').onchange = function () { var l = Array.prototype.slice.call(this.files || []); this.value = ''; agregarArchivos(l); };
caja.addEventListener('paste', function (e) {
var l = Array.prototype.slice.call((e.clipboardData && e.clipboardData.files) || []);
if (l.length) { e.preventDefault(); agregarArchivos(l); }
});
var conArchivos = function (e) { return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0; };
card.addEventListener('dragover', function (e) { if (conArchivos(e)) { e.preventDefault(); card.classList.add('arrastrando'); } });
card.addEventListener('dragleave', function (e) { if (!card.contains(e.relatedTarget)) card.classList.remove('arrastrando'); });
card.addEventListener('drop', function (e) { if (!conArchivos(e)) return; e.preventDefault(); card.classList.remove('arrastrando'); agregarArchivos(Array.prototype.slice.call(e.dataTransfer.files || [])); });

var historialEnvio = function () {
var h = hist.slice(-40).map(function (x) { return { rol: x.rol, texto: x.texto, fotos: x.fotos, pdfs: x.pdfs }; }), yo = 0;
for (var i = h.length - 1; i >= 0; i--) {
if (h[i].rol === 'yo' && ++yo <= 2) continue;
delete h[i].fotos; delete h[i].pdfs;
}
return h;
};
var enviar = function (pregunta, voz, luego, o) {
pregunta = String(pregunta || '').trim(); o = o || {};
if (actual) { if (voz) estadoConv('piensa', 'Pensando', 'Todavía respondo la pregunta anterior…'); return; }
if (!pregunta && !o.audio && !fotos.length && !pdfs.length) { if (!voz) marcarError(caja, 'Escriba la pregunta.'); return; }
if (/^\s*recuerd[ae] que\b/i.test(pregunta) && !voz) { caja.value = ''; crecer(); return guardarCaso(orden, '', pregunta.replace(/^\s*recuerd[ae] que\s*/i, '')); }
quitarSiguientes();
var yo = { rol: 'yo', texto: pregunta || (o.audio ? 'Pasando la voz a texto…' : '(adjunto)'), fotos: fotos.length ? fotos.slice() : undefined, pdfs: pdfs.length ? pdfs.slice() : undefined };
var previo = historialEnvio(), hablar2 = !voz && habla;
yo.fila = pintarYo(yo, voz);
caja.value = ''; crecer(); quitarAdjuntos();
if (!o.audio && !yo.fotos && !yo.pdfs && SALUDO_RE.test(pregunta)) {
var saludoDicho = elegirFrase('saludo'), rs = { respuesta: saludoDicho, hablado: saludoDicho, rapida: 'saludo', segundos: 0 };
var fs = filaAirton(); pintarRespuesta(fs, rs, pregunta, false);
hist.push(yo, { rol: 'asesor', texto: saludoDicho, fila: fs });
if (voz || hablar2) { audioListo(); prepararMuletillas(); hablar(saludoDicho, function () { if (luego) luego(); }); } else if (luego) luego();
return;
}
var espera = filaAirton('<div class="ai-pensando"><span class="ai-puntos"><i></i><i></i><i></i></span><span data-paso>Airton está pensando…</span><button type="button" data-detener>' + ico('detener') + ' Detener</button></div>');
var id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), vivo = true, ultimo = '', t0 = Date.now();
PASO_ACTUAL = '';
actual = { detener: function () {
if (!vivo) return; vivo = false; actual = null; callarMuletillas();
espera.remove(); yo.fila.remove();
caja.value = pregunta; crecer(); fotos = yo.fotos || []; pdfs = yo.pdfs || []; pintarAdjuntos();
avisoEnChat('Detenido. La pregunta quedó en la caja para corregirla o enviarla de nuevo.');
pintarNota(); if (voz) terminar();
} };
Q(espera, '[data-detener]').onclick = function () { actual && actual.detener(); };
pintarNota();
AL_SIN_VOZ = null; soltarFija(); estadoConv('piensa', 'Pensando', o.audio ? 'Pasando la voz a texto…' : pregunta);
if (voz || hablar2) { audioListo(); prepararMuletillas(); }
var callarMuletillas = voz && (o.audio || !rapidaCorta(pregunta)) ? muletillasPensando(o.audio ? 2500 : 0) : function () {}; // v83: hora, fecha y saludo sin frase de espera
var tope = voz ? setTimeout(function () {
if (!vivo) return; vivo = false; actual = null; callarMuletillas();
Q(espera, '.as-msg').innerHTML = '<span class="error">Airton tardó demasiado en responder. Pregunte de nuevo.</span>'; pintarNota();
estadoConv('piensa', 'No se pudo', 'Tardó demasiado. Pregunte de nuevo.');
setTimeout(function () { if (luego) luego(); }, 2500);
}, 60000) : null;
var seguir = function () {
if (!vivo) return;
api('adminAirtonPaso', id).then(function (p) {
if (vivo && p && p.r) callarMuletillas(p.r === 2 ? 'espera2' : undefined); // v80: rápida corta sin frase de espera; v82: rápida larga conserva la corta
if (!vivo || !p || !p.t || p.t === ultimo) return;
ultimo = p.t; PASO_ACTUAL = p.t; Q(espera, '[data-paso]').textContent = p.t;
estadoConv('piensa', null, p.t);
}).catch(function () {}).then(function () { if (vivo) setTimeout(seguir, 700); });
};
setTimeout(seguir, 700);
var deshacer = function () { espera.remove(); yo.fila.remove(); fotos = yo.fotos || []; pdfs = yo.pdfs || []; pintarAdjuntos(); pintarNota(); };
var aparte = function () {
UN_VIAJE_MAL = true; deshacer(); traza('unViaje:no');
api('adminAirtonTranscribir', o.audio).then(function (t) { o.atender(corregir(String(t.texto || '').trim())); }, function (e2) { sttFallo(e2 && e2.message); if (luego) luego(); });
};
api('adminAsesor', { audio: o.audio || undefined, pregunta: pregunta, idOrden: orden ? orden.id : '', historial: previo, fotos: yo.fotos || [], pdfs: yo.pdfs || [], voz: !!voz, alternativas: voz ? ULTIMAS_ALT.slice(0, 2) : [], hablar: hablar2, profundo: fondo,
conversacionId: convId, idPeticion: id, medicionAnterior: medicion }).then(function (r) {
if (!vivo) return;
vivo = false; actual = null; medicion = null; callarMuletillas(); clearTimeout(tope);
if (cerrado) return;
if (o.audio) {
var st = r && r.stt;
traza('srv' + (st && st.seg != null ? ':stt' + st.seg : '') + (r && r.segundos != null ? ':resp' + r.segundos : ''));
if (!st) return aparte();
if (st.error) { deshacer(); sttFallo(st.error); estadoConv('escucha', 'Escuchando', 'Repítamelo, por favor…'); return luego && luego(); }
if (st.local || !st.texto) { deshacer(); return o.atender(st.texto || ''); }
pregunta = st.texto; yo.texto = pregunta;
var filaNueva = pintarYo(yo, true); yo.fila.replaceWith(filaNueva); yo.fila = filaNueva;
}
try {
var ultimaFila = filaAirton(); espera.replaceWith(ultimaFila);
pintarRespuesta(ultimaFila, r, pregunta, true);
if (r.conversacionId) convId = r.conversacionId;
hist.push(yo, { rol: 'asesor', texto: r.respuesta, fila: ultimaFila });
if (hist.length === 2) q('[data-tit]').textContent = pregunta.length > 60 ? pregunta.slice(0, 59) + '…' : pregunta;
pintarEstado({ gastoMes: r.gastoMes, tope: r.tope, quedanHoy: r.quedanHoy, topeDia: r.topeDia, aviso: r.aviso, saldo: r.saldo });
} catch (ex) { try { console.error(ex); } catch (e2) {} }
if (voz || (hablar2 && r.hablado)) {
var dicho = plano(r.hablado || r.respuesta);
if (voz) estadoConv('habla', 'Airton', dicho);
AL_SONAR = function () { medicion = { idTurno: r.idTurno, primeraVoz: Math.round((Date.now() - t0) / 100) / 10 }; estadoConv('habla', 'Airton', dicho); };
if (voz) AL_SIN_VOZ = function () { AL_SONAR = null; fijarRespuesta(dicho); };
if (conversando && !r.sinVoz) pararVigia = vigilarEspera(interrumpir);
hablar(r.hablado || r.respuesta, function () { AL_SIN_VOZ = null; pararVigia(); if (luego) luego(); }, r.sinVoz ? false : r.vozInicio, voz);
} else if (luego) luego();
}).catch(function (e) {
if (!vivo) return;
vivo = false; actual = null; callarMuletillas(); clearTimeout(tope);
if (o.audio && /Escriba la pregunta/.test(e && e.message)) return aparte();
Q(espera, '.as-msg').innerHTML = '<span class="error">' + esc(e.message) + '</span>';
if (!voz) { caja.value = pregunta; crecer(); fotos = yo.fotos || []; pdfs = yo.pdfs || []; pintarAdjuntos(); }
pintarNota();
if (voz) { estadoConv('piensa', 'No se pudo', e.message); setTimeout(function () { if (conversando && luego) luego(); else terminar(); }, 2500); }
});
};
var otraRespuesta = function () {
if (actual) return;
var i = hist.length - 1; if (i < 1 || hist[i].rol !== 'asesor' || hist[i - 1].rol !== 'yo') return;
var yo = hist[i - 1];
hist[i].fila.remove(); yo.fila.remove(); quitarSiguientes(); hist = hist.slice(0, i - 1);
fotos = yo.fotos || []; pdfs = yo.pdfs || [];
enviar(yo.texto === '(adjunto)' ? '' : yo.texto, false);
};
var editar = function (h) {
if (actual) return;
var i = hist.indexOf(h); if (i < 0) return;
hist.slice(i).forEach(function (x) { if (x.fila) x.fila.remove(); });
quitarSiguientes(); hist = hist.slice(0, i);
caja.value = h.texto === '(adjunto)' ? '' : h.texto; crecer(); fotos = h.fotos || []; pdfs = h.pdfs || []; pintarAdjuntos();
if (!hist.length) vacio();
caja.focus();
};
btnEnv.onclick = function () { enviar(caja.value, false); };
caja.addEventListener('keydown', function (e) {
if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !window.matchMedia('(hover: none)').matches) { e.preventDefault(); btnEnv.click(); }
});

var guardarComoCaso = function () {
var preguntas = hist.filter(function (h) { return h.rol === 'yo'; }).map(function (h) { return h.texto; }).join(' / ');
var ultima = (hist.filter(function (h) { return h.rol === 'asesor'; }).pop() || {}).texto || '';
guardarCaso(orden, '', 'Equipo y falla: ' + preguntas + '\n\nSolución: ' + plano(ultima));
};
q('[data-mas]').onclick = function (ev) {
ev.stopPropagation();
var abierto = Q(card, '.ai-menu'); if (abierto) return abierto.remove();
var m = document.createElement('div'); m.className = 'ai-menu'; m.setAttribute('role', 'menu');
m.innerHTML = '<button data-m="fondo" role="menuitemcheckbox">' + ico('destellos') + 'Pensar a fondo<span class="sw' + (fondo ? ' on' : '') + '"></span></button>' +
'<button data-m="habla" role="menuitemcheckbox">' + ico('sonido') + 'Airton habla<span class="sw' + (habla ? ' on' : '') + '"></span></button><hr>' +
'<button data-m="nueva" role="menuitem">' + ico('mas') + 'Nueva conversación</button>' +
(alHistorial ? '<button data-m="hist" role="menuitem">' + SVG.reloj + 'Ver historial</button>' : '') +
(hist.length ? '<button data-m="caso" role="menuitem">' + ico('pin') + 'Guardar como caso resuelto</button>' : '');
var b = this.getBoundingClientRect(), c = card.getBoundingClientRect();
m.style.top = (b.bottom - c.top + 6) + 'px'; m.style.right = (c.right - b.right) + 'px';
card.appendChild(m);
$$('[data-m]', m).forEach(function (x) {
x.onclick = function (e) {
e.stopPropagation();
var k = x.getAttribute('data-m');
if (k === 'fondo') { fondo = !fondo; Q(x, '.sw').classList.toggle('on', fondo); pintarNota(); return; }
if (k === 'habla') { habla = !habla; guardado('habla', habla ? '1' : '0'); if (habla) audioListo(); Q(x, '.sw').classList.toggle('on', habla); pintarNota(); return; }
m.remove();
if (k === 'nueva') nueva(); else if (k === 'hist') alHistorial(); else if (k === 'caso') guardarComoCaso();
};
});
var cerrar = function (e) { if (!m.contains(e.target)) { m.remove(); document.removeEventListener('click', cerrar, true); } };
setTimeout(function () { document.addEventListener('click', cerrar, true); }, 0);
};

var gota = null;
function fijarRespuesta(txt) {
if (!capa) return;
Q(capa, '.ai-resp small').textContent = 'Airton · sin voz';
Q(capa, '[data-rtxt]').textContent = txt; capa.setAttribute('data-fija', '');
}
function soltarFija() { if (capa && capa.hasAttribute('data-fija')) { capa.removeAttribute('data-fija'); Q(capa, '.ai-resp small').textContent = 'Airton'; } }
function estadoConv(e, est, txt) {
if (!capa) return;
capa.setAttribute('data-e', e);
if (gota) gota.estado(e);
if (est != null) Q(capa, '[data-est]').textContent = est;
if (txt != null) {
var largo = e === 'habla' && String(txt).length > 110, fija = capa.hasAttribute('data-fija');
if (e === 'habla') { soltarFija(); fija = false; }
Q(capa, '[data-txt]').textContent = largo ? '' : txt;
if (!fija) Q(capa, '[data-rtxt]').textContent = largo ? txt : '';
if (largo) capa.setAttribute('data-largo', ''); else capa.removeAttribute('data-largo');
if (e === 'escucha' && txt && txt !== 'Hable cuando quiera.' && gota) gota.empuje(0.8);
} else if (e !== 'habla') capa.removeAttribute('data-largo');
}
var terminar = function () {
var habia = conversando;
conversando = false; CONV_ACTIVA = false; pararVigia(); if (OYENDO) OYENDO.abortar();
traza('fin'); trazaEnviar('fin'); callar(); AL_SIN_VOZ = null; AL_TRABADO = null;
if (gota) { gota.parar(); gota = null; }
if (capa) { capa.remove(); capa = null; }
document.removeEventListener('keydown', escTecla);
if (habia) setTimeout(escucharGlobal, 150);
};
var escTecla = function (e) { if (e.key === 'Escape') terminar(); };
var interrumpir = function () { if (!conversando) return; pararVigia(); callar(); AL_SIN_VOZ = null; turno(); };
var turno = function () {
if (!conversando || cerrado) return;
estadoConv('escucha', 'Escuchando', 'Hable cuando quiera.');
var hecho = false, perro = null, vigilar = function () {
clearTimeout(perro);
perro = setTimeout(function () {
if (hecho || !conversando || cerrado) return;
hecho = true; var o = OYENDO; OYENDO = null;
if (o) { try { o.abortar(); } catch (e) {} }
ULTIMO_CORTE = Date.now(); STT_MAL = true;
avisarEscucha('burbuja 12 s sin escuchar · paso: ' + (PASO_OIDO || '?') + ' · sonido ' + (CTX ? CTX.state : 'sin crear'));
trazaEnviar('12 s sin escuchar'); trazaIniciar('sigue');
turno();
}, 12000);
};
vigilar();
var alOir = function (texto, err, audio) {
if (hecho) return; hecho = true; clearTimeout(perro);
traza('oyo:' + (err ? 'err' : audio ? 'audio' : texto ? texto.split(/\s+/).length + 'p' : 'nada'));
if (!conversando || cerrado) return;
if (err) { aviso('Permita el micrófono para hablar con Airton.', 6000, 'error'); return terminar(); }
if (audio) return enviar('', true, turno, { audio: audio, atender: atender });
atender(texto);
};
alOir.directo = true;
escuchar(function (t) { if (hecho) return; vigilar(); estadoConv('escucha', 'Escuchando', t || 'Hable cuando quiera.'); }, alOir);
};
var atender = function (texto) {
if (!conversando || cerrado) return;
if (!texto && !fotos.length && !pdfs.length) { if (++silencios >= 3) { estadoConv('habla', 'Airton', 'No le escuché. Llámeme cuando me necesite.'); return hablarCorto('No le escuché. Llámeme cuando me necesite.', terminar); } return turno(); }
silencios = 0;
var otraVez = dijoOtra; dijoOtra = false;
if (esCierre(texto) || (otraVez && esSoloNo(texto))) { var adios = elegirFrase('cierre'); estadoConv('habla', 'Airton', adios); hablarCorto(adios, terminar); return; }
if (esSoloNo(texto)) { var otra = elegirFrase('otra'); dijoOtra = true; estadoConv('habla', 'Airton', otra); hablarCorto(otra, turno); return; }
if (/^\s*recuerd[ae] que\b/i.test(texto)) { hablar('Listo, revise el caso y guárdelo.'); terminar(); return guardarCaso(orden, '', texto.replace(/^\s*recuerd[ae] que\s*/i, '')); }
enviar(texto, true, turno);
};
var abrirConv = function (o) {
if (!PUEDE_OIR) return aviso('Este navegador no permite usar el micrófono. Use Chrome o Safari.', 5000, 'error');
if (conversando) return;
o = o || {};
trazaIniciar(o.pregunta ? 'palabra+pregunta' : o.saludo ? 'palabra' : 'boton');
pararIngeniero(); audioListo(); prepararMuletillas();
conversando = true; CONV_ACTIVA = true; silencios = 0; dijoOtra = false;
capa = document.createElement('div'); capa.className = 'ai-conv'; capa.setAttribute('data-e', 'habla'); capa.setAttribute('role', 'dialog'); capa.setAttribute('aria-label', 'Conversación por voz con Airton');
capa.innerHTML = '<div class="ai-gota" data-orbe title="Toque para interrumpir"><canvas aria-hidden="true"></canvas></div><div class="ai-giro" aria-hidden="true">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return '<i style="transform:rotate(' + k * 45 + 'deg);opacity:' + (0.3 + k * 0.1) + '"></i>'; }).join('') + '</div>' +
'<div class="ai-dice" aria-live="polite"><small data-est>Airton</small><span data-txt></span></div><div class="ai-resp"><small>Airton</small><p data-rtxt></p></div>' +
'<div class="ai-conv-bot"><button data-toque style="display:none">' + ico('sonido') + ' Toque aquí para oír a Airton</button><button class="sec" data-int>' + ico('detener') + ' Interrumpir</button><button data-fin>Terminar</button></div>';
document.body.appendChild(capa);
gota = gotaAirton(Q(capa, 'canvas'));
Q(capa, '[data-orbe]').onclick = function () { desbloquearSonido(); if (FUENTES.length) interrumpir(); };
var bToque = Q(capa, '[data-toque]');
AL_TRABADO = function () { if (capa && bToque) bToque.style.display = ''; };
bToque.onclick = function () { traza('toque'); desbloquearSonido(); bToque.style.display = 'none'; avisarSonido('toque para oír · sonido ' + (CTX ? CTX.state : 'sin crear')); };
Q(capa, '[data-int]').onclick = function () { if (actual) actual.detener(); else interrumpir(); };
Q(capa, '[data-fin]').onclick = terminar;
document.addEventListener('keydown', escTecla);
if (o.pregunta) return enviar(o.pregunta, true, turno);
var frase = o.saludo || (!hist.length ? elegirFrase('saludo') : '');
if (frase) { estadoConv('habla', 'Airton', frase); hablarCorto(frase, turno); } else turno();
};
var conversar = function () { abrirConv({}); };
var yo = {
despertar: function (resto) { if (conversando || cerrado) return; if (resto) abrirConv({ pregunta: resto }); else abrirConv({ saludo: elegirFrase('saludo') }); },
ocupado: function () { return conversando; },
vivo: function () { return !cerrado && document.body.contains(raiz); }
};
if (admin && !orden) { if (enFondo) INST.fondo = yo; else INST.seccion = yo; }
if (PUEDE_OIR) {
q('[data-conversar]').onclick = conversar;
q('[data-dictar]').onclick = function () {
var b = this; if (OYENDO) { OYENDO.parar(); return; }
audioListo(); b.classList.add('on'); b.innerHTML = ico('detener');
escuchar(function (t) { if (!/^(Escuchando|Pasando)/.test(t)) { caja.value = t; crecer(); } },
function (t, err) { b.classList.remove('on'); b.innerHTML = ico('mic'); if (err) aviso('Permita el micrófono para hablar con Airton.', 6000, 'error'); if (t) { caja.value = t; crecer(); } caja.focus(); });
};
}
var vigilar = setInterval(function () { if (!document.body.contains(raiz)) { cerrado = true; terminar(); if (actual) actual.detener(); clearInterval(vigilar); } }, 1000);
return {
conversar: conversar, nueva: nueva,
abrir: function (idConv) {
if (actual) actual.detener();
api('adminAirtonAbrirConversacion', idConv).then(function (c) {
if (!c.propia) return aviso('Esa conversación es de ' + c.nombre + ': ábrala desde Conversaciones de todo el equipo.', 5000, 'error');
mostrarConversacion(c, 'Conversación del ' + (fechaAmable(c.actualizada) || String(c.actualizada).slice(0, 10)) + (c.orden ? ' · ' + c.orden : '') + '. Siga donde iba.');
caja.focus();
}).catch(falla);
}
};
}

function vista(cont) {
var tit = document.querySelector('#vista .titulo-pag h1');
if (tit && PUEDE_OIR && !$('asHablar')) tit.insertAdjacentHTML('afterend', '<button class="sec" id="asHablar">' + ico('audifonos') + ' Conversar</button>');
var admin = tieneRol('ADMIN');
cont.innerHTML = '<div class="tabs2 ai-tabs" role="tablist"><button class="on" data-t="chat" role="tab">' + ico('asesor') + ' Chat</button><button data-t="hist" role="tab">' + SVG.reloj + ' Historial</button>' +
(admin ? '<button data-t="aj" role="tab">' + SVG.ajustes + ' Ajustes</button>' : '') + '</div>' +
'<div data-p="chat"></div><div data-p="hist" hidden></div>' + (admin ? '<div data-p="aj" hidden></div>' : '');
var ir = function (t) {
$$('.ai-tabs [data-t]', cont).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-t') === t); });
$$('[data-p]', cont).forEach(function (p) { p.hidden = p.getAttribute('data-p') !== t; });
if (t === 'hist') historial(cont.querySelector('[data-p=hist]'), function (id) { ir('chat'); C.abrir(id); });
if (t === 'aj' && !cont.querySelector('[data-p=aj]').innerHTML) ajustes(cont.querySelector('[data-p=aj]'));
};
var C = chat(cont.querySelector('[data-p=chat]'), null, function () { ir('hist'); });
if (admin) oido();
$$('.ai-tabs [data-t]', cont).forEach(function (b) { b.onclick = function () { ir(b.getAttribute('data-t')); }; });
if ($('asHablar')) $('asHablar').onclick = function () { ir('chat'); C.conversar(); };
}
function historial(panel, alAbrir) {
var admin = tieneRol('ADMIN');
panel.innerHTML = '<div class="ai-hist"><input type="search" data-hb placeholder="Buscar en sus conversaciones" aria-label="Buscar en sus conversaciones"><div class="ai-hist-lista" data-hl><p class="gris">Cargando…</p></div>' +
(admin ? '<div class="tarjeta" id="asConvs"><h2>Conversaciones de todo el equipo</h2><input id="acBuscar" type="search" placeholder="Buscar por persona, orden o tema"><div id="acLista"><p class="gris">Cargando…</p></div></div>' : '') + '</div>';
var lista = Q(panel, '[data-hl]');
var cargar = function (b) {
api('adminAirtonMisConversaciones', { buscar: b }).then(function (l) {
lista.innerHTML = l.length ? l.map(function (c) {
return '<div class="ai-hist-it" data-id="' + esc(c.id) + '" tabindex="0" role="button"><span class="ai-av">' + ICON.asesor + '</span><div><b>' + esc(c.titulo) + '</b><small>' + esc(fechaAmable(c.actualizada) || c.actualizada) + (c.orden ? ' · ' + esc(c.orden) : '') + '</small></div>' +
'<button class="ai-ib" data-arch title="Archivar (sale del historial)" aria-label="Archivar">' + SVG.archivar + '</button></div>';
}).join('') : '<div class="tarjeta"><p class="gris" style="margin:0">' + (b ? 'Nada con esa búsqueda.' : 'Todavía no tiene conversaciones con Airton.') + '</p></div>';
$$('.ai-hist-it', lista).forEach(function (it) {
var id = it.getAttribute('data-id');
it.onclick = function (e) { if (e.target.closest('[data-arch]')) return; alAbrir(id); };
it.onkeydown = function (e) { if (e.key === 'Enter') alAbrir(id); };
Q(it, '[data-arch]').onclick = function () {
confirmar('¿Archivar esta conversación? Sale de su historial; no se borra.', 'Archivar').then(function (si) {
if (si) api('adminAirtonArchivarConversacion', id).then(function () { it.remove(); aviso('Conversación archivada.', 3000, 'exito'); }).catch(falla);
});
};
});
}).catch(function (e) { lista.innerHTML = '<p class="error">' + esc(e.message) + '</p>'; });
};
cargar('');
var tb; Q(panel, '[data-hb]').oninput = function () { var v = this.value; clearTimeout(tb); tb = setTimeout(function () { cargar(v); }, 350); };
if (admin) { conversaciones(''); var ta; $('acBuscar').oninput = function () { var v = this.value; clearTimeout(ta); ta = setTimeout(function () { conversaciones(v); }, 350); }; }
}
function ajustes(panel) {
panel.innerHTML = '<div class="ai-ajustes"><div><div class="tarjeta" id="asGasto"><h2>Gasto del mes</h2><p class="gris">Cargando…</p></div><div class="tarjeta" id="asTablero"><h2>Cómo va Airton</h2><p class="gris">Cargando…</p></div></div>' +
'<div>' + (RECONOCER ? '<div class="tarjeta" id="asIng"><h2>Palabra para activar</h2><label class="ai-ing" role="switch" tabindex="0"><span class="sw"></span>Activar con "Ingeniero" o "Airton"</label>' +
'<p class="gris as-nota">En cualquier pantalla de la app, diga "Airton" o "Ingeniero" para que le conteste, o "Airton, …" con la pregunta. Escucha mientras la app está abierta y al frente, sin costo; se ve el indicador del micrófono.</p></div>' : '') +
'<div class="tarjeta" id="asSaber"><h2>Lo que sabe Airton</h2><p class="gris">Cargando…</p></div></div></div>';
var ing = Q(panel, '.ai-ing');
if (ing) {
var pintarIng = function () { var on = guardado('ingeniero') === '1'; Q(ing, '.sw').classList.toggle('on', on); ing.setAttribute('aria-checked', on ? 'true' : 'false'); };
var cambiarIng = function () {
var on = guardado('ingeniero') !== '1'; guardado('ingeniero', on ? '1' : '0'); pintarIng(); audioListo();
aviso(on ? 'Listo: diga "Airton" o "Ingeniero" en cualquier pantalla.' : 'Airton ya no se activa con la palabra.', 3500, 'exito');
try { document.dispatchEvent(new Event('fa-ingeniero')); } catch (e) {}
};
ing.onclick = cambiarIng; ing.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cambiarIng(); } };
pintarIng();
}
api('adminAsesorEstado').then(pintarGasto).catch(function (e) { $('asGasto').innerHTML = '<h2>Gasto del mes</h2><p class="error">' + esc(e.message) + '</p>'; });
tablero(); saber();
}
function pintarGasto(e) {
var g = $('asGasto'); if (!g) return;
var saldo = e.saldo && e.saldo.aviso ? '<div class="as-saldo">Se han gastado USD ' + String(e.saldo.gastadoDesdeRecarga).replace('.', ',') + ' desde la última recarga: revise el saldo en console.anthropic.com.</div>' : '';
g.innerHTML = '<h2>Gasto del mes</h2>' + (!e.hayLlave ? '<p class="error">Falta la llave de Claude: en la hoja, menú Family Air → Llave de Claude (Airton).</p>' :
'<b class="as-usd">USD ' + Number(e.gastoMes).toFixed(2).replace('.', ',') + '</b> <span class="gris">de ' + e.tope + '</span><div class="medidor"><div style="width:' + Math.min(100, e.gastoMes / e.tope * 100) + '%"></div></div>' +
'<small class="gris">Usted no tiene tope diario. Los demás: ' + (e.topeDia || 20) + ' consultas al día.</small>' + (e.aviso ? '<p class="error">Ya se usó más del 80 % del presupuesto del mes.</p>' : '') + saldo +
'<div class="acciones"><button class="sec" id="asRecarga">Marcar recarga</button>' + (e.saldo && e.saldo.marcada ? '<small class="gris">Última: ' + esc(fechaAmable(e.saldo.marcada) || e.saldo.marcada) + '</small>' : '') + '</div>') +
(e.voz ? tarjetaVoz(e.voz) + '<div class="acciones"><button class="sec" id="asVozCfg">Configurar voz</button></div>' : '');
if ($('asVozCfg')) $('asVozCfg').onclick = function () { configurarVoz(e.voz, function (v) { e.voz = v; pintarGasto(e); }); };
if ($('asRecarga')) $('asRecarga').onclick = function () {
confirmar('¿Ya recargó créditos en Anthropic? El aviso de saldo vuelve a contar desde hoy.', 'Marcar recarga').then(function (si) { if (si) api('adminAirtonRecarga').then(function () { aviso('Recarga marcada.', 3000, 'exito'); api('adminAsesorEstado').then(pintarGasto); }).catch(falla); });
};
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
'<div class="as-ver">' + c.turnos.map(function (t) { return '<div class="as-msg ' + (t.rol === 'yo' ? 'yo' : 'asesor') + '">' + (t.rol === 'yo' ? '' : '<b class="as-nombre">Airton:</b>') + md(t.texto) + '<small class="gris" style="display:block">' + esc(t.fecha || '') + '</small></div>'; }).join('') + '</div>', 760);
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
'<div class="acciones"><button class="sec" id="asActualizar">' + ico('actualizar') + ' Actualizar lo que sabe</button><button class="sec" id="asPron">Pronunciación</button><button class="sec" id="asOye">Lo que oye mal</button></div>' +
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
$('asOye').onclick = oyeMal;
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
function oyeMal() {
api('adminAirtonOyeMal', null).then(function (p) {
var m = modal('Lo que Airton oye mal', '<div class="as-pron"><p class="gris" style="margin-top:0">Una corrección por línea: <b>lo que oye = lo correcto</b>. Se aplica a lo que usted dice por voz antes de que Airton piense. En el registro (AIRTON_TIEMPO) queda lo que oyó.</p>' +
'<textarea id="omLista" rows="10" placeholder="el voz = Elvis">' + esc(p.lista.map(function (x) { return x[0] + ' = ' + x[1]; }).join('\n')) + '</textarea>' +
(p.personal && p.personal.length ? '<p class="gris as-nota">Personal: ' + p.personal.map(esc).join(' · ') + '</p>' : '') +
'<div class="acciones der"><button id="omOk">Guardar</button></div></div>', 560);
var lista = function () { return Q(m, '#omLista').value.split('\n').map(function (l) { var x = l.split('='); return [String(x[0] || '').trim(), x.slice(1).join('=').trim()]; }).filter(function (x) { return x[0] && x[1]; }); };
Q(m, '#omOk').onclick = function () { var b = this; b.disabled = true; api('adminAirtonOyeMal', lista()).then(function (r) { m.remove(); aviso(r.lista.length + ' correcciones guardadas.', 3000, 'exito'); }).catch(function (e) { b.disabled = false; falla(e); }); };
}).catch(falla);
}
function abrir(d) {
var m = modal('Airton · ' + d.id, '<div class="ai-modal" id="asRaizM"></div>', 780);
chat(Q(m, '#asRaizM'), d);
}
window.MOD_asesor = { vista: vista, modal: abrir, oido: oido };
})();
