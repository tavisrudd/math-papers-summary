'use strict';
const {papers, fields, routes, questions, links} = atlas;
const el = id => document.getElementById(id);
const view = el('viewport'), sheet = el('sheet'), notes = el('notes'), tip = el('tip');
const paperRoutes = JSON.parse(el('paper-routes').textContent);
const tabs = document.querySelectorAll('nav a');
const keys = Object.keys(fields);
const fieldId = area => 'field' + area;
const questionId = area => 'q' + questions.findIndex(q => q.area === area);
const title = id => {
  if (papers[id]) return papers[id].title;
  if (id.startsWith('field')) return fields[id.slice(5)].label;
  if (id === 'papers') return 'All papers';
  return (id[0] === 'q' ? questions : routes)[+id.slice(1)].title;
};
function make(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function link(id, text, cls) {
  const a = make('a', text, cls);
  a.href = paperRoutes[id] ?? '#' + id;
  a.dataset.id = id;
  return a;
}
function locate(id, on) {
  for (const target of el('targets').children)
    if (target.dataset.id === id) target.classList.toggle('lit', on);
}
function pair(a, id) {
  for (const event of ['mouseenter','focus']) a.addEventListener(event, () => locate(id, true));
  for (const event of ['mouseleave','blur']) a.addEventListener(event, () => locate(id, false));
  return a;
}
function paper(id) {
  const p = papers[id], a = pair(link(id, '', 'paper'), id);
  a.append(make('span', p.n, 'number'), make('span', p.title));
  a.lastChild.append(make('span',p.headline,'result'));
  return a;
}
function hide() { tip.hidden = true; }
function show(a) {
  tip.textContent = a.getAttribute('aria-label');
  const p = papers[a.dataset.id];
  if (p) tip.append(make('span',p.headline,'result'));
  tip.hidden = false;
  const b = a.getBoundingClientRect();
  tip.style.left = Math.min(innerWidth - tip.offsetWidth - 10, Math.max(10,b.left)) + 'px';
  const y = b.top - tip.offsetHeight - 10;
  tip.style.top = (y > 5 ? y : b.bottom + 10) + 'px';
}
function targets(id) {
  hide();
  el('targets').replaceChildren();
  const item = id[0] === 'r' ? routes[+id.slice(1)] : id[0] === 'q' ? questions[+id.slice(1)] : null;
  const overlay = el('overlay');
  overlay.src = 'art/' + id + '.png';
  overlay.alt = item ? item.title + '. ' + item.stops.map(stop => stop.label).join(' → ') : '';
  const seen = new Set();
  for (const [dest,x,y,w,h] of links[id]) {
    const a = link(dest);
    const index = item?.stops.findIndex(stop => stop.id === dest);
    const start = item ? String.fromCharCode(65+index) + ' · ' + item.stops[index].label + ' · ' : '';
    a.setAttribute('aria-label', start + (papers[dest] ? papers[dest].n + ' · ' : '') + title(dest));
    if (item) {
      const mark = on => notes.querySelectorAll('.stop')[index]?.classList.toggle('lit', on);
      for (const event of ['mouseenter','focus']) a.addEventListener(event, () => mark(true));
      for (const event of ['mouseleave','blur']) a.addEventListener(event, () => mark(false));
    }
    if (seen.has(dest)) a.tabIndex = -1;
    seen.add(dest);
    Object.assign(a.style,{left:x/11+'%',top:y/8.54+'%',width:w/11+'%',height:h/8.54+'%'});
    for (const event of ['mouseenter','focus']) a.addEventListener(event, () => show(a));
    for (const event of ['mouseleave','blur']) a.addEventListener(event, hide);
    el('targets').append(a);
  }
}
function directory() {
  notes.append(make('div','Map key','kicker'), make('h2','Where we’ve been'));
  const sprite = atlas.keySprite || {height: 624, step: 78, offset: 21};
  keys.forEach((key,i) => {
    const {range,label,color} = fields[key];
    const id = fieldId(key), a = pair(link(id, '', 'field'), id);
    a.style.setProperty('--shade', color);
    a.style.setProperty('--key-h', sprite.height + 'px');
    a.style.setProperty('--pos', -(sprite.offset + sprite.step * i) + 'px');
    const meta = make('span', '', 'meta');
    meta.append(make('span', label), make('span', range, 'number'));
    if (key === 'CL') meta.append(make('small', 'Clebsch and conference matrices'));
    a.append(make('i'), meta);
    notes.append(a);
  });
  notes.append(make('p','Dotted paths join neighbours. For a longer walk, follow the ten ways of splitting six labels into two triples from algebraic geometry into statistics.'),
    link('r0','Follow the ten splits →','jump'));
}
// On touch screens use ordinary fragment links. Native pickers can reopen
// during hash navigation even when the select stays mounted.
function addTouchMenu(select) {
  const menu = make('details', '', 'map-menu');
  const heading = make('summary');
  const choices = make('ul');
  menu.append(heading, choices);
  for (const option of select.options) {
    const row = make('li');
    row.append(link(option.value, option.text));
    choices.append(row);
  }
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) {
      menu.open = false;
      if (event.detail === 0) heading.focus({preventScroll:true});
    }
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      heading.focus({preventScroll:true});
    }
  });
  select.after(menu);
}

function syncMenu(select) {
  const menu = select.nextElementSibling;
  menu.open = false;
  menu.querySelector('summary').textContent = select.selectedOptions[0].text;
  for (const choice of menu.querySelectorAll('a')) {
    if (choice.dataset.id === select.value) choice.setAttribute('aria-current','page');
    else choice.removeAttribute('aria-current');
  }
}

function region(key) {
  const {members,label} = fields[key];
  const q = questionId(key), question = questions[+q.slice(1)];
  notes.append(link('papers','‹ All regions','kicker'), make('h2',label));
  const group = el('region') || make('select');
  if (!group.isConnected) {
    group.setAttribute('aria-label','Choose another region');
    for (const area of keys) group.add(new Option(fields[area].label,fieldId(area)));
    group.id = 'region';
    group.onchange = () => { location.hash = group.value; };
    el('tools').replaceChild(group,el('help'));
    addTouchMenu(group);
  }
  group.value = fieldId(key);
  syncMenu(group);
  const refs = question.refs.map(id => papers[id].n).join(' & ');
  for (const k of members) {
    notes.append(paper(k));
    if (k === question.refs.filter(id => members.includes(id)).at(-1)) {
      const related = link(q,'','related');
      related.append(make('span','A question from / '+refs,'kicker'),make('span',question.question+' ›'));
      notes.append(related);
    }
  }
}
function journey(prefix, i) {
  const items = prefix === 'q' ? questions : routes;
  const {area, question, intro, stops} = items[i];
  const select = el('choose') || make('select');
  if (!select.isConnected) {
    select.dataset.prefix = prefix;
    select.setAttribute('aria-label', question ? 'Choose a question' : 'Follow an object or idea');
    select.id = 'choose';
    items.forEach(({title},j) => select.add(new Option(String(j+1).padStart(2,'0')+' / '+title,prefix+j)));
    select.onchange = () => { location.hash = select.value; };
    el('help').replaceWith(select);
    addTouchMenu(select);
  }
  select.selectedIndex = i;
  syncMenu(select);
  notes.append(make(question ? 'h2' : 'p', question || intro, question ? '' : 'lede'));
  const list = make('ol');
  stops.forEach(({id, label, text}, j) => {
    const p = papers[id], letter = String.fromCharCode(65+j);
    const stop = make('li', '', 'stop');
    const heading = make('h3');
    heading.append(make('span', letter, 'letter'), make('span', label),
      link(fieldId(p.area), p.subject || fields[p.area].label, 'subject'));
    const source = link(id, p.title, 'source');
    const detail = make('details');
    const summary = make('summary', (id === 'ERG' ? 'Software' : 'Paper '+p.n) + ' · headline');
    detail.append(summary, make('p', p.headline, 'result'));
    stop.append(heading, make('p', text), source, detail);
    for (const event of ['mouseenter','focusin']) stop.addEventListener(event, () => locate(id,true));
    for (const event of ['mouseleave','focusout']) stop.addEventListener(event, () => locate(id,false));
    list.append(stop);
  });
  notes.append(list);
  if (area) notes.append(link(fieldId(area), '‹ Back to '+fields[area].label, 'jump'));
  const next = (i+1)%items.length;
  notes.append(link(prefix+next,'Next · '+items[next].title+' →','jump'));
}
function render() {
  const hash = location.hash.slice(1);
  const id = Object.hasOwn(links,hash) ? hash : 'papers';
  const mode = id[0] === 'q' ? 2 : id[0] === 'r' ? 1 : 0;
  if (el('paper-dialog').open) el('paper-dialog').close();
  const fromNotes = notes.contains(document.activeElement);
  const regional = id.startsWith('field');
  const control = el('region') || el('choose');
  // Preserve the native picker when selecting a different entry in the
  // same list. Refocusing a newly created select can reopen mobile pickers.
  const reuse = control && (regional ? control.id === 'region' :
    mode && control.dataset.prefix === id[0]);
  if (control && !reuse) {
    const label = make('span');
    label.id = 'help';
    el('tools').querySelector('.map-menu').remove();
    control.replaceWith(label);
  }
  document.querySelector('main').classList.toggle('reading', id !== 'papers');
  document.querySelector('main').classList.toggle('journey', !!mode);
  tabs.forEach((a,i) => i === mode ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  document.title = (id === 'papers' ? '' : title(id)+' · ') + 'Our map of mathematics · Tavis Rudd';
  if (!reuse) el('help').textContent = 'Choose a region or a numbered town for details.';
  el('hint').hidden = !mode;
  targets(id);
  notes.replaceChildren();
  if (id === 'papers') directory();
  else if (!mode) region(id.slice(5));
  else journey(id[0],+id.slice(1));
  if (fromNotes) view.focus({preventScroll:true});
  if (regional) frameRegion(fields[id.slice(5)].window);
  else resize(1);
  if (!reuse && window.scrollY > 100) window.scrollTo(0,0);
}
let zoom = 1;
function frameRegion([x,y,span]) {
  zoom = 1100/span;
  view.classList.remove('fitted');
  view.classList.add('detail');
  sheet.style.width = zoom*100 + '%';
  view.scrollTo(sheet.offsetWidth*x/1100,sheet.offsetHeight*y/854);
}
function resize(factor) {
  const x = (view.scrollLeft + view.clientWidth/2)/sheet.offsetWidth;
  const y = (view.scrollTop + view.clientHeight/2)/sheet.offsetHeight;
  view.classList.remove('detail');
  zoom = Math.max(1,Math.min(4,factor));
  sheet.style.width = zoom*100 + '%';
  view.classList.toggle('fitted',zoom===1);
  view.scrollTo(x*sheet.offsetWidth-view.clientWidth/2,y*sheet.offsetHeight-view.clientHeight/2);
}
el('plus').onclick = () => resize(zoom*1.6);
el('minus').onclick = () => resize(zoom/1.6);
el('fit').onclick = () => {
  const id = location.hash.slice(1);
  if (id.startsWith('field') && fields[id.slice(5)]) frameRegion(fields[id.slice(5)].window);
  else resize(1);
};
window.addEventListener('hashchange',render);
window.addEventListener('scroll',hide,true);
window.addEventListener('keydown',e => { if (e.key === 'Escape') hide(); });
view.classList.add('fitted');
render();

// Keep real anchors for touch navigation, open-in-new-tab and no-dialog browsers.
const popup = el('paper-dialog');
const desktop = matchMedia('(min-width: 1001px) and (hover: hover) and (pointer: fine)');
el('dismiss').onclick = () => popup.close();
popup.addEventListener('click', e => {
  if (e.target !== popup) return;
  const b = popup.getBoundingClientRect();
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    popup.close();
});
popup.addEventListener('close', () => {
  hide();
});
desktop.addEventListener('change', () => { if (popup.open) popup.close(); });

function action(label, url) {
  const a = make('a',label);
  a.href = url;
  return a;
}

async function paperDetails(id, url) {
  const p = papers[id];
  const actions = el('paper-actions'), extra = el('paper-extra');
  const full = action('Paper overview →',url);
  const repo = action('Repository ↗',p.url);
  el('paper-field').textContent = p.n + ' · ' + fields[p.area].label;
  el('paper-title').textContent = p.title;
  el('paper-result').textContent = p.headline;
  actions.replaceChildren(full,repo);
  extra.replaceChildren();
  hide();
  popup.showModal();
  popup.scrollTop = 0;

  // Read the paper's generated page so companion papers sharing a repository
  // still get their own abstract, PDF and visual guide.
  try {
    const response = await fetch(url);
    if (!response.ok) return;
    const source = make('template');
    source.innerHTML = await response.text();
    if (!popup.open || actions.firstElementChild !== full) return;
    const article = source.content.querySelector('article.reading');
    if (!article) return;
    const base = new URL(source.content.querySelector('base').getAttribute('href'),response.url);
    const resolve = a => new URL(a.getAttribute('href'),base).href;
    const pdf = article.querySelector('a[href$=".pdf"]');
    const guide = article.querySelector('.guide h2 a');
    const doi = article.querySelector('a[href^="https://doi.org/"]');
    if (pdf) repo.before(action('PDF ↗',resolve(pdf)));
    if (guide) repo.before(action('Visual guide ↗',resolve(guide)));
    if (doi) actions.append(action('DOI ↗',resolve(doi)));
    const abstract = article.querySelector('blockquote');
    if (abstract) {
      const details = make('details');
      for (const a of abstract.querySelectorAll('a[href]')) a.href = resolve(a);
      details.append(make('summary','Read abstract'),abstract);
      extra.append(details);
      window.renderMathInElement?.(abstract,{throwOnError:false});
    }
  } catch {
    // The headline and direct navigation remain usable if the page is offline.
  }
}

document.querySelector('main').addEventListener('click', e => {
  const a = e.target.closest('a[data-id]');
  if (!a || !desktop.matches || typeof popup.showModal !== 'function' ||
      e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const id = a.dataset.id;
  if (!papers[id] || id === 'ERG') return;
  e.preventDefault();
  paperDetails(id,a.href);
});
