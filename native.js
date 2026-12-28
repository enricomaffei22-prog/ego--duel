// Solo per l'APK: pausa, tasto Indietro, pulsanti inutili nascosti
(() => {
  const css = document.createElement('style');
  css.textContent = '#full,#ori,#turn{display:none!important}#pausa{position:fixed;inset:0;z-index:10;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#050814ee;color:#fff;font:700 22px system-ui;text-align:center}#pausa button{padding:14px 28px;font-size:16px}';
  document.head.append(css);
  const box = document.createElement('div');
  box.id = 'pausa';
  box.innerHTML = '<div>PAUSA</div><button>Riprendi</button><small>Premi ancora Indietro per uscire</small>';
  document.body.append(box);
  let paused = false;
  function set(v) {
    paused = v;
    menu = v || $('roster').style.display === 'block';
    box.style.display = v ? 'flex' : 'none';
    sprint = false; jx = jy = 0; charge = -1;
    $('knob').style.transform = '';
  }
  box.querySelector('button').onclick = () => set(false);
  document.addEventListener('visibilitychange', () => { if (document.hidden) set(true); });
  window.egoBack = () => {
    if ($('roster').style.display === 'block') { $('rx').click(); return 'ok'; }
    if (paused) return 'exit';
    set(true); return 'ok';
  };
})();
