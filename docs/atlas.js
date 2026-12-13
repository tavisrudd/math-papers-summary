'use strict';
const {papers, fields, routes, questions, links} = atlas;
const el = id => document.getElementById(id);
const view = el('viewport'), sheet = el('sheet'), notes = el('notes'), tip = el('tip');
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
  a.href = papers[id]?.url ?? '#' + id;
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
function paper(id, letter) {
  const p = papers[id], a = pair(link(id, '', 'paper'), id);
  a.append(make('span', letter || p.n, 'number'), make('span', p.title));
  if (!letter) a.lastChild.append(make('span',p.headline,'result'));
  a.title = p.title;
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
  el('overlay').src = 'art/' + id + '.png';
  const seen = new Set();
  for (const [dest,x,y,w,h] of links[id]) {
    const a = link(dest);
    a.setAttribute('aria-label', (papers[dest] ? papers[dest].n + ' · ' : '') + title(dest));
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
  keys.forEach((key,i) => {
    const {members,label,color} = fields[key];
    const id = fieldId(key), a = pair(link(id, '', 'field'), id);
    a.style.setProperty('--shade', color);
    a.style.setProperty('--pos', -(21+78*i)+'px');
    const range = members.length === 1 ? papers[members[0]].n :
      papers[members[0]].n + '–' + papers[members.at(-1)].n;
    a.append(make('i'),make('span',range,'number'),make('span',label));
    if (key === 'CL') a.lastChild.append(make('small','Clebsch and conference matrices'));
    notes.append(a);
  });
  notes.append(make('p','Dotted paths join neighbours. For a longer walk, follow the ten ways of splitting six labels into two triples from algebraic geometry into statistics.'),
    link('r0','Follow the ten splits →','jump'));
}
function region(key) {
  const {members,label} = fields[key];
  const q = questionId(key), question = questions[+q.slice(1)];
  notes.append(link('papers','‹ All regions','kicker'), make('h2',label));
  const group = make('select');
  group.setAttribute('aria-label','Choose another region');
  for (const area of keys) group.add(new Option(fields[area].label,fieldId(area)));
  group.value = fieldId(key);
  group.id = 'region';
  group.onchange = () => { location.hash = group.value; };
  el('tools').replaceChild(group,el('help'));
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
function selectView(prefix,i) {
  const items = prefix === 'q' ? questions : routes;
  const label = make('label',prefix === 'q' ? 'Choose a question' : 'Follow an object or idea','label');
  label.htmlFor = 'choose';
  const select = make('select');
  select.id = 'choose';
  items.forEach(({title},j) => select.add(new Option(String(j+1).padStart(2,'0')+' / '+title,prefix+j)));
  select.selectedIndex = i;
  select.onchange = () => { location.hash = select.value; };
  notes.append(label,select);
  if (prefix === 'q') {
    const {area,question,text,refs} = items[i];
    notes.append(make('h2',question),make('p',text));
    for (const k of refs) notes.append(paper(k));
    notes.append(link(fieldId(area),area === 'CL' ? 'Back to the Clebsch series →' : 'More in '+fields[area].label.toLowerCase()+' →','jump'));
  } else {
    const {intro,stops} = items[i];
    notes.append(make('p',intro,'lede'));
    stops.forEach(({id,text},j) => {
      const stop = make('div','','stop');
      stop.append(paper(id,String.fromCharCode(65+j)),make('div',text));
      notes.append(stop);
    });
  }
  const next = (i+1)%items.length;
  notes.append(link(prefix+next,'Next · '+items[next].title+' →','jump'));
}
function render() {
  const hash = location.hash.slice(1);
  const id = Object.hasOwn(links,hash) ? hash : 'papers';
  const mode = id[0] === 'q' ? 2 : id[0] === 'r' ? 1 : 0;
  const fromSelect = document.activeElement?.id;
  const regional = id.startsWith('field');
  if (el('region')) {
    const label = make('span');
    label.id = 'help';
    el('region').replaceWith(label);
  }
  document.querySelector('main').classList.toggle('reading', id !== 'papers');
  tabs.forEach((a,i) => i === mode ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  document.title = (id === 'papers' ? '' : title(id)+' · ') + 'Our map of mathematics · Tavis Rudd';
  el('help').textContent = ['Choose a region or open a numbered paper.',
    'Follow the red trail from A. Each stop opens a paper.',
    'Choose a numbered question to see what we found.'][mode];
  targets(id);
  notes.replaceChildren();
  if (id === 'papers') directory();
  else if (!mode) region(id.slice(5));
  else selectView(id[0],+id.slice(1));
  if (['choose','region'].includes(fromSelect)) el(fromSelect)?.focus({preventScroll:true});
  if (regional) frameRegion(fields[id.slice(5)].window);
  else resize(1);
  if (innerWidth > 1000 && window.scrollY > 100) window.scrollTo(0,0);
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
if (location.protocol === 'file:') el('pdf').href = '../atlas/atlas.pdf';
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
