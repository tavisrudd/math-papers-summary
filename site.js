const root = document.documentElement;
const media = matchMedia('(prefers-color-scheme: dark)');
function theme() {
  root.dataset.theme = localStorage.theme || (media.matches ? 'carbon' : 'atlas');
  const control = document.querySelector('#theme');
  if (control) control.textContent = root.dataset.theme === 'atlas' ? '◐ Carbon' : '◑ Atlas';
}
theme();
media.onchange = theme;
addEventListener('DOMContentLoaded', () => {
  theme();
  document.querySelector('#theme').onclick = () => {
    localStorage.theme = root.dataset.theme === 'atlas' ? 'carbon' : 'atlas';
    theme();
  };
  if (document.querySelector('.wheel')) setupExperiment();
  if (window.renderMathInElement) renderMathInElement(document.querySelector('main'), {throwOnError:false});
});

function setupExperiment() {
  const splits = document.querySelectorAll('.split');
  const shift = document.querySelector('#shift');
  const center = document.querySelector('.middle svg');
  const curve = document.querySelector('#curve');
  const marker = document.querySelector('#marker');
  let signs;

  function readings(t) {
    const values = signs.slice();
    values[1] += t;
    values[2] -= t;
    return values;
  }
  // The two changes cancel, so these observations are already centered.
  function skewness(t) {
    const values = readings(t);
    const moment = k => values.reduce((sum,x) => sum + x ** k, 0) / values.length;
    return moment(3) / moment(2) ** 1.5;
  }
  const point = t => [6 + 112*t, 39 - 52*skewness(t)];
  const signed = (n, digits) => (n < -1e-12 ? '−' : n > 1e-12 ? '+' : '') + Math.abs(n).toFixed(digits);

  function update() {
    const t = Number(shift.value);
    const [x,y] = point(t);
    marker.setAttribute('cx', x);
    marker.setAttribute('cy', y);
    document.querySelector('#amount').value = t.toFixed(2);
    document.querySelector('#readings').innerHTML = readings(t).map((value,i) =>
      '<span style="color:var(--' + (signs[i] === 1 ? 'rust' : 'blue') + ')">' +
      signed(value, 2) + '</span>').join('');
    const pair = signs[1] + signs[2];
    const reason = !t ? 'Three of each sign balance exactly.' :
      pair === 0 ? 'Opposite colours keep all three pairs balanced.' :
      pair > 0 ? 'Two reds give a positive sum of cubes.' :
      'Two blues give a negative sum of cubes.';
    document.querySelector('#result').innerHTML =
      '<strong>Skewness ' + signed(skewness(t), 4) + '</strong> · ' + reason;
  }

  for (const button of splits) {
    button.onclick = () => {
      for (const other of splits) other.setAttribute('aria-pressed', String(other === button));
      signs = Array.from({length:6}, (_,i) => button.dataset.red.includes(i+1) ? 1 : -1);
      center.innerHTML = button.querySelector('svg').innerHTML;
      center.setAttribute('viewBox','-9 -9 118 118');
      for (let i=0; i<6; i++) {
        const angle = i*Math.PI/3;
        const label = document.createElementNS(center.namespaceURI, 'text');
        label.setAttribute('x', 50+44*Math.sin(angle));
        label.setAttribute('y', 50-44*Math.cos(angle)+3.6);
        label.textContent = i+1;
        center.append(label);
      }
      const color = signs[1] !== signs[2] ? 'var(--ink)' : signs[1] > 0 ? 'var(--rust)' : 'var(--blue)';
      curve.setAttribute('stroke', color);
      marker.setAttribute('fill', color);
      curve.setAttribute('d', 'M' + Array.from({length:101}, (_,i) => point(i/100).join(',')).join('L'));
      update();
    };
  }
  shift.oninput = update;
  splits[0].click();
}

// Previews never consume a click or touch gesture. Read the link normally
// if the device has no precise hovering pointer or the window is small.
addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('a[data-headline]');
  if (!links.length) return;
  const desktop = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 800px) and (min-height: 540px)');
  const tip = document.createElement('aside');
  tip.id = 'paper-preview';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  tip.innerHTML = '<div><div class="eyebrow"></div><p></p></div><img alt="">';
  document.body.append(tip);
  const picture = tip.querySelector('img');
  const diagrams = document.createElement('section');
  diagrams.className = 'preview-diagrams';
  tip.append(diagrams);
  let current, timer;

  function close() {
    clearTimeout(timer);
    current?.removeAttribute('aria-describedby');
    current = null;
    tip.hidden = true;
  }

  function show(link, pointerX) {
    if (!desktop.matches) return;
    const box = link.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) return;
    const {field, headline, cover, diagram} = link.dataset;
    diagrams.replaceChildren();
    diagrams.hidden = !diagram;
    if (diagram) diagrams.append(document.getElementById(diagram).content.cloneNode(true));
    const paperRow = link.matches('a.row[href^="paper/"]');
    tip.classList.toggle('paper-card', paperRow);
    tip.querySelector('.eyebrow').textContent = paperRow ? link.textContent.trim() : field;
    tip.querySelector('p').textContent = headline;
    picture.hidden = !cover;
    if (cover) picture.src = cover;
    tip.hidden = false;
    const gap = 10, edge = 16;
    const below = innerHeight - box.bottom - gap - edge;
    const above = box.top - gap - edge;
    if (tip.offsetHeight > Math.max(above, below)) return close();
    const top = below >= tip.offsetHeight ? box.bottom + gap : box.top - tip.offsetHeight - gap;
    const left = Math.min(pointerX ?? box.left, document.documentElement.clientWidth - tip.offsetWidth - edge);
    tip.style.left = Math.max(edge, left) + 'px';
    tip.style.top = top + 'px';
    link.setAttribute('aria-describedby', tip.id);
  }

  function schedule(link, x) {
    if (!desktop.matches) return;
    close();
    current = link;
    timer = setTimeout(() => show(link, x), x === undefined ? 0 : 260);
  }
  function leave() {
    clearTimeout(timer);
    timer = setTimeout(close, 120);
  }
  for (const link of links) {
    link.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') schedule(link, e.clientX);
    });
    link.addEventListener('pointerleave', () => { if (current === link) leave(); });
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) schedule(link);
    });
    link.addEventListener('blur', () => { if (current === link) close(); });
  }
  tip.addEventListener('pointerenter', () => clearTimeout(timer));
  tip.addEventListener('pointerleave', leave);
  document.querySelector('#paper-query')?.addEventListener('input', close);
  document.querySelector('#toggle-fields')?.addEventListener('click', close);
  document.querySelectorAll('.paper-group').forEach(group => {
    group.addEventListener('toggle', () => {
      if (!group.open && current && group.contains(current)) close();
    });
  });
  desktop.addEventListener('change', close);
  window.addEventListener('resize', close);
  window.addEventListener('scroll', close, {passive: true});
  document.addEventListener('pointerdown', close, {passive: true});
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
});
