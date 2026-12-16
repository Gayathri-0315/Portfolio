/* Gayathri P portfolio. No dependencies. */
(() => {
  'use strict';

  /* ---- edit these ---------------------------------------------------- */
  const GITHUB = 'https://github.com/Gayathri-0315';
  // Paste each project's repo URL here. Empty means "open my GitHub profile".
  const REPOS = {
    showup: '',   // e.g. 'https://github.com/Gayathri-0315/showup'
    voice: '',
    llm: '',
    gpt: '',
    chatbot: ''
  };
  // Path to a cut-out portrait (PNG with transparent background), e.g. 'assets/portrait.png'. Empty shows the "G" monogram.
  const PORTRAIT = '';
  /* -------------------------------------------------------------------- */

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const screen = document.getElementById('screen');
  const slides = [...document.querySelectorAll('.slide')];
  const sweep = document.querySelector('.sweep');
  const label = document.getElementById('label');
  const count = document.getElementById('count');
  const bar = document.getElementById('bar');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const ids = slides.map(s => s.dataset.id);
  let cur = -1, busy = false, pending = null, touched = false, introTimer = null;

  /* repo links */
  document.querySelectorAll('[data-repo]').forEach(a => { a.href = REPOS[a.dataset.repo] || GITHUB; });

  /* portrait */
  if (PORTRAIT) {
    const p = document.getElementById('portrait');
    const img = new Image();
    img.alt = 'Gayathri P';
    img.onload = () => p.appendChild(img);
    img.src = PORTRAIT;
  }

  /* small illustrations, drawn from the project's own subject */
  const INK = '#0d0d0d', RED = '#e3170a';
  const art = {
    showup() { // a week of free slots; red = free and a fit
      let s = '<rect width="160" height="120" fill="#dcd7cc"/><rect x="12" y="8" width="44" height="6" fill="' + INK + '"/>';
      const fit = [9, 10, 11, 17, 23, 24];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
        const i = r * 7 + c, hot = fit.includes(i), busyCell = (i * 5) % 3 === 0;
        s += `<rect x="${12 + c * 20}" y="${24 + r * 20}" width="16" height="16" fill="${hot ? RED : INK}" opacity="${hot ? 1 : busyCell ? .55 : .12}"/>`;
      }
      return s + `<circle cx="140" cy="106" r="7" fill="none" stroke="${INK}" stroke-width="2.5"/><path d="M140 101v5l3 2" stroke="${INK}" stroke-width="2" fill="none"/>`;
    },
    voice() { // waveform
      let s = '<rect width="160" height="120" fill="#e6e1d6"/>';
      for (let i = 0; i < 19; i++) {
        const d = Math.abs(i - 9), h = 8 + 78 * Math.abs(Math.sin(i * .62 + .4)) * (1 - d / 13);
        s += `<rect x="${12 + i * 7.5}" y="${60 - h / 2}" width="4.6" height="${h}" rx="2.3" fill="${d <= 2 ? RED : INK}"/>`;
      }
      return s;
    },
    llm() { // causal attention mask: each token only looks left
      let s = '<rect width="160" height="120" fill="#d9d4c8"/>';
      for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
        const x = 24 + c * 16.5, y = 4 + r * 16.5;
        if (c > r) s += `<rect x="${x}" y="${y}" width="13" height="13" fill="none" stroke="${INK}" stroke-opacity=".18"/>`;
        else s += `<rect x="${x}" y="${y}" width="13" height="13" fill="${c === r ? RED : INK}" opacity="${c === r ? 1 : .15 + ((r * 7 + c * 3) % 5) * .17}"/>`;
      }
      return s;
    },
    gpt() { // tokens, then the next one being generated
      let s = '<rect width="160" height="120" fill="#e3ded2"/>';
      const rows = [[28, 44, 20, 30], [40, 24, 36, 26], [34, 28, 22]];
      rows.forEach((row, r) => {
        let x = 14;
        row.forEach(w => { s += `<rect x="${x}" y="${22 + r * 30}" width="${w}" height="18" rx="3" fill="${INK}" opacity=".85"/>`; x += w + 6; });
        if (r === 2) s += `<rect x="${x}" y="${22 + r * 30}" width="30" height="18" rx="3" fill="${RED}"/><rect x="${x + 36}" y="${20 + r * 30}" width="3" height="22" fill="${INK}"/>`;
      });
      return s;
    },
    chat() { // chat bubbles plus a JSON store
      return `<rect width="160" height="120" fill="#dcd7cc"/>
        <rect x="14" y="14" width="84" height="26" rx="8" fill="${INK}" opacity=".85"/>
        <rect x="58" y="48" width="88" height="26" rx="8" fill="${RED}"/>
        <text x="80" y="108" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="30" fill="${INK}">{ }</text>`;
    }
  };
  document.querySelectorAll('[data-art]').forEach(el => { el.innerHTML = art[el.dataset.art](); });

  /* navigation */
  function go(n) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (n === cur) return;
    if (busy) { pending = n; return; }
    const dir = n > cur ? 1 : -1, from = slides[cur], to = slides[n];
    busy = !reduced;
    to.style.setProperty('--d', dir);
    if (from) { from.style.setProperty('--d', dir); from.classList.remove('active'); from.classList.add('leave'); }
    to.classList.add('enter');
    if (!reduced) { sweep.classList.remove('run'); void sweep.offsetWidth; sweep.classList.add('run'); }
    requestAnimationFrame(() => requestAnimationFrame(() => { to.classList.remove('enter'); to.classList.add('active'); }));
    setTimeout(() => { if (from) from.classList.remove('leave'); busy = false; if (pending !== null) { const p = pending; pending = null; go(p); } }, reduced ? 0 : 760);
    cur = n;
    screen.classList.toggle('is-intro', n === 0);
    label.textContent = to.dataset.label.replace('&amp;', '&');
    count.textContent = String(n).padStart(2, '0') + ' / ' + String(slides.length - 1).padStart(2, '0');
    bar.style.width = (n / (slides.length - 1) * 100) + '%';
    prev.disabled = n === 0; next.disabled = n === slides.length - 1;
    if (n > 0 && location.hash !== '#' + ids[n]) history.replaceState(null, '', '#' + ids[n]);
  }
  const step = d => { touched = true; clearTimeout(introTimer); go(cur + d); };

  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (!b) return;
    touched = true;
    go(ids.indexOf(b.dataset.go));
  });
  document.addEventListener('keydown', e => {
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { if (e.target.closest('a,button') && e.key === ' ') return; e.preventDefault(); step(1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); step(-1); }
    else if (e.key === 'Home') { touched = true; go(1); }
    else if (e.key === 'End') { touched = true; go(slides.length - 1); }
  });

  /* wheel: one slide per gesture, unless an inner panel can still scroll */
  let wheelAcc = 0, wheelLock = 0;
  screen.addEventListener('wheel', e => {
    const sc = e.target.closest('.inner');
    if (sc && sc.scrollHeight > sc.clientHeight + 2) {
      const atEnd = sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2, atTop = sc.scrollTop <= 0;
      if ((e.deltaY > 0 && !atEnd) || (e.deltaY < 0 && !atTop)) return;
    }
    e.preventDefault();
    if (Date.now() < wheelLock) return;
    wheelAcc += e.deltaY + e.deltaX;
    if (Math.abs(wheelAcc) > 60) { step(wheelAcc > 0 ? 1 : -1); wheelAcc = 0; wheelLock = Date.now() + 900; }
  }, { passive: false });

  /* swipe */
  let tx = 0, ty = 0;
  screen.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  screen.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* subtle 3D tilt that follows the pointer (desktop only) */
  if (!reduced && matchMedia('(hover:hover) and (min-aspect-ratio:1/1) and (min-width:761px)').matches) {
    window.addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      screen.style.setProperty('--ry', (-4 + x * 7).toFixed(2) + 'deg');
      screen.style.setProperty('--rx', (1 - y * 5).toFixed(2) + 'deg');
    });
  }

  /* start: intro, then slide 1. A hash like #showup skips the intro. */
  const start = ids.indexOf(location.hash.slice(1));
  if (start > 0) go(start);
  else {
    go(0);
    introTimer = setTimeout(() => { if (!touched) go(1); }, reduced ? 600 : 2900);
  }
  addEventListener('hashchange', () => { const i = ids.indexOf(location.hash.slice(1)); if (i > 0) go(i); });
})();
