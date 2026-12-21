const root = document.documentElement;
root.classList.add('js');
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
  tip.innerHTML = '<div><div class="eyebrow"></div><p></p></div><img alt=""><div class="tip-abstract" hidden></div>';
  document.body.append(tip);
  const picture = tip.querySelector('img');
  const abstract = tip.querySelector('.tip-abstract');
  const diagrams = document.createElement('section');
  diagrams.className = 'preview-diagrams';
  tip.append(diagrams);
  let current, timer, pending = null, pointerNow;
  // Focus opens the box for the keyboard, not for a click.
  let usingMouse = false, byFocus = false;
  addEventListener('pointerdown', () => { usingMouse = true; }, true);
  addEventListener('keydown', () => { usingMouse = false; }, true);

  function close() {
    clearTimeout(timer);
    pending = null;
    current?.removeAttribute('aria-describedby');
    current = null;
    tip.hidden = true;
  }

  // Fetch a field only on demand. Keep the short preview if the page is unavailable.
  const fields = new Map();
  const details = new WeakMap();
  function loadDetails(link) {
    const url = link.dataset.fieldPage;
    if (!url || details.has(link)) return;
    if (!fields.has(url)) {
      fields.set(url, fetch(url).then(response => {
        if (!response.ok) throw Error(response.status);
        return response.text();
      }).then(html => new DOMParser().parseFromString(html, 'text/html'))
        .catch(() => { fields.delete(url); return null; }));
    }
    fields.get(url).then(page => {
      const item = page?.getElementById(link.getAttribute('href').split('/')[1]);
      if (!item?.querySelector('.more-body') || details.has(link)) return;
      if (window.renderMathInElement) renderMathInElement(item, {throwOnError:false});
      details.set(link, item);
      if (link === current && !tip.hidden) show(link, byFocus ? undefined : pointerNow);
    });
  }

  function show(link, pointerX) {
    if (!desktop.matches) return;
    const box = link.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) return close();
    const {field, headline, cover, diagram} = link.dataset;
    diagrams.replaceChildren();
    diagrams.hidden = !diagram;
    if (diagram) diagrams.append(document.getElementById(diagram).content.cloneNode(true));
    const paperRow = link.matches('a.row[href^="paper/"], #paper-table a[data-headline]');
    // A paper with a published abstract shows it, with its details and links, from the page itself.
    const entry = link.closest('.entry, .table-entry');
    const source = details.get(link) ?? entry;
    const more = source?.querySelector('.more-body');
    tip.classList.toggle('paper-card', paperRow);
    tip.classList.toggle('has-abstract', !!more);
    abstract.hidden = !more;
    abstract.replaceChildren();
    if (more) {
      entry.append(tip);  // keyboard users reach its links after the row
      tip.setAttribute('role', 'group');
      tip.setAttribute('aria-label', link.textContent.trim());
      abstract.append(source.querySelector('.entry-line').cloneNode(true),
                      ...[...more.children].map(part => part.cloneNode(true)));
      diagrams.hidden = true;
    } else {
      document.body.append(tip);
      tip.setAttribute('role', 'tooltip');
      tip.removeAttribute('aria-label');
    }
    tip.querySelector('.eyebrow').textContent = paperRow ? link.textContent.trim() : field;
    tip.querySelector('p').textContent = more ? '' : headline;
    picture.hidden = !cover || !!more;
    if (cover) picture.src = cover;
    tip.style.maxHeight = '';
    tip.hidden = false;
    // The box touches its entry, below it or above it, so the pointer has no gap to cross.
    const gap = more ? 0 : 10, edge = 16;
    const zone = (more ? entry : link).getBoundingClientRect();
    const under = zone.bottom;
    const below = innerHeight - under - gap - edge;
    const above = zone.top - gap - edge;
    if (!more && tip.offsetHeight > Math.max(above, below)) return close();
    // Below the row if the box fits there, otherwise above it, and never over the row itself.
    // A tall abstract scrolls inside the box, which is at most 70% of the window.
    let height = tip.offsetHeight;
    const placeBelow = below >= height || (above < height && below >= above);
    if (more && height > (placeBelow ? below : above)) {
      height = Math.max(160, placeBelow ? below : above);
      tip.style.maxHeight = height + 'px';
    }
    const top = placeBelow ? under + gap : zone.top - height - gap;
    // To the right of the pointer, so that the rows below stay reachable on its left.
    const left = Math.min(pointerX === undefined ? box.left : pointerX + 12, document.documentElement.clientWidth - tip.offsetWidth - edge);
    tip.style.left = Math.max(edge, left) + 'px';
    tip.style.top = top + 'px';
    link.setAttribute('aria-describedby', tip.id);
  }

  function schedule(link, x) {
    if (!desktop.matches) return;
    loadDetails(link);
    clearTimeout(timer);
    byFocus = x === undefined;
    if (!tip.hidden && current) {
      // The pointer may cross another row on its way to the box, so the box keeps its paper
      // until the pointer rests on the other row.
      if (link === current) { pending = null; return; }
      pending = link;
      timer = setTimeout(() => {
        pending = null;
        current.removeAttribute('aria-describedby');
        current = link;
        show(link, byFocus ? undefined : pointerNow ?? x);
      }, byFocus ? 0 : 260);
      return;
    }
    close();
    current = link;
    byFocus = x === undefined;
    timer = setTimeout(() => show(link, byFocus ? undefined : pointerNow ?? x), byFocus ? 0 : 260);
  }
  function leave() {
    pending = null;
    clearTimeout(timer);
    timer = setTimeout(close, 250);
  }
  function bindPreview(link) {
    link.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') { pointerNow = e.clientX; schedule(link, e.clientX); }
    });
    link.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') pointerNow = e.clientX; });
    link.addEventListener('pointerleave', () => {
      // On a field page the whole entry is the hover zone, and the box is part of it.
      if (!link.closest('.entry, .table-entry') && (current === link || pending === link)) leave();
      else if (pending === link) leave();
    });
    link.addEventListener('focus', () => {
      if (!usingMouse) schedule(link);
    });
    link.addEventListener('blur', e => {
      if (current === link && !link.closest('.entry, .table-entry')?.contains(e.relatedTarget)) close();
    });
  }
  links.forEach(bindPreview);
  const table = document.querySelector('#paper-table');
  if (table) {
    // Table links are created on first use and reused across sorts and searches.
    table.addEventListener('paper-view-change', () => {
      table.querySelectorAll('a[data-headline]').forEach(bindPreview);
      table.querySelectorAll('.table-entry').forEach(bindEntry);
    }, {once: true});
    table.addEventListener('paper-view-change', close);
    table.addEventListener('scroll', () => { if (current && byFocus) show(current); else close(); }, {passive: true});
    table.querySelector('thead').addEventListener('click', close);
  }
  document.querySelectorAll('.entry').forEach(bindEntry);
  function bindEntry(entry) {
    entry.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse' && current && entry.contains(current)) leave();
    });
    entry.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' && current && entry.contains(current)) { pending = null; clearTimeout(timer); }
    });
    // Focus may move from the row into the box. Leaving the entry closes it.
    entry.addEventListener('focusout', e => {
      if (current && entry.contains(current) && !entry.contains(e.relatedTarget)) close();
    });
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
  // Scrolling closes a box opened by the pointer. A box opened by focus follows its row, since
  // moving focus scrolls the page.
  window.addEventListener('scroll', () => { if (current && byFocus) show(current); else close(); }, {passive: true});
  document.addEventListener('pointerdown', e => { if (!tip.contains(e.target)) close(); }, {passive: true});
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
});

// An entry with an abstract is a native <details>. It is open when printed, and the address of
// a paper (#alias) opens its entry.
addEventListener('DOMContentLoaded', () => {
  const entries = [...document.querySelectorAll('.entry details.paper-more')];
  if (!entries.length) return;
  const reveal = () => document.getElementById(decodeURIComponent(location.hash.slice(1)))
    ?.querySelector('details.paper-more')?.setAttribute('open', '');
  reveal();
  addEventListener('hashchange', reveal);
  let was;
  addEventListener('beforeprint', () => { was = entries.map(d => d.open); entries.forEach(d => { d.open = true; }); });
  addEventListener('afterprint', () => { entries.forEach((d, i) => { d.open = was[i]; }); });
});
